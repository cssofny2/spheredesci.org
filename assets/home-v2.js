(() => {
  const navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('bg-deepspace/90', window.scrollY > 50);
      navbar.classList.toggle('shadow-lg', window.scrollY > 50);
    }, { passive: true });
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { root: null, rootMargin: '0px', threshold: 0.1 });
  document.querySelectorAll('.fade-in-up').forEach((el) => observer.observe(el));

  const form = document.querySelector('form[action^="https://formsubmit.co/"]');
  if (form) {
    form.addEventListener('submit', () => {
      if (!form.checkValidity()) return;
      const btn = document.getElementById('submitBtn');
      if (!btn) return;
      btn.textContent = 'Submitting Registration...';
      btn.classList.add('opacity-75', 'cursor-not-allowed');
      setTimeout(() => { btn.disabled = true; }, 0);
    });
  }

  if (new URLSearchParams(window.location.search).get('registered') === '1') {
    const btn = document.getElementById('submitBtn');
    const successDiv = document.getElementById('formSuccess');
    if (btn && successDiv) {
      btn.classList.add('hidden');
      successDiv.classList.remove('hidden');
      const heading = document.createElement('div');
      heading.className = 'flex items-center justify-center mb-3';
      const title = document.createElement('span');
      title.className = 'font-bold text-xl text-slate-900';
      title.textContent = 'Registration Received';
      heading.append(title);
      const thanks = document.createElement('p');
      thanks.className = 'text-slate-700 mb-2';
      thanks.textContent = 'Thank you for your interest in Project S.P.H.E.R.E.';
      const note = document.createElement('div');
      note.className = 'bg-emerald-50 border border-emerald-700 rounded p-3 mt-3 inline-block text-left';
      const noteText = document.createElement('p');
      noteText.className = 'text-emerald-800 font-mono text-xs mb-1';
      noteText.textContent = 'A confirmation email with a copy of your submission is on its way.';
      const spam = document.createElement('p');
      spam.className = 'text-slate-600 text-xs mt-2';
      spam.textContent = "If you don't see it within a few minutes, check your spam folder.";
      note.append(noteText, spam);
      successDiv.replaceChildren(heading, thanks, note);
      history.replaceState(null, '', window.location.pathname + '#join');
      document.getElementById('join')?.scrollIntoView();
    }
  }
})();
