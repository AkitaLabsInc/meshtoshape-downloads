const screenshotDialog = document.querySelector('#screenshot-dialog');

if (typeof screenshotDialog.showModal === 'function') {
  const screenshotImage = new Image();

  for (const link of document.querySelectorAll('[data-screenshot]')) {
    link.addEventListener('click', (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

      event.preventDefault();
      screenshotImage.src = link.href;
      screenshotImage.alt = link.querySelector('img').alt;
      screenshotDialog.append(screenshotImage);
      screenshotDialog.showModal();
    });
  }
}
