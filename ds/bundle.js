/* @ds-bundle: {"format":4,"namespace":"MarigonaSun","components":[{"name":"Button"},{"name":"TextLink"},{"name":"Eyebrow"},{"name":"SectionHeader"},{"name":"Input"},{"name":"Select"},{"name":"AvailabilityBadge"},{"name":"AreaRange"},{"name":"HouseCard"},{"name":"StatFact"},{"name":"FeatureTile"},{"name":"Breadcrumbs"},{"name":"SiteNav"},{"name":"SiteFooter"}]} */
(function () {
  var R = window.React, h = R.createElement;
  function cx() { return Array.prototype.filter.call(arguments, Boolean).join(' '); }
  var LOGO = {
    lockupBlack: '/_blob/435e08471c8370cfd5622c8c5c3f5a58',
    lockupWhite: '/_blob/ab612f49cafc1befb984f7674329fdc0',
    markWhite: '/_blob/d3d6c0ecd8bd9ed2cea5dd3818b1046d'
  };

  function Button(p) {
    var variant = p.variant || 'primary', size = p.size || 'md';
    var rest = Object.assign({}, p); delete rest.variant; delete rest.size; delete rest.href; delete rest.className;
    var cls = cx('ms-btn', 'ms-btn-' + variant, 'ms-btn-' + size, p.className);
    if (p.href) return h('a', Object.assign({}, rest, { href: p.href, className: cls }), p.children);
    return h('button', Object.assign({ type: 'button' }, rest, { className: cls }), p.children);
  }

  function TextLink(p) {
    return h('a', { href: p.href || '#', className: cx('ms-link', p.arrow && 'ms-link-arrow', p.className) }, p.children);
  }

  function Eyebrow(p) {
    return h('p', { className: cx('ms-eyebrow', p.className) }, p.children);
  }

  function SectionHeader(p) {
    var Tag = p.as || 'h2';
    return h('div', { className: cx('ms-sh', p.align === 'center' && 'ms-sh-center', p.className) },
      p.eyebrow ? h(Eyebrow, null, p.eyebrow) : null,
      h(Tag, null, p.title),
      p.lead ? h('p', { className: 'ms-lead' }, p.lead) : null);
  }

  var uid = 0;
  function Input(p) {
    var id = p.id || ('ms-in-' + (++uid));
    var rest = Object.assign({}, p); ['label', 'help', 'error', 'id', 'className'].forEach(function (k) { delete rest[k]; });
    return h('div', { className: cx('ms-field', p.error && 'ms-invalid', p.className) },
      h('label', { htmlFor: id }, p.label),
      h('input', Object.assign({ id: id, 'aria-invalid': p.error ? 'true' : undefined }, rest)),
      p.error ? h('span', { className: 'ms-err' }, p.error) : (p.help ? h('span', { className: 'ms-help' }, p.help) : null));
  }

  function Select(p) {
    var id = p.id || ('ms-sel-' + (++uid));
    var rest = Object.assign({}, p); ['label', 'options', 'help', 'id', 'className', 'placeholder'].forEach(function (k) { delete rest[k]; });
    var opts = (p.options || []).map(function (o) {
      var v = typeof o === 'string' ? o : o.value, l = typeof o === 'string' ? o : o.label;
      return h('option', { key: v, value: v }, l);
    });
    if (p.placeholder) opts.unshift(h('option', { key: '__ph', value: '' }, p.placeholder));
    return h('div', { className: cx('ms-field', p.className) },
      h('label', { htmlFor: id }, p.label),
      h('select', Object.assign({ id: id }, rest), opts),
      p.help ? h('span', { className: 'ms-help' }, p.help) : null);
  }

  var STATUS = { available: 'E lirë', reserved: 'E rezervuar', last: 'E fundit', sold: 'E shitur' };
  function AvailabilityBadge(p) {
    var s = p.status || 'available';
    return h('span', { className: 'ms-badge ms-badge-' + s }, p.children || STATUS[s]);
  }

  function AreaRange(p) {
    var txt = p.max && p.max !== p.min ? (p.min + '–' + p.max) : String(p.min);
    return h('span', { className: cx('ms-area', p.size === 'sm' && 'ms-area-sm') }, txt + ' m²');
  }

  function HouseCard(p) {
    return h('a', { href: p.href || '#', className: 'ms-card' },
      h('div', { className: 'ms-card-img' }, p.image ? h('img', { src: p.image, alt: p.imageAlt || '', loading: 'lazy' }) : null),
      h('div', { className: 'ms-card-body' },
        h('div', { className: 'ms-card-top' },
          h('h3', { className: 'ms-card-name' }, p.name),
          p.status ? h(AvailabilityBadge, { status: p.status }) : null),
        p.meta ? h('span', { className: 'ms-card-meta' }, p.meta) : null,
        h('div', { className: 'ms-card-foot' },
          h(AreaRange, { min: p.areaMin, max: p.areaMax }),
          h('span', { className: 'ms-link ms-link-arrow', 'aria-hidden': 'true' }, p.cta || 'Më shumë'))));
  }

  function StatFact(p) {
    return h('div', { className: 'ms-stat' },
      h('span', { className: 'ms-stat-fig' }, p.value, p.unit ? h('small', null, p.unit) : null),
      h('span', { className: 'ms-stat-label' }, p.label));
  }

  function Petal() {
    return h('svg', { viewBox: '0 0 28 28', fill: 'none', stroke: 'currentColor', strokeWidth: 1.25, 'aria-hidden': 'true' },
      h('path', { d: 'M6 22 V14 A8 8 0 0 1 14 6 A8 8 0 0 1 22 14 A8 8 0 0 1 14 22 Z', transform: 'rotate(135 14 14)' }));
  }
  function FeatureTile(p) {
    return h('div', { className: 'ms-feature' }, h(Petal), h('h3', null, p.title), p.children ? h('p', null, p.children) : null);
  }

  function Breadcrumbs(p) {
    var items = p.items || [];
    return h('nav', { 'aria-label': 'Breadcrumb' }, h('ol', { className: 'ms-crumbs' }, items.map(function (it, i) {
      var last = i === items.length - 1;
      return h('li', { key: i }, last ? h('span', { 'aria-current': 'page' }, it.label) : h('a', { href: it.href || '#' }, it.label));
    })));
  }

  var NAV = [{ label: 'Marigona Sun', href: '/' }, { label: 'Shtëpitë', href: '/shtepite' }, { label: 'Masterplani', href: '/masterplani' }, { label: 'Kontakti', href: '/kontakti' }];
  function SiteNav(p) {
    var links = p.links || NAV, transparent = p.variant === 'transparent';
    return h('header', { className: cx('ms-nav', p.scrolled && 'ms-scrolled', transparent && 'ms-transparent') },
      h('a', { href: '/', className: 'ms-nav-logo', 'aria-label': 'Marigona Sun' }, h('img', { src: transparent ? LOGO.lockupWhite : LOGO.lockupBlack, alt: 'Marigona Sun' })),
      h('nav', { 'aria-label': 'Kryesore' }, h('ul', null, links.map(function (l) {
        return h('li', { key: l.label }, h('a', { href: l.href, 'aria-current': p.current === l.label ? 'page' : undefined }, l.label));
      }))),
      h(Button, { variant: transparent ? 'inverse' : 'primary', size: 'sm', href: '/katalogu' }, p.cta || 'Katalogu'));
  }

  function SiteFooter(p) {
    return h('footer', { className: 'ms-footer' },
      h('div', { className: 'ms-footer-grid' },
        h('div', null, h('img', { src: LOGO.lockupWhite, alt: 'Marigona Sun' }),
          h('p', { className: 'ms-footer-quote' }, p.quote || 'Marigona Sun nuk është vetëm një vendbanim, por një stil jetese.')),
        h('div', null, h('h4', null, 'Lagjja'), h('ul', null,
          ['Shtëpitë', 'Masterplani', 'Finesat e lagjes', 'Katalogu'].map(function (t) { return h('li', { key: t }, h('a', { href: '#' }, t)); }))),
        h('div', null, h('h4', null, 'Kontakti'), h('ul', null,
          h('li', null, h('a', { href: 'https://wa.me/38348226111' }, 'WhatsApp +383 48 226 111')),
          h('li', null, h('a', { href: 'https://instagram.com/marigonasun' }, 'Instagram @marigonasun')),
          h('li', null, h('a', { href: '/kontakti' }, 'Rezervo një vizitë'))))),
      h('div', { className: 'ms-footer-base' }, h('span', null, '© ' + (p.year || '2026') + ' Marigona Sun'), h('span', null, 'SQ · EN · DE')));
  }

  window.MarigonaSun = Object.assign(window.MarigonaSun || {}, {
    Button: Button, TextLink: TextLink, Eyebrow: Eyebrow, SectionHeader: SectionHeader, Input: Input, Select: Select,
    AvailabilityBadge: AvailabilityBadge, AreaRange: AreaRange, HouseCard: HouseCard, StatFact: StatFact, FeatureTile: FeatureTile,
    Breadcrumbs: Breadcrumbs, SiteNav: SiteNav, SiteFooter: SiteFooter, LOGO: LOGO
  });
})();
