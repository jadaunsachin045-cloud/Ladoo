const layer = document.getElementById('petals');
const message = document.getElementById('message');
const button = document.getElementById('surprise');
const sayings = [
  'हर फूल की अपनी कहानी होती है 🌹',
  'कुछ पल दिल में हमेशा खिलते रहते हैं ✨',
  'खूबसूरती छोटी-छोटी खुशियों में छुपी होती है 🌸'
];
let saying = 0;

function makePetal() {
  const p = document.createElement('span');
  p.className = 'petal';
  p.textContent = Math.random() > .45 ? '✿' : '❀';
  p.style.left = Math.random() * 100 + 'vw';
  p.style.fontSize = (12 + Math.random() * 17) + 'px';
  p.style.opacity = .35 + Math.random() * .55;
  p.style.setProperty('--drift', (Math.random() * 180 - 90) + 'px');
  p.style.animationDuration = (7 + Math.random() * 8) + 's';
  layer.appendChild(p);
  setTimeout(() => p.remove(), 16000);
}
setInterval(makePetal, 650);

button.addEventListener('click', () => {
  saying = (saying + 1) % sayings.length;
  message.textContent = sayings[saying];
  message.classList.add('show');
  for (let i = 0; i < 18; i++) setTimeout(makePetal, i * 55);
  clearTimeout(window.messageTimer);
  window.messageTimer = setTimeout(() => message.classList.remove('show'), 2600);
});
