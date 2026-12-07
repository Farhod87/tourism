document.addEventListener('DOMContentLoaded', () => {

  /* ---------- 1. ЯЗЫКОВОЙ ДРОПДАУН (открытие/закрытие) ---------- */
  const langBtn = document.getElementById('langBtn');
  const langMenu = document.getElementById('langMenu');
  const langDropdown = document.getElementById('langDropdown');

  if (langBtn && langMenu && langDropdown) {
    langBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      langDropdown.classList.toggle('open');
    });

    document.addEventListener('click', (e) => {
      if (!langDropdown.contains(e.target)) {
        langDropdown.classList.remove('open');
      }
    });
  }

  /* ---------- 2. ПЕРЕКЛЮЧЕНИЕ ЯЗЫКА С СОХРАНЕНИЕМ СТРАНИЦЫ ---------- */
  // ВАЖНО: селектор без привязки к #langMenu — ловит кнопки и в шапке, и в мобильном меню
  const langButtons = document.querySelectorAll('button[data-lang]');

  langButtons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const targetLang = btn.dataset.lang.toLowerCase();

      const currentPath = window.location.pathname;

      let siteRoot = '';
      let pagePath = currentPath;

      if (currentPath.includes('/eng/')) {
        siteRoot = currentPath.split('/eng/')[0];
        pagePath = currentPath.split('/eng/')[1];
      } else if (currentPath.includes('/uzb/')) {
        siteRoot = currentPath.split('/uzb/')[0];
        pagePath = currentPath.split('/uzb/')[1];
      } else {
        // Русская версия (корень)
        // Если сайт живёт в подпапке /bukharapulse — раскомментируйте строку ниже:
        // const projectRoot = '/bukharapulse';
        const projectRoot = '';
        siteRoot = projectRoot && currentPath.startsWith(projectRoot) ? projectRoot : '';
        pagePath = currentPath.slice(siteRoot.length).replace(/^\//, '');
      }

      if (!pagePath || pagePath === '') {
        pagePath = 'index.html';
      }

      let newUrl = '';

      if (targetLang === 'ru') {
        newUrl = siteRoot + '/' + pagePath;
      } else if (targetLang === 'en') {
        newUrl = siteRoot + '/eng/' + pagePath;
      } else if (targetLang === 'uz') {
        newUrl = siteRoot + '/uzb/' + pagePath;
      }

      // Убираем двойные слеши
      newUrl = newUrl.replace(/\/+/g, '/');

      // Закрываем мобильное меню и языковой дропдаун перед переходом
      const mobileMenu = document.getElementById('mobileMenu');
      const burgerBtn = document.getElementById('burgerBtn');
      if (mobileMenu) mobileMenu.classList.remove('open');
      if (burgerBtn) burgerBtn.classList.remove('active');
      if (langDropdown) langDropdown.classList.remove('open');

      console.log('Переходим на:', newUrl);
      window.location.href = newUrl;
    });
  });

  /* ---------- 3. МОБИЛЬНОЕ МЕНЮ ---------- */
  const burgerBtn = document.getElementById('burgerBtn');
  const mobileMenu = document.getElementById('mobileMenu');

  if (burgerBtn && mobileMenu) {
    burgerBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      mobileMenu.classList.toggle('open');
      burgerBtn.classList.toggle('active');
    });

    document.addEventListener('click', (e) => {
      if (!mobileMenu.contains(e.target) && !burgerBtn.contains(e.target)) {
        mobileMenu.classList.remove('open');
        burgerBtn.classList.remove('active');
      }
    });

    // Закрываем меню при клике по обычной ссылке внутри него
    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        burgerBtn.classList.remove('active');
      });
    });
  }

  /* ---------- 4. ЛАЙТБОКС (ГАЛЕРЕЯ) ---------- */
  let galleryImages = [];
  let currentImageIndex = 0;

  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');

  function openLightbox(element) {
    if (!lightbox || !lightboxImg) return;

    const allImgs = document.querySelectorAll('.gallery-grid img');
    galleryImages = Array.from(allImgs).map((img) => img.src);
    if (galleryImages.length === 0) return;

    const clickedImg = element.tagName === 'IMG'
      ? element
      : (element.querySelector('img') || element);

    currentImageIndex = galleryImages.indexOf(clickedImg.src);
    if (currentImageIndex === -1) currentImageIndex = 0;

    lightboxImg.src = galleryImages[currentImageIndex];
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }

  function changeImage(direction) {
    if (!lightboxImg || galleryImages.length === 0) return;

    currentImageIndex += direction;

    if (currentImageIndex >= galleryImages.length) {
      currentImageIndex = 0;
    } else if (currentImageIndex < 0) {
      currentImageIndex = galleryImages.length - 1;
    }

    lightboxImg.src = galleryImages[currentImageIndex];
  }

  // Экспорт — чтобы работали onclick="openLightbox(this)" и т.д. в HTML
  window.openLightbox = openLightbox;
  window.closeLightbox = closeLightbox;
  window.changeImage = changeImage;

  if (lightbox && lightboxImg) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightbox.classList.contains('active')) {
        closeLightbox();
      }
    });
  }

});