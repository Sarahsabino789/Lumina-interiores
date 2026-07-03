 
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
  setTimeout(() => preloader.close(), 500);
}

if (document.readyState === 'complete') {
  setTimeout(hidePreloader, 4500);
} else {
  document.addEventListener('DOMContentLoaded', () => {
    setTimeout(hidePreloader, 4500);
  });
}