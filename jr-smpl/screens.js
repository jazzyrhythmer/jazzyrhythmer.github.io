'use strict';
// Each picture remembers its own device, including when the tour changes scenes.
const smplScreens = (() => {
  const views = new WeakMap();
  const devices = {tablet: 'iPad', phone: 'iPhone'};

  function render(image) {
    const view = views.get(image);
    const {link, frame, choices, base, name, description, device} = view;
    const deviceName = devices[device];
    const source = base + device + '-' + name + '.png?v=xy1';
    frame.dataset.device = device;
    link.href = source;
    link.setAttribute('aria-label', 'Enlarge ' + description + ' on ' + deviceName);
    image.alt = description + ' on ' + deviceName;
    image.src = source;
    choices.setAttribute('aria-label', description + ' screenshot');
    for (const key of choices.children) {
      key.setAttribute('aria-pressed', String(key.dataset.device === device));
    }
  }

  for (const image of document.querySelectorAll('img[src*="media/tablet-"]')) {
    const [,base,name] = image.getAttribute('src').match(/^(.*media\/)tablet-([A-Z]+)\.png/);
    const link = image.closest('a');
    const frame = link.closest('figure') || document.createElement('figure');
    if (!frame.contains(link)) {
      link.replaceWith(frame);
      frame.append(link);
    }
    frame.classList.add('device-shot');
    const choices = document.createElement('div');
    choices.className = 'device-choice';
    choices.setAttribute('role', 'group');
    for (const [device,title] of Object.entries(devices)) {
      const key = document.createElement('button');
      key.type = 'button';
      key.dataset.device = device;
      key.textContent = title;
      key.onclick = () => {
        const view = views.get(image);
        if (device === view.device) return;
        const top = choices.getBoundingClientRect().top;
        view.device = device;
        render(image);
        // Keep the switch under the pointer on narrow screens.
        const delta = choices.getBoundingClientRect().top - top;
        if (Math.abs(delta) > 1) window.scrollBy(0, delta);
      };
      choices.append(key);
    }
    frame.append(choices);
    views.set(image, {link, frame, choices, base, name, device:'tablet',
      description:image.alt.replace(/ on iPad\b/, '')});
    render(image);
  }
  return {
    show(image, name, description) {
      Object.assign(views.get(image), {name, description});
      render(image);
    }
  };
})();
