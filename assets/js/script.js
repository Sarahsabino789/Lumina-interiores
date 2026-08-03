 
    /* ═══════════════════════════════════════════════════════════════
   Lumina Interiores & Conceito — JS simples, 100% front-end.
   Sem backend, sem banco de dados. Apenas HTML + CSS (Tailwind) + JS.
   ═══════════════════════════════════════════════════════════════ */
(() => {
  'use strict';
 
  /* ─── 1. WhatsApp: mensagens personalizadas, montadas no navegador ──
     Cada link tem um href de segurança (número puro, sem texto) e um
     atributo data-wa-message com o texto em português puro (sem
     encoding manual). O JS monta a URL final com encodeURIComponent,
     então não há texto pré-codificado "engessado" no HTML.
  ──────────────────────────────────────────────────────────────── */
  const WHATSAPP_NUMBER = '5521998765432';
 
  function buildWhatsAppURL(message) {
    const base = `https://wa.me/${WHATSAPP_NUMBER}`;
    return message ? `${base}?text=${encodeURIComponent(message)}` : base;
  }
 
  function wireWhatsAppLinks() {
    document.querySelectorAll('[data-wa-message]').forEach((link) => {
      link.setAttribute('href', buildWhatsAppURL(link.dataset.waMessage));
      // Navegação na mesma aba (sem target="_blank"), conforme solicitado.
      link.removeAttribute('target');
      link.removeAttribute('rel');
    });
  }
 
  /* ─── 2. Menu mobile ─────────────────────────────────────────── */
  function initMobileNav() {
    const toggle = document.getElementById('nav-toggle');
    const nav = document.getElementById('mobile-nav');
    const iconMenu = document.getElementById('icon-menu');
    const iconClose = document.getElementById('icon-close');
    if (!toggle || !nav) return;
 
    toggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(isOpen));
      toggle.setAttribute('aria-label', isOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação');
      iconMenu?.classList.toggle('hidden', isOpen);
      iconClose?.classList.toggle('hidden', !isOpen);
    });
 
    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Abrir menu de navegação');
        iconMenu?.classList.remove('hidden');
        iconClose?.classList.add('hidden');
      });
    });
  }
 
  /* ─── 3. CTA do header aparece ao rolar a página ────────────── */
  function initHeaderCta() {
    const cta = document.getElementById('header-cta');
    if (!cta) return;
    const reveal = () => cta.classList.toggle('hidden', window.scrollY < 260);
    reveal();
    window.addEventListener('scroll', reveal, { passive: true });
  }
 
  /* ─── 4. Scroll reveal (IntersectionObserver) ───────────────── */
  function initScrollReveal() {
    const items = document.querySelectorAll('.reveal');
    if (!items.length) return;
 
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('visible'));
      return;
    }
 
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -40px 0px' });
 
    items.forEach((el) => observer.observe(el));
  }
 
  /* ─── 5. Ano do rodapé ───────────────────────────────────────── */
  function initFooterYear() {
    const el = document.getElementById('year');
    if (el) el.textContent = new Date().getFullYear();
  }
 
  document.addEventListener('DOMContentLoaded', () => {
    wireWhatsAppLinks();
    initMobileNav();
    initHeaderCta();
    initScrollReveal();
    initFooterYear();
  });
})();

/* PRELOADER */ 

const preloader = document.getElementById('pl');

function hidePreloader() {
  if (!preloader) return;
  preloader.classList.add('hidden');
  setTimeout(() => preloader.close(), 900); 
}

if (document.readyState === 'complete') {
  setTimeout(hidePreloader, 4500);
} else {
  document.addEventListener('DOMContentLoaded', () => {
    setTimeout(hidePreloader, 4500);
  });
}

const darkmode = document.getElementById('darkpage');

darkmode.addEventListener('click', () => 
  {
  document.body.classList.toggle('dark');

  document.querySelectorAll('.card').forEach((card) => 
    {
    card.classList.toggle('darkcard');
  }
)
  document.querySelectorAll('.darkstubborncards').forEach((card) => {
    card.classList.toggle('darkcardlist');
  }); 

  document.getElementById('header').classList.toggle('darkheader');

  darkmode.classList.toggle('btn-dark');
  darkmode.classList.toggle('btn-off-dark');
  
  if (darkmode.classList.contains('btn-dark')) {
    
       darkmode.innerHTML = '<svg width="30" height="30"  fill="#ffffff" viewBox="0 0 35 35" data-name="Layer 2" xmlns="http://www.w3.org/2000/svg"><path d="M18.44 34.68a18 18 0 0 1-2.94-.24 18.18 18.18 0 0 1-15-20.86A18.06 18.06 0 0 1 9.59.63a2.42 2.42 0 0 1 2.61.16 2.39 2.39 0 0 1 1 2.41l-1.3-.1 1.23.22A15.66 15.66 0 0 0 23.34 21a15.8 15.8 0 0 0 8.47.53A2.44 2.44 0 0 1 34.47 25a18.18 18.18 0 0 1-16.03 9.68M10.67 2.89a15.67 15.67 0 0 0-5 22.77A15.66 15.66 0 0 0 32.18 24a18.5 18.5 0 0 1-9.65-.64A18.18 18.18 0 0 1 10.67 2.89"/></svg>Dark Mode';
    darkmode.setAttribute('aria-label', 'Ativar modo escuro');
  } else {
    darkmode.innerHTML = '<svg width="25" height="25" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12 0 8 4H3v5l-3 3 3 3v6h6l3 3 3-3h6v-6l3-3-3-3V4h-5z" fill="#f39c12"/><path d="M21 11.936a9 9 0 1 1-18 0 9 9 0 0 1 18 0" fill="#f1c40f"/></svg>Light Mode';
     darkmode.setAttribute('aria-label', 'Ativar modo claro');
  }

  document.getElementById('icon-menu').classList.toggle('dark-toogle');
})