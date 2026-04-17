/**
 * MSTUDiO - Pure-CSS-Theme
 * Mobile Menu Toggle
 */
(function() {
    const articles = document.querySelectorAll('.mod_article:has(.parallax-bg-image), .mod_article.parallax');
    if (!articles.length) return;

    const setMinHeight = () => {
        articles.forEach(el => {
            const bg = el.querySelector('.parallax-bg-image[data-img-width]');
            if (!bg) return;
            const w = parseInt(bg.dataset.imgWidth);
            const h = parseInt(bg.dataset.imgHeight);
            if (!w || !h) return;
            el.style.minHeight = Math.round(el.offsetWidth * (h / w)) + 'px';
        });
    };

    const update = () => {
        articles.forEach(el => {
            const bg = el.querySelector('.parallax-bg-image');
            if (!bg) return;
            const rect = el.getBoundingClientRect();
            if (rect.bottom < 0 || rect.top > window.innerHeight) return;
            // progress: 0 = Artikel tritt von unten ein, 1 = Artikel verlässt nach oben
            // shift: −80px (unten) → +80px (oben) = 160px Gesamtweg
            const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
            bg.style.transform = `translateY(${(progress - 0.5) * -280}px)`;
        });
    };

    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', () => { setMinHeight(); update(); }, { passive: true });
    setMinHeight();
    update();
})();

(function() {
    const header = document.querySelector('header');
    if (!header) return;
    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
})();

(function() {
    const articles = Array.from(document.querySelectorAll('main .mod_article[data-title]'))
        .filter(el => el.dataset.title.trim() !== '');
    if (articles.length < 2) return;

    const nav = document.createElement('nav');
    nav.className = 'articlenav-slideout';
    nav.setAttribute('aria-label', 'Abschnittsnavigation');

    articles.forEach(article => {
        if (!article.id) return;
        const tab = document.createElement('a');
        tab.href = '#' + article.id;
        tab.className = 'articlenav-tab';
        tab.title = article.dataset.title;
        tab.innerHTML =
            '<span class="articlenav-tab__icon" aria-hidden="true">' +
            '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none">' +
            '<circle cx="12" cy="12" r="8" stroke="currentColor" stroke-width="2.5"/>' +
            '</svg></span>' +
            '<span class="articlenav-tab__label">' + article.dataset.title + '</span>';
        tab.addEventListener('click', e => {
            e.preventDefault();
            article.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
        nav.appendChild(tab);
    });

    document.body.appendChild(nav);

    const tabs = Array.from(nav.querySelectorAll('.articlenav-tab'));
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            const idx = articles.indexOf(entry.target);
            if (idx < 0) return;
            tabs[idx].classList.toggle('is-active', entry.isIntersecting);
            tabs[idx].setAttribute('aria-current', entry.isIntersecting ? 'true' : 'false');
        });
    }, { rootMargin: '0px 0px -60% 0px', threshold: 0 });

    articles.forEach(a => observer.observe(a));
})();

(function() {
    const link = document.querySelector('a[data-toplink]');
    if (!link) return;
    link.classList.add('is-hidden');
    window.addEventListener('scroll', () => {
        link.classList.toggle('is-hidden', window.scrollY < 300);
    }, { passive: true });
})();

(function() {
    const hint = document.querySelector('.hero-scroll-hint');
    if (!hint) return;
    hint.addEventListener('click', e => {
        e.preventDefault();
        hint.closest('.mod_article')
            ?.nextElementSibling
            ?.scrollIntoView({ behavior: 'smooth' });
    });
})();

(function() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const elements = [];

    [
        ['main .mod_article h2', 'up'],
        ['.lead',                'fade'],
        ['blockquote',           'left'],
        ['.content-image',       'scale'],
    ].forEach(([sel, anim]) => {
        document.querySelectorAll(sel).forEach(el => {
            el.dataset.anim = anim;
            elements.push(el);
        });
    });

    [
        '.content-text.card',
        '.facts > div',
        '.icon-tile',
        '.value',
    ].forEach(sel => {
        const groups = new Map();
        document.querySelectorAll(sel).forEach(el => {
            const p = el.parentElement;
            if (!groups.has(p)) groups.set(p, []);
            groups.get(p).push(el);
        });
        groups.forEach(children => {
            children.forEach((el, i) => {
                el.dataset.anim = 'up';
                el.style.setProperty('--anim-delay', `${i * 0.08}s`);
                elements.push(el);
            });
        });
    });

    document.querySelectorAll('.timeline-card').forEach((el, i) => {
        el.dataset.anim = i % 2 === 0 ? 'left' : 'right';
        elements.push(el);
    });

    if (!elements.length) return;

    // Bereits im Viewport → sofort sichtbar, nicht beobachten
    const toObserve = elements.filter(el => {
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) {
            el.classList.add('in-view');
            return false;
        }
        return true;
    });

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
        });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0 });

    toObserve.forEach(el => observer.observe(el));
})();

document.addEventListener('DOMContentLoaded', function() {
    const burger = document.querySelector('.mobile-menu-toggle');
    const nav = document.querySelector('.nav-main');

    if (burger && nav) {
        function closeMenu() {
            nav.classList.remove('is-active');
            burger.classList.remove('is-active');
            document.body.style.overflow = '';
            burger.setAttribute('aria-expanded', false);
        }

        burger.addEventListener('click', function(e) {
            e.preventDefault();
            const isActive = nav.classList.toggle('is-active');
            burger.classList.toggle('is-active');
            document.body.style.overflow = isActive ? 'hidden' : '';
            burger.setAttribute('aria-expanded', isActive);
        });

        nav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', closeMenu);
        });
    }
});
