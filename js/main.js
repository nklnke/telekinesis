/* Институт Гиперсверхсознания — интерактив лендинга */
(function () {
  'use strict';

  /* ---------- мобильное меню ---------- */
  var toggle = document.getElementById('nav-toggle');
  var nav = document.getElementById('nav');

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ---------- тень шапки ---------- */
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-stuck', window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- появление блоков ---------- */
  var revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealItems.forEach(function (el) { io.observe(el); });
  } else {
    revealItems.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- признаки телепатии ---------- */
  var signsBlock = document.getElementById('signs');
  var signsResult = document.getElementById('signs-result');
  var signsMessages = [
    'Отмечено 0 из 6. Либо вы очень честны, либо уже научились скрывать способности. Второе мы уважаем.',
    'Отмечен 1 из 6 — это начало. С такого начинают почти все великие (по нашим данным).',
    'Отмечено 2 из 6. Интуиция уже работает, осталось оформить её документально.',
    'Отмечено 3 из 6. У вас явный потенциал: осталось направить его в нужную сторону. Например, в наш курс.',
    'Отмечено 4 из 6. Мы бы не стали с вами спорить — на всякий случай.',
    'Отмечено 5 из 6! Вам нужен не курс, а кафедра. Приходите, обсудим вашу ставку.',
    'Все 6 из 6. Поздравляем: вы либо телепат, либо просто очень внимательный человек. И то и другое берём.'
  ];

  if (signsBlock && signsResult) {
    signsBlock.addEventListener('change', function () {
      var boxes = signsBlock.querySelectorAll('input[type="checkbox"]');
      var checked = 0;
      boxes.forEach(function (box) { if (box.checked) checked += 1; });
      signsResult.textContent = signsMessages[checked] || signsMessages[signsMessages.length - 1];
    });
  }

  /* ---------- карты Зенера ---------- */
  var game = document.getElementById('zener');
  if (game) {
    var TOTAL = 10;
    var NAMES = ['Круг', 'Крест', 'Волны', 'Квадрат', 'Звезда'];
    var back = document.getElementById('z-back');
    var front = document.getElementById('z-front');
    var frontImg = document.getElementById('z-front-img');
    var msg = document.getElementById('z-msg');
    var nextBtn = document.getElementById('z-next');
    var restartBtn = document.getElementById('z-restart');
    var roundOut = document.getElementById('z-round');
    var scoreOut = document.getElementById('z-score');
    var symbolButtons = Array.prototype.slice.call(game.querySelectorAll('.sym'));

    var round, score, answer, locked, finished;

    function setMessage(text, mood) {
      msg.textContent = text;
      msg.classList.remove('is-good', 'is-bad');
      if (mood) msg.classList.add(mood);
    }

    function clearCardMarks() {
      symbolButtons.forEach(function (btn) {
        btn.classList.remove('is-picked', 'is-answer', 'is-wrong');
        btn.disabled = false;
      });
      front.hidden = true;
      front.classList.remove('is-revealed');
      back.classList.remove('is-out');
    }

    function startRound() {
      locked = false;
      answer = Math.floor(Math.random() * 5);
      clearCardMarks();
      roundOut.textContent = String(round);
      setMessage('Сконцентрируйтесь. Какая карта лежит рубашкой вверх?');
      nextBtn.hidden = true;
      nextBtn.textContent = 'Следующая карта →';
    }

    function restart() {
      round = 1;
      score = 0;
      finished = false;
      scoreOut.textContent = '0';
      restartBtn.hidden = true;
      nextBtn.hidden = true;
      startRound();
    }

    function pick(index) {
      if (locked || finished) return;
      locked = true;

      var correct = index === answer;
      if (correct) score += 1;
      scoreOut.textContent = String(score);

      symbolButtons.forEach(function (btn) {
        btn.disabled = true;
        var i = Number(btn.dataset.sym);
        if (i === index) btn.classList.add(correct ? 'is-picked' : 'is-wrong');
        if (i === answer) btn.classList.add('is-answer');
      });

      back.classList.add('is-out');
      frontImg.src = 'assets/zener-' + (answer + 1) + '.png';
      frontImg.alt = 'Карта: ' + NAMES[answer];
      front.hidden = false;
      front.classList.add('is-revealed');

      setMessage(
        correct
          ? 'Верно: ' + NAMES[answer] + '. Канал открыт, статистика довольна.'
          : 'Была карта «' + NAMES[answer] + '». Не страшно — телепаты тоже иногда ошибаются (по нашим данным).',
        correct ? 'is-good' : 'is-bad'
      );

      if (round >= TOTAL) finish();
      else {
        nextBtn.hidden = false;
        nextBtn.focus({ preventScroll: true });
      }
    }

    function finish() {
      finished = true;
      var verdict;
      if (score <= 1) verdict = 'Ниже статистики. Это нормально: у вас есть куда расти и мы знаем куда.';
      else if (score <= 3) verdict = 'Средний результат. Именно с этого мы начинаем первый модуль.';
      else if (score <= 5) verdict = 'Выше среднего. Второй модуль можно считать пройденным мысленно.';
      else if (score <= 7) verdict = 'Серьёзный результат. Мы хотели бы познакомиться с вами — мысленно уже познакомились.';
      else verdict = 'Скорее всего, вы подглядывали. Но нам такие и нужны: скидка 10% и должность куратора.';

      setMessage('Итог: ' + score + ' из ' + TOTAL + '. ' + verdict, score >= 4 ? 'is-good' : '');
      nextBtn.hidden = true;
      restartBtn.hidden = false;
      restartBtn.focus({ preventScroll: true });
    }

    symbolButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        pick(Number(btn.dataset.sym));
      });
    });

    nextBtn.addEventListener('click', function () {
      if (round >= TOTAL) return;
      round += 1;
      startRound();
    });

    restartBtn.addEventListener('click', restart);

    restart();
  }

  /* ---------- конструктор тарифа ---------- */
  var priceOut = document.getElementById('builder-price');
  var builderCta = document.getElementById('builder-cta');

  if (priceOut && builderCta) {
    var BASE = 1900;
    var skills = Array.prototype.slice.call(document.querySelectorAll('.skill'));

    function format(n) {
      return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    }

    function updatePrice() {
      var total = BASE;
      var chosen = [];
      skills.forEach(function (box) {
        if (box.checked) {
          total += Number(box.value);
          chosen.push(box.dataset.name);
        }
      });
      priceOut.innerHTML = format(total) + ' ₽<span> за поток</span>';
      builderCta.textContent = 'Записаться за ' + format(total) + ' ₽';
      builderCta.dataset.skills = chosen.join(', ');
    }

    skills.forEach(function (box) { box.addEventListener('change', updatePrice); });
    updatePrice();
  }

  /* ---------- форма записи ---------- */
  var form = document.getElementById('signup-form');
  if (form) {
    var status = document.getElementById('form-status');
    var nameInput = document.getElementById('f-name');
    var emailInput = document.getElementById('f-email');
    var consent = document.getElementById('f-consent');

    var markInvalid = function (input, invalid) {
      input.setAttribute('aria-invalid', invalid ? 'true' : 'false');
    };

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var nameOk = nameInput.value.trim().length >= 2;
      var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailInput.value.trim());
      var consentOk = consent.checked;

      markInvalid(nameInput, !nameOk);
      markInvalid(emailInput, !emailOk);

      if (!nameOk || !emailOk || !consentOk) {
        status.style.color = 'var(--danger)';
        status.textContent = !consentOk
          ? 'Без согласия письма из астрала не дойдут — поставьте галочку.'
          : 'Проверьте имя и e-mail: мысленно мы их не восстановим.';
        if (!nameOk) nameInput.focus();
        else if (!emailOk) emailInput.focus();
        return;
      }

      status.style.color = 'var(--cyan)';
      status.textContent = 'Заявка ушла в астрал. ' + nameInput.value.trim().split(' ')[0] +
        ', следите за почтой — мысленно мы уже на связи.';
      form.reset();
      [nameInput, emailInput].forEach(function (input) { markInvalid(input, false); });
    });
  }

  /* ---------- движение при прокрутке ---------- */
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* манифест: разбиваем текст на слова, чтобы подсвечивать их по скроллу */
  var manifesto = document.querySelector('[data-manifesto]');
  var manifestoWords = [];
  if (manifesto) {
    var manifestoText = manifesto.textContent.trim();
    manifesto.textContent = '';
    manifestoText.split(/\s+/).forEach(function (word) {
      var span = document.createElement('span');
      span.className = 'w';
      span.textContent = word;
      manifesto.appendChild(span);
      manifesto.appendChild(document.createTextNode(' '));
      manifestoWords.push(span);
    });
  }

  var modulesList = document.querySelector('.modules');
  var paperCards = document.querySelectorAll('.paper-figure, .paper-card');
  var heroDisc = document.querySelector('.disc');

  // каскад: карточки в группе появляются по очереди, а не разом
  Array.prototype.forEach.call(document.querySelectorAll('.stagger'), function (group) {
    Array.prototype.forEach.call(group.children, function (child, i) {
      if (child.classList.contains('reveal')) {
        child.style.setProperty('--d', Math.min(i, 6) * 90 + 'ms');
      }
    });
  });

  var scrollBar = document.getElementById('scroll-bar');
  var parallaxItems = [];

  function measureParallax() {
    parallaxItems = Array.prototype.map.call(document.querySelectorAll('[data-parallax]'), function (el) {
      var top = 0;
      var node = el;
      while (node) {
        top += node.offsetTop || 0;
        node = node.offsetParent;
      }
      return {
        el: el,
        center: top + el.offsetHeight / 2,
        speed: parseFloat(el.dataset.parallax) || 0
      };
    });
  }

  function paintScroll() {
    var vh = window.innerHeight;
    var y = window.scrollY || window.pageYOffset || 0;
    var max = document.documentElement.scrollHeight - vh;

    if (scrollBar) {
      scrollBar.style.width = (max > 0 ? Math.min(1, Math.max(0, y / max)) : 0) * 100 + '%';
    }
    if (reduceMotion) return;

    parallaxItems.forEach(function (item) {
      var offset = (item.center - y - vh / 2) / vh;
      item.el.style.setProperty('--py', (-offset * item.speed * 100).toFixed(1) + 'px');
    });

    // слова манифеста загораются по мере прохождения секции
    if (manifestoWords.length) {
      var mrect = manifesto.getBoundingClientRect();
      var mp = (vh * 0.78 - mrect.top) / Math.max(1, mrect.height * 0.85);
      mp = Math.max(0, Math.min(1, mp));
      var lit = mp * (manifestoWords.length + 3);
      manifestoWords.forEach(function (w, i) {
        var k = Math.max(0, Math.min(1, lit - i));
        w.style.opacity = (0.14 + 0.86 * k).toFixed(3);
      });
    }

    // линия программы растёт вместе со скроллом
    if (modulesList) {
      var lrect = modulesList.getBoundingClientRect();
      var lp = (vh * 0.8 - lrect.top) / (lrect.height + vh * 0.15);
      modulesList.style.setProperty('--line', Math.max(0, Math.min(1, lp)).toFixed(3));
    }

    // гравюры проявляются маской снизу вверх
    Array.prototype.forEach.call(paperCards, function (card) {
      var r = card.getBoundingClientRect();
      var u = (r.top - vh * 0.15) / (r.height + vh * 0.25);
      card.style.setProperty('--u', Math.max(0, Math.min(1, u)).toFixed(3));
    });

    // диск в герое медленно поворачивается
    if (heroDisc) heroDisc.style.setProperty('--spin', Math.min(y * 0.02, 9).toFixed(2));
  }

  var frameQueued = false;
  function queuePaint() {
    if (frameQueued) return;
    frameQueued = true;
    requestAnimationFrame(function () {
      frameQueued = false;
      paintScroll();
    });
  }

  measureParallax();
  paintScroll();
  window.addEventListener('scroll', queuePaint, { passive: true });
  window.addEventListener('resize', function () { measureParallax(); queuePaint(); });
  window.addEventListener('load', function () { measureParallax(); queuePaint(); });

  /* ---------- счётчики в герое ---------- */
  function runCounter(el) {
    var target = parseFloat(el.dataset.count) || 0;
    var suffix = el.dataset.suffix || '';
    var finish = function () { el.textContent = target.toLocaleString('ru-RU') + suffix; };

    if (reduceMotion) { finish(); return; }

    var duration = 1300;
    var start = null;
    var frame = function (ts) {
      if (start === null) start = ts;
      var p = Math.min(1, (ts - start) / duration);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased).toLocaleString('ru-RU') + suffix;
      if (p < 1) requestAnimationFrame(frame);
      else finish();
    };
    requestAnimationFrame(frame);
  }

  var counters = document.querySelectorAll('[data-count]');
  if (counters.length) {
    if ('IntersectionObserver' in window) {
      var counterObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            runCounter(entry.target);
            counterObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.6 });
      Array.prototype.forEach.call(counters, function (el) { counterObserver.observe(el); });
    } else {
      Array.prototype.forEach.call(counters, runCounter);
    }
  }

  /* ---------- счётчик до конца набора ---------- */
  var timer = document.getElementById('countdown-timer');
  if (timer) {
    var WEEK = 7 * 24 * 60 * 60 * 1000;
    var deadline = new Date(timer.dataset.deadline).getTime();
    // пародийный дедлайн: если дата прошла, переносим её на ту же неделю вперёд
    while (deadline < Date.now()) deadline += WEEK;

    var cdDays = document.getElementById('cd-days');
    var cdHours = document.getElementById('cd-hours');
    var cdMinutes = document.getElementById('cd-minutes');
    var cdSeconds = document.getElementById('cd-seconds');
    var pad = function (n) { return n < 10 ? '0' + n : String(n); };

    var renderTimer = function () {
      var total = Math.max(0, Math.floor((deadline - Date.now()) / 1000));
      cdDays.textContent = pad(Math.floor(total / 86400));
      cdHours.textContent = pad(Math.floor((total % 86400) / 3600));
      cdMinutes.textContent = pad(Math.floor((total % 3600) / 60));
      cdSeconds.textContent = pad(total % 60);
    };

    renderTimer();
    setInterval(renderTimer, 1000);
  }

  /* ---------- уведомления о новых записях ---------- */
  var toastBox = document.getElementById('toasts');
  if (toastBox) {
    var people = [
      ['Ксения', 'записалась'], ['Григорий', 'записался'], ['Марьяна', 'записалась'],
      ['Тимур', 'записался'], ['Ольга', 'записалась'], ['Вениамин', 'записался'],
      ['Дарья', 'записалась'], ['Прохор', 'записался'], ['Алиса', 'записалась'],
      ['Феликс', 'записался'], ['Нонна', 'записалась'], ['Аноним', 'записался']
    ];
    var cities = ['Москвы', 'Казани', 'Омска', 'Перми', 'Сочи', 'Твери', 'Иркутска', 'Саратова', 'Мурманска', 'Таллина'];
    var skills = ['«Телепатию»', '«Телекинез»', '«Ясновидение»', '«Ауру защиты»', '«Призрачный опыт»', '«Предвидение»'];
    var pick = function (arr) { return arr[Math.floor(Math.random() * arr.length)]; };
    var openToasts = 0;
    var formOnScreen = false;

    // не перекрываем форму записи на телефонах
    var signupSection = document.getElementById('signup');
    if (signupSection && 'IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) { formOnScreen = entry.isIntersecting; });
      }, { threshold: 0.2 }).observe(signupSection);
    }

    var removeToast = function (node) {
      if (!node.parentNode || node.classList.contains('is-out')) return;
      node.classList.add('is-out');
      openToasts -= 1;
      setTimeout(function () {
        if (node.parentNode) node.parentNode.removeChild(node);
      }, 400);
    };

    var showToast = function () {
      if (document.hidden || formOnScreen || openToasts >= 2) return;
      var person = pick(people);

      var node = document.createElement('div');
      node.className = 'toast';
      node.setAttribute('role', 'note');
      node.innerHTML =
        '<span class="toast-avatar" aria-hidden="true">' + person[0].charAt(0) + '</span>' +
        '<div><b>' + person[0] + ' из ' + pick(cities) + '</b>' +
        '<p>' + person[1] + ' на ' + pick(skills) + '</p>' +
        '<small>' + (1 + Math.floor(Math.random() * 9)) + ' мин назад · мысленно уже на связи</small></div>' +
        '<button class="toast-close" type="button" aria-label="Скрыть уведомление">×</button>';

      node.querySelector('.toast-close').addEventListener('click', function () { removeToast(node); });
      toastBox.appendChild(node);
      openToasts += 1;
      setTimeout(function () { removeToast(node); }, 8000);
    };

    setTimeout(showToast, 6500);
    (function schedule() {
      setTimeout(function () {
        showToast();
        schedule();
      }, 14000 + Math.random() * 9000);
    })();
  }
})();
