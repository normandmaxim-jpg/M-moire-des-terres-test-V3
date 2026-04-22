if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}

window.onload = () => {
  window.scrollTo(0, 0);
  minScroll = 0;
};

let minScroll = 0;

window.addEventListener('scroll', () => {

  // --- 1. Bloquer le scroll vers le haut ---
  if (window.scrollY > minScroll) {
    minScroll = window.scrollY;
  } else if (window.scrollY < minScroll) {
    window.scrollTo(0, minScroll);
    return;
  }

  // --- 2. Barre de progression ---
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = (scrollTop / docHeight) * 100;
  document.getElementById('progress-fill').style.width = progress + '%';

  // --- 3. Effet fade + blur sur les images ---
  const images = document.querySelectorAll('img');

  images.forEach(img => {
    const rect = img.getBoundingClientRect();
    const windowHeight = window.innerHeight;
    const visibility = rect.top / windowHeight;

    if (visibility < 0) {
      img.style.opacity = '0';
      img.style.filter = 'blur(10px)';
    } else if (visibility < 0.05) {
      const ratio = visibility / 0.05;
      img.style.opacity = ratio;
      img.style.filter = `blur(${(1 - ratio) * 10}px)`;
    } else {
      img.style.opacity = '1';
      img.style.filter = 'blur(0px)';
    }
  });
});

// Splash screen

document.getElementById('titre-cliquable').addEventListener('click', () => {
  sessionStorage.setItem('visited', 'true');
  document.getElementById('splash').style.display = 'none';
});

