// Viswire Website Interactive Scripts
document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Menu Toggle
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
      const isExpanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
      mobileMenuBtn.setAttribute('aria-expanded', String(!isExpanded));
    });
  }

  // 2. Highlight Active Navigation Link
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('[data-nav-link]').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      link.classList.add('text-amber-400', 'font-semibold');
      link.classList.remove('text-slate-300');
    }
  });

  // 3. Interactive Tab Switchers (Software Architecture / Hardware Specs)
  document.querySelectorAll('[data-tab-group]').forEach(group => {
    const buttons = group.querySelectorAll('[data-tab-btn]');
    const panels = group.querySelectorAll('[data-tab-panel]');
    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-tab-btn');
        buttons.forEach(b => {
          b.classList.remove('bg-amber-500', 'text-slate-950', 'font-semibold', 'border-amber-500');
          b.classList.add('bg-slate-900/80', 'text-slate-300', 'border-slate-700/70');
        });
        btn.classList.remove('bg-slate-900/80', 'text-slate-300', 'border-slate-700/70');
        btn.classList.add('bg-amber-500', 'text-slate-950', 'font-semibold', 'border-amber-500');

        panels.forEach(panel => {
          if (panel.getAttribute('data-tab-panel') === target) {
            panel.classList.remove('hidden');
          } else {
            panel.classList.add('hidden');
          }
        });
      });
    });
  });

  // 4. Publications & Research Filter (research.html)
  const pubSearch = document.getElementById('pub-search');
  const pubFilterBtns = document.querySelectorAll('[data-pub-filter]');
  const pubCards = document.querySelectorAll('[data-pub-item]');

  if (pubCards.length > 0) {
    let activeCategory = 'all';

    const filterPublications = () => {
      const query = pubSearch ? pubSearch.value.toLowerCase().trim() : '';
      pubCards.forEach(card => {
        const cat = card.getAttribute('data-category') || '';
        const text = card.textContent.toLowerCase();
        const matchesCat = activeCategory === 'all' || cat.includes(activeCategory);
        const matchesQuery = !query || text.includes(query);
        card.classList.toggle('hidden', !(matchesCat && matchesQuery));
      });
    };

    pubFilterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        activeCategory = btn.getAttribute('data-pub-filter');
        pubFilterBtns.forEach(b => {
          b.classList.remove('bg-amber-500', 'text-slate-950', 'font-semibold');
          b.classList.add('bg-slate-800/80', 'text-slate-300');
        });
        btn.classList.remove('bg-slate-800/80', 'text-slate-300');
        btn.classList.add('bg-amber-500', 'text-slate-950', 'font-semibold');
        filterPublications();
      });
    });

    if (pubSearch) {
      pubSearch.addEventListener('input', filterPublications);
    }
  }

  // 5. Request a Demo / Lab Quote Interactive Form Handler (contact.html)
  const quoteForm = document.getElementById('viswire-quote-form');
  const formSuccess = document.getElementById('form-success-banner');
  if (quoteForm && formSuccess) {
    quoteForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const formData = new FormData(quoteForm);
      const name = formData.get('fullName') || 'Partner';
      const org = formData.get('organization') || 'your institution';
      const selectedModules = formData.getAll('modules');
      const summaryEl = document.getElementById('form-success-summary');
      if (summaryEl) {
        summaryEl.textContent = `Thank you, ${name} (${org}). Your inquiry covering ${selectedModules.length ? selectedModules.join(', ') : 'Viswire Simulation Solutions'} has been logged. Connect your backend endpoint or mailto handler in assets/js/main.js for live routing.`;
      }
      formSuccess.classList.remove('hidden');
      quoteForm.reset();
      formSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }

  // 6. Pre-select module in contact form if passed via URL query (?module=...)
  const urlParams = new URLSearchParams(window.location.search);
  const preselectModule = urlParams.get('module');
  if (preselectModule) {
    const checkbox = document.querySelector(`input[name="modules"][value="${preselectModule}"]`);
    if (checkbox) checkbox.checked = true;
  }
});
