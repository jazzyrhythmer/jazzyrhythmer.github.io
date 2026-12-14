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

const target = document.getElementById('target');
if (target) {
  target.disabled = false;
  const updateTempo = () => {
    const bpm = target.valueAsNumber;
    const shift = 12 * Math.log2(bpm / 96);
    document.getElementById('bpm').value = bpm + ' BPM';
    document.getElementById('duration').textContent = (480 / bpm).toFixed(2) + ' seconds';
    document.getElementById('pitch').textContent = (shift > 0 ? '+' : '') + shift.toFixed(2) + ' semitones';
    target.setAttribute('aria-valuetext', bpm + ' BPM');
  };
  target.addEventListener('input', updateTempo);
  updateTempo();
}
