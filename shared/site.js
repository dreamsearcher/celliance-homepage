/* Celliance: site behaviour.
   KR / EN labels for the menus and page titles, header state, menus, page view (hash routing),
   hero slider, inquiry form (copies a draft, sends nothing).
   No analytics, no network requests, no data storage. */
(function () {
  'use strict';

  /* Body copy is Korean only for now; EN switches menus, page titles and site chrome. */
  var I18N = {
    ko: {
      brand: '셀라이언스', brandHome: '셀라이언스 홈',
      docTitle: '셀라이언스(Celliance) | 재생의료 · 정밀항암 · 셀뱅킹 바이오 기업',
      metaDesc: '셀라이언스(Celliance)는 세포와 오가노이드 기술을 바탕으로 재생의료, 정밀항암, 셀뱅킹 사업을 추진하는 바이오 기업입니다.',
      skip: '본문 바로가기',
      navCompany: '회사소개', navOncology: '정밀항암', navRegen: '재생의료', navCellbank: '셀뱅킹', navRnd: '연구개발', navNews: '소식·문의',
      ctaInquiry: '문의하기',
      subAbout: '기업소개', subVision: '비전', subPeople: '경영진·연구진', subNetwork: '협력 네트워크', subFacts: '회사 현황',
      subOverview: '사업 소개', subIoResponse: '면역항암 반응평가', subIoResearch: '맞춤형 면역치료 연구', subHospital: '의료기관 협력',
      subStem: '줄기세포', subNk: 'NK 면역세포', subEv: 'EV·엑소좀 연구',
      subTargets: '보관 대상', subQuality: '보관·품질관리', subPrivate: '프라이빗 케어', subFaq: '자주 묻는 질문',
      subPlatforms: '핵심 플랫폼', subPipeline: '파이프라인', subOrganoidSvc: '오가노이드 연구서비스', subAchievements: '연구성과',
      subNews: '회사 소식', subResources: '자료실', subInquiryBiz: '사업·연구 문의', subInquirySvc: '서비스 문의',
      phCompany: '세포 과학을 개인 맞춤형 의료의 가능성으로 연결합니다.',
      phOncology: '환자별 종양 반응을 이해하는 기능적 평가 플랫폼',
      phRegen: '세포의 가능성을 연구하고, 품질을 바탕으로 발전시킵니다.',
      phCellbank: '오늘의 세포 자원, 미래를 위한 준비.',
      phRnd: '평가에서 발견으로, 세포 연구의 범위를 넓혀갑니다.',
      phNews: '셀라이언스의 소식을 전하고, 목적별 문의를 받습니다.',
      contactNote: '이 문의 양식은 서버로 개인정보를 전송하지 않으며, 문의 문구 복사 기능만 제공합니다.',
      copyInquiry: '문의 내용 복사하기',
      copySuccess: '문의 내용이 복사되었습니다. 이메일 프로그램에 붙여넣어 사용해 주세요.',
      copyFailure: '자동 복사를 사용할 수 없습니다. 아래 내용을 직접 복사해 주세요.',
      copyFormat: '셀라이언스 문의', formKind: '문의 유형',
      footerTagline: '셀라이언스(Celliance) — 재생의료, 정밀항암, 셀뱅킹을 연결하는 세포 기반 바이오 기업',
      footerLocation: '대한민국',
      primingT1: 'MSC Priming 기술 기반의', primingT2: '질환 맞춤형 줄기세포', primingIntro: '배양 환경과 생물학적 신호(프라이밍)를 정밀하게 조절해, 환자의 질환 특성에 맞게 기능을 강화한 MSC(Primed MSC)를 개발합니다.',
      footerDisclaimer: '소개된 서비스와 연구는 개발·검토 단계이며, 임상적 유효성, 규제 승인 또는 서비스 제공 여부를 보장하지 않습니다.',
      footerTrademarks: '제품·플랫폼 명칭의 상표권은 각 권리자에게 있습니다.',
      menuOpen: '메뉴 열기', menuClose: '메뉴 닫기', toTop: '맨 위로'
    },
    en: {
      brand: 'Celliance', brandHome: 'Celliance home',
      docTitle: 'Celliance | Regenerative Medicine · Precision Oncology · Cell Banking',
      metaDesc: 'A bio company building regenerative medicine, precision oncology and cell banking on cell and organoid technologies.',
      skip: 'Skip to content',
      navCompany: 'COMPANY', navOncology: 'ONCOLOGY', navRegen: 'REGENERATION', navCellbank: 'CELL BANK', navRnd: 'R&D', navNews: 'CONTACT',
      ctaInquiry: 'Contact us',
      subAbout: 'About us', subVision: 'Vision', subPeople: 'Leadership & scientists', subNetwork: 'Partner network', subFacts: 'Company facts',
      subOverview: 'Overview', subIoResponse: 'Immuno-oncology response', subIoResearch: 'Personalized immunotherapy research', subHospital: 'Hospital collaboration',
      subStem: 'Stem cells', subNk: 'NK cells', subEv: 'EV & exosome research',
      subTargets: 'What we store', subQuality: 'Storage & quality', subPrivate: 'Private care', subFaq: 'FAQ',
      subPlatforms: 'Core platforms', subPipeline: 'Pipeline', subOrganoidSvc: 'Organoid research services', subAchievements: 'Publications & IP',
      subNews: 'News', subResources: 'Resources', subInquiryBiz: 'Business & research inquiry', subInquirySvc: 'Service inquiry',
      phCompany: 'Connecting cell science to the possibilities of personalized care.',
      phOncology: 'A functional assessment platform for patient-specific tumor response',
      phRegen: 'Researching what cells can do, and advancing it on a foundation of quality.',
      phCellbank: 'Today’s cells, prepared for tomorrow.',
      phRnd: 'From assessment to discovery: widening the scope of cell research.',
      phNews: 'News from Celliance, and inquiries by purpose.',
      contactNote: 'This form does not transmit personal data to a server. It only copies an inquiry draft.',
      copyInquiry: 'Copy inquiry draft',
      copySuccess: 'Inquiry draft copied. Please paste it into your email client.',
      copyFailure: 'Automatic copy is unavailable. Please copy the text below manually.',
      copyFormat: 'Celliance inquiry', formKind: 'Inquiry type',
      footerTagline: 'Celliance (셀라이언스) — a cell-based bio company connecting regenerative medicine, precision oncology and cell banking',
      footerLocation: 'Republic of Korea',
      primingT1: 'MSC priming technology for', primingT2: 'disease-specific stem cells', primingIntro: 'We develop functionally enhanced MSCs (Primed MSCs) by precisely controlling culture conditions and biological cues (priming) to match disease-specific needs.',
      footerDisclaimer: 'Services and research described here are in development or under review; clinical validity, regulatory approval and service availability are not asserted.',
      footerTrademarks: 'Product and platform trademarks belong to their respective owners.',
      menuOpen: 'Open menu', menuClose: 'Close menu', toTop: 'Back to top'
    }
  };

  var lang = 'ko';
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function t(key) { return (I18N[lang] && I18N[lang][key]) || I18N.ko[key] || ''; }

  /* mega menu panel grows to the tallest column */
  function sizePanel() {
    var gnb = $('#gnb'); if (!gnb) return;
    var max = 0;
    $$('.gnb-sub', gnb).forEach(function (ul) { max = Math.max(max, ul.offsetHeight); });
    if (max) gnb.style.setProperty('--panel-h', (max + 34) + 'px');
  }

  function applyLang(next, userAction) {
    lang = I18N[next] ? next : 'ko';
    var d = I18N[lang];
    document.documentElement.lang = lang;
    $$('[data-i18n]').forEach(function (el) { var v = d[el.getAttribute('data-i18n')]; if (v != null) el.textContent = v; });
    $$('[data-i18n-aria]').forEach(function (el) { var v = d[el.getAttribute('data-i18n-aria')]; if (v != null) el.setAttribute('aria-label', v); });
    /* images with an English version: data-src-en / data-alt-en, the Korean ones are kept on first use */
    $$('img[data-src-en]').forEach(function (img) {
      if (!img.hasAttribute('data-src-ko')) { img.setAttribute('data-src-ko', img.getAttribute('src')); img.setAttribute('data-alt-ko', img.getAttribute('alt') || ''); }
      var en = lang === 'en';
      img.setAttribute('src', img.getAttribute(en ? 'data-src-en' : 'data-src-ko'));
      img.setAttribute('alt', img.getAttribute(en && img.hasAttribute('data-alt-en') ? 'data-alt-en' : 'data-alt-ko'));
    });
    $$('.lang-btn').forEach(function (b) {
      var on = b.getAttribute('data-lang') === lang;
      b.classList.toggle('is-active', on); b.setAttribute('aria-pressed', String(on));
    });
    if (userAction && !document.body.hasAttribute('data-default-page')) { /* business pages keep their own description */
      var m =$('meta[name="description"]'); if (m) m.setAttribute('content', d.metaDesc);
    }
    var status = $('#form-status'); if (status) status.textContent = '';
    var manualBox = $('#inquiry-manual'); if (manualBox) manualBox.style.display = 'none';
    sizePanel();
  }

  /* Cross-fading hero slider */
  function initRotator(root) {
    var slides = $$('[data-slide]', root);
    if (slides.length < 2) return;
    var dots = $$('[data-rotator-dot]', root);
    var interval = parseInt(root.getAttribute('data-interval') || '0', 10);
    var index = 0, timer = null;
    function show(i) {
      index = (i + slides.length) % slides.length;
      slides.forEach(function (s, n) { s.classList.toggle('is-active', n === index); });
      dots.forEach(function (dot, n) {
        var on = n === index; dot.classList.toggle('is-active', on);
        dot.setAttribute('aria-current', on ? 'true' : 'false');
      });
    }
    function play() { if (interval && !reduceMotion && !timer) timer = setInterval(function () { show(index + 1); }, interval); }
    function stop() { if (timer) { clearInterval(timer); timer = null; } }
    dots.forEach(function (dot, n) { dot.addEventListener('click', function () { stop(); show(n); play(); }); });
    root.addEventListener('focusin', stop); root.addEventListener('focusout', play);
    document.addEventListener('visibilitychange', function () { if (document.hidden) stop(); else play(); });
    show(0); play();
  }

  function fallbackCopy(text) {
    var area = document.createElement('textarea');
    area.value = text; area.setAttribute('readonly', ''); area.style.position = 'fixed'; area.style.top = '-9999px';
    document.body.appendChild(area); area.select();
    var ok = false; try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(area);
    if (!ok) throw new Error('copy failed');
  }

  document.addEventListener('DOMContentLoaded', function () {
    var root = document.documentElement;
    root.classList.add('js');

    $$('.lang-btn').forEach(function (b) { b.addEventListener('click', function () { applyLang(b.getAttribute('data-lang'), true); route(true); }); });

    /* header state + back-to-top */
    var header = $('.site-header'), toTop = $('.to-top');
    function onScroll() {
      var y = window.pageYOffset || root.scrollTop;
      if (header) header.classList.toggle('is-scrolled', y > 24);
      if (toTop) toTop.classList.toggle('is-visible', y > 700);
    }
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
    if (toTop) toTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }); });

    /* mobile drawer */
    var toggle = $('.nav-toggle');
    function setNav(open) {
      root.classList.toggle('nav-open', open);
      if (toggle) { toggle.setAttribute('aria-expanded', String(open)); toggle.setAttribute('aria-label', t(open ? 'menuClose' : 'menuOpen')); }
    }
    if (toggle) toggle.addEventListener('click', function () { setNav(!root.classList.contains('nav-open')); });
    $$('.gnb a').forEach(function (a) { a.addEventListener('click', function () { setNav(false); if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); }); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { setNav(false); if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); } });

    /* inquiry form: the chosen type shows only its own fields */
    var form = $('#inquiry-form'), status = $('#form-status');
    function kind() { var r = form && form.querySelector('input[name="kind"]:checked'); return r ? r.value : ''; }
    function showKind(value) {
      if (!form) return;
      var radio = form.querySelector('input[name="kind"][value="' + value + '"]');
      if (radio) radio.checked = true;
      $$('.fieldset', form).forEach(function (fs) {
        var on = fs.getAttribute('data-kind') === kind();
        fs.hidden = !on; fs.disabled = !on;
      });
      if (status) status.textContent = '';
    }
    if (form) {
      $$('input[name="kind"]', form).forEach(function (r) { r.addEventListener('change', function () { showKind(r.value); }); });
      showKind(kind());
    }

    /* page view: each main menu shows only its own sections. The hash picks the page:
       an id resolves to the [data-page] block that contains it, and empty / #top is this file's own page
       (home in index.html; a business page such as /precision-oncology/ names it on <body data-default-page>). */
    var pageEls = $$('[data-page]'), current = null;
    var DEFAULT_PAGE = document.body.getAttribute('data-default-page') || 'home';
    var OWN_TITLE = DEFAULT_PAGE !== 'home' ? document.title : ''; /* a business page keeps its own Korean title */
    var CAPS = { company: 'navCompany', oncology: 'navOncology', regeneration: 'navRegen', cellbank: 'navCellbank', rnd: 'navRnd', news: 'navNews' };
    function pageOf(id) {
      if (!id || id === 'top') return DEFAULT_PAGE;
      var el = document.getElementById(id), box = el && el.closest('[data-page]');
      return box ? box.getAttribute('data-page') : null;
    }
    function setTitle() {
      if (OWN_TITLE && lang === 'ko') { document.title = OWN_TITLE; return; }
      document.title = current === 'home' || !CAPS[current] ? t('docTitle') : t(CAPS[current]) + ' | ' + t('brand');
    }
    function route(titleOnly) {
      if (titleOnly === true) { setTitle(); return; }
      var id = decodeURIComponent(location.hash.slice(1)), page = pageOf(id);
      if (!page) return; /* e.g. #main (skip link): stay on the current page */
      var changed = page !== current;
      if (changed) {
        current = page;
        pageEls.forEach(function (el) { el.classList.toggle('is-page', el.getAttribute('data-page') === page); });
        $$('.gnb-top > li').forEach(function (li) {
          var a = li.querySelector('a'), on = (a.getAttribute('data-nav') || pageOf(a.getAttribute('href').slice(1))) === page;
          li.classList.toggle('is-current', on);
          if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
        });
        setTitle();
      }
      /* the page's first content block (what the main menu links to) opens at the banner */
      var target = id && document.getElementById(id);
      var blocks = pageEls.filter(function (el) { return el.getAttribute('data-page') === page; });
      var hero = blocks.filter(function (el) { return el.hasAttribute('data-page-hero'); })[0];
      var content = blocks.filter(function (el) { return !el.hasAttribute('data-page-hero'); });
      var first = content[0];
      var how = changed || reduceMotion ? 'instant' : 'smooth';
      /* a page whose banner has data-tabs shows one sub-section at a time, picked by the hash */
      if (hero && hero.hasAttribute('data-tabs')) {
        var box = target && target.closest('[data-page]');
        var tab = box && content.indexOf(box) > -1 ? box : first;
        var tabChanged = tab.classList.contains('tab-off');
        content.forEach(function (el) { el.classList.toggle('tab-off', el !== tab); });
        $$('.subnav a', hero).forEach(function (a) {
          var on = a.getAttribute('href').slice(1) === tab.id;
          a.classList.toggle('is-current', on);
          if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
        });
        window.scrollTo({ top: 0, behavior: changed || tabChanged || reduceMotion ? 'instant' : 'smooth' });
        return;
      }
      if (!target || target === first || target.id === 'top') window.scrollTo({ top: 0, behavior: how });
      else target.scrollIntoView({ behavior: how, block: 'start' });
    }
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href^="#"]');
      if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      var hash = a.getAttribute('href');
      if (a.hasAttribute('data-to-top')) { e.preventDefault(); window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }); return; }
      if (a.hasAttribute('data-inquiry')) showKind(a.getAttribute('data-inquiry'));
      if (!pageOf(hash.slice(1))) return;
      e.preventDefault();
      if (location.hash === hash || (hash === '#top' && !location.hash)) route();
      else location.hash = hash; /* fires hashchange -> route */
    });
    window.addEventListener('hashchange', route);
    route();
    /* the browser jumps to the hash target itself after load; settle the page's own scroll once more */
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    window.addEventListener('load', function () {
      requestAnimationFrame(function () { setTimeout(function () { current = null; route(); root.classList.add('ready'); }, 60); });
    });

    $$('[data-rotator]').forEach(initRotator);

    /* entrance motion: elements rest visible; they only animate as they arrive */
    if (!reduceMotion && 'IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
      }, { rootMargin: '0px 0px 12% 0px', threshold: 0 });
      $$('[data-reveal]').forEach(function (el) {
        if (el.getBoundingClientRect().top > window.innerHeight * 0.9) io.observe(el);
      });
    }

    /* inquiry form: copies a draft to the clipboard, sends nothing */
    if (form) form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (form.reportValidity && !form.reportValidity()) return;
      var picked = form.querySelector('input[name="kind"]:checked');
      var lines = [t('copyFormat'), '', t('formKind') + ': ' + (picked ? picked.parentNode.querySelector('strong').textContent : '')];
      var fs = form.querySelector('.fieldset[data-kind="' + kind() + '"]');
      $$('input, select, textarea', fs).forEach(function (f) {
        var label = f.closest('label').querySelector('span').textContent;
        var v = f.value.trim();
        lines.push(f.tagName === 'TEXTAREA' ? '\n' + label + ':\n' + v : label + ': ' + v);
      });
      var text = lines.join('\n');
      /* where the browser refuses clipboard access, show the draft so it can be copied by hand */
      function manual(show) {
        var box = document.getElementById('inquiry-manual');
        if (!show) { if (box) box.style.display = 'none'; return; }
        if (!box && status) {
          box = document.createElement('textarea');
          box.id = 'inquiry-manual'; box.readOnly = true; box.rows = 8;
          box.setAttribute('aria-label', t('copyFormat'));
          box.style.cssText = 'width:100%;margin-top:10px;padding:12px 14px;border:1px solid #2b4655;border-radius:2px;background:#0a1c2a;color:#e6f1f3;font:inherit;font-size:14px;line-height:1.6;resize:vertical';
          status.parentNode.appendChild(box);
        }
        if (box) { box.value = text; box.style.display = 'block'; try { box.focus(); box.select(); } catch (err) {} }
      }
      function done(ok) { if (status) status.textContent = t(ok ? 'copySuccess' : 'copyFailure'); manual(!ok); }
      try {
        if (navigator.clipboard && window.isSecureContext) {
          navigator.clipboard.writeText(text).then(function () { done(true); }, function () { try { fallbackCopy(text); done(true); } catch (err) { done(false); } });
        } else { fallbackCopy(text); done(true); }
      } catch (err) { done(false); }
    });

    var year = $('#year'); if (year) year.textContent = String(new Date().getFullYear());
    applyLang('ko', false);
    window.addEventListener('resize', sizePanel);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(sizePanel);
  });
})();
