const scenes = [...document.querySelectorAll('.scene')];
const progress = document.getElementById('progressBar');
const sceneNumber = document.getElementById('sceneNumber');
let current = 0;

function showScene(index) {
  scenes[current].classList.remove('active');
  current = index;
  scenes[current].classList.add('active');
  progress.style.width = `${((current + 1) / scenes.length) * 100}%`;
  sceneNumber.textContent = String(current + 1).padStart(2, '0');
  if (current === 2 || current === 8) burstConfetti(65);
}

document.querySelectorAll('[data-next]').forEach(button => {
  button.addEventListener('click', () => showScene(Math.min(current + 1, scenes.length - 1)));
});

document.getElementById('envelope').addEventListener('click', () => {
  document.getElementById('envelope').classList.toggle('opened');
});

document.getElementById('lightButton').addEventListener('click', () => {
  document.body.classList.add('lights-on');
  burstConfetti(42);
  setTimeout(() => showScene(2), 650);
});

const cake = document.getElementById('cake');
const cakeMessage = document.getElementById('cakeMessage');
const flames = [...document.querySelectorAll('.flame')];

const continueButton = document.getElementById('continueButton');

let candlesBlown = false;
let cakeCut = false;

function checkCakeComplete() {
  if (candlesBlown && cakeCut) {
    cakeMessage.textContent =
      'Your wish is made! Happy Birthday Shilpi! 🩵';

    continueButton.hidden = false;
    burstConfetti(60);
  }
}

document.getElementById('blowButton').addEventListener('click', () => {
  if (candlesBlown) return;

  flames.forEach(flame => flame.classList.add('out'));
  candlesBlown = true;

  cakeMessage.textContent = 'Candles blown! Now cut your cake! ✨';

  checkCakeComplete();
});

document.getElementById('cutButton').addEventListener('click', () => {
  if (cakeCut) return;

  cake.classList.add('cut');
  cakeCut = true;

  cakeMessage.textContent = 'Cake cut! Now blow your candles! 🍰';

  checkCakeComplete();
});

continueButton.addEventListener('click', () => {
  showScene(4);
});

const photoLightbox = document.getElementById('photoLightbox');
const lightboxImage = document.getElementById('lightboxImage');
function closePhoto() {
  photoLightbox.classList.remove('open');
  photoLightbox.setAttribute('aria-hidden', 'true');
  lightboxImage.src = '';
}
document.querySelectorAll('[data-photo]').forEach(tile => {
  tile.addEventListener('click', () => {
    lightboxImage.src = tile.dataset.photo;
    photoLightbox.classList.add('open');
    photoLightbox.setAttribute('aria-hidden', 'false');
  });
});
document.getElementById('lightboxClose').addEventListener('click', closePhoto);
photoLightbox.addEventListener('click', event => {
  if (event.target === photoLightbox) closePhoto();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closePhoto();
});

document.getElementById('replay').addEventListener('click', () => {
  closePhoto();
  document.body.classList.remove('lights-on');
  cake.classList.remove('cut');
  flames.forEach(flame => flame.classList.remove('out'));
  candlesBlown = false;
  cakeCut = false;
  cakeMessage.textContent = 'Close your eyes and make a wish…';
  showScene(0);
});

function burstConfetti(amount) {
  const colors = ['#83baff', '#c4e0ff', '#f5d27a', '#9bc8ff', '#ffffff'];
  for (let i = 0; i < amount; i++) {
    const bit = document.createElement('i');
    bit.className = 'confetti-bit';
    bit.style.cssText = `position:fixed;z-index:10;left:${Math.random()*100}vw;top:-12px;width:${5+Math.random()*6}px;height:${8+Math.random()*8}px;background:${colors[Math.floor(Math.random()*colors.length)]};border-radius:2px;pointer-events:none;transform:rotate(${Math.random()*180}deg);transition:transform 2.4s ease,top 2.4s ease,opacity 2.4s ease;`;
    document.body.appendChild(bit);
    requestAnimationFrame(() => {
      bit.style.top = `${55 + Math.random()*45}vh`;
      bit.style.transform = `translateX(${(Math.random()-.5)*180}px) rotate(${Math.random()*720}deg)`;
      bit.style.opacity = '0';
    });
    setTimeout(() => bit.remove(), 2600);
  }
}
progress.style.width = `${100 / scenes.length}%`;
