let supportsDisplayTransition: boolean | undefined;

function canTransitionDisplay(): boolean {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
  if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
    return false;
  }
  const probe = document.createElement('div');
  probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = 'none';
  supportsDisplayTransition = getComputedStyle(probe).display === 'block';
  probe.remove();
  return supportsDisplayTransition;
}

function supportsTopLayerExit(): boolean {
  return Boolean(window.CSS?.supports?.('overlay', 'auto')) && canTransitionDisplay();
}

async function closeDialogSmoothly(dialog: HTMLDialogElement): Promise<void> {
  if (!dialog.open) return;
  if (!supportsTopLayerExit()) {
    dialog.setAttribute('data-closing', '');
    const animations = dialog.getAnimations({ subtree: true });
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise((resolve) => setTimeout(resolve, 400)),
      ]);
    }
    if (!dialog.hasAttribute('data-closing')) return;
    dialog.removeAttribute('data-closing');
  }
  dialog.close();
}

function isOutsideDialog(event: PointerEvent, dialog: HTMLDialogElement): boolean {
  const rect = dialog.getBoundingClientRect();
  return (
    event.clientX < rect.left ||
    event.clientX > rect.right ||
    event.clientY < rect.top ||
    event.clientY > rect.bottom
  );
}

export function initGalleries(): void {
  const galleries = document.querySelectorAll<HTMLElement>('[data-gallery]');
  for (const gallery of galleries) {
    if (gallery.dataset.galleryBound === 'true') continue;
    gallery.dataset.galleryBound = 'true';

    const triggers = Array.from(gallery.querySelectorAll<HTMLButtonElement>('[data-gallery-trigger]'));
    const dialog = gallery.querySelector<HTMLDialogElement>('[data-gallery-dialog]');
    const fullImage = gallery.querySelector<HTMLImageElement>('[data-gallery-image]');
    const captionEl = gallery.querySelector<HTMLElement>('[data-gallery-caption]');
    const prevBtn = gallery.querySelector<HTMLButtonElement>('[data-gallery-prev]');
    const nextBtn = gallery.querySelector<HTMLButtonElement>('[data-gallery-next]');
    const closeBtn = gallery.querySelector<HTMLButtonElement>('[data-gallery-close]');

    if (!triggers.length || !dialog || !fullImage) continue;

    let currentIndex = 0;

    function showImage(index: number): void {
      const total = triggers.length;
      currentIndex = ((index % total) + total) % total;
      const trigger = triggers[currentIndex];
      const src = trigger.dataset.fullSrc || '';
      const alt = trigger.dataset.fullAlt || '';
      const width = trigger.dataset.fullWidth || '';
      const height = trigger.dataset.fullHeight || '';

      fullImage!.src = src;
      fullImage!.alt = alt;
      if (width) fullImage!.width = Number(width);
      if (height) fullImage!.height = Number(height);

      if (captionEl) captionEl.textContent = alt;
    }

    for (let i = 0; i < triggers.length; i += 1) {
      triggers[i].addEventListener('click', () => {
        dialog.removeAttribute('data-closing');
        showImage(i);
        dialog.showModal();
      });
    }

    prevBtn?.addEventListener('click', () => showImage(currentIndex - 1));
    nextBtn?.addEventListener('click', () => showImage(currentIndex + 1));
    closeBtn?.addEventListener('click', () => {
      void closeDialogSmoothly(dialog);
    });

    dialog.addEventListener('cancel', (event) => {
      if (!supportsTopLayerExit()) {
        event.preventDefault();
        void closeDialogSmoothly(dialog);
      }
    });

    dialog.addEventListener('keydown', (event) => {
      if (triggers.length <= 1) return;
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        showImage(currentIndex - 1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        showImage(currentIndex + 1);
      }
    });

    dialog.addEventListener('close', () => {
      dialog.returnValue = '';
    });

    // Mandatory fallback for browsers without native `<dialog closedby="any">` support (e.g. Safari)
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      dialog.addEventListener('pointerdown', (event) => {
        pressedOutside = isOutsideDialog(event, dialog);
      });
      dialog.addEventListener('pointerup', (event) => {
        if (pressedOutside && isOutsideDialog(event, dialog)) {
          void closeDialogSmoothly(dialog);
        }
        pressedOutside = false;
      });
    }
  }
}
