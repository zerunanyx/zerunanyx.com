/* ==========================================================================
   HK TORQUOSON CO., LIMITED — Global Corporate Site
   Single site-wide script (Reuse-B).
   Responsibilities: shared header/footer injection, SEO config + JSON-LD,
   scroll reveal, SVG sprite loading, nav toggle, news filter, form validation,
   back-to-top.
   ========================================================================== */
(function () {
  'use strict';

  /* --- Reveal gate must be set before first paint of content ---------- */
  var ROOT = document.documentElement;
  ROOT.classList.add('reveal-ready');

  /* --- Company facts (single source of truth) ------------------------- */
  var SITE = {
    company: 'HK TORQUOSON CO., LIMITED',
    brand: 'HK TORQUOSON',
    address: 'Rm 1011 10/F THE CLOUD 111 TUNG CHAU ST, Tai Kok Tsui, HK',
    addressStreet: 'Rm 1011 10/F THE CLOUD 111 TUNG CHAU ST',
    addressLocality: 'Tai Kok Tsui',
    addressRegion: 'Hong Kong',
    website: 'zerunanyx.com',
    url: 'https://zerunanyx.com/',
    emailSupport: 'support@zerunanyx.com',
    emailAccount: 'yanzhengrong@zerunanyx.com',
    scope: 'Procurement, sales and import & export of building materials, hardware products, home ornaments, plastic products and office supplies; marketing consultation; import and export of goods and technology'
  };

  /* --- Primary navigation -------------------------------------------- */
  var NAV = [
    { label: 'Home', href: './', key: 'home' },
    { label: 'Services', href: 'services.html', key: 'services' },
    { label: 'Culture', href: 'culture.html', key: 'culture' },
    { label: 'News', href: 'news.html', key: 'news' },
    { label: 'Contact', href: 'contact.html', key: 'contact' }
  ];

  /* --- [Reuse-F] SEO configuration, keyed by path ---------------------- */
  var SEO = {
    '/': {
      title: 'HK TORQUOSON CO., LIMITED | Global Trade & Import-Export',
      description: 'HK TORQUOSON CO., LIMITED is a Hong Kong trading company handling procurement, sales and import & export of building materials, hardware, home ornaments, plastic products and office supplies, with a mobile management app for every order.',
      canonical: 'https://zerunanyx.com/',
      og: 'Global trade, import & export and wholesale across building materials, hardware, home ornaments, plastic products and office supplies.',
      twitter: 'Global trade and import-export partner. Procurement, wholesale and supply chain management across Asia and beyond.'
    },
    '/services.html': {
      title: 'Services | HK TORQUOSON CO., LIMITED',
      description: 'Our eight core business lines — building materials, hardware, home ornaments, plastic products, office supplies, procurement and sales, marketing consultation, and import & export of goods and technology — plus our mobile management app.',
      canonical: 'https://zerunanyx.com/services.html',
      og: 'Eight business lines covering procurement, wholesale, marketing consultation and import & export of goods and technology.',
      twitter: 'Eight business lines and one mobile app that runs the whole order book.'
    },
    '/culture.html': {
      title: 'Our Culture | HK TORQUOSON CO., LIMITED',
      description: 'Mission, vision, values, milestones and the team spirit behind HK TORQUOSON CO., LIMITED — a Hong Kong company built on compliance, long-term supply partnerships and reliable trade execution.',
      canonical: 'https://zerunanyx.com/culture.html',
      og: 'The mission, values and milestones that shape our trading company.',
      twitter: 'Mission, values, milestones and the team spirit behind HK TORQUOSON.'
    },
    '/news.html': {
      title: 'News & Insights | HK TORQUOSON CO., LIMITED',
      description: 'Company announcements, market briefings and product line updates from HK TORQUOSON CO., LIMITED on building materials, hardware, home ornaments, plastic products and office supplies trade.',
      canonical: 'https://zerunanyx.com/news.html',
      og: 'Announcements, market briefings and product updates from our trading desk.',
      twitter: 'Company announcements, market briefings and product line updates.'
    },
    '/contact.html': {
      title: 'Contact | HK TORQUOSON CO., LIMITED',
      description: 'Contact HK TORQUOSON CO., LIMITED — office at Rm 1011 10/F THE CLOUD 111 TUNG CHAU ST, Tai Kok Tsui, HK. Business support and key accounts enquiries welcome.',
      canonical: 'https://zerunanyx.com/contact.html',
      og: 'Reach our business support and key accounts teams in Tai Kok Tsui, Hong Kong.',
      twitter: 'Business support and key accounts enquiries — we reply within one business day.'
    },
    '/privacy.html': {
      title: 'Privacy Policy | HK TORQUOSON CO., LIMITED',
      description: 'How HK TORQUOSON CO., LIMITED collects, uses, shares and protects personal data across our website and our mobile management app on the App Store and Google Play.',
      canonical: 'https://zerunanyx.com/privacy.html',
      og: 'How we collect, use, share and protect personal data across our website and mobile app.',
      twitter: 'Our privacy policy for the website and the mobile management app.'
    },
    '/terms.html': {
      title: 'Terms of Service | HK TORQUOSON CO., LIMITED',
      description: 'The terms governing access to and use of the HK TORQUOSON CO., LIMITED website and our mobile management app, including our business scope, purchasing, advertising and dispute resolution terms.',
      canonical: 'https://zerunanyx.com/terms.html',
      og: 'The terms governing use of our website and mobile management app.',
      twitter: 'Terms of service for our website and mobile management app.'
    }
  };

  /* --- Mascot fallback (used only if the sprite cannot be loaded) ----- */
  var MASCOT_FALLBACK = {
    cat: '\uD83D\uDC31', dog: '\uD83D\uDC36', fox: '\uD83E\uDD8A', panda: '\uD83D\uDC3C',
    rabbit: '\uD83D\uDC30', bear: '\uD83D\uDC3B', owl: '\uD83E\uDD89', penguin: '\uD83D\uDC27',
    smile: '\uD83D\uDE04', 'heart-eyes': '\uD83D\uDE0D', wink: '\uD83D\uDE09',
    'thumbs-up': '\uD83D\uDC4D', party: '\uD83C\uDF89', 'rocket-cat': '\uD83D\uDE80'
  };

  var SVG_NS = 'http://www.w3.org/2000/svg';
  var XLINK_NS = 'http://www.w3.org/1999/xlink';

  /* ======================================================================
     A) Shared header (Reuse-C)
     ====================================================================== */
  function buildHeader() {
    var host = document.getElementById('site-header');
    if (!host) return;

    var navItems = NAV.map(function (item) {
      return '<a class="nav-link" href="' + item.href + '" data-nav-key="' + item.key + '">' + item.label + '</a>';
    }).join('');

    host.className = 'site-header';
    host.innerHTML =
      '<div class="container header-inner">' +
        '<a class="brand" href="./" aria-label="' + SITE.company + ' — home">' +
          '<span class="brand-logo"><svg aria-hidden="true" focusable="false"><use href="#logo"></use></svg></span>' +
          '<span class="brand-text">' +
            '<span class="brand-name">' + SITE.brand + '</span>' +
            '<span class="brand-sub">Global Trade Group</span>' +
          '</span>' +
        '</a>' +
        '<nav class="site-nav" id="site-nav" aria-label="Primary">' + navItems + '</nav>' +
        '<div class="header-cta">' +
          '<a class="btn btn-primary btn-sm" href="contact.html">Get in touch</a>' +
          '<button class="nav-toggle" id="nav-toggle" type="button" aria-label="Toggle navigation menu" aria-expanded="false" aria-controls="site-nav">' +
            '<svg class="icon-menu" aria-hidden="true" focusable="false"><use href="#menu"></use></svg>' +
            '<svg class="icon-close" aria-hidden="true" focusable="false"><use href="#close"></use></svg>' +
          '</button>' +
        '</div>' +
      '</div>';

    var toggle = document.getElementById('nav-toggle');
    var nav = document.getElementById('site-nav');
    if (toggle && nav) {
      toggle.addEventListener('click', function () {
        var open = nav.classList.toggle('is-open');
        toggle.classList.toggle('is-open', open);
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    }

    /* scroll state */
    var header = host;
    var onScroll = function () {
      if (window.pageYOffset > 12) header.classList.add('is-scrolled');
      else header.classList.remove('is-scrolled');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ======================================================================
     B) Shared footer (Reuse-D)
     ====================================================================== */
  function buildFooter() {
    var host = document.getElementById('site-footer');
    if (!host) return;

    var explore = NAV.map(function (item) {
      return '<li><a href="' + item.href + '">' + item.label + '</a></li>';
    }).join('');

    host.className = 'site-footer';
    host.innerHTML =
      '<div class="container">' +
        '<div class="footer-grid">' +
          '<div class="footer-col footer-brand">' +
            '<a class="brand" href="./">' +
              '<span class="brand-logo"><svg aria-hidden="true" focusable="false"><use href="#logo"></use></svg></span>' +
              '<span class="brand-text">' +
                '<span class="brand-name">' + SITE.brand + '</span>' +
                '<span class="brand-sub">Global Trade Group</span>' +
              '</span>' +
            '</a>' +
            '<p class="footer-about">Procurement, sales and import &amp; export of building materials, hardware products, home ornaments, plastic products and office supplies. Marketing consultation, and import and export of goods and technology — delivered from Hong Kong to customers worldwide.</p>' +
            '<span class="mascot mascot-lg mascot-hover" data-mascot="rocket-cat" aria-hidden="true"></span>' +
          '</div>' +
          '<div class="footer-col">' +
            '<h4>Explore</h4>' +
            '<ul>' + explore + '</ul>' +
          '</div>' +
          '<div class="footer-col">' +
            '<h4>Legal</h4>' +
            '<ul>' +
              '<li><a href="privacy.html">Privacy Policy</a></li>' +
              '<li><a href="terms.html">Terms of Service</a></li>' +
              '<li><a href="contact.html">Contact us</a></li>' +
            '</ul>' +
          '</div>' +
          '<div class="footer-col footer-contact">' +
            '<h4>Company</h4>' +
            '<ul>' +
              '<li><strong>Company</strong>' + SITE.company + '</li>' +
              '<li><strong>Office</strong>' + SITE.address + '</li>' +
              '<li><strong>Website</strong><a href="https://' + SITE.website + '">' + SITE.website + '</a></li>' +
              '<li><strong>Business support</strong><a href="mailto:' + SITE.emailSupport + '">' + SITE.emailSupport + '</a></li>' +
              '<li><strong>Key accounts</strong><a href="mailto:' + SITE.emailAccount + '">' + SITE.emailAccount + '</a></li>' +
            '</ul>' +
          '</div>' +
        '</div>' +
        '<div class="footer-legal">' +
          '<div class="footer-legal-links">' +
            '<a href="privacy.html">Privacy Policy</a>' +
            '<a href="terms.html">Terms of Service</a>' +
          '</div>' +
          '<div class="footer-copy">&copy; <span id="footer-year">' + new Date().getFullYear() + '</span> ' + SITE.company + '. All rights reserved.</div>' +
        '</div>' +
      '</div>';
  }

  /* ======================================================================
     C) SEO + JSON-LD (Reuse-F)
     ====================================================================== */
  function pathKey() {
    var p = window.location.pathname;
    if (!p || p === '/') return '/';
    if (p.charAt(p.length - 1) === '/') p = p.slice(0, -1);
    var idx = p.lastIndexOf('/');
    var file = idx === -1 ? p : p.slice(idx + 1);
    if (file === '' || file === 'index.html') return '/';
    return '/' + file;
  }

  function setMeta(attr, key, content) {
    /* NB: meta tags are matched as meta[name="x"] / meta[property="x"].
       A bare type+attribute combination is not a valid selector. */
    var sel = attr === 'property' ? 'meta[property="' + key + '"]' : 'meta[name="' + key + '"]';
    var node = document.head.querySelector(sel);
    if (!node) {
      node = document.createElement('meta');
      node.setAttribute(attr, key);
      document.head.appendChild(node);
    }
    node.setAttribute('content', content);
  }

  function applySEO() {
    var cfg = SEO[pathKey()];
    if (!cfg) return; /* keep the page's own static meta — never fall back */

    document.title = cfg.title;
    setMeta('name', 'description', cfg.description);
    setMeta('property', 'og:title', cfg.title);
    setMeta('property', 'og:description', cfg.og);
    setMeta('property', 'og:url', cfg.canonical);
    setMeta('property', 'og:type', 'website');
    setMeta('property', 'og:site_name', SITE.company);
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', cfg.title);
    setMeta('name', 'twitter:description', cfg.twitter);

    var link = document.head.querySelector('link[rel="canonical"]');
    if (!link) {
      link = document.createElement('link');
      link.setAttribute('rel', 'canonical');
      document.head.appendChild(link);
    }
    link.setAttribute('href', cfg.canonical);
  }

  function injectJSONLD() {
    var data = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      'name': SITE.company,
      'url': SITE.url,
      'logo': SITE.url + 'images/sprite.svg',
      'description': SITE.scope,
      'email': SITE.emailSupport,
      'sameAs': [SITE.url],
      'address': {
        '@type': 'PostalAddress',
        'streetAddress': SITE.addressStreet,
        'addressLocality': SITE.addressLocality,
        'addressRegion': SITE.addressRegion,
        'addressCountry': 'HK'
      },
      'contactPoint': [
        {
          '@type': 'ContactPoint',
          'contactType': 'business support',
          'email': SITE.emailSupport
        },
        {
          '@type': 'ContactPoint',
          'contactType': 'key accounts',
          'email': SITE.emailAccount
        }
      ]
    };
    var node = document.createElement('script');
    node.type = 'application/ld+json';
    node.textContent = JSON.stringify(data);
    document.head.appendChild(node);
  }

  /* ======================================================================
     D) Scroll reveal (Reuse-G)
     ====================================================================== */
  function initReveal() {
    var items = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
    if (!items.length) return;

    function showAll() {
      items.forEach(function (el) { el.classList.add('in'); });
    }

    if (!('IntersectionObserver' in window)) { showAll(); return; }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });

    items.forEach(function (el) { io.observe(el); });

    /* Safety net: never leave content permanently invisible. */
    var ticking = false;
    function sweep() {
      var vh = window.innerHeight || 800;
      items.forEach(function (el) {
        if (el.classList.contains('in')) return;
        var r = el.getBoundingClientRect();
        if (r.top < vh * 0.95 && r.bottom > 0) {
          el.classList.add('in');
          io.unobserve(el);
        }
      });
    }
    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () { ticking = false; sweep(); });
    }, { passive: true });
    window.addEventListener('resize', sweep);
    window.setTimeout(sweep, 120);
  }

  /* ======================================================================
     E) SVG sprite (Reuse-E)
     ====================================================================== */
  function fallbackMascots() {
    Array.prototype.slice.call(document.querySelectorAll('[data-mascot]')).forEach(function (el) {
      var id = el.getAttribute('data-mascot');
      el.textContent = MASCOT_FALLBACK[id] || '\uD83D\uDE0A';
    });
  }

  function initSprite() {
    var holders = Array.prototype.slice.call(document.querySelectorAll('[data-mascot]'));
    if (!holders.length) return;

    fetch('images/sprite.svg')
      .then(function (res) {
        if (!res.ok) throw new Error('sprite HTTP ' + res.status);
        return res.text();
      })
      .then(function (text) {
        var holder = document.createElement('div');
        holder.innerHTML = text;
        var svg = holder.querySelector('svg');
        if (!svg) throw new Error('sprite parse failed');
        svg.setAttribute('aria-hidden', 'true');
        svg.setAttribute('focusable', 'false');
        svg.setAttribute('class', 'sprite-sheet');
        document.body.insertBefore(svg, document.body.firstChild);

        holders.forEach(function (el) {
          var id = el.getAttribute('data-mascot');
          var use = document.createElementNS(SVG_NS, 'svg');
          use.setAttribute('viewBox', '0 0 64 64');
          use.setAttribute('aria-hidden', 'true');
          use.setAttribute('focusable', 'false');
          var ref = document.createElementNS(SVG_NS, 'use');
          ref.setAttribute('href', '#' + id);
          ref.setAttributeNS(XLINK_NS, 'xlink:href', '#' + id);
          use.appendChild(ref);
          el.innerHTML = '';
          el.appendChild(use);
        });
      })
      .catch(function () {
        fallbackMascots();
      });
  }

  /* ======================================================================
     F) Interactions
     ====================================================================== */
  function initActiveNav() {
    var key = pathKey() === '/' ? 'home' : pathKey().replace(/^\//, '').replace(/\.html$/, '');
    var links = document.querySelectorAll('[data-nav-key]');
    Array.prototype.slice.call(links).forEach(function (link) {
      if (link.getAttribute('data-nav-key') === key) {
        link.classList.add('is-active');
        link.setAttribute('aria-current', 'page');
      }
    });
  }

  function initSmoothScroll() {
    document.addEventListener('click', function (e) {
      var link = e.target.closest ? e.target.closest('a[href^="#"]') : null;
      if (!link) return;
      var id = link.getAttribute('href');
      if (!id || id === '#') return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      var top = target.getBoundingClientRect().top + window.pageYOffset - 90;
      window.scrollTo({ top: top, behavior: 'smooth' });
    });
  }

  function initBackToTop() {
    var btn = document.createElement('button');
    btn.className = 'to-top';
    btn.type = 'button';
    btn.setAttribute('aria-label', 'Back to top');
    btn.innerHTML = '<svg aria-hidden="true" focusable="false"><use href="#arrow-up"></use></svg>';
    document.body.appendChild(btn);

    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    var onScroll = function () {
      if (window.pageYOffset > 500) btn.classList.add('is-visible');
      else btn.classList.remove('is-visible');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  function initNewsFilter() {
    var buttons = Array.prototype.slice.call(document.querySelectorAll('[data-filter]'));
    var cards = Array.prototype.slice.call(document.querySelectorAll('[data-category]'));
    if (!buttons.length || !cards.length) return;

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var filter = btn.getAttribute('data-filter');
        buttons.forEach(function (b) {
          b.classList.toggle('is-active', b === btn);
          b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
        });
        cards.forEach(function (card) {
          var match = filter === 'all' || card.getAttribute('data-category') === filter;
          card.classList.toggle('is-hidden', !match);
        });
      });
    });
  }

  function initForm() {
    var form = document.querySelector('.form');
    if (!form) return;

    var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    function setError(field, message) {
      var group = field.closest('.form-group');
      if (!group) return;
      group.classList.toggle('has-error', !!message);
      var slot = group.querySelector('.form-error');
      if (slot) slot.textContent = message || '';
    }

    function validateField(field) {
      var value = (field.value || '').trim();
      if (field.type === 'checkbox') {
        var ok = field.checked;
        setError(field, ok ? '' : 'Please accept the privacy policy and terms of service.');
        return ok;
      }
      if (field.required && !value) {
        setError(field, 'This field is required.');
        return false;
      }
      if (field.type === 'email' && value && !EMAIL_RE.test(value)) {
        setError(field, 'Please enter a valid email address.');
        return false;
      }
      setError(field, '');
      return true;
    }

    var fields = Array.prototype.slice.call(form.querySelectorAll('input, textarea, select'));
    fields.forEach(function (field) {
      field.addEventListener('blur', function () { validateField(field); });
      field.addEventListener('input', function () {
        var group = field.closest('.form-group');
        if (group && group.classList.contains('has-error')) validateField(field);
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var valid = true;
      fields.forEach(function (field) {
        if (!validateField(field)) valid = false;
      });
      var success = form.querySelector('.form-success');
      if (!valid) {
        if (success) success.classList.remove('is-visible');
        var firstError = form.querySelector('.form-group.has-error');
        if (firstError) {
          firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        return;
      }
      if (success) success.classList.add('is-visible');
      form.reset();
      fields.forEach(function (field) {
        var group = field.closest('.form-group');
        if (group) group.classList.remove('has-error');
      });
    });
  }

  function initFaq() {
    var items = Array.prototype.slice.call(document.querySelectorAll('.faq-item'));
    items.forEach(function (item) {
      var q = item.querySelector('.faq-q');
      var a = item.querySelector('.faq-a');
      if (!q || !a) return;
      q.addEventListener('click', function () {
        var open = item.classList.contains('is-open');
        items.forEach(function (other) {
          other.classList.remove('is-open');
          var otherA = other.querySelector('.faq-a');
          if (otherA) otherA.style.maxHeight = '';
          var otherQ = other.querySelector('.faq-q');
          if (otherQ) otherQ.setAttribute('aria-expanded', 'false');
        });
        if (!open) {
          item.classList.add('is-open');
          a.style.maxHeight = a.scrollHeight + 'px';
          q.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  /* --- Dynamic year in the footer --- */
  function initYear() {
    var y = document.getElementById('footer-year');
    if (y) y.textContent = String(new Date().getFullYear());
  }
  /* ======================================================================
     BOOT — every step isolated so one failure cannot blank the page
     ====================================================================== */
  function boot() {
    var steps = [
      ['header', buildHeader],
      ['footer', buildFooter],
      ['seo', applySEO],
      ['jsonld', injectJSONLD],
      ['active-nav', initActiveNav],
      ['sprite', initSprite],
      ['reveal', initReveal],
      ['smooth-scroll', initSmoothScroll],
      ['back-to-top', initBackToTop],
      ['news-filter', initNewsFilter],
      ['form', initForm],
      ['faq', initFaq],
      ['year', initYear]
    ];

    steps.forEach(function (step) {
      try {
        step[1]();
      } catch (err) {
        if (window.console && console.warn) {
          console.warn('[mavis] init step failed: ' + step[0], err);
        }
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
