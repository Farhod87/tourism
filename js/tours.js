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

  /* ---------- 2. ОПРЕДЕЛЕНИЕ ТЕКУЩЕГО ЯЗЫКА + ОБНОВЛЕНИЕ UI ---------- */
  // Определяем язык по URL: /eng/ → en, /uzb/ → uz, иначе ru
  function getCurrentLang() {
    const path = window.location.pathname;
    if (path.includes('/eng/')) return 'en';
    if (path.includes('/uzb/')) return 'uz';
    return 'ru';
  }

  // Обновляем слово в шапке (#currentLang) и подсвечиваем активную кнопку
  function updateLangUI() {
    const currentLang = getCurrentLang();

    // 1. Меняем текст "RU" / "EN" / "UZ" в кнопке шапки
    const currentLangSpan = document.getElementById('currentLang');
    if (currentLangSpan) {
      currentLangSpan.textContent = currentLang.toUpperCase();
    }

    // 2. Подсвечиваем активную кнопку среди всех button[data-lang]
    //    (работает и для шапки, и для мобильного меню, если там есть data-lang)
    document.querySelectorAll('button[data-lang]').forEach((btn) => {
      btn.classList.toggle(
        'active',
        btn.dataset.lang.toLowerCase() === currentLang
      );
    });
  }

  // Вызываем сразу при загрузке — чтобы слово соответствовало URL
  updateLangUI();

  /* ---------- 3. ПЕРЕКЛЮЧЕНИЕ ЯЗЫКА С СОХРАНЕНИЕМ СТРАНИЦЫ ---------- */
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
        // Если сайт в подпапке /bukharapulse — раскомментируйте строку ниже:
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

      newUrl = newUrl.replace(/\/+/g, '/');

      // Закрываем мобильное меню и дропдаун перед переходом
      const mobileMenu = document.getElementById('mobileMenu');
      const burgerBtn = document.getElementById('burgerBtn');
      if (mobileMenu) mobileMenu.classList.remove('open');
      if (burgerBtn) burgerBtn.classList.remove('active');
      if (langDropdown) langDropdown.classList.remove('open');

      console.log('Переходим на:', newUrl);
      window.location.href = newUrl;
    });
  });

  /* ---------- 4. МОБИЛЬНОЕ МЕНЮ ---------- */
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

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        burgerBtn.classList.remove('active');
      });
    });
  }

  /* ---------- 5. ЛАЙТБОКС (ГАЛЕРЕЯ) ---------- */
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