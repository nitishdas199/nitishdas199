const screens = {
  intro: document.getElementById('intro-screen'),
  question: document.getElementById('question-screen'),
  promise: document.getElementById('promise-screen'),
  no: document.getElementById('no-screen'),
};

const noLayers = [
  {
    text: 'Are you sure? 🥺\nThink again… carefully.',
    image:
      'https://images.unsplash.com/photo-1516589091380-5d8e87df6999?auto=format&fit=crop&w=900&q=80',
    imageClass: 'no-slide wiggle',
  },
  {
    text: 'Even the Sleeping Queen deserves\na Valentine 💖😴',
    image:
      'https://images.unsplash.com/photo-1496284045406-d3e0b918d0d6?auto=format&fit=crop&w=900&q=80',
    imageClass: 'no-fade',
  },
  {
    text: 'This smile right here…\nhow can you say no to this?',
    image:
      'https://images.unsplash.com/photo-1515202913167-d9a698095ebf?auto=format&fit=crop&w=900&q=80',
    imageClass: 'no-zoom',
  },
  {
    text: 'Some people are rare.\nAnd you’re definitely one of them 🌸',
    image:
      'https://images.unsplash.com/photo-1464863979621-258859e62245?auto=format&fit=crop&w=900&q=80',
    imageClass: 'no-fade pulse',
  },
  {
    text: 'Okay… last chance 😌\nWill you be my Valentine now? 💘',
    image:
      'https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=900&q=80',
    imageClass: 'no-slide',
  },
];

const continueBtn = document.getElementById('continue-btn');
const yesBtn = document.getElementById('yes-btn');
const yesBtnNoScreen = document.getElementById('yes-btn-no-screen');
const noBtn = document.getElementById('no-btn');
const noNextBtn = document.getElementById('no-next-btn');
const restartBtn = document.getElementById('restart-btn');
const noText = document.getElementById('no-text');
const noImage = document.getElementById('no-image');
const heartBurst = document.getElementById('heart-burst');
const heartRain = document.getElementById('heart-rain');
const musicToggle = document.getElementById('music-toggle');
const bgMusic = document.getElementById('bg-music');

let noLayerIndex = 0;
let musicOn = false;

const showScreen = (name) => {
  Object.values(screens).forEach((screen) => screen.classList.remove('active'));
  screens[name].classList.add('active');
};

const makeParticle = (container, className, emoji = '💖', duration = 1600) => {
  const item = document.createElement('span');
  item.className = className;
  item.textContent = emoji;
  item.style.left = `${Math.random() * 100}%`;
  item.style.top = `${Math.random() * 100}%`;
  item.style.fontSize = `${0.8 + Math.random() * 1.3}rem`;
  item.style.opacity = '1';
  item.style.transition = `transform ${duration}ms ease, opacity ${duration}ms ease`;
  container.appendChild(item);

  requestAnimationFrame(() => {
    item.style.transform = `translateY(-${50 + Math.random() * 220}px) translateX(${(Math.random() - 0.5) * 150}px)`;
    item.style.opacity = '0';
  });

  setTimeout(() => item.remove(), duration + 80);
};

const runHeartBurst = () => {
  for (let i = 0; i < 30; i += 1) {
    setTimeout(() => makeParticle(heartBurst, 'heart', ['💖', '💘', '💕'][i % 3], 900), i * 22);
  }
};

const runHeartRain = () => {
  heartRain.innerHTML = '';
  for (let i = 0; i < 55; i += 1) {
    const drop = document.createElement('span');
    drop.className = 'rain-heart';
    drop.textContent = ['💖', '💗', '💕', '💘'][i % 4];
    drop.style.left = `${Math.random() * 100}%`;
    drop.style.top = `-${Math.random() * 30}%`;
    drop.style.fontSize = `${0.75 + Math.random() * 1.3}rem`;
    drop.style.animation = `floatUp ${3.5 + Math.random() * 4.5}s linear ${Math.random() * 1.5}s forwards`;
    drop.style.opacity = '0.95';
    heartRain.appendChild(drop);
  }
};

const setNoLayer = (index) => {
  const layer = noLayers[index];
  noText.innerHTML = layer.text.replace(/\n/g, '<br>');
  noImage.src = layer.image;
  noImage.className = '';
  layer.imageClass.split(' ').forEach((cls) => noImage.classList.add(cls));

  if (index === 1) {
    for (let i = 0; i < 14; i += 1) {
      setTimeout(() => makeParticle(heartBurst, 'heart', '💗', 1200), i * 75);
    }
  }

  if (index === 2) {
    for (let i = 0; i < 22; i += 1) {
      setTimeout(() => makeParticle(heartBurst, 'sparkle', '✨', 1000), i * 50);
    }
  }
};

continueBtn.addEventListener('click', () => {
  showScreen('question');
  runHeartBurst();
});

yesBtn.addEventListener('click', () => {
  showScreen('promise');
  runHeartRain();
});

yesBtnNoScreen.addEventListener('click', () => {
  showScreen('promise');
  runHeartRain();
});

noBtn.addEventListener('click', () => {
  noLayerIndex = 0;
  setNoLayer(noLayerIndex);
  showScreen('no');
});

noNextBtn.addEventListener('click', () => {
  noLayerIndex = (noLayerIndex + 1) % noLayers.length;
  setNoLayer(noLayerIndex);
});

restartBtn.addEventListener('click', () => {
  noLayerIndex = 0;
  showScreen('intro');
});

musicToggle.addEventListener('click', async () => {
  if (musicOn) {
    bgMusic.pause();
    musicOn = false;
    musicToggle.textContent = '🔇';
    return;
  }

  try {
    await bgMusic.play();
    musicOn = true;
    musicToggle.textContent = '🎵';
  } catch (error) {
    musicToggle.textContent = '🔇';
  }
});

const makeFloatingHearts = () => {
  const container = document.getElementById('floating-hearts');
  for (let i = 0; i < 26; i += 1) {
    const heart = document.createElement('span');
    heart.className = 'float-heart';
    heart.textContent = ['💗', '💖', '💕'][i % 3];
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.fontSize = `${0.8 + Math.random() * 1.1}rem`;
    heart.style.animationDuration = `${8 + Math.random() * 8}s`;
    heart.style.animationDelay = `${Math.random() * 8}s`;
    heart.style.opacity = '0.5';
    container.appendChild(heart);
  }
};

const makeSparkles = () => {
  const container = document.getElementById('sparkles');
  for (let i = 0; i < 20; i += 1) {
    const sparkle = document.createElement('span');
    sparkle.className = 'sparkle';
    sparkle.textContent = '✦';
    sparkle.style.left = `${Math.random() * 100}%`;
    sparkle.style.top = `${Math.random() * 100}%`;
    sparkle.style.fontSize = `${0.45 + Math.random() * 0.75}rem`;
    sparkle.style.animationDelay = `${Math.random() * 4}s`;
    sparkle.style.animationDuration = `${1.8 + Math.random() * 2.2}s`;
    container.appendChild(sparkle);
  }
};

makeFloatingHearts();
makeSparkles();
