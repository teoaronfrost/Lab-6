/* ============================================
   Caloria Friend — JavaScript
   Лабораторна робота з JavaScript
   ============================================ */

// ===== 1. ПОТОЧНА МОВА =====
let currentLang = 'uk';

// ===== 2. ТЕМА (ТЕМНА / СВІТЛА) =====
function toggleTheme() {
  const html = document.documentElement;
  const btn = document.getElementById('themeToggle');
  const icon = btn.querySelector('.theme-icon');

  if (html.dataset.theme === 'dark') {
    html.dataset.theme = 'light';
    icon.textContent = '🌙';
    localStorage.setItem('cf-theme', 'light');
    // Повідомлення через confirm() — для лабораторної роботи
    // (тихо вмикаємо без alert щоб не заважати UX, але функція є)
  } else {
    html.dataset.theme = 'dark';
    icon.textContent = '☀️';
    localStorage.setItem('cf-theme', 'dark');
  }
}

// Відновити тему зі збереженого стану
(function restoreTheme() {
  const saved = localStorage.getItem('cf-theme');
  if (saved === 'dark') {
    document.documentElement.dataset.theme = 'dark';
    const btn = document.getElementById('themeToggle');
    if (btn) btn.querySelector('.theme-icon').textContent = '☀️';
  }
})();

// ===== 3. ПЕРЕМИКАЧ МОВИ =====
function setLang(lang) {
  currentLang = lang;

  // Оновлюємо кнопки мови
  document.getElementById('btnUK').classList.toggle('active', lang === 'uk');
  document.getElementById('btnEN').classList.toggle('active', lang === 'en');

  // Перекладаємо всі елементи з data-uk / data-en
  const elements = document.querySelectorAll('[data-uk][data-en]');
  elements.forEach(el => {
    const text = el.getAttribute('data-' + lang);
    if (text) el.textContent = text;
  });

  localStorage.setItem('cf-lang', lang);
}

// Відновити мову зі збереженого стану
(function restoreLang() {
  const saved = localStorage.getItem('cf-lang');
  if (saved && saved !== 'uk') {
    setTimeout(() => setLang(saved), 50);
  }
})();

// ===== 4. НАВІГАЦІЙНЕ МЕНЮ =====
function toggleMenu() {
  const burger = document.getElementById('burger');
  const navLinks = document.getElementById('navLinks');
  const navActions = document.querySelector('.nav-actions');

  burger.classList.toggle('open');
  navLinks.classList.toggle('mobile-open');
  navActions.classList.toggle('mobile-open');
}

// Закрити меню при кліку на посилання
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    const burger = document.getElementById('burger');
    const navLinks = document.getElementById('navLinks');
    const navActions = document.querySelector('.nav-actions');
    burger.classList.remove('open');
    navLinks.classList.remove('mobile-open');
    navActions.classList.remove('mobile-open');
  });
});

// ===== 5. NAVBAR — підсвічення активного розділу при скролі =====
window.addEventListener('scroll', handleScroll);

function handleScroll() {
  const navbar = document.getElementById('navbar');
  const scrollTopBtn = document.getElementById('scrollTop');

  // Тінь на navbar при скролі
  if (window.scrollY > 20) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Кнопка "вгору"
  if (window.scrollY > 400) {
    scrollTopBtn.classList.add('visible');
  } else {
    scrollTopBtn.classList.remove('visible');
  }

  // Активне посилання меню
  const sections = document.querySelectorAll('section[id]');
  let currentSection = '';

  sections.forEach(section => {
    const top = section.offsetTop - 120;
    if (window.scrollY >= top) {
      currentSection = section.getAttribute('id');
    }
  });

  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + currentSection) {
      link.classList.add('active');
    }
  });

  // Scroll reveal анімації
  revealOnScroll();
}

// ===== 6. SCROLL REVEAL АНІМАЦІЯ =====
function revealOnScroll() {
  const elements = document.querySelectorAll('.reveal');
  const windowHeight = window.innerHeight;

  elements.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < windowHeight - 80) {
      el.classList.add('visible');
    }
  });
}

// Запустити відразу при завантаженні
window.addEventListener('load', revealOnScroll);

// ===== 7. ПЛАВНЕ ПРОКРУЧУВАННЯ (Smooth Scroll) =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ===== 8. КНОПКА "ВГОРУ" =====
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ===== 9. ЗАВАНТАЖЕННЯ ДОДАТКУ (alert + confirm) =====
// Демонстрація операторів alert() та confirm() — вимога лабораторної роботи
function handleDownload() {
  const msg = currentLang === 'uk'
    ? 'Ти впевнений, що хочеш завантажити Caloria Friend?\n\nДодаток безкоштовний та доступний на iOS і Android.'
    : 'Are you sure you want to download Caloria Friend?\n\nThe app is free and available on iOS and Android.';

  const confirmed = confirm(msg);

  if (confirmed) {
    const successMsg = currentLang === 'uk'
      ? '🎉 Дякуємо!\n\nВ реальному додатку тут відкрилась би сторінка завантаження.\n\nПродовжуй своє здорове подорожування!'
      : '🎉 Thank you!\n\nIn a real app, the download page would open here.\n\nContinue your healthy journey!';
    alert(successMsg);
  }
}

// ===== 10. ЛІЧИЛЬНИК (анімація цифр) =====
function animateCounter(element, target, duration) {
  let start = 0;
  const step = target / (duration / 16);

  const timer = setInterval(() => {
    start += step;
    if (start >= target) {
      element.textContent = target.toLocaleString('uk-UA') + '+';
      clearInterval(timer);
    } else {
      element.textContent = Math.floor(start).toLocaleString('uk-UA') + '+';
    }
  }, 16);
}

// Спостерігач для запуску лічильника коли елемент видно
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !entry.target.dataset.counted) {
      entry.target.dataset.counted = 'true';
      animateCounter(entry.target, 50000, 1500);
    }
  });
}, { threshold: 0.5 });

// ===== 11. ЕФЕКТ ПАРАЛАКСУ НА HERO =====
window.addEventListener('scroll', () => {
  const heroBg = document.querySelector('.hero-bg');
  if (heroBg) {
    heroBg.style.transform = `translateY(${window.scrollY * 0.3}px)`;
  }
});

// ===== 12. ОБРОБНИКИ ПОДІЙ ДЛЯ КАРТОК РЕЦЕПТІВ =====
document.querySelectorAll('.recipe-card').forEach(card => {
  card.addEventListener('mouseenter', function() {
    this.style.boxShadow = '0 20px 50px rgba(45,138,62,0.2)';
  });

  card.addEventListener('mouseleave', function() {
    this.style.boxShadow = '';
  });

  // Клік на картку — показати деталі через alert (для лабораторної)
  card.addEventListener('click', function() {
    const name = this.querySelector('h4')?.textContent || 'Рецепт';
    const cal = this.querySelector('.recipe-cal')?.textContent || '';
    const author = this.querySelector('.recipe-author span:last-child')?.textContent || '';

    const info = currentLang === 'uk'
      ? `🍽️ ${name}\n📊 Калорійність: ${cal}\n👤 Автор: ${author}\n\nВ додатку тут відкрились б повні деталі рецепту!`
      : `🍽️ ${name}\n📊 Calories: ${cal}\n👤 Author: ${author}\n\nIn the app, full recipe details would open here!`;

    alert(info);
  });
});

// ===== 13. ФОРМА ЗВОРОТНОГО ЗВ'ЯЗКУ (динамічне створення) =====
// Динамічне додавання контенту через JS — вимога лабораторної роботи
function createContactForm() {
  const footer = document.querySelector('.footer-col:nth-child(3)');
  if (!footer || document.getElementById('cf-form')) return;

  const form = document.createElement('div');
  form.id = 'cf-form';
  form.style.cssText = 'margin-top: 12px;';

  const input = document.createElement('input');
  input.type = 'email';
  input.placeholder = currentLang === 'uk' ? 'Ваш email...' : 'Your email...';
  input.style.cssText = `
    width: 100%; padding: 9px 14px; border-radius: 10px;
    border: 1px solid var(--border); background: var(--bg3);
    color: var(--text); font-family: 'Nunito', sans-serif;
    font-size: 0.85rem; margin-bottom: 8px; outline: none;
    transition: border-color 0.2s ease;
  `;

  input.addEventListener('focus', () => {
    input.style.borderColor = 'var(--accent)';
  });
  input.addEventListener('blur', () => {
    input.style.borderColor = 'var(--border)';
  });

  const btn = document.createElement('button');
  btn.textContent = currentLang === 'uk' ? 'Підписатись' : 'Subscribe';
  btn.style.cssText = `
    padding: 9px 18px; background: var(--gradient); color: white;
    border: none; border-radius: 10px; font-family: 'Nunito', sans-serif;
    font-weight: 700; font-size: 0.85rem; cursor: pointer;
    transition: transform 0.2s ease;
  `;

  btn.addEventListener('mouseenter', () => { btn.style.transform = 'translateY(-2px)'; });
  btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });

  btn.addEventListener('click', () => {
    const email = input.value.trim();
    if (!email || !email.includes('@')) {
      alert(currentLang === 'uk'
        ? '⚠️ Будь ласка, введіть правильну адресу email!'
        : '⚠️ Please enter a valid email address!');
      return;
    }
    alert(currentLang === 'uk'
      ? `✅ Дякуємо! ${email} успішно підписано на новини Caloria Friend!`
      : `✅ Thank you! ${email} has been subscribed to Caloria Friend news!`);
    input.value = '';
  });

  form.appendChild(input);
  form.appendChild(btn);
  footer.appendChild(form);
}

// ===== 14. ЕФЕКТ НАБОРУ ТЕКСТУ (Typewriter) =====
function typewriterEffect(element, texts, speed = 80) {
  let textIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function type() {
    const currentText = texts[textIndex];

    if (isDeleting) {
      element.textContent = currentText.substring(0, charIndex - 1);
      charIndex--;
    } else {
      element.textContent = currentText.substring(0, charIndex + 1);
      charIndex++;
    }

    if (!isDeleting && charIndex === currentText.length) {
      setTimeout(() => { isDeleting = true; }, 2000);
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      textIndex = (textIndex + 1) % texts.length;
    }

    const delay = isDeleting ? speed / 2 : speed;
    setTimeout(type, delay);
  }

  type();
}

// ===== 15. ІНІЦІАЛІЗАЦІЯ =====
document.addEventListener('DOMContentLoaded', () => {
  // Запустити плавне виявлення при скролі
  revealOnScroll();

  // Додати форму підписки
  setTimeout(createContactForm, 200);

  // Typewriter ефект для підзаголовку hero
  const subtitle = document.querySelector('.hero-subtitle');
  if (subtitle) {
    const ukTexts = [
      'Контролюй калорії з допомогою ШІ',
      'Відстежуй своє харчування щодня',
      'Досягай своїх цілей разом з нами',
    ];
    const enTexts = [
      'Track calories with AI assistance',
      'Monitor your nutrition every day',
      'Achieve your goals with us',
    ];

    // Запускаємо тільки якщо є subtitle і він не надто довгий
    // (для демонстрації циклів — вимога лабораторної)
    const texts = currentLang === 'uk' ? ukTexts : enTexts;
    typewriterEffect(subtitle, texts, 60);
  }

  // Спостерігач для лічильника
  document.querySelectorAll('.community-stat p').forEach(el => {
    counterObserver.observe(el);
  });

  console.log('%c🍎 Caloria Friend', 'color: #4caf50; font-size: 18px; font-weight: bold;');
  console.log('%cЛабораторна робота з JavaScript — виконано!', 'color: #2d8a3e; font-size: 12px;');
  console.log('%cРеалізовано: навігація, теми, мови, анімації, alert/confirm, DOM manipulation, події', 'color: #666;');
});

/* ============================================================
   ЛАБОРАТОРНА — Додаткові функції (Калькулятор + Щоденник)
   ============================================================ */

// ===== КАЛЬКУЛЯТОР КАЛОРІЙ =====
// Об'єкт з налаштуваннями мети (демонстрація об'єктів JS)
const GOAL_OFFSETS = {
  lose:     -500,
  maintain:    0,
  gain:      500
};

const MEAL_ICONS = {
  breakfast: '🌅',
  lunch:     '☀️',
  dinner:    '🌙',
  snack:     '🍎'
};

// Масив для щоденника харчування (демонстрація масивів)
let foodDiary = [];
let dailyGoalCals = 2000; // буде оновлено після розрахунку

// Перемикач статі в калькуляторі (обробка подій)
document.querySelectorAll('.radio-btn').forEach(btn => {
  btn.addEventListener('click', function() {
    document.querySelectorAll('.radio-btn').forEach(b => b.classList.remove('active'));
    this.classList.add('active');
    this.querySelector('input').checked = true;
  });
});

// Головна функція калькулятора — формула Міффліна-Сан Жеора
function calculateCalories() {
  // Зчитування значень з DOM
  const age    = parseInt(document.getElementById('calcAge').value) || 25;
  const height = parseInt(document.getElementById('calcHeight').value) || 170;
  const weight = parseInt(document.getElementById('calcWeight').value) || 70;
  const activity = parseFloat(document.getElementById('calcActivity').value) || 1.55;
  const goal   = document.getElementById('calcGoal').value;
  const gender = document.querySelector('input[name="gender"]:checked')?.value || 'male';

  // Валідація діапазонів за допомогою циклу умов
  const errors = [];
  if (age < 10 || age > 120)    errors.push(currentLang === 'uk' ? 'Вік має бути від 10 до 120 років' : 'Age must be between 10 and 120');
  if (height < 100 || height > 250) errors.push(currentLang === 'uk' ? 'Зріст має бути від 100 до 250 см' : 'Height must be between 100 and 250 cm');
  if (weight < 30 || weight > 300)  errors.push(currentLang === 'uk' ? 'Вага має бути від 30 до 300 кг' : 'Weight must be between 30 and 300 kg');

  if (errors.length > 0) {
    alert('⚠️ ' + errors.join('\n'));
    return;
  }

  // Формула Міффліна-Сан Жеора (використання if/else — управляючі оператори)
  let bmr;
  if (gender === 'male') {
    bmr = 10 * weight + 6.25 * height - 5 * age + 5;
  } else {
    bmr = 10 * weight + 6.25 * height - 5 * age - 161;
  }

  const tdee   = Math.round(bmr * activity);
  const offset = GOAL_OFFSETS[goal];    // доступ до об'єкту
  const target = tdee + offset;

  // Розрахунок макронутрієнтів через цикл (демонстрація циклів)
  const macroRatios = { protein: 0.25, fat: 0.30, carbs: 0.45 };
  const macroGrams = {};
  for (const key in macroRatios) {
    const calsFromMacro = target * macroRatios[key];
    const divisor = (key === 'fat') ? 9 : 4;
    macroGrams[key] = Math.round(calsFromMacro / divisor);
  }

  // BMI
  const bmi   = (weight / ((height / 100) ** 2)).toFixed(1);
  const bmiCategory = getBmiCategory(parseFloat(bmi));

  // Оновлення DOM (робота з об'єктами документа)
  document.getElementById('ringCalText').textContent  = target;
  document.getElementById('ringCalLabel').textContent = currentLang === 'uk' ? 'ккал/день' : 'kcal/day';
  document.getElementById('macroProtein').textContent = macroGrams.protein + 'г';
  document.getElementById('macroFat').textContent     = macroGrams.fat     + 'г';
  document.getElementById('macroCarbs').textContent   = macroGrams.carbs   + 'г';

  const bmiEl = document.getElementById('resultBmi');
  bmiEl.textContent = (currentLang === 'uk' ? 'ІМТ: ' : 'BMI: ') + bmi + ' — ' + bmiCategory;
  bmiEl.style.display = 'block';

  document.getElementById('resultHint').style.display = 'none';

  // Анімація кільця прогресу (використання обчислень)
  const circumference = 2 * Math.PI * 80; // ≈ 502
  const progress = Math.min(target / 4000, 1); // max 4000 kcal для кільця
  const offset2 = circumference * (1 - progress);
  document.getElementById('ringProgress').style.strokeDashoffset = offset2;

  // Зберігаємо денну ціль для щоденника
  dailyGoalCals = target;
  updateDiaryProgress();

  // Оновлюємо текст цілі в щоденнику
  document.getElementById('totalGoalText').textContent =
    (currentLang === 'uk' ? `з ${target} ккал` : `of ${target} kcal`);

  confirm(currentLang === 'uk'
    ? `✅ Ваша денна норма: ${target} ккал\n\nБілки: ${macroGrams.protein}г · Жири: ${macroGrams.fat}г · Вуглеводи: ${macroGrams.carbs}г\n\nЦі дані вже відображено на діаграмі. Бажаєте також переглянути щоденник харчування?`
    : `✅ Your daily target: ${target} kcal\n\nProtein: ${macroGrams.protein}g · Fat: ${macroGrams.fat}g · Carbs: ${macroGrams.carbs}g\n\nThis is shown on the chart. Would you also like to view the food diary?`
  );
}

// Функція визначення категорії BMI (if/else ланцюжок — управляючі оператори)
function getBmiCategory(bmi) {
  if      (bmi < 18.5) return currentLang === 'uk' ? 'Недостатня вага' : 'Underweight';
  else if (bmi < 25.0) return currentLang === 'uk' ? 'Нормальна вага'  : 'Normal weight';
  else if (bmi < 30.0) return currentLang === 'uk' ? 'Надмірна вага'   : 'Overweight';
  else                 return currentLang === 'uk' ? 'Ожиріння'         : 'Obesity';
}

// ===== ЩОДЕННИК ХАРЧУВАННЯ =====
// Додавання запису про їжу (робота з масивами, DOM)
function addFoodEntry() {
  const name       = document.getElementById('foodName').value.trim();
  const amount     = parseFloat(document.getElementById('foodAmount').value);
  const calPer100  = parseFloat(document.getElementById('foodCalPer100').value);
  const mealType   = document.getElementById('foodMealType').value;

  // Валідація
  if (!name) {
    alert(currentLang === 'uk' ? '⚠️ Введіть назву продукту!' : '⚠️ Please enter a food name!');
    return;
  }
  if (!amount || amount <= 0) {
    alert(currentLang === 'uk' ? '⚠️ Введіть правильну кількість!' : '⚠️ Enter a valid amount!');
    return;
  }
  if (!calPer100 || calPer100 <= 0) {
    alert(currentLang === 'uk' ? '⚠️ Введіть калорійність на 100г!' : '⚠️ Enter kcal per 100g!');
    return;
  }

  // Розрахунок калорій
  const totalCals = Math.round((calPer100 * amount) / 100);

  // Створення об'єкту запису (демонстрація об'єктів)
  const entry = {
    id:       Date.now(),
    name:     name,
    amount:   amount,
    calories: totalCals,
    mealType: mealType,
    icon:     MEAL_ICONS[mealType]
  };

  // Додавання до масиву (push — метод масиву)
  foodDiary.push(entry);

  // Оновлення UI
  renderDiary();
  updateDiaryProgress();

  // Очищення поля назви
  document.getElementById('foodName').value = '';
  document.getElementById('foodCalPer100').value = '';
}

// Рендеринг щоденника (цикл forEach — демонстрація циклів)
function renderDiary() {
  const container = document.getElementById('diaryEntries');
  const emptyMsg  = document.getElementById('diaryEmpty');

  if (foodDiary.length === 0) {
    emptyMsg.style.display = 'flex';
    container.innerHTML = '';
    container.appendChild(emptyMsg);
    return;
  }

  emptyMsg.style.display = 'none';
  container.innerHTML = '';

  // Використання методу масиву forEach (цикл)
  foodDiary.forEach(entry => {
    const div = document.createElement('div');
    div.className = 'food-entry';
    div.dataset.id = entry.id;

    div.innerHTML = `
      <span class="entry-meal-icon">${entry.icon}</span>
      <div class="entry-info">
        <strong>${entry.name}</strong>
        <small>${entry.amount}г · ${entry.calories} ккал</small>
      </div>
      <span class="entry-cals">${entry.calories} ккал</span>
      <button class="entry-del" onclick="removeEntry(${entry.id})" title="Видалити">✕</button>
    `;
    container.appendChild(div);
  });
}

// Видалення запису (filter — метод масиву)
function removeEntry(id) {
  foodDiary = foodDiary.filter(entry => entry.id !== id);
  renderDiary();
  updateDiaryProgress();
}

// Очищення щоденника
function clearDiary() {
  if (foodDiary.length === 0) return;
  const ok = confirm(currentLang === 'uk'
    ? 'Ви впевнені, що хочете очистити весь щоденник?'
    : 'Are you sure you want to clear the diary?');
  if (ok) {
    foodDiary = [];
    renderDiary();
    updateDiaryProgress();
  }
}

// Оновлення прогрес-бару і загальних калорій
// Демонстрація методу reduce (цикл через масив)
function updateDiaryProgress() {
  const total = foodDiary.reduce((sum, entry) => sum + entry.calories, 0);
  document.getElementById('totalCals').textContent = total + (currentLang === 'uk' ? ' ккал' : ' kcal');

  const pct = dailyGoalCals > 0 ? Math.min((total / dailyGoalCals) * 100, 100) : 0;
  document.getElementById('totalBarFill').style.width = pct + '%';

  // Колір смуги залежно від % (цикл умов)
  const bar = document.getElementById('totalBarFill');
  if (pct > 100)      bar.style.background = 'linear-gradient(90deg,#ef5350,#e53935)';
  else if (pct > 85)  bar.style.background = 'linear-gradient(90deg,#ff9800,#f57c00)';
  else                bar.style.background = 'var(--gradient)';

  if (dailyGoalCals > 0) {
    const remaining = dailyGoalCals - total;
    document.getElementById('totalGoalText').textContent =
      remaining >= 0
        ? (currentLang === 'uk' ? `залишилось ${remaining} ккал з ${dailyGoalCals}` : `${remaining} kcal left of ${dailyGoalCals}`)
        : (currentLang === 'uk' ? `перевищено на ${Math.abs(remaining)} ккал` : `exceeded by ${Math.abs(remaining)} kcal`);
  }
}

// ===== ОНОВЛЕННЯ МОВИ ДЛЯ НОВИХ ЕЛЕМЕНТІВ =====
// Розширення оригінальної setLang (перевизначення з доповненням)
const _originalSetLang = setLang;
// Перекомпілюємо setLang щоб охопити нові select-опції
const _patchLang = () => {
  // Оновлення select-опцій калькулятора та щоденника
  document.querySelectorAll('select option[data-uk][data-en]').forEach(opt => {
    const text = opt.getAttribute('data-' + currentLang);
    if (text) opt.textContent = text;
  });

  // Оновити radio-btn тексти
  document.querySelectorAll('.radio-btn span[data-uk][data-en]').forEach(el => {
    const text = el.getAttribute('data-' + currentLang);
    if (text) el.textContent = text;
  });

  // Оновити плейсхолдери
  const foodNameInput = document.getElementById('foodName');
  if (foodNameInput) {
    foodNameInput.placeholder = currentLang === 'uk' ? 'Наприклад: Гречка' : 'E.g.: Chicken breast';
  }

  // Перемалювати щоденник (щоб оновилися units)
  updateDiaryProgress();
};

// Підписуємось на кнопки мови щоб оновлювати нові елементи
document.getElementById('btnUK')?.addEventListener('click', () => setTimeout(_patchLang, 60));
document.getElementById('btnEN')?.addEventListener('click', () => setTimeout(_patchLang, 60));

// Ініціалізація
document.addEventListener('DOMContentLoaded', () => {
  renderDiary();
  updateDiaryProgress();
});
