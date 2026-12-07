/* ============================================
   ЯЗЫК + МОБИЛЬНОЕ МЕНЮ + ЛАЙТБОКС
============================================ */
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


/* ---------- ДАННЫЕ СЛАЙДОВ (только заголовки) ---------- */
const isEng = window.location.pathname.includes("/eng/");
const isUzb = window.location.pathname.includes("/uzb/");
const slideData = [
  {
    title_ru:
      'Бухара —<br><span class="italic">Город, где</span><br>время<br>остановилось',
    title_en:
      'Bukhara —<br><span class="italic">The city where</span><br>time<br>stands still',
    title_uz:
      'Buxoro —<br><span class="italic">Vaqt</span><br>to\'xtab qolgan<br>shahar',
  },
  {
    title_ru:
      'Самарканд —<br><span class="italic">Сердце</span><br>Шёлкового<br>пути',
    title_en:
      'Samarkand —<br><span class="italic">Heart of</span><br>the Silk<br>Road',
    title_uz:
      'Samarqand —<br><span class="italic">Buyuk ipak</span><br>yo\'lining<br>yuragi',
  },
  {
    title_ru:
      'Турция —<br><span class="italic">Мост между</span><br>Востоком<br>и Западом',
    title_en:
      'Turkey —<br><span class="italic">A bridge between</span><br>East<br>and West',
    title_uz:
      "Turkiya —<br><span class=\"italic\">Sharq va</span><br>G'arb<br>o'rtasidagi ko'prik",
  },
  {
    title_ru:
      'ОАЭ —<br><span class="italic">Роскошь</span><br>и пустыня<br>контрастов',
    title_en:
      'UAE —<br><span class="italic">Luxury</span><br>and a desert<br>of contrasts',
    title_uz:
      'BAA —<br><span class="italic">Hashamat</span><br>va qarama-qarshiliklar<br>cho\'li',
  },
  {
    title_ru:
      'Малайзия —<br><span class="italic">Азия в</span><br>миниатюре<br>и гармонии',
    title_en:
      'Malaysia —<br><span class="italic">Asia in</span><br>miniature<br>and harmony',
    title_uz:
      'Malayziya —<br><span class="italic">Miniatyuradagi</span><br>Osiyo<br>va uyg\'unlik',
  },
  {
    title_ru:
      'Мальдивы —<br><span class="italic">Рай</span><br>на земле<br>и в океане',
    title_en:
      'Maldives —<br><span class="italic">Paradise</span><br>on land<br>and in the ocean',
    title_uz:
      'Maldiv orollari —<br><span class="italic">Yerda va</span><br>okeanda<br>jannat',
  },
];

/* ---------- SLIDER ---------- */
const slides = document.querySelectorAll(".slide");
const total = slides.length;
const currentNumEl = document.getElementById("currentNum");
const totalNumEl = document.getElementById("totalNum");
const dotsContainer = document.getElementById("dotsContainer");
const titleText = document.getElementById("titleText");

let currentIndex = 0;
let autoplayTimer;
const AUTOPLAY_DELAY = 6000;

const pad = (n) => String(n).padStart(2, "0");
totalNumEl.textContent = pad(total);

// Создать точки
slides.forEach((_, i) => {
  const dot = document.createElement("button");
  dot.dataset.index = i;
  if (i === 0) dot.classList.add("active");
  dot.addEventListener("click", () => goTo(i));
  dotsContainer.appendChild(dot);
});
const dots = dotsContainer.querySelectorAll("button");

function updateSlide() {
  slides.forEach((slide, i) => {
    slide.classList.toggle("active", i === currentIndex);
  });

  let displayTitle = slideData[currentIndex].title_ru; // по умолчанию русский
  if (isEng) displayTitle = slideData[currentIndex].title_en;
  if (isUzb) displayTitle = slideData[currentIndex].title_uz;

  titleText.innerHTML = displayTitle;
  currentNumEl.textContent = pad(currentIndex + 1);

  dots.forEach((dot, i) => {
    dot.classList.remove("active");
    if (i === currentIndex) {
      void dot.offsetWidth;
      dot.classList.add("active");
    }
  });
}

function goTo(index) {
  currentIndex = (index + total) % total;
  updateSlide();
  resetAutoplay();
}
function next() {
  goTo(currentIndex + 1);
}
function prev() {
  goTo(currentIndex - 1);
}

function resetAutoplay() {
  clearInterval(autoplayTimer);
  autoplayTimer = setInterval(next, AUTOPLAY_DELAY);
}

document.getElementById("nextBtn").addEventListener("click", next);
document.getElementById("prevBtn").addEventListener("click", prev);

// Клавиатура
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") next();
  if (e.key === "ArrowLeft") prev();
});

// Свайпы
let touchStartX = 0;
document.getElementById("slider").addEventListener("touchstart", (e) => {
  touchStartX = e.touches[0].clientX;
});
document.getElementById("slider").addEventListener("touchend", (e) => {
  const diff = touchStartX - e.changedTouches[0].clientX;
  if (Math.abs(diff) > 50) {
    if (diff > 0) next();
    else prev();
  }
});

// Старт
updateSlide();
resetAutoplay();
/* ============================================
     ФИЛЬТР ОТЗЫВОВ
  ============================================ */
const filterBtns = document.querySelectorAll(".filter-btn");
const reviewCards = document.querySelectorAll(".review-card");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    // Активная кнопка
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.textContent.trim();

    reviewCards.forEach((card) => {
      const tag = card.querySelector(".review-tag").textContent.trim();

      if (filter === "Все" || filter === tag) {
        card.style.display = "flex";
        // Плавное появление
        card.style.opacity = "0";
        card.style.transform = "translateY(10px)";
        setTimeout(() => {
          card.style.transition = "opacity 0.4s ease, transform 0.4s ease";
          card.style.opacity = "1";
          card.style.transform = "translateY(0)";
        }, 20);
      } else {
        card.style.display = "none";
      }
    });
  });
});

/* ============================================
     АККОРДЕОН — ПЛАВНОЕ РАСКРЫТИЕ
  ============================================ */
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
  const question = item.querySelector(".faq-question");
  const answer = item.querySelector(".faq-answer");

  question.addEventListener("click", () => {
    const isOpen = item.classList.contains("active");

    // Закрыть все открытые (если хотите, чтобы открывался только один)
    faqItems.forEach((otherItem) => {
      if (otherItem !== item) {
        otherItem.classList.remove("active");
        otherItem.querySelector(".faq-answer").style.maxHeight = null;
      }
    });

    // Переключить текущий
    if (isOpen) {
      item.classList.remove("active");
      answer.style.maxHeight = null;
    } else {
      item.classList.add("active");
      answer.style.maxHeight = answer.scrollHeight + "px";
    }
  });
});

/* ============================================
     CTA-FORM
  ============================================ */
document.querySelector(".cta-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const phone = document.querySelector(".cta-input").value;
  alert(
    `Заявка отправлена!\nНомер: ${phone}\nМы свяжемся с вами в течение 15 минут.`
  );
});

/* =====================================
   BUKHARA PULSE — COMMENTS API
===================================== */

const API_URL = "https://comments-api.farxod-xabibov.workers.dev/"; 
const CURRENT_ARTICLE_SLUG = "test";

let replyingToId = null;
let selectedRating = 5; // По умолчанию 5 звезд

// ==========================================
// 1. ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ
// ==========================================

// Получение аватарки (Gravatar по email или буква)
function getAvatarHTML(email, name, size = 40) {
  if (email) {
    const cleanEmail = email.trim().toLowerCase();
    const gravatarUrl = `https://www.gravatar.com/avatar/${encodeURIComponent(cleanEmail)}?d=mp&s=${size}`;
    
    return `<img src="${gravatarUrl}" style="width:${size}px; height:${size}px; border-radius:50%; object-fit:cover; flex-shrink:0;" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
            <div class="avatar" style="display:none; width:${size}px; height:${size}px; font-size:${size/2}px; flex-shrink:0;">${(name || "?").charAt(0).toUpperCase()}</div>`;
  }
  return `<div class="avatar" style="width:${size}px; height:${size}px; font-size:${size/2}px; flex-shrink:0;">${(name || "?").charAt(0).toUpperCase()}</div>`;
}

// Форматирование даты
function formatDate(dateStr) {
  const date = new Date(dateStr);
  return date.toLocaleString('ru-RU', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
}

// Отрисовка звездочек
function renderStars(rating) {
  let stars = '';
  for (let i = 0; i < 5; i++) {
    stars += i < rating ? '★' : '☆';
  }
  return `<span class="stars">${stars}</span>`;
}

// Безопасная обработка ссылок
function linkify(text) {
  const urlRegex = /(https?:\/\/[^\s]+)/g;
  return text.replace(urlRegex, (url) => `<a href="${url}" target="_blank" rel="nofollow noopener" style="color: #9e6b32; text-decoration: underline;">${url}</a>`);
}

// ==========================================
// 2. ЗАГРУЗКА И ОТРИСОВКА
// ==========================================

async function loadComments() {
  const list = document.getElementById("comments-list");
  const topList = document.getElementById("top-reviews");
  const dotsContainer = document.getElementById("comments-dots");
  
  if (!list || !topList) return;

  list.innerHTML = '<div style="text-align:center; padding:20px; color:#718096; width: 100%;">Загрузка...</div>';
  if (dotsContainer) dotsContainer.innerHTML = '';

  try {
    const response = await fetch(`${API_URL}?slug=${CURRENT_ARTICLE_SLUG}`);
    const comments = await response.json();

    if (!comments || comments.length === 0) {
      list.innerHTML = '<p style="color: #718096; text-align: center; padding: 20px; width: 100%;">Пока нет комментариев. Будьте первым!</p>';
      topList.innerHTML = '<p style="grid-column: span 3; text-align: center; color: #718096;">Нет отзывов</p>';
      return;
    }

    // 1. Отрисовка ТОП-3 (верхняя часть)
    topList.innerHTML = '';
    const topComments = [...comments].reverse().slice(0, 3);
    
    topComments.forEach(c => {
      const avatarHtml = getAvatarHTML(c.author_email, c.author_name, 48);
      const shortText = c.comment_text.length > 90 ? c.comment_text.substring(0, 90) + '...' : c.comment_text;
      
      let countryStr = (c.author_country || "Неизвестно").trim();
      let flag = "🌍";
      let badgeText = "Турист";

      if (countryStr.includes("Узбекистан") || countryStr.includes("Самарканд") || countryStr.includes("Бухара") || countryStr.includes("Ташкент")) {
        flag = "🇺🇿"; badgeText = "Узбекистан";
      } else if (countryStr.includes("Турция")) {
        flag = "🇹🇷"; badgeText = "Зарубежные";
      } else if (countryStr.includes("Россия")) {
        flag = "🇷🇺"; badgeText = "Зарубежные";
      } else if (countryStr.includes("Казахстан")) {
        flag = "🇰🇿"; badgeText = "Зарубежные";
      } else if (countryStr.includes("США")) {
        flag = "🇺🇸"; badgeText = "Зарубежные";
      } else if (countryStr.includes("ОАЭ")) {
        flag = "🇦🇪"; badgeText = "Зарубежные";
      }

      topList.innerHTML += `
        <div class="review-card">
          <div class="stars-row">${renderStars(c.rating || 5)}</div>
          <p class="review-text">«${shortText}»</p>
          <div class="review-footer">
            <div class="user-info">
              ${avatarHtml}
              <div class="user-meta">
                <h4>${c.author_name}</h4>
                <span>${flag} ${countryStr}</span>
              </div>
              <div class="badge">${badgeText}</div>
            </div>
          </div>
        </div>
      `;
    });

    // 2. Отрисовка ДЕРЕВА (нижняя часть)
    list.innerHTML = '';
    let slideIndex = 0;

    function renderComment(comment, isMainSlide = false) {
      const avatarHtml = getAvatarHTML(comment.author_email, comment.author_name, 36);

      let countryStr = (comment.author_country || "Неизвестно").trim();
      let flag = "🌍";
      if (countryStr.includes("Узбекистан") || countryStr.includes("Самарканд")) flag = "🇺🇿";
      else if (countryStr.includes("Турция")) flag = "🇹🇷";
      else if (countryStr.includes("Россия")) flag = "🇷🇺";
      else if (countryStr.includes("Казахстан")) flag = "🇰🇿";
      else if (countryStr.includes("США")) flag = "🇺🇸";
      else if (countryStr.includes("ОАЭ")) flag = "🇦🇪";

      let repliesHTML = '';
      if (comment.replies && comment.replies.length > 0) {
        repliesHTML = `<div class="comment-replies">${comment.replies.map(r => renderComment(r, false)).join('')}</div>`;
      }

      const safeName = comment.author_name.replace(/'/g, "\\'");
      const slideClass = isMainSlide ? 'main-slide' : '';

      return `
        <div class="comment-item ${slideClass}">
          ${avatarHtml}
          <div class="comment-body">
            <div class="comment-header">
              <div>
                <span class="comment-author">${comment.author_name}</span>
                <span class="comment-country">${flag} ${countryStr}</span>
              </div>
              <span class="comment-date">${formatDate(comment.created_at)}</span>
            </div>
            ${renderStars(comment.rating || 5)}
            <p class="comment-text">${linkify(comment.comment_text)}</p>
            <div class="comment-actions">
              <button class="action-btn" onclick="setReply(${comment.id}, '${safeName}')">↩ Ответить</button>
              <button class="action-btn" id="like-btn-${comment.id}" onclick="likeComment(${comment.id})">
                👍 <span id="like-count-${comment.id}">${comment.likes || 0}</span>
              </button>
            </div>
            ${repliesHTML}
          </div>
        </div>
      `;
    }

    comments.forEach(c => {
      list.insertAdjacentHTML("beforeend", renderComment(c, true));
      
      if (dotsContainer) {
        const dot = document.createElement('span');
        dot.className = `dot ${slideIndex === 0 ? 'active' : ''}`;
        dot.onclick = () => goToSlide(slideIndex);
        dotsContainer.appendChild(dot);
      }
      slideIndex++;
    });

  } catch (error) {
    console.error("Ошибка при загрузке:", error);
    list.innerHTML = '<div style="color: red; text-align: center; width: 100%;">Ошибка при загрузке комментариев.</div>';
  }
}

// ==========================================
// 3. КАРУСЕЛЬ (СЛАЙДЕР)
// ==========================================
let currentCommentSlide = 0;

window.moveCommentsCarousel = function(direction) {
  const track = document.getElementById('comments-list');
  if (!track) return;
  
  const slides = track.querySelectorAll('.main-slide');
  const dots = document.querySelectorAll('#comments-dots .dot');
  
  if (slides.length === 0) return;

  const containerWidth = track.parentElement.offsetWidth;
  const cardWidth = slides[0].offsetWidth + 20; // 20 - gap
  const visibleCards = Math.round(containerWidth / cardWidth);
  const maxSlide = Math.max(0, slides.length - visibleCards);

  currentCommentSlide += direction;
  if (currentCommentSlide < 0) currentCommentSlide = 0;
  if (currentCommentSlide > maxSlide) currentCommentSlide = maxSlide;

  track.style.transform = `translateX(-${currentCommentSlide * cardWidth}px)`;

  dots.forEach((dot, index) => {
    dot.classList.remove('active');
    if (index === currentCommentSlide) dot.classList.add('active');
  });
};

window.goToSlide = function(index) {
  const track = document.getElementById('comments-list');
  const dots = document.querySelectorAll('#comments-dots .dot');
  if (!track) return;

  const slides = track.querySelectorAll('.main-slide');
  if (slides.length === 0) return;
  
  const cardWidth = slides[0].offsetWidth + 20;

  currentCommentSlide = index;
  track.style.transform = `translateX(-${currentCommentSlide * cardWidth}px)`;
  
  dots.forEach((dot, i) => {
    dot.classList.remove('active');
    if (i === currentCommentSlide) dot.classList.add('active');
  });
};

// ==========================================
// 4. ИНТЕРФЕЙС И ВЗАИМОДЕЙСТВИЕ
// ==========================================

function toggleAllComments() {
  const wrapper = document.getElementById('all-comments-wrapper');
  const btn = document.getElementById('toggle-all-btn');
  
  if (!wrapper || !btn) return;

  if (wrapper.classList.contains('open')) {
    wrapper.classList.remove('open');
    btn.textContent = "Все комментарии →";
  } else {
    wrapper.classList.add('open');
    btn.textContent = "Скрыть комментарии ↑";
    setTimeout(() => wrapper.scrollIntoView({ behavior: 'smooth', block: 'start' }), 300);
  }
}

function setReply(id, authorName) {
  replyingToId = id;
  const formTitle = document.getElementById("form-title");
  if (formTitle) {
    formTitle.innerHTML = `Ответ на комментарий от <b>${authorName}</b> <a href="#" onclick="cancelReply(event)" style="font-size:12px; color:red; margin-left:10px;">Отмена</a>`;
  }
  const textarea = document.getElementById("comment-text");
  if (textarea) textarea.focus();
  document.querySelector('.comment-form')?.scrollIntoView({ behavior: "smooth" });
}

function cancelReply(e) {
  if (e) e.preventDefault();
  replyingToId = null;
  const formTitle = document.getElementById("form-title");
  if (formTitle) formTitle.innerText = "Оставить комментарий";
}

async function likeComment(id) {
  try {
    const btn = document.getElementById(`like-btn-${id}`);
    const countSpan = document.getElementById(`like-count-${id}`);
    if (!btn || !countSpan) return;
    
    let currentCount = parseInt(countSpan.textContent);
    countSpan.textContent = currentCount + 1;
    btn.classList.add('liked');

    await fetch(`${API_URL}like`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id })
    });
  } catch (error) {
    console.error("Ошибка при лайке", error);
  }
}

// ==========================================
// 5. ОТПРАВКА ФОРМЫ
// ==========================================

async function postComment() {
  const nameEl = document.getElementById("author-name");
  const emailEl = document.getElementById("author-email");
  const countryEl = document.getElementById("author-country");
  const textEl = document.getElementById("comment-text");
  const btn = document.getElementById("submit-btn");
  const msg = document.getElementById("form-message");

  if (!nameEl || !textEl || !btn || !msg) return;

  const name = nameEl.value.trim();
  const email = emailEl ? emailEl.value.trim() : "";
  const text = textEl.value.trim();

  // Логика выбора страны
  let country = countryEl ? countryEl.value : "";
  if (country === "Другая") {
    const customCountryEl = document.getElementById("custom-country");
    const customCountryVal = customCountryEl ? customCountryEl.value.trim() : "";
    
    if (!customCountryVal) {
      msg.innerHTML = '<span style="color: red;">Пожалуйста, напишите вашу страну или город!</span>';
      return;
    }
    country = customCountryVal;
  }

  if (!name || !text) {
    msg.innerHTML = '<span style="color: red;">Заполните имя и текст комментария!</span>';
    return;
  }

  btn.disabled = true;
  btn.textContent = "Отправка...";
  msg.innerHTML = "";

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        article_slug: CURRENT_ARTICLE_SLUG,
        parent_id: replyingToId,
        author_name: name,
        author_email: email,
        author_country: country,
        comment_text: text,
        rating: selectedRating
      }),
    });

    const data = await response.json();
    console.log("Ответ от сервера:", data); 

    if (response.ok) {
      msg.innerHTML = '<span style="color: green;">Комментарий успешно добавлен!</span>';
      
      // Очистка полей
      textEl.value = "";
      nameEl.value = "";
      if (emailEl) emailEl.value = ""; 
      if (countryEl) countryEl.value = ""; 
      
      const customCountryEl = document.getElementById("custom-country");
      if (customCountryEl) {
        customCountryEl.value = "";
        customCountryEl.style.display = "none";
      }
      
      // Сброс звезд
      selectedRating = 5;
      const stars = document.querySelectorAll('#rating-stars span');
      stars.forEach((star, index) => {
        if (index < selectedRating) star.classList.add('active');
        else star.classList.remove('active');
      });

      const charCurrent = document.getElementById("char-current");
      if (charCurrent) charCurrent.textContent = "0";
      
      cancelReply();
      await loadComments();
      setTimeout(() => (msg.innerHTML = ""), 3000);
      
    } else {
      msg.innerHTML = `<span style="color: red;">Ошибка: ${data.error || "Сервер отклонил запрос"}</span>`;
    }
  } catch (error) {
    msg.innerHTML = `<span style="color: red;">Ошибка сети: ${error.message}</span>`;
    console.error("Ошибка запроса:", error);
  } finally {
    btn.disabled = false;
    btn.textContent = "Отправить комментарий";
  }
}

// ==========================================
// 6. ИНИЦИАЛИЗАЦИЯ
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
  const submitBtn = document.getElementById("submit-btn");
  if (submitBtn) submitBtn.addEventListener("click", postComment);

  const stars = document.querySelectorAll('#rating-stars span');
  if (stars.length > 0) {
    stars.forEach((star, index) => {
      if (index < selectedRating) star.classList.add('active');
    });

    stars.forEach(star => {
      star.addEventListener('click', () => {
        selectedRating = parseInt(star.getAttribute('data-value'));
        stars.forEach(s => s.classList.remove('active'));
        for (let i = 0; i < selectedRating; i++) {
          stars[i].classList.add('active');
        }
      });
    });
  }

  const textarea = document.getElementById("comment-text");
  const charCurrent = document.getElementById("char-current");
  if (textarea && charCurrent) {
    textarea.addEventListener("input", () => {
      charCurrent.textContent = textarea.value.length;
    });
  }

  loadComments();
});

// Показ/скрытие поля для ручного ввода страны
window.toggleCustomCountry = function() {
  const select = document.getElementById('author-country');
  const customInput = document.getElementById('custom-country');
  
  if (select.value === 'Другая') {
    customInput.style.display = 'block';
    customInput.focus();
  } else {
    customInput.style.display = 'none';
    customInput.value = '';
  }
};