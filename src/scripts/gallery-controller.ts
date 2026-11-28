import 'photoswipe/style.css';
import type PhotoSwipeLightbox from 'photoswipe/lightbox';
import type { PhotoSwipeOptions } from 'photoswipe';

/**
 * Project image galleries: click a thumbnail to open a full-screen lightbox with swipe, keyboard,
 * zoom and a counter (PhotoSwipe 5). The library code is fetched on first use, so visitors who
 * never open a gallery download no extra JavaScript (the small stylesheet ships with the page). Without JavaScript the thumbnails are plain
 * links to the full images.
 */
export function initGalleryController(): void {
  const galleries = Array.from(document.querySelectorAll<HTMLElement>('[data-gallery]'));
  if (!galleries.length) return;

  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  type LightboxModule = typeof import('photoswipe/lightbox');
  let modulePromise: Promise<LightboxModule> | null = null;
  const loadModule = (): Promise<LightboxModule> => {
    modulePromise ??= import('photoswipe/lightbox');
    // Allow a retry after a network failure.
    modulePromise.catch(() => { modulePromise = null; });
    return modulePromise;
  };

  /** Read each image's real size so PhotoSwipe lays it out correctly (markup carries a 16:10 default). */
  const measured = new WeakSet<HTMLAnchorElement>();
  async function measure(anchor: HTMLAnchorElement): Promise<void> {
    if (measured.has(anchor)) return;
    measured.add(anchor);
    try {
      const probe = new Image();
      probe.src = anchor.href;
      await probe.decode();
      if (probe.naturalWidth && probe.naturalHeight) {
        anchor.dataset.pswpWidth = String(probe.naturalWidth);
        anchor.dataset.pswpHeight = String(probe.naturalHeight);
      }
    } catch {
      measured.delete(anchor);
    }
  }

  for (const gallery of galleries) {
    const dialog = gallery.closest('dialog');
    const anchors = Array.from(gallery.querySelectorAll<HTMLAnchorElement>('a[href]'));
    if (!anchors.length) continue;
    const label = (key: string): string => gallery.dataset[`label${key}`] ?? '';
    let lightbox: PhotoSwipeLightbox | null = null;
    let warmed = false;

    /** Start downloading the library and measuring images when the visitor shows intent. */
    const warm = (): void => {
      if (warmed) return;
      warmed = true;
      void loadModule().catch(() => { warmed = false; });
      anchors.forEach((a) => void measure(a));
    };
    gallery.addEventListener('pointerover', warm, { once: true });
    gallery.addEventListener('focusin', warm, { once: true });

    async function open(index: number): Promise<void> {
      const { default: Lightbox } = await loadModule();
      if (!lightbox) {
        const options: PhotoSwipeOptions & { gallery: HTMLElement; children: string } = {
          gallery,
          children: 'a',
          pswpModule: () => import('photoswipe'),
          // Inside the case-study <dialog>: a modal dialog sits in the top layer, so the lightbox must live in it to be visible.
          appendToEl: dialog ?? document.body,
          showHideAnimationType: reduceMotion ? 'none' : 'zoom',
          bgOpacity: 0.92,
          padding: { top: 56, bottom: 64, left: 12, right: 12 },
          wheelToZoom: true,
          closeTitle: label('Close'),
          zoomTitle: label('Zoom'),
          arrowPrevTitle: label('Prev'),
          arrowNextTitle: label('Next'),
          errorMsg: label('Error'),
          // Image-only gallery: keep the UI small.
          counter: anchors.length > 1,
          arrowPrev: anchors.length > 1,
          arrowNext: anchors.length > 1,
        };
        lightbox = new Lightbox(options);

        // Caption under the image, taken from the thumbnail's alt text.
        lightbox.on('uiRegister', () => {
          lightbox?.pswp?.ui?.registerElement({
            name: 'caption',
            order: 9,
            isButton: false,
            appendTo: 'root',
            onInit: (el, pswp) => {
              pswp.on('change', () => {
                const source = pswp.currSlide?.data.element as HTMLElement | undefined;
                el.textContent = source?.querySelector('img')?.alt ?? '';
              });
            },
          });
        });
        lightbox.init();
      }
      // Re-measure in case the visitor clicked before hover warm-up finished.
      await Promise.race([Promise.all(anchors.map(measure)), new Promise((r) => setTimeout(r, 400))]);
      lightbox.loadAndOpen(index, { gallery });
    }

    gallery.addEventListener('click', (event) => {
      const anchor = (event.target as Element).closest<HTMLAnchorElement>('a[href]');
      if (!anchor || !gallery.contains(anchor)) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey) return; // keep "open in new tab" working
      event.preventDefault();
      void open(anchors.indexOf(anchor)).catch(() => {
        // Library failed to load (offline): fall back to the plain image.
        window.open(anchor.href, '_blank', 'noopener');
      });
    });

    if (dialog) {
      // Esc closes the lightbox first, not the case study behind it.
      dialog.addEventListener('cancel', (event) => {
        if (lightbox?.pswp) event.preventDefault();
      });
      // Closing the case study (button, back button, backdrop) also closes the lightbox.
      dialog.addEventListener('close', () => lightbox?.pswp?.destroy());
    }
  }
}
