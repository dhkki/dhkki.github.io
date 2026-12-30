(() => {
  const ko = document.documentElement.lang === 'ko';
  const names = {
    github:'GitHub', linkedin:'LinkedIn', scholar:'Google Scholar',
    video:ko?'시연 영상':'Video', code:ko?'코드':'Code',
    slides:ko?'발표 자료':'Slides',
    award:ko?'수상 기록':'Award', report:ko?'보고서':'Report',
    notebook:ko?'분석 노트':'Notebook', store:'App Store',
    poster:ko?'포스터':'Poster', record:ko?'활동 기록':'Record'
  };
  for (const list of document.querySelectorAll('[data-links]')) {
    const values = window.portfolioLinks?.[list.dataset.links] || {};
    const existingGitHub = list.querySelector('[data-github]');
    if (existingGitHub && values.github === '') existingGitHub.remove();
    for (const [key, value] of Object.entries(values)) {
      if (!names[key] || typeof value !== 'string' || !/^(https:\/\/[^\s/]+|assets\/[^\s]+)/i.test(value.trim())) continue;
      if (key === 'github' && existingGitHub) {
        existingGitHub.href = value.trim();
        continue;
      }
      if (key === 'code' && list.querySelector('.action-code')) {
        list.querySelector('.action-code').href = value.trim();
        continue;
      }
      const a = document.createElement('a');
      a.href = value.trim();
      a.textContent = names[key];
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      list.append(a);
    }
  }
  const alternate = document.querySelector('.lang a');
  const preserveSection = () => { alternate.hash = location.hash; };
  preserveSection();
  addEventListener('hashchange',preserveSection);
  const extra = document.querySelector('.more');
  function showExtra(){
    const target = document.getElementById(location.hash.slice(1));
    if (extra && target && extra.contains(target)) {
      extra.open = true;
      target.scrollIntoView();
    }
  }
  document.querySelector('a[href="#additional"]')?.addEventListener('click', () => {
    if (extra) extra.open = true;
  });
  showExtra();
  addEventListener('hashchange',showExtra);

  const dialog = document.querySelector('dialog');
  if (!dialog || typeof dialog.showModal !== 'function') return;
  const img = dialog.querySelector('img');
  const label = dialog.querySelector('span');
  for (const link of document.querySelectorAll('figure a')) {
    link.addEventListener('click', e => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      img.src = link.href;
      img.alt = link.querySelector('img').alt;
      label.textContent = link.parentElement.querySelector('figcaption').textContent;
      dialog.showModal();
    });
  }
  dialog.querySelector('button').onclick = () => dialog.close();
  dialog.onclick = e => {if(e.target === dialog) dialog.close();};
})();
