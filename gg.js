
import { animate, inView, stagger } from "https://cdn.jsdelivr.net/npm/motion@latest/+esm";

const onReady = (fn) => {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', fn, { once: true });
  } else {
    fn();
  }
};

onReady(() => {
  const projectsData = {
    restaurant: {
      title: 'Restaurant Management',
      desc: 'Conceptual UI/UX design for a restaurant management system with dashboard, orders, and analytics.',
      tags: ['UI/UX', 'Dashboard', 'Analytics'],
      image: 'assets/rms.png',
      designUrl: '#',
      wireframeUrl: '#'
    },
    'ecommerce-discovery': {
      title: 'E-Commerce Platform',
      desc: 'Complete UI/UX design for a restaurant + discovery platform with featured products, categories, and checkout.',
      tags: ['UI/UX', 'E-Commerce', 'Checkout'],
      image: 'assets/project-2.jpg',
      designUrl: '#',
      wireframeUrl: '#'
    },
    'ecommerce-fashion': {
      title: 'E-Commerce Platform',
      desc: 'Complete UI/UX design for a fashion + discovery platform with modern visuals, onboarding, and product pages.',
      tags: ['UI/UX', 'Fashion', 'Onboarding'],
      image: 'assets/project-3.jpg',
      designUrl: '#',
      wireframeUrl: '#'
    }
  };

  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const projectDetailEl = document.getElementById('projectDetail');
  if (projectDetailEl) {
    const params = new URLSearchParams(window.location.search);
    const projectKey = params.get('project') || 'restaurant';
    const tab = params.get('tab');

    const project = projectsData[projectKey] || projectsData.restaurant;

    const titleEl = document.getElementById('projectTitle');
    const descEl = document.getElementById('projectDesc');
    const tagsEl = document.getElementById('projectTags');
    const imgEl = document.getElementById('projectImg');
    const imgFallbackEl = document.getElementById('projectImgFallback');
    const designLinkEl = document.getElementById('projectDesignLink');
    const wireframeLinkEl = document.getElementById('projectWireframeLink');

    if (titleEl) titleEl.textContent = project.title;
    if (descEl) descEl.textContent = project.desc;

    if (tagsEl) {
      tagsEl.innerHTML = '';
      project.tags.forEach((t) => {
        const tag = document.createElement('span');
        tag.className = 'project-detail-tag';
        tag.textContent = t;
        tagsEl.appendChild(tag);
      });
    }

    if (designLinkEl) designLinkEl.href = project.designUrl;
    if (wireframeLinkEl) wireframeLinkEl.href = project.wireframeUrl;

    if (imgEl) {
      const src = project.image || '';
      if (!src) {
        imgEl.style.display = 'none';
        if (imgFallbackEl) imgFallbackEl.style.display = 'grid';
      } else {
        imgEl.src = src;
        imgEl.onload = () => {
          imgEl.style.display = 'block';
          if (imgFallbackEl) imgFallbackEl.style.display = 'none';
        };
        imgEl.onerror = () => {
          imgEl.style.display = 'none';
          if (imgFallbackEl) imgFallbackEl.style.display = 'grid';
        };
      }
    }

    document.title = `${project.title} | My Portfolio`;

    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      animate(
        projectDetailEl,
        { opacity: [0, 1], transform: ['translateY(10px)', 'translateY(0px)'] },
        { duration: 0.6, easing: 'ease-out' }
      );
    }

    if (tab === 'wireframe') {
      wireframeLinkEl?.focus?.();
    }
  }

  const backToTopBtn = document.getElementById('backToTop');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const updateBackToTopVisibility = () => {
    if (!backToTopBtn) return;
    const show = window.scrollY > 400;
    backToTopBtn.classList.toggle('is-visible', show);
  };

  updateBackToTopVisibility();
  window.addEventListener('scroll', updateBackToTopVisibility, { passive: true });

  backToTopBtn?.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion.matches ? 'auto' : 'smooth'
    });
  });

  if (prefersReducedMotion.matches) return;

  const revealStagger = (containerSelector, itemSelector) => {
    const container = document.querySelector(containerSelector);
    if (!container) return;

    const items = Array.from(container.querySelectorAll(itemSelector));
    if (items.length === 0) return;

    animate(
      items,
      { opacity: 0, transform: 'translateY(14px)' },
      { duration: 0 }
    );

    inView(
      container,
      () => {
        animate(
          items,
          { opacity: 1, transform: 'translateY(0px)' },
          {
            duration: 0.65,
            easing: 'ease-out',
            delay: stagger(0.09)
          }
        );
      },
      { amount: 0.2 }
    );
  };

  revealStagger('.projects-grid', '.proj-card');
  revealStagger('.tool-grid', '.tool-card');
  revealStagger('.stats-grid', '.stat-card');
  revealStagger('.contact-content', '.contact-card, .contact-aside');
});
