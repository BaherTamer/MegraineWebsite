(() => {
  const form = document.querySelector('.contact-form');
  const topics = form.querySelectorAll('.topic');
  const deviceRow = form.querySelector('.device-row');
  const device = form.querySelector('#device');
  const message = form.querySelector('#message');
  const error = form.querySelector('#message-error');
  let topic = topics[0];

  // Only problem reports ask for the device, as in the app's Contact Developer.
  const pick = (button) => {
    topic = button;
    topics.forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
    deviceRow.hidden = button !== topics[0];
    message.placeholder = button.dataset.hint;
  };

  const showError = (on) => {
    error.hidden = !on;
    message.setAttribute('aria-invalid', String(on));
  };

  topics.forEach((b) => b.addEventListener('click', () => pick(b)));
  message.addEventListener('input', () => { if (message.value.trim()) showError(false); });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const text = message.value.trim();
    if (!text) {
      showError(true);
      message.focus();
      return;
    }
    const lines = [text];
    if (!deviceRow.hidden && device.value.trim()) lines.push('', `Device: ${device.value.trim()}`);
    // encodeURIComponent, not a form GET: Mail apps read "+" literally, so spaces must be %20.
    const subject = encodeURIComponent(`Megraine: ${topic.dataset.topic}`);
    const body = encodeURIComponent(lines.join('\n'));
    window.location.href = `mailto:megraine.app@proton.me?subject=${subject}&body=${body}`;
  });
})();
