const storyStation = document.querySelector('[data-station="stories"]');
const pujoStation = document.querySelector('[data-station="pujo"]');
const storyLink = storyStation.querySelector('.station-link');
const pujoButton = pujoStation.querySelector('.station-link');
const dialog = document.querySelector('#pujo-dialog');
const closeButtons = dialog.querySelectorAll('.dialog-close, .dialog-return');
const stationTime = document.querySelector('#station-time');

const tune = (station) => {
  document.body.dataset.tuned = station;
};

const resetTune = () => {
  if (!document.activeElement?.closest('.station-link')) {
    delete document.body.dataset.tuned;
  }
};

storyLink.addEventListener('pointerenter', () => tune('stories'));
storyLink.addEventListener('pointerleave', resetTune);
storyLink.addEventListener('focus', () => tune('stories'));
storyLink.addEventListener('blur', resetTune);

pujoButton.addEventListener('pointerenter', () => tune('pujo'));
pujoButton.addEventListener('pointerleave', resetTune);
pujoButton.addEventListener('focus', () => tune('pujo'));
pujoButton.addEventListener('blur', resetTune);
pujoButton.addEventListener('click', () => dialog.showModal());

closeButtons.forEach((button) => {
  button.addEventListener('click', () => dialog.close());
});

dialog.addEventListener('click', (event) => {
  const bounds = dialog.getBoundingClientRect();
  const clickedOutside =
    event.clientX < bounds.left ||
    event.clientX > bounds.right ||
    event.clientY < bounds.top ||
    event.clientY > bounds.bottom;

  if (clickedOutside) dialog.close();
});

document.addEventListener('keydown', (event) => {
  if (dialog.open) return;

  if (event.key === 'ArrowLeft') {
    event.preventDefault();
    storyLink.focus();
  }

  if (event.key === 'ArrowRight') {
    event.preventDefault();
    pujoButton.focus();
  }
});

const updateClock = () => {
  stationTime.textContent = `${new Intl.DateTimeFormat('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZone: 'Asia/Kolkata',
  }).format(new Date())} IST`;
};

updateClock();
window.setInterval(updateClock, 30_000);
