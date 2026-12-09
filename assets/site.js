const copyButton = document.querySelector('.copy-button');
const contractAddress = document.querySelector('#contract-address');
const copyStatus = document.querySelector('.copy-status');

if (copyButton && contractAddress && copyStatus && navigator.clipboard?.writeText) {
  const copyLabel = copyButton.querySelector('span');
  let resetCopy;

  copyButton.hidden = false;
  copyButton.addEventListener('click', async () => {
    clearTimeout(resetCopy);
    copyStatus.textContent = '';

    try {
      await navigator.clipboard.writeText(contractAddress.textContent.trim());
      copyLabel.textContent = 'Copied';
      copyStatus.textContent = 'Contract address copied.';
    } catch {
      copyLabel.textContent = 'Copy';
      copyStatus.textContent = 'Could not copy. Select the address to copy it manually.';
    }

    resetCopy = setTimeout(() => {
      copyLabel.textContent = 'Copy';
      copyStatus.textContent = '';
    }, 4200);
  });
}

const motion = matchMedia('(prefers-reduced-motion: no-preference)');

if (motion.matches && 'IntersectionObserver' in window) {
  const pending = new Set();
  const observer = new IntersectionObserver((entries) => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue;
      target.classList.replace('reveal-pending', 'reveal-visible');
      observer.unobserve(target);
      pending.delete(target);
    }
  }, { rootMargin: '0px 0px 32px 0px' });

  for (const element of document.querySelectorAll('[data-reveal]')) {
    if (element.getBoundingClientRect().top < window.innerHeight) continue;
    element.classList.add('reveal-pending');
    pending.add(element);
    observer.observe(element);
  }

  motion.addEventListener('change', () => {
    observer.disconnect();
    for (const element of pending) element.classList.remove('reveal-pending');
    pending.clear();
  }, { once: true });
}
