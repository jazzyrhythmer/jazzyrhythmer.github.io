document.querySelectorAll('.studio-view').forEach(view => {
  const choices = view.querySelectorAll('.studio-views a');
  const image = view.querySelector('img');
  choices.forEach(choice => {
    choice.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button) return;
      event.preventDefault();
      choices.forEach(item => item.removeAttribute('aria-current'));
      choice.setAttribute('aria-current', 'true');
      image.src = choice.href;
      image.alt = choice.dataset.label;
      view.querySelector('figcaption span').textContent = image.alt;
      view.querySelectorAll('.studio-screen, figcaption a').forEach(link => {
        link.href = choice.href;
      });
    });
  });
});
