
function initModal() {
  const dialog = document.querySelector('#support-dialog');
  const openBtn = document.querySelector('#open-support-dialog');
  const closeBtn = document.querySelector('#close-support-dialog');

  if (dialog && openBtn && closeBtn) {
    openBtn.addEventListener('click', () => dialog.showModal());
    closeBtn.addEventListener('click', () => dialog.close());
  }
}
