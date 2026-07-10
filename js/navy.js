/* =========================================================
   NAVY CORPORATE — interactions.js
   의존성: Swiper 11 (CDN) — HTML에서 먼저 로드할 것.
   각 기능은 해당 요소가 있을 때만 동작 (없으면 조용히 skip).
   ========================================================= */
(function () {
  'use strict';
  var pad = function (n) { return String(n).padStart(2, '0'); };

  /* 1) 스티키 네비 — 스크롤 시 솔리드 배경 */
  var nav = document.querySelector('.nav');
  if (nav) {
    var onScroll = function () { nav.classList.toggle('scrolled', window.scrollY > 40); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* 2) 모바일 메뉴 토글 */
  var toggle = document.querySelector('.nav__toggle');
  var menu = document.querySelector('.nav__menu');
  if (toggle && menu) {
    toggle.addEventListener('click', function () { menu.classList.toggle('open'); });
    menu.addEventListener('click', function (e) { if (e.target.tagName === 'A') menu.classList.remove('open'); });
  }

  /* 분수 페이저 업데이트 헬퍼 */
  function bindPager(swiper, el) {
    if (!el) return;
    var em = el.querySelector('em'), i = el.querySelector('i');
    var update = function () {
      var cur = (swiper.realIndex || 0) + 1;
      var total = swiper.slides ? swiper.slides.length : 0;
      // loop 모드에서 실제 슬라이드 수 보정
      if (swiper.params.loop && swiper.slides) {
        total = swiper.slides.filter(function (s) { return !s.classList.contains('swiper-slide-duplicate'); }).length;
      }
      if (em) em.textContent = pad(cur);
      if (i) i.textContent = pad(total);
    };
    swiper.on('slideChange', update);
    swiper.on('init', update);
    update();
  }

  /* 3) 히어로 슬라이더 (fade) + 타임라인(CSS) + 분수 페이저 */
  var heroEl = document.querySelector('.hero__slider');
  if (heroEl && window.Swiper) {
    var hero = new Swiper(heroEl, {
      effect: 'fade',
      fadeEffect: { crossFade: true },
      loop: true,
      speed: 900,
      autoplay: { delay: 5000, disableOnInteraction: false },
      navigation: { prevEl: '.hero__prev', nextEl: '.hero__next' }
    });
    bindPager(hero, document.querySelector('.hero__pager'));
  }

  /* 4) Business 이미지 카드 슬라이더 */
  var bizEl = document.querySelector('.biz__slider');
  if (bizEl && window.Swiper) {
    var biz = new Swiper(bizEl, {
      slidesPerView: 'auto', spaceBetween: 24, loop: true,
      observer: true, observeParents: true,
      navigation: { prevEl: '.biz-prev', nextEl: '.biz-next' }
    });
    bindPager(biz, document.querySelector('.biz-pager'));
  }

  /* 5) News 지그재그 화이트 카드 슬라이더 */
  var newsEl = document.querySelector('.news__slider');
  if (newsEl && window.Swiper) {
    var news = new Swiper(newsEl, {
      slidesPerView: 'auto', spaceBetween: 30, loop: false,
      observer: true, observeParents: true,
      navigation: { prevEl: '.news-prev', nextEl: '.news-next' }
    });
    bindPager(news, document.querySelector('.news-pager'));
  }

  /* 6) 스크롤 진입 리빌 (AOS 대체) */
  var reveals = document.querySelectorAll('[data-reveal]');
  if (reveals.length && 'IntersectionObserver' in window) {
    var ro = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); ro.unobserve(e.target); }
      });
    }, { threshold: 0.15 });
    reveals.forEach(function (t) { ro.observe(t); });
  } else {
    reveals.forEach(function (t) { t.classList.add('in'); });
  }

  /* 7) 숫자 카운트업 (Information) */
  var nums = document.querySelectorAll('[data-count]');
  if (nums.length && 'IntersectionObserver' in window) {
    var co = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target, target = parseFloat(el.getAttribute('data-count')) || 0;
        var dur = 1500, t0 = null;
        var step = function (ts) {
          if (!t0) t0 = ts;
          var p = Math.min((ts - t0) / dur, 1);
          var eased = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.round(target * eased).toLocaleString();
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
        co.unobserve(el);
      });
    }, { threshold: 0.6 });
    nums.forEach(function (n) { co.observe(n); });
  }
})();
