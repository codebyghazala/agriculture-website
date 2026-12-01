document.addEventListener('DOMContentLoaded', () => {
  function notice(node) {
    const parent = node.closest('form') || node.parentElement;
    let message = parent.querySelector('[data-preview-message]');
    if (!message) { message = document.createElement('p'); message.dataset.previewMessage = 'true'; message.setAttribute('role','status'); message.style.cssText = 'font-size:14px;margin:12px 0;'; parent.appendChild(message); }
    message.textContent = 'This is a portfolio preview. No information has been sent.';
  }
  document.querySelectorAll('[data-portfolio-form]').forEach(form => form.addEventListener('submit', event => {event.preventDefault();notice(form);}));
  document.querySelectorAll('[data-local-preview]').forEach(button => button.addEventListener('click', () => notice(button)));
});
