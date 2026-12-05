/* سلام للسياحة مصر — renders the page from content/site.json and adds the page behaviour. */
(function () {
  'use strict';

  var ICONS = {
    shield: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 5 6v6c0 4.2 2.9 7.7 7 9 4.1-1.3 7-4.8 7-9V6l-7-3Z"/><path d="m9 12 2 2 4-4"/></svg>',
    clock: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
    car: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 15.5 5.6 10A3 3 0 0 1 8.5 8h7a3 3 0 0 1 2.9 2L20 15.5"/><path d="M3.5 15.5h17v3.5a1 1 0 0 1-1 1H19a1 1 0 0 1-1-1v-.5H6v.5a1 1 0 0 1-1 1H4.5a1 1 0 0 1-1-1v-3.5Z"/><path d="M6.5 18h.01M17.5 18h.01"/></svg>',
    pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s6.5-5.4 6.5-10a6.5 6.5 0 1 0-13 0C5.5 15.6 12 21 12 21Z"/><circle cx="12" cy="10.6" r="2.4"/></svg>',
    family: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="9" r="3"/><path d="M3.5 19c.6-2.9 2.8-4.5 5.5-4.5S13.9 16.1 14.5 19"/><circle cx="17" cy="10" r="2.4"/><path d="M15.6 14.6c2.4.2 4.2 1.7 4.9 4.4"/></svg>',
    hotel: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20V7.5L12 4l8 3.5V20"/><path d="M9 20v-5h6v5"/><path d="M4 20h16"/></svg>',
    home: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11.5 12 5l8 6.5V20H4v-8.5Z"/><path d="M9.5 20v-5h5v5"/></svg>',
    visa: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4.5" y="3.5" width="15" height="17" rx="2"/><circle cx="12" cy="11" r="2.6"/><path d="M8.5 17.5h7"/></svg>',
    pyramid: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 19h19"/><path d="M7.5 19 12 7l4.5 12"/><path d="M13.5 15.5h5"/></svg>',
    compass: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="m15.4 8.6-2.1 5-5 2.1 2.1-5 5-2.1Z"/></svg>',
    phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6.6 10.8c1.2 2.4 3.2 4.4 5.6 5.6l1.9-1.9c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.5.6.6 0 1 .4 1 1V19c0 .6-.4 1-1 1C10.6 20 4 13.4 4 5.4c0-.6.4-1 1-1h3.1c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.5.1.4 0 .8-.2 1l-1.9 1.9Z"/></svg>',
    location: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 21s6.5-5.4 6.5-10a6.5 6.5 0 1 0-13 0C5.5 15.6 12 21 12 21Z"/><circle cx="12" cy="10.6" r="2.4" fill="#0a0a0b"/></svg>',
    calendar: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path fill="none" stroke="currentColor" stroke-width="1.6" d="M12 7.5V12l3 2"/></svg>'
  };

  function node(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function iconBox(name) {
    var s = node('span', 'icon');
    s.innerHTML = ICONS[name] || ICONS.pin;
    return s;
  }
  function pick(obj, path) {
    var v = obj;
    path.split('.').forEach(function (k) { v = v == null ? null : v[k]; });
    return v;
  }

  function render(C) {
    if (!C) return;

    // simple text bindings
    Array.prototype.forEach.call(document.querySelectorAll('[data-bind]'), function (target) {
      var value = pick(C, target.getAttribute('data-bind'));
      if (value == null || value === '') return;
      target.textContent = value;
    });

    // phone / whatsapp links
    var wa = C.contact && C.contact.whatsapp ? 'https://wa.me/' + C.contact.whatsapp : null;
    var tel = C.contact && C.contact.phone_link ? 'tel:' + C.contact.phone_link : null;
    Array.prototype.forEach.call(document.querySelectorAll('[data-link="wa"]'), function (a) {
      if (wa) a.setAttribute('href', wa);
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-link="tel"]'), function (a) {
      if (tel) a.setAttribute('href', tel);
    });

    // logo image replaces the letter mark when one is uploaded
    var mark = document.querySelector('.brand-mark');
    if (mark && C.brand && C.brand.logo) {
      mark.innerHTML = '';
      var logo = node('img');
      logo.src = C.brand.logo;
      logo.alt = (C.brand.name || '') + ' logo';
      mark.appendChild(logo);
      mark.classList.add('has-logo');
    }

    // hero photo
    var heroMedia = document.querySelector('.hero-media');
    if (heroMedia && C.hero && C.hero.image) {
      heroMedia.style.backgroundImage = 'url("' + C.hero.image + '")';
      var og = document.querySelector('meta[property="og:image"]');
      if (og) og.setAttribute('content', C.hero.image);
    }
    if (C.seo) {
      if (C.seo.title) document.title = C.seo.title;
      var desc = document.querySelector('meta[name="description"]');
      if (desc && C.seo.description) desc.setAttribute('content', C.seo.description);
    }

    // hero bullet points
    var points = document.getElementById('heroPoints');
    if (points && C.hero && C.hero.points) {
      points.innerHTML = '';
      C.hero.points.forEach(function (t) { points.appendChild(node('li', null, t)); });
    }

    // services
    var services = document.getElementById('servicesGrid');
    if (services && C.services && C.services.items) {
      services.innerHTML = '';
      C.services.items.forEach(function (item) {
        var card = node('article', 'card reveal');
        card.appendChild(iconBox(item.icon));
        card.appendChild(node('h3', null, item.title));
        card.appendChild(node('p', null, item.text));
        services.appendChild(card);
      });
    }

    // prices
    var prices = document.getElementById('pricesGrid');
    if (prices && C.prices) {
      prices.innerHTML = '';
      var list = C.prices.items || [];
      if (!list.length) {
        // no prices yet: hide the section and its links until the manager adds some
        var section = document.getElementById('prices');
        if (section) section.hidden = true;
        Array.prototype.forEach.call(document.querySelectorAll('a[href="#prices"]'), function (a) {
          a.hidden = true;
        });
      } else {
        list.forEach(function (item) {
          var card = node('article', 'price reveal');
          var main = node('div', 'price-main');
          main.appendChild(node('h3', null, item.title));
          if (item.detail) main.appendChild(node('p', null, item.detail));
          card.appendChild(main);
          card.appendChild(node('span', 'price-value', item.price || 'حسب الطلب'));
          prices.appendChild(card);
        });
      }
    }

    // destinations
    var dests = document.getElementById('destGrid');
    if (dests && C.destinations && C.destinations.items) {
      dests.innerHTML = '';
      C.destinations.items.forEach(function (item) {
        var card = node('article', 'dest reveal');
        var head = node('div', 'dest-head');
        var ib = node('span', 'dest-icon');
        ib.innerHTML = ICONS[item.icon] || ICONS.compass;
        head.appendChild(ib);
        head.appendChild(node('h3', null, item.title));
        card.appendChild(head);
        var chips = node('ul', 'chips');
        (item.chips || []).forEach(function (c) { chips.appendChild(node('li', null, c)); });
        card.appendChild(chips);
        dests.appendChild(card);
      });
    }

    // stays
    var stays = document.getElementById('stayGrid');
    if (stays && C.stays && C.stays.items) {
      stays.innerHTML = '';
      C.stays.items.forEach(function (item, i) {
        var fig = node('figure', 'stay');
        fig.setAttribute('data-slot', 'stay' + (i + 1));
        var img = node('img');
        img.src = item.image || ('assets/img/stay' + (i + 1) + '.jpg');
        img.alt = item.alt || item.title || '';
        img.loading = 'lazy';
        fig.appendChild(img);
        var empty = node('div', 'stay-empty');
        empty.setAttribute('aria-hidden', 'true');
        empty.appendChild(node('span', 'stay-plus', '+'));
        fig.appendChild(empty);
        fig.appendChild(node('figcaption', null, item.title));
        stays.appendChild(fig);
      });
    }

    // why ticks
    var ticks = document.getElementById('whyTicks');
    if (ticks && C.why && C.why.ticks) {
      ticks.innerHTML = '';
      C.why.ticks.forEach(function (t) { ticks.appendChild(node('li', null, t)); });
    }

    // contact facts
    var facts = document.getElementById('contactFacts');
    if (facts && C.contact) {
      facts.innerHTML = '';
      var rows = [
        { icon: 'phone', label: 'الهاتف', value: C.contact.phone_display, ltr: true },
        { icon: 'location', label: 'المكان', value: C.contact.address },
        { icon: 'calendar', label: 'الحجز', value: C.contact.booking }
      ];
      rows.forEach(function (r) {
        if (!r.value) return;
        var li = node('li');
        var ib = node('span', 'cf-icon');
        ib.innerHTML = ICONS[r.icon];
        li.appendChild(ib);
        var wrap = node('span');
        wrap.appendChild(node('strong', null, r.label));
        var val = node('span', null, r.value);
        if (r.ltr) val.setAttribute('dir', 'ltr');
        wrap.appendChild(val);
        li.appendChild(wrap);
        facts.appendChild(li);
      });
    }

    applyPhotoOverrides();
    observeReveals();
  }

  // Photos: local overrides from the old admin page, and an empty state when a photo is missing.
  function applyPhotoOverrides() {
    try {
      document.querySelectorAll('.stay').forEach(function (fig) {
        var slot = fig.getAttribute('data-slot');
        var img = fig.querySelector('img');
        var saved = slot ? localStorage.getItem('salamPhoto:' + slot) : null;
        if (saved && img) img.src = saved;
        if (!img) return;
        var settle = function () {
          var ok = img.complete && img.naturalWidth > 0;
          fig.classList.toggle('is-empty', !ok);
        };
        img.addEventListener('load', settle);
        img.addEventListener('error', settle);
        settle();
      });
    } catch (e) {}
  }

  var revealed = false;
  function observeReveals() {
    var items = document.querySelectorAll('.reveal');
    if (!items.length) return;
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
      items.forEach(function (el) { io.observe(el); });
    } else {
      items.forEach(function (el) { el.classList.add('is-visible'); });
    }
    window.setTimeout(function () {
      items.forEach(function (el) { el.classList.add('is-visible'); });
    }, 1200);
    revealed = true;
  }

  function boot() {
    var header = document.querySelector('.site-header');
    var onScroll = function () {
      if (!header) return;
      if (window.scrollY > 8) header.classList.add('is-stuck');
      else header.classList.remove('is-stuck');
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    var toggle = document.getElementById('navToggle');
    var nav = document.getElementById('nav');
    if (toggle && nav) {
      toggle.addEventListener('click', function () {
        var open = nav.classList.toggle('is-open');
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      nav.addEventListener('click', function (e) {
        if (e.target.tagName === 'A') {
          nav.classList.remove('is-open');
          toggle.setAttribute('aria-expanded', 'false');
        }
      });
    }

    if (window.SALAM_CONTENT) {
      render(window.SALAM_CONTENT);
    } else {
      // fallback for a page opened straight from disk without content.js
      applyPhotoOverrides();
      observeReveals();
      fetch('content/site.json')
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (json) { if (json) render(json); })
        .catch(function () {});
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
