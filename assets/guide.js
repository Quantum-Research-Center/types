// Highlight the section being read in the guide's table of contents, without changing the URL.
(() => {
  const contents = document.querySelector('.contents');
  if (!contents) return;
  const links = [...contents.querySelectorAll('a[href^="#"]')];
  const sections = links.map(link => document.querySelector(link.hash));
  function mark() {
    const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
    let current = 0;
    sections.forEach((section, i) => {
      if (section && (atEnd || section.getBoundingClientRect().top <= 140)) current = i;
    });
    links.forEach((link, i) => i === current ? link.setAttribute('aria-current', 'location') : link.removeAttribute('aria-current'));
  }
  addEventListener('scroll', mark, {passive: true});
  addEventListener('resize', mark);
  addEventListener('load', mark);
  mark();
})();
