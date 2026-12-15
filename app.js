/**
 * GK FASHION WORLD & KALPANA MAKEUP ARTIST
 * Apple-Inspired Mobile-First Interactive Application Logic
 * Powered by Swiper.js & Native Touch Gesture Engines
 */

const PHOTO_STORY_DURATION = 5000;
const INSTAGRAM_STORY_DURATION = 15000;

const STORY_HIGHLIGHTS = [
  {
    id: 'muhurtham',
    title: 'Muhurtham',
    handle: '@kalpana_makeup_artist_dgl',
    avatar: './makeup/m1/20260726_104741.jpg',
    sectionTarget: '#bridal-portfolios',
    ctaText: 'Book Muhurtham Look',
    waText: 'Hi Kalpana! I loved the Muhurtham Bridal Glam story and want to inquire.',
    slides: [
      {
        type: 'instagram',
        embedUrl: 'https://www.instagram.com/reel/DcGCttNztol/embed/',
        instaUrl: 'https://www.instagram.com/reel/DcGCttNztol/?stkn=MXF0cWdpZHczODFhdg==',
        poster: './makeup/m1/20260726_104741.jpg',
        caption: 'Muhurtham Bridal Reel (M1) — Deep Wine Silk HD Bridal Look',
        time: 'Reel'
      },
      { type: 'image', src: './makeup/m1/20260726_104741.jpg', caption: 'Deep Wine Silk Muhurtham — dewy HD base & sculpted eyes', time: '2h' },
      { type: 'image', src: './makeup/m1/20260726_103806.jpg', caption: 'Editorial bridal radiance tailored to wedding lighting', time: '2h' },
      { type: 'image', src: './makeup/m1/20260726_104740.jpg', caption: 'Sweatproof 14h+ HD finish with soft skin texture', time: '2h' },
      { type: 'image', src: './makeup/m1/20260726_104737.jpg', caption: 'Complete jewelry & silk saree coordination', time: '2h' },
      { type: 'image', src: './makeup/m1/20260726_102158.jpg', caption: 'Luminous bridal portrait with diamond accessories', time: '2h' },
      { type: 'image', src: './makeup/m1/20260726_095349.jpg', caption: 'Natural undertone-matched bridal glam', time: '2h' }
    ]
  },
  {
    id: 'reception',
    title: 'Reception',
    handle: '@kalpana_makeup_artist_dgl',
    avatar: './makeup/m3/20250817_142404.jpg',
    sectionTarget: '#bridal-portfolios',
    ctaText: 'Book This Style',
    waText: 'Hi Kalpana! I loved the Traditional Kanjivaram & Reception story.',
    slides: [
      {
        type: 'instagram',
        embedUrl: 'https://www.instagram.com/reel/DNvk8T75gD8/embed/',
        instaUrl: 'https://www.instagram.com/reel/DNvk8T75gD8/?stkn=cWU3cnZ6bTZidGlr',
        poster: './makeup/m3/20250817_142404.jpg',
        caption: 'Traditional Kanjivaram Bridal Reel (M3) — Full Muhurtham Reveal',
        time: 'Reel'
      },
      { type: 'image', src: './makeup/m3/20250817_142404.jpg', caption: 'Traditional yellow & pink Kanjivaram silk bridal look', time: '4h' },
      { type: 'image', src: './makeup/m3/20250817_144302.jpg', caption: 'Ceremony reveal with full temple jewelry styling', time: '4h' },
      { type: 'image', src: './makeup/m3/20250817_145217.jpg', caption: 'Auspicious Muhurtham glow built to last all day', time: '4h' },
      { type: 'image', src: './makeup/m3/20250817_142458.jpg', caption: 'Crisp traditional South Indian drape alignment', time: '4h' },
      { type: 'image', src: './makeup/m3/20250817_145456.jpg', caption: 'Reception-ready luminous complexion', time: '4h' },
      { type: 'image', src: './makeup/m3/20250817_151750.jpg', caption: 'Full bridal silhouette & heirloom ornaments', time: '4h' }
    ]
  },
  {
    id: 'hair-art',
    title: 'Hair Art',
    handle: '@kalpana_makeup_artist_dgl',
    avatar: './makeup/m2/20260913_085835.jpg',
    sectionTarget: '#bridal-portfolios',
    ctaText: 'Inquire Hair Styling',
    waText: 'Hi Kalpana! I want to inquire about Temple Jada & Bridal Hair Artistry.',
    slides: [
      { type: 'image', src: './makeup/m2/20260913_085835.jpg', caption: 'Handcrafted Temple Jada with gold billai & fresh mallipoo', time: '6h' },
      { type: 'image', src: './makeup/m2/20260913_125028.jpg', caption: 'Coral silk bride with soft-glow HD makeup', time: '6h' },
      { type: 'image', src: './makeup/m2/20260913_090131.jpg', caption: 'Intricate floral braid & ornament detailing', time: '6h' }
    ]
  },
  {
    id: 'pre-pleat',
    title: 'Pre-Pleat',
    handle: '@gk_fashion_world',
    avatar: './saree draping/file_0000000006b472088b2ff8e50e8e969e.png',
    sectionTarget: '#saree-pleating',
    ctaText: 'Book Pre-Pleating',
    waText: 'Hi! I want to book Saree Pre-Pleating & Box Folding service.',
    slides: [
      { type: 'image', src: './saree draping/file_0000000006b472088b2ff8e50e8e969e.png', caption: '1. Travel-safe Saree Box Fold — crease-free packing', time: '1d' },
      { type: 'image', src: './saree draping/file_000000005f8471fa89e787a1887da550.png', caption: '2. Razor-sharp steam-pressed knife pleats', time: '1d' },
      { type: 'image', src: './saree draping/file_0000000064f8720ba78de2998f161e98.png', caption: '3. Precision Pallu fan setting measured to your height', time: '1d' },
      { type: 'image', src: './saree draping/file_00000000fe8871fa8b02ecb370ea297d.png', caption: '4. Ready-to-wear drape for stress-free wedding mornings', time: '1d' }
    ]
  },
  {
    id: 'aari-craft',
    title: 'Aari Craft',
    handle: '@gk_fashion_world',
    avatar: './blouse/m1/20251227_222701.jpg',
    sectionTarget: '#aari-work',
    ctaText: 'Customize Aari Blouse',
    waText: 'Hi GK Fashion World! I saw your Aari Craft story and want to customize a bridal blouse.',
    slides: [
      { type: 'image', src: './blouse/m1/20251227_222701.jpg', caption: 'Signature Lord Krishna Little Feet motif on net cutwork', time: '2d' },
      { type: 'image', src: './blouse/m1/20251227_213149.jpg', caption: 'Royal sapphire silk blouse — 100% hand needle embroidery', time: '2d' },
      { type: 'image', src: './blouse/m2/20260817_203651.jpg', caption: 'Ruby & Gold Zardosi multi-row floral neckline', time: '2d' },
      { type: 'image', src: './blouse/m3/20260208_120229.jpg', caption: 'Purple silk keyhole cutwork framed with double zari cord', time: '2d' },
      { type: 'image', src: './blouse/m4/20260510_123514.jpg', caption: 'Bridal sleeves finished with antique beads & latkan drops', time: '2d' },
      { type: 'image', src: './blouse/m5/20260519_081721.jpg', caption: 'Timeless temple border antique zari bridal set', time: '2d' }
    ]
  },
  {
    id: 'rate-card',
    title: 'Rate Card',
    handle: '@kalpana_makeup_artist_dgl',
    avatar: './makeup/price catlog/WhatsApp Image 2026-09-27 at 5.14.19 PM.jpeg',
    sectionTarget: '#price-catalog',
    ctaText: 'Book From Rate Card',
    waText: 'Hi Kalpana! I viewed your Official Price Catalog story and want to book a package.',
    slides: [
      {
        type: 'image',
        src: './makeup/price catlog/WhatsApp Image 2026-09-27 at 5.14.19 PM.jpeg',
        caption: 'Official Studio Rate Card — Basic ₹6,000 • Advanced ₹9,000 • Premium ₹10,000',
        time: 'Official',
        contain: true
      }
    ]
  },
  {
    id: 'live-reels',
    title: 'Live Reels',
    handle: '@gk_fashion_world',
    avatar: './blouse/m4/20260510_123514.jpg',
    sectionTarget: '#video-reels',
    ctaText: 'Inquire This Reel',
    waText: 'Hi GK Fashion World! I watched your Live Reel story and want to order a custom blouse.',
    slides: [
      {
        type: 'video',
        src: './videos/blouse_m1.mp4',
        poster: './blouse/m1/20251227_222701.jpg',
        caption: 'Live Atelier — Lord Krishna Feet Cutwork Aari Blouse',
        time: 'Live'
      },
      {
        type: 'video',
        src: './videos/blouse_m4.mp4',
        poster: './blouse/m4/20260510_123514.jpg',
        caption: 'Live Atelier — Bridal Sleeve Kundan & Latkan Needlework',
        time: 'Live'
      }
    ]
  }
];

function syncBodyScrollLock() {
  const anyOverlayOpen =
    document.getElementById('ig-story-viewer')?.classList.contains('open') ||
    document.getElementById('booking-modal')?.classList.contains('open') ||
    document.getElementById('catalog-modal')?.classList.contains('open') ||
    document.getElementById('lightbox-modal')?.classList.contains('open') ||
    document.getElementById('mobile-drawer')?.classList.contains('open');

  document.body.style.overflow = anyOverlayOpen ? 'hidden' : '';
}

document.addEventListener('DOMContentLoaded', () => {
  syncHeaderHeight();
  initStoryHighlights();
  initHeroSwiper();
  initReelsSwiper();
  initSegmentedControl();
  initSareePreview();
  initModelSwipers();
  initAccordion();
  initModals();
  initBookingModal();
  initMobileDrawer();
});

/* ==========================================================================
   0. Sticky Header Metric Sync (Preserves Flush Sticky Positioning)
   ========================================================================== */
function syncHeaderHeight() {
  const header = document.getElementById('site-header');
  if (!header) return;

  const update = () => {
    document.documentElement.style.setProperty('--header-h', `${header.offsetHeight}px`);
  };
  update();

  if ('ResizeObserver' in window) {
    new ResizeObserver(update).observe(header);
  } else {
    window.addEventListener('resize', update);
  }
}

/* ==========================================================================
   1. Instagram-Style Story Highlights Viewer (Spring + 3D Cube + Gestures)
   ========================================================================== */
function initStoryHighlights() {
  const bubbles = document.querySelectorAll('.story-bubble[data-story-id]');
  const viewer = document.getElementById('ig-story-viewer');
  const backdrop = document.getElementById('ig-story-backdrop');
  const stage = document.getElementById('ig-story-stage');
  const cube = document.getElementById('ig-story-cube');
  const card = document.getElementById('ig-story-card');
  const nextFace = document.getElementById('ig-story-next-face');

  const progressContainer = document.getElementById('ig-story-progress');
  const avatarEl = document.getElementById('ig-story-avatar');
  const titleEl = document.getElementById('ig-story-title');
  const timeEl = document.getElementById('ig-story-time');
  const handleEl = document.getElementById('ig-story-handle');
  const bgBlurEl = document.getElementById('ig-story-bg-blur');
  const mediaWrap = document.getElementById('ig-story-media-wrap');
  const imgEl = document.getElementById('ig-story-img');
  const videoEl = document.getElementById('ig-story-video');
  const embedWrapEl = document.getElementById('ig-story-embed-wrap');
  const embedPosterEl = document.getElementById('ig-story-embed-poster');
  const iframeEl = document.getElementById('ig-story-iframe');
  const captionEl = document.getElementById('ig-story-caption');
  const sectionBtn = document.getElementById('ig-story-section-btn');
  const igLink = document.getElementById('ig-story-ig-link');
  const ctaLink = document.getElementById('ig-story-cta-link');

  const muteBtn = document.getElementById('ig-story-mute-btn');
  const pauseBtn = document.getElementById('ig-story-pause-btn');
  const closeBtn = document.getElementById('ig-story-close-btn');
  const desktopPrevBtn = document.getElementById('ig-story-desktop-prev');
  const desktopNextBtn = document.getElementById('ig-story-desktop-next');

  const nextMediaWrap = nextFace ? nextFace.querySelector('.ig-story-media-wrap') : null;
  const nextBgBlurEl = document.getElementById('ig-story-next-bg-blur');
  const nextImgEl = document.getElementById('ig-story-next-img');
  const nextAvatarEl = document.getElementById('ig-story-next-avatar');
  const nextTitleEl = document.getElementById('ig-story-next-title');
  const nextHandleEl = document.getElementById('ig-story-next-handle');

  if (!viewer || !stage || !cube || !card || !bubbles.length) return;

  let currentStoryIdx = 0;
  let currentSlideIdx = 0;
  let isOpen = false;
  let isPaused = false;
  let isTransitioning = false;
  let isMuted = true;
  let rafId = null;
  let slideElapsed = 0;
  let lastTick = 0;
  let progressFills = [];
  let seenStories = new Set();

  function getBubbleOriginTransform(storyId) {
    const bubble = document.querySelector(`.story-bubble[data-story-id="${storyId}"] .story-ring`);
    if (!bubble) return { dx: 0, dy: 40, scale: 0.25 };

    const rect = bubble.getBoundingClientRect();
    const stageRect = stage.getBoundingClientRect();
    const bubbleCx = rect.left + rect.width / 2;
    const bubbleCy = rect.top + rect.height / 2;
    const stageCx = stageRect.left + stageRect.width / 2;
    const stageCy = stageRect.top + stageRect.height / 2;

    return {
      dx: bubbleCx - stageCx,
      dy: bubbleCy - stageCy,
      scale: Math.max(0.14, Math.min(0.28, rect.width / Math.max(stageRect.width, 320)))
    };
  }

  function buildProgressBars(count) {
    progressContainer.innerHTML = '';
    progressFills = [];
    for (let i = 0; i < count; i++) {
      const track = document.createElement('div');
      track.className = 'ig-prog-track';
      const fill = document.createElement('div');
      fill.className = 'ig-prog-fill';
      track.appendChild(fill);
      progressContainer.appendChild(track);
      progressFills.push(fill);
    }
  }

  function updateProgressVisuals(activeIdx, fraction) {
    progressFills.forEach((fill, idx) => {
      if (idx < activeIdx) {
        fill.style.transform = 'scaleX(1)';
      } else if (idx > activeIdx) {
        fill.style.transform = 'scaleX(0)';
      } else {
        const clamped = Math.max(0, Math.min(1, fraction));
        fill.style.transform = `scaleX(${clamped})`;
      }
    });
  }

  function applyMediaAspect(mediaEl, wrapEl, isContainOverride) {
    mediaEl.classList.remove('is-landscape', 'is-contain', 'is-framed');
    if (wrapEl) wrapEl.classList.remove('has-framed-media');

    if (isContainOverride) {
      mediaEl.classList.add('is-contain', 'is-framed');
      if (wrapEl) wrapEl.classList.add('has-framed-media');
      return;
    }

    const w = mediaEl.naturalWidth || mediaEl.videoWidth || 0;
    const h = mediaEl.naturalHeight || mediaEl.videoHeight || 0;
    if (w > 0 && h > 0) {
      const stageRect = stage.getBoundingClientRect();
      const stageRatio = stageRect.width > 0 && stageRect.height > 0
        ? stageRect.width / stageRect.height
        : 9 / 16;
      const imgRatio = w / h;

      if (imgRatio > 1.02) {
        mediaEl.classList.add('is-landscape', 'is-framed');
        if (wrapEl) wrapEl.classList.add('has-framed-media');
      } else if (imgRatio / stageRatio > 1.24) {
        // Frame wider portrait photos (like 3:4 on tall 9:19.5 phones) cleanly without side-cropping
        mediaEl.classList.add('is-framed');
        if (wrapEl) wrapEl.classList.add('has-framed-media');
      }
    }
  }

  function markStorySeen(storyId) {
    seenStories.add(storyId);
    const ring = document.querySelector(`.story-bubble[data-story-id="${storyId}"] .story-ring`);
    if (ring) {
      ring.classList.remove('active');
      ring.classList.add('seen');
    }
  }

  function stopProgressLoop() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  function startProgressLoop() {
    stopProgressLoop();
    lastTick = performance.now();

    const step = (now) => {
      if (!isOpen) return;

      const story = STORY_HIGHLIGHTS[currentStoryIdx];
      const slide = story.slides[currentSlideIdx];

      if (!isPaused && !isTransitioning) {
        if (slide.type === 'video') {
          if (videoEl.duration && !Number.isNaN(videoEl.duration)) {
            const frac = videoEl.currentTime / videoEl.duration;
            updateProgressVisuals(currentSlideIdx, frac);
          }
        } else {
          const duration = slide.type === 'instagram' ? INSTAGRAM_STORY_DURATION : PHOTO_STORY_DURATION;
          const dt = now - lastTick;
          slideElapsed += dt;
          const frac = slideElapsed / duration;
          updateProgressVisuals(currentSlideIdx, frac);
          if (slideElapsed >= duration) {
            nextSlide();
            return;
          }
        }
      }

      lastTick = now;
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
  }

  function renderCurrentSlide() {
    const story = STORY_HIGHLIGHTS[currentStoryIdx];
    const slide = story.slides[currentSlideIdx];

    markStorySeen(story.id);
    slideElapsed = 0;
    lastTick = performance.now();
    isPaused = false;
    card.classList.remove('is-holding');
    pauseBtn.textContent = '❚❚';
    pauseBtn.setAttribute('aria-label', 'Pause Story');

    avatarEl.src = story.avatar;
    avatarEl.alt = story.title;
    titleEl.textContent = story.title;
    handleEl.textContent = story.handle;
    timeEl.textContent = `${slide.time} • ${currentSlideIdx + 1}/${story.slides.length}`;
    captionEl.textContent = slide.caption;

    ctaLink.href = `https://wa.me/918925112709?text=${encodeURIComponent(story.waText)}`;
    ctaLink.dataset.storyService = story.id === 'pre-pleat'
      ? 'Saree Pre-Pleating & Box Folding'
      : story.id === 'aari-craft' || story.id === 'live-reels'
        ? 'Custom Aari Embroidery Blouse'
        : 'Advanced HD Makeup (₹9,000)';
    ctaLink.dataset.storyLook = `${story.title} — ${slide.caption}`;
    ctaLink.querySelector('span').textContent = story.ctaText;
    sectionBtn.dataset.target = story.sectionTarget;

    if (igLink) {
      if (slide.instaUrl) {
        igLink.href = slide.instaUrl;
        igLink.hidden = false;
        sectionBtn.hidden = true;
      } else {
        igLink.hidden = true;
        sectionBtn.hidden = false;
      }
    }

    if (desktopPrevBtn) {
      desktopPrevBtn.disabled = currentStoryIdx === 0 && currentSlideIdx === 0;
    }
    if (desktopNextBtn) {
      desktopNextBtn.disabled = false;
    }

    updateProgressVisuals(currentSlideIdx, 0);

    // Preload next slide image in current highlight for instant taps
    const nextInStory = story.slides[currentSlideIdx + 1];
    if (nextInStory && nextInStory.type === 'image') {
      const preload = new Image();
      preload.src = nextInStory.src;
    }

    if (slide.type === 'video') {
      if (embedWrapEl) embedWrapEl.hidden = true;
      if (iframeEl && iframeEl.getAttribute('src')) iframeEl.removeAttribute('src');
      mediaWrap.classList.remove('has-embed-media');
      imgEl.hidden = true;
      videoEl.hidden = false;
      muteBtn.hidden = false;
      muteBtn.textContent = isMuted ? '🔇' : '🔊';

      bgBlurEl.src = slide.poster;
      videoEl.poster = slide.poster;
      if (videoEl.getAttribute('src') !== slide.src) {
        videoEl.src = slide.src;
      }
      videoEl.muted = isMuted;
      videoEl.currentTime = 0;
      videoEl.onloadedmetadata = () => applyMediaAspect(videoEl, mediaWrap, false);
      applyMediaAspect(videoEl, mediaWrap, false);
      videoEl.onended = () => {
        if (isOpen && !isTransitioning) nextSlide();
      };
      videoEl.play().catch(() => {});
    } else if (slide.type === 'instagram') {
      videoEl.pause();
      videoEl.hidden = true;
      muteBtn.hidden = true;
      imgEl.hidden = true;
      mediaWrap.classList.add('has-framed-media', 'has-embed-media');
      bgBlurEl.src = slide.poster;
      if (embedPosterEl) embedPosterEl.src = slide.poster;
      if (embedWrapEl) embedWrapEl.hidden = false;
      if (iframeEl && iframeEl.getAttribute('src') !== slide.embedUrl) {
        iframeEl.src = slide.embedUrl;
      }
    } else {
      videoEl.pause();
      videoEl.hidden = true;
      muteBtn.hidden = true;
      if (embedWrapEl) embedWrapEl.hidden = true;
      if (iframeEl && iframeEl.getAttribute('src')) iframeEl.removeAttribute('src');
      mediaWrap.classList.remove('has-embed-media');
      imgEl.hidden = false;

      bgBlurEl.src = slide.src;
      imgEl.style.opacity = '0.65';
      imgEl.onload = () => {
        applyMediaAspect(imgEl, mediaWrap, Boolean(slide.contain));
        imgEl.style.opacity = '1';
      };
      imgEl.src = slide.src;
      if (imgEl.complete) {
        applyMediaAspect(imgEl, mediaWrap, Boolean(slide.contain));
        imgEl.style.opacity = '1';
      }
    }

    startProgressLoop();
  }

  function populateCubeNextFace(targetStoryIdx, targetSlideIdx = 0) {
    const targetStory = STORY_HIGHLIGHTS[targetStoryIdx];
    const targetSlide = targetStory.slides[targetSlideIdx];
    const previewSrc = targetSlide.type === 'image' ? targetSlide.src : targetSlide.poster;

    nextAvatarEl.src = targetStory.avatar;
    nextTitleEl.textContent = targetStory.title;
    nextHandleEl.textContent = targetStory.handle;
    nextBgBlurEl.src = previewSrc;
    nextImgEl.onload = () => applyMediaAspect(nextImgEl, nextMediaWrap, Boolean(targetSlide.contain));
    nextImgEl.src = previewSrc;
    if (nextImgEl.complete) {
      applyMediaAspect(nextImgEl, nextMediaWrap, Boolean(targetSlide.contain));
    }
  }

  function animateCubeSwitch(targetStoryIdx, direction, targetSlideIdx = 0) {
    if (isTransitioning) return;
    isTransitioning = true;
    stopProgressLoop();
    videoEl.pause();

    const stageW = stage.getBoundingClientRect().width || 400;
    cube.style.setProperty('--story-w', `${stageW}px`);

    populateCubeNextFace(targetStoryIdx, targetSlideIdx);

    cube.style.transition = 'none';
    cube.classList.remove('cube-next', 'cube-prev');
    cube.classList.add('is-cubing', direction === 'next' ? 'cube-next' : 'cube-prev');
    cube.style.transform = `translateZ(${-stageW / 2}px) rotateY(0deg)`;

    void cube.offsetWidth;

    const endAngle = direction === 'next' ? -90 : 90;
    cube.style.transition = 'transform 0.34s cubic-bezier(0.22, 1, 0.36, 1)';
    cube.style.transform = `translateZ(${-stageW / 2}px) rotateY(${endAngle}deg)`;

    setTimeout(() => {
      cube.style.transition = 'none';
      cube.classList.remove('is-cubing', 'cube-next', 'cube-prev');
      cube.style.transform = '';
      currentStoryIdx = targetStoryIdx;
      currentSlideIdx = targetSlideIdx;
      buildProgressBars(STORY_HIGHLIGHTS[currentStoryIdx].slides.length);
      isTransitioning = false;
      renderCurrentSlide();
    }, 350);
  }

  function nextSlide() {
    const story = STORY_HIGHLIGHTS[currentStoryIdx];
    if (currentSlideIdx < story.slides.length - 1) {
      currentSlideIdx++;
      renderCurrentSlide();
    } else if (currentStoryIdx < STORY_HIGHLIGHTS.length - 1) {
      animateCubeSwitch(currentStoryIdx + 1, 'next', 0);
    } else {
      closeStory();
    }
  }

  function prevSlide() {
    if (currentSlideIdx > 0) {
      currentSlideIdx--;
      renderCurrentSlide();
    } else if (currentStoryIdx > 0) {
      const prevIdx = currentStoryIdx - 1;
      animateCubeSwitch(prevIdx, 'prev', 0);
    } else {
      slideElapsed = 0;
      if (STORY_HIGHLIGHTS[currentStoryIdx].slides[0].type === 'video') {
        videoEl.currentTime = 0;
      }
      updateProgressVisuals(0, 0);
    }
  }

  function openStory(storyId) {
    const idx = STORY_HIGHLIGHTS.findIndex(s => s.id === storyId);
    if (idx === -1) return;

    currentStoryIdx = idx;
    currentSlideIdx = 0;
    isOpen = true;

    buildProgressBars(STORY_HIGHLIGHTS[currentStoryIdx].slides.length);
    viewer.classList.add('open');
    viewer.setAttribute('aria-hidden', 'false');
    syncBodyScrollLock();

    backdrop.style.opacity = '';
    const origin = getBubbleOriginTransform(storyId);
    stage.style.transition = 'none';
    stage.style.opacity = '0.2';
    stage.style.transform = `translate3d(${origin.dx}px, ${origin.dy}px, 0) scale(${origin.scale})`;

    renderCurrentSlide();

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        stage.style.transition = 'transform 0.36s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.24s ease';
        stage.style.opacity = '1';
        stage.style.transform = 'translate3d(0, 0, 0) scale(1)';
        setTimeout(() => {
          if (isOpen && !gestureMode) {
            stage.style.transition = '';
            stage.style.transform = '';
          }
        }, 380);
      });
    });
  }

  function closeStory(fromSwipeDown = false) {
    if (!isOpen) return;
    isOpen = false;
    stopProgressLoop();
    videoEl.pause();

    if (fromSwipeDown) {
      stage.style.transition = 'transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.22s ease';
      stage.style.transform = 'translate3d(0, 100vh, 0) scale(0.84)';
      stage.style.opacity = '0';
      backdrop.style.opacity = '0';
    } else {
      const currentId = STORY_HIGHLIGHTS[currentStoryIdx].id;
      const origin = getBubbleOriginTransform(currentId);
      stage.style.transition = 'transform 0.28s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.22s ease';
      stage.style.transform = `translate3d(${origin.dx}px, ${origin.dy}px, 0) scale(${origin.scale})`;
      stage.style.opacity = '0';
      backdrop.style.opacity = '0';
    }

    setTimeout(() => {
      viewer.classList.remove('open');
      viewer.setAttribute('aria-hidden', 'true');
      if (iframeEl && iframeEl.getAttribute('src')) iframeEl.removeAttribute('src');
      if (embedWrapEl) embedWrapEl.hidden = true;
      mediaWrap.classList.remove('has-embed-media');
      stage.style.transition = 'none';
      stage.style.transform = '';
      stage.style.opacity = '';
      backdrop.style.opacity = '';
      card.style.borderRadius = '';
      syncBodyScrollLock();
    }, 280);
  }

  function togglePause(forceState) {
    const nextState = typeof forceState === 'boolean' ? forceState : !isPaused;
    isPaused = nextState;
    pauseBtn.textContent = isPaused ? '▶' : '❚❚';
    pauseBtn.setAttribute('aria-label', isPaused ? 'Resume Story' : 'Pause Story');

    const slide = STORY_HIGHLIGHTS[currentStoryIdx].slides[currentSlideIdx];
    if (slide.type === 'video') {
      if (isPaused) videoEl.pause();
      else videoEl.play().catch(() => {});
    }
  }

  // Trigger from top story bubbles
  bubbles.forEach(bubble => {
    bubble.addEventListener('click', () => {
      const id = bubble.getAttribute('data-story-id');
      openStory(id);
    });
  });

  // Header control buttons
  closeBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    closeStory(false);
  });

  pauseBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    togglePause();
  });

  muteBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    isMuted = !isMuted;
    videoEl.muted = isMuted;
    muteBtn.textContent = isMuted ? '🔇' : '🔊';
  });

  if (desktopPrevBtn) {
    desktopPrevBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      prevSlide();
    });
  }
  if (desktopNextBtn) {
    desktopNextBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      nextSlide();
    });
  }

  backdrop.addEventListener('click', () => closeStory(false));

  ctaLink.addEventListener('click', (e) => {
    if (!window.openSmartWhatsAppBooking) return;
    e.preventDefault();
    e.stopPropagation();
    const svc = ctaLink.dataset.storyService || 'Complete Bridal Combo';
    const look = ctaLink.dataset.storyLook || '';
    const rawHref = ctaLink.href;
    closeStory(false);
    setTimeout(() => {
      window.openSmartWhatsAppBooking(svc, look, rawHref);
    }, 300);
  });

  // Footer Instagram Reel button
  if (igLink) {
    igLink.addEventListener('click', (e) => {
      e.stopPropagation();
      togglePause(true);
    });
  }

  // Footer section jump button
  sectionBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const targetSel = sectionBtn.dataset.target || '#hero';
    closeStory(false);
    setTimeout(() => {
      const targetEl = document.querySelector(targetSel);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 300);
  });

  // Touch & Pointer Gestures: Tap Left/Right, Hold-to-Pause, Swipe Down, Swipe Left/Right (3D Cube)
  let pointerActive = false;
  let activePointerId = null;
  let startX = 0;
  let startY = 0;
  let lastX = 0;
  let lastY = 0;
  let startTime = 0;
  let gestureMode = null; // 'horizontal' | 'vertical' | null
  let holdTimer = null;
  let wasHolding = false;
  let swipeDir = null;

  const isInteractiveChild = (el) =>
    Boolean(el.closest('.ig-story-controls') || el.closest('.ig-story-footer-actions'));

  card.addEventListener('pointerdown', (e) => {
    if (!isOpen || isTransitioning || isInteractiveChild(e.target)) return;
    if (e.button !== undefined && e.button !== 0) return;

    pointerActive = true;
    activePointerId = e.pointerId;
    startX = e.clientX;
    startY = e.clientY;
    lastX = e.clientX;
    lastY = e.clientY;
    startTime = performance.now();
    gestureMode = null;
    wasHolding = false;
    swipeDir = null;

    clearTimeout(holdTimer);
    holdTimer = setTimeout(() => {
      if (!pointerActive || gestureMode) return;
      wasHolding = true;
      togglePause(true);
      card.classList.add('is-holding');
    }, 180);
  });

  window.addEventListener('pointermove', (e) => {
    if (!pointerActive || e.pointerId !== activePointerId || !isOpen || isTransitioning) return;

    lastX = e.clientX;
    lastY = e.clientY;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;

    if (!gestureMode && (Math.abs(dx) > 12 || Math.abs(dy) > 12)) {
      clearTimeout(holdTimer);
      card.classList.remove('is-holding');
      if (Math.abs(dx) > Math.abs(dy)) {
        gestureMode = 'horizontal';
        togglePause(true);
      } else if (dy > 0) {
        gestureMode = 'vertical';
        togglePause(true);
        stage.classList.add('is-dragging');
      } else {
        // Ignore slight upward drags without killing tap release
        gestureMode = 'up';
      }
    }

    if (gestureMode === 'vertical') {
      const clampedY = Math.max(0, dy);
      const progress = Math.min(1, clampedY / 280);
      const scale = 1 - progress * 0.22;
      stage.style.transform = `translate3d(0, ${clampedY}px, 0) scale(${scale})`;
      card.style.borderRadius = `${Math.round(progress * 26)}px`;
      backdrop.style.opacity = `${Math.max(0.15, 1 - progress * 0.85)}`;
    } else if (gestureMode === 'horizontal') {
      const stageW = stage.getBoundingClientRect().width || 400;
      const desiredDir = dx < 0 ? 'next' : 'prev';
      const targetIdx = desiredDir === 'next' ? currentStoryIdx + 1 : currentStoryIdx - 1;

      if (targetIdx < 0 || targetIdx >= STORY_HIGHLIGHTS.length) {
        const damped = dx * 0.18;
        stage.classList.add('is-dragging');
        stage.style.transform = `translate3d(${damped}px, 0, 0)`;
        return;
      }

      if (swipeDir !== desiredDir) {
        swipeDir = desiredDir;
        cube.style.setProperty('--story-w', `${stageW}px`);
        populateCubeNextFace(targetIdx, 0);
        cube.classList.remove('cube-next', 'cube-prev');
        cube.classList.add('is-cubing', desiredDir === 'next' ? 'cube-next' : 'cube-prev');
      }

      const ratio = Math.max(-1, Math.min(1, dx / stageW));
      const angle = ratio * 90;
      cube.style.transition = 'none';
      cube.style.transform = `translateZ(${-stageW / 2}px) rotateY(${angle}deg)`;
    }
  });

  const finishPointer = (e, isCancelled = false) => {
    if (!pointerActive || e.pointerId !== activePointerId) return;
    pointerActive = false;
    activePointerId = null;
    clearTimeout(holdTimer);
    card.classList.remove('is-holding');

    const endX = isCancelled ? lastX : e.clientX;
    const endY = isCancelled ? lastY : e.clientY;
    const dx = endX - startX;
    const dy = endY - startY;
    const dt = performance.now() - startTime;

    if (gestureMode === 'vertical') {
      stage.classList.remove('is-dragging');
      if (dy > 100 && !isCancelled) {
        closeStory(true);
      } else {
        stage.style.transition = 'transform 0.28s cubic-bezier(0.22, 1, 0.36, 1)';
        stage.style.transform = 'translate3d(0, 0, 0) scale(1)';
        card.style.borderRadius = '';
        backdrop.style.opacity = '';
        setTimeout(() => {
          if (isOpen) {
            stage.style.transition = '';
            stage.style.transform = '';
          }
        }, 290);
        togglePause(false);
      }
      gestureMode = null;
      return;
    }

    if (gestureMode === 'horizontal') {
      const stageW = stage.getBoundingClientRect().width || 400;
      const desiredDir = dx < 0 ? 'next' : 'prev';
      const targetIdx = desiredDir === 'next' ? currentStoryIdx + 1 : currentStoryIdx - 1;

      if (targetIdx < 0 || targetIdx >= STORY_HIGHLIGHTS.length) {
        stage.classList.remove('is-dragging');
        stage.style.transition = 'transform 0.25s ease';
        stage.style.transform = 'translate3d(0, 0, 0)';
        setTimeout(() => {
          if (isOpen) {
            stage.style.transition = '';
            stage.style.transform = '';
          }
        }, 260);
        togglePause(false);
        gestureMode = null;
        return;
      }

      const shouldCommit = !isCancelled && Math.abs(dx) > stageW * 0.2;
      isTransitioning = true;
      cube.style.transition = 'transform 0.26s cubic-bezier(0.22, 1, 0.36, 1)';

      if (shouldCommit) {
        const endAngle = desiredDir === 'next' ? -90 : 90;
        cube.style.transform = `translateZ(${-stageW / 2}px) rotateY(${endAngle}deg)`;
        setTimeout(() => {
          cube.style.transition = 'none';
          cube.classList.remove('is-cubing', 'cube-next', 'cube-prev');
          cube.style.transform = '';
          currentStoryIdx = targetIdx;
          currentSlideIdx = 0;
          buildProgressBars(STORY_HIGHLIGHTS[currentStoryIdx].slides.length);
          isTransitioning = false;
          renderCurrentSlide();
        }, 270);
      } else {
        cube.style.transform = `translateZ(${-stageW / 2}px) rotateY(0deg)`;
        setTimeout(() => {
          cube.style.transition = 'none';
          cube.classList.remove('is-cubing', 'cube-next', 'cube-prev');
          cube.style.transform = '';
          isTransitioning = false;
          togglePause(false);
        }, 270);
      }
      gestureMode = null;
      return;
    }

    gestureMode = null;

    if (wasHolding) {
      togglePause(false);
      return;
    }

    // Tap navigation (left 32% = prev, right 68% = next)
    if (!isCancelled && dt < 360 && Math.abs(dx) < 18 && Math.abs(dy) < 18) {
      const cardRect = card.getBoundingClientRect();
      const relX = (endX - cardRect.left) / cardRect.width;
      if (relX < 0.32) {
        prevSlide();
      } else {
        nextSlide();
      }
    }
  };

  window.addEventListener('pointerup', (e) => finishPointer(e, false));
  window.addEventListener('pointercancel', (e) => finishPointer(e, true));

  window.addEventListener('resize', () => {
    if (!isOpen) return;
    const slide = STORY_HIGHLIGHTS[currentStoryIdx].slides[currentSlideIdx];
    if (slide.type === 'video') {
      applyMediaAspect(videoEl, mediaWrap, false);
    } else if (slide.type === 'image') {
      applyMediaAspect(imgEl, mediaWrap, Boolean(slide.contain));
    }
  });

  // Pause auto-advance when user interacts inside the Instagram embed iframe
  window.addEventListener('blur', () => {
    if (!isOpen) return;
    const slide = STORY_HIGHLIGHTS[currentStoryIdx]?.slides[currentSlideIdx];
    if (slide?.type === 'instagram' && document.activeElement === iframeEl) {
      togglePause(true);
    }
  });

  window.addEventListener('keydown', (e) => {
    if (!isOpen) return;
    if (e.key === 'Escape') closeStory(false);
    else if (e.key === 'ArrowRight') nextSlide();
    else if (e.key === 'ArrowLeft') prevSlide();
    else if (e.key === ' ') {
      e.preventDefault();
      togglePause();
    }
  });

  document.addEventListener('visibilitychange', () => {
    if (isOpen && document.hidden) {
      togglePause(true);
    }
  });
}

/* ==========================================================================
   2. Hero Swiper (Apple-Style Fluid Card Slider)
   ========================================================================== */
function initHeroSwiper() {
  if (typeof Swiper === 'undefined') return;

  new Swiper('.heroSwiper', {
    loop: true,
    speed: 700,
    autoplay: {
      delay: 4500,
      disableOnInteraction: false,
      pauseOnMouseEnter: true
    },
    pagination: {
      el: '.hero-swiper-pagination',
      clickable: true
    },
    effect: 'slide',
    touchRatio: 1.2,
    resistanceRatio: 0.85,
    grabCursor: true
  });
}

/* ==========================================================================
   3. Reels Swiper (Mobile Touch Feed with Guaranteed Video Autoplay)
   ========================================================================== */
function initReelsSwiper() {
  if (typeof Swiper === 'undefined') return;

  new Swiper('.reelsSwiper', {
    slidesPerView: 'auto',
    spaceBetween: 16,
    centeredSlides: true,
    grabCursor: true,
    touchRatio: 1.2,
    resistanceRatio: 0.85,
    pagination: {
      el: '.reels-swiper-pagination',
      clickable: true
    },
    breakpoints: {
      640: {
        slidesPerView: 2,
        centeredSlides: false,
        spaceBetween: 20
      },
      768: {
        slidesPerView: 2,
        centeredSlides: false,
        spaceBetween: 24
      }
    }
  });

  const videoCards = document.querySelectorAll('.reel-mobile-card');

  const showToast = (toastEl, symbol) => {
    if (!toastEl) return;
    toastEl.textContent = symbol;
    toastEl.classList.add('show');
    clearTimeout(toastEl._hideTimer);
    toastEl._hideTimer = setTimeout(() => {
      toastEl.classList.remove('show');
    }, 550);
  };

  videoCards.forEach(card => {
    const video = card.querySelector('.reel-video-player');
    const soundBtn = card.querySelector('.reel-sound-toggle');
    const soundIcon = soundBtn ? soundBtn.querySelector('.sound-icon') : null;
    const toastEl = card.querySelector('.reel-state-toast');

    if (!video) return;

    video.muted = true;
    video.playsInline = true;
    video.setAttribute('webkit-playsinline', 'true');
    video.setAttribute('playsinline', 'true');

    const tryPlay = () => {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {});
      }
    };

    tryPlay();

    if (soundBtn) {
      soundBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        video.muted = !video.muted;
        if (soundIcon) {
          soundIcon.textContent = video.muted ? '🔇' : '🔊';
        }
        if (video.paused) {
          tryPlay();
        }
      });
    }

    card.addEventListener('click', (e) => {
      if (e.target.closest('a') || e.target.closest('.reel-sound-toggle')) return;

      if (video.paused) {
        tryPlay();
        showToast(toastEl, '▶');
      } else {
        video.pause();
        showToast(toastEl, '❚❚');
      }
    });
  });

  if ('IntersectionObserver' in window) {
    const videoObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        const vid = entry.target.querySelector('.reel-video-player');
        if (!vid) return;
        if (entry.isIntersecting) {
          vid.play().catch(() => {});
        } else {
          vid.pause();
        }
      });
    }, { threshold: 0.3 });

    videoCards.forEach(card => videoObserver.observe(card));
  }
}

/* ==========================================================================
   4. iOS Segmented Control + Scroll-Spy Highlight
   ========================================================================== */
function initSegmentedControl() {
  const segButtons = document.querySelectorAll('.seg-btn');
  const sections = {
    saree: document.getElementById('saree-pleating'),
    makeup: document.getElementById('bridal-makeup'),
    aari: document.getElementById('aari-work')
  };

  const setActiveSeg = (target) => {
    segButtons.forEach(b => {
      b.classList.toggle('active', b.getAttribute('data-target') === target);
    });
  };

  segButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-target');
      setActiveSeg(target);

      if (target === 'all') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (sections[target]) {
        sections[target].scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  if ('IntersectionObserver' in window) {
    const spyTargets = [
      { id: 'hero', key: 'all' },
      { id: 'saree-pleating', key: 'saree' },
      { id: 'bridal-makeup', key: 'makeup' },
      { id: 'aari-work', key: 'aari' }
    ];

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const match = spyTargets.find(t => t.id === entry.target.id);
          if (match) setActiveSeg(match.key);
        }
      });
    }, { rootMargin: '-35% 0px -50% 0px', threshold: 0 });

    spyTargets.forEach(t => {
      const el = document.getElementById(t.id);
      if (el) observer.observe(el);
    });
  }
}

/* ==========================================================================
   5. Saree Pre-Pleating Interactive Stage Switcher
   ========================================================================== */
function initSareePreview() {
  const mainImg = document.getElementById('saree-active-img');
  const label = document.getElementById('saree-fold-label');
  const thumbs = document.querySelectorAll('.saree-step-thumb');

  if (!mainImg || !thumbs.length) return;

  thumbs.forEach(thumb => {
    const preloadSrc = thumb.getAttribute('data-src');
    if (preloadSrc) {
      const img = new Image();
      img.src = preloadSrc;
    }

    thumb.addEventListener('click', () => {
      thumbs.forEach(t => t.classList.remove('active'));
      thumb.classList.add('active');

      const newSrc = thumb.getAttribute('data-src');
      const newLabel = thumb.getAttribute('data-label');

      mainImg.style.opacity = '0.55';
      mainImg.style.transform = 'scale(0.98)';
      setTimeout(() => {
        mainImg.src = newSrc;
        if (label) label.textContent = newLabel;
        mainImg.style.opacity = '1';
        mainImg.style.transform = 'scale(1)';
      }, 130);
    });
  });
}

/* ==========================================================================
   6. Dedicated Apple-Style Model Swipers + Tap-to-Zoom Lightbox
   ========================================================================== */
function initModelSwipers() {
  if (typeof Swiper === 'undefined') return;

  const modelConfigs = [
    { selector: '.modelSwiper-wine', pag: '.model-wine-pagination' },
    { selector: '.modelSwiper-yellow', pag: '.model-yellow-pagination' },
    { selector: '.modelSwiper-jada', pag: '.model-jada-pagination' }
  ];

  modelConfigs.forEach(cfg => {
    const el = document.querySelector(cfg.selector);
    if (!el) return;
    new Swiper(cfg.selector, {
      loop: true,
      speed: 600,
      touchRatio: 1.2,
      grabCursor: true,
      resistanceRatio: 0.85,
      pagination: {
        el: cfg.pag,
        clickable: true
      },
      on: {
        click(swiper, event) {
          const img = event.target.closest('.slide-media-img');
          if (!img) return;
          if (window.openBridalLightbox) {
            window.openBridalLightbox(img.getAttribute('src'), img.getAttribute('alt'));
          }
        }
      }
    });
  });

  const mtabBtns = document.querySelectorAll('.mtab-btn');
  const modelCards = document.querySelectorAll('.model-showcase-card');
  const modelsGrid = document.querySelector('.models-showcase-grid');

  mtabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      mtabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-model');
      if (modelsGrid) {
        modelsGrid.classList.toggle('is-single-filter', filter !== 'all');
      }
      modelCards.forEach(card => {
        if (filter === 'all' || card.getAttribute('data-model-card') === filter) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* ==========================================================================
   7. Apple Clean FAQ Accordion
   ========================================================================== */
function initAccordion() {
  const accItems = document.querySelectorAll('.acc-item');

  accItems.forEach(item => {
    const header = item.querySelector('.acc-header');
    const body = item.querySelector('.acc-body');

    if (!header || !body) return;

    header.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      accItems.forEach(other => {
        other.classList.remove('open');
        const otherBody = other.querySelector('.acc-body');
        if (otherBody) otherBody.style.maxHeight = null;
        const otherHeader = other.querySelector('.acc-header');
        if (otherHeader) otherHeader.setAttribute('aria-expanded', 'false');
      });

      if (!isOpen) {
        item.classList.add('open');
        body.style.maxHeight = body.scrollHeight + 'px';
        header.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

/* ==========================================================================
   8. Modals & Lightbox (iOS Bottom Sheet Experience)
   ========================================================================== */
function initModals() {
  const catalogModal = document.getElementById('catalog-modal');
  const catalogScrim = document.getElementById('catalog-scrim');
  const closeCatalogBtn = document.getElementById('close-catalog-modal');
  const openCatalogBtns = [
    document.getElementById('open-catalog-btn'),
    document.getElementById('dock-catalog-btn'),
    document.getElementById('banner-catalog-zoom')
  ];

  function openCatalog() {
    if (!catalogModal) return;
    catalogModal.classList.add('open');
    catalogModal.setAttribute('aria-hidden', 'false');
    syncBodyScrollLock();
  }

  function closeCatalog() {
    if (!catalogModal) return;
    catalogModal.classList.remove('open');
    catalogModal.setAttribute('aria-hidden', 'true');
    syncBodyScrollLock();
  }

  openCatalogBtns.forEach(btn => {
    if (btn) btn.addEventListener('click', openCatalog);
  });
  if (closeCatalogBtn) closeCatalogBtn.addEventListener('click', closeCatalog);
  if (catalogScrim) catalogScrim.addEventListener('click', closeCatalog);

  const lightboxModal = document.getElementById('lightbox-modal');
  const lightboxScrim = document.getElementById('lightbox-scrim');
  const closeLightboxBtn = document.getElementById('close-lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');

  const zoomTiles = document.querySelectorAll('[data-zoom]');

  function openLightbox(src, title) {
    if (!lightboxModal || !lightboxImg) return;
    lightboxImg.src = src;
    if (lightboxCaption) lightboxCaption.textContent = title || '';
    lightboxModal.classList.add('open');
    lightboxModal.setAttribute('aria-hidden', 'false');
    syncBodyScrollLock();
  }

  window.openBridalLightbox = openLightbox;

  function closeLightbox() {
    if (!lightboxModal) return;
    lightboxModal.classList.remove('open');
    lightboxModal.setAttribute('aria-hidden', 'true');
    syncBodyScrollLock();
  }

  zoomTiles.forEach(tile => {
    tile.addEventListener('click', () => {
      const src = tile.getAttribute('data-zoom');
      const title = tile.getAttribute('data-title');
      openLightbox(src, title);
    });
  });

  if (closeLightboxBtn) closeLightboxBtn.addEventListener('click', closeLightbox);
  if (lightboxScrim) lightboxScrim.addEventListener('click', closeLightbox);

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeCatalog();
      closeLightbox();
    }
  });
}

/* ==========================================================================
   8b. Smart WhatsApp Booking Composer (Pre-filled Structured Inquiries)
   ========================================================================== */
function initBookingModal() {
  const modal = document.getElementById('booking-modal');
  const scrim = document.getElementById('booking-scrim');
  const closeBtn = document.getElementById('close-booking-modal');
  const form = document.getElementById('wa-booking-form');

  const serviceEl = document.getElementById('bk-service');
  const nameEl = document.getElementById('bk-name');
  const dateEl = document.getElementById('bk-date');
  const occasionEl = document.getElementById('bk-occasion');
  const locationEl = document.getElementById('bk-location');
  const notesEl = document.getElementById('bk-notes');
  const previewEl = document.getElementById('bk-preview-text');
  const skipLink = document.getElementById('bk-direct-skip');

  if (!modal || !form || !serviceEl || !previewEl) return;

  const todayISO = new Date().toISOString().split('T')[0];
  if (dateEl) dateEl.min = todayISO;

  function buildMessage() {
    const lines = [
      '✨ *New Bridal Booking Inquiry*',
      `• *Service:* ${serviceEl.value}`
    ];
    if (nameEl?.value.trim()) lines.push(`• *Name:* ${nameEl.value.trim()}`);
    if (dateEl?.value) {
      const formatted = new Date(dateEl.value + 'T00:00:00').toLocaleDateString('en-IN', {
        day: 'numeric', month: 'short', year: 'numeric'
      });
      lines.push(`• *Event Date:* ${formatted}`);
    }
    if (occasionEl?.value) lines.push(`• *Occasion:* ${occasionEl.value}`);
    if (locationEl?.value.trim()) lines.push(`• *Location:* ${locationEl.value.trim()}`);
    if (notesEl?.value.trim()) lines.push(`• *Notes / Look:* ${notesEl.value.trim()}`);
    lines.push('', 'Please share availability & next steps!');
    return lines.join('\n');
  }

  function refreshPreview() {
    previewEl.textContent = buildMessage();
  }

  function openBooking(service, look, fallbackHref) {
    // Close any underlying modal/drawer first
    const catalogModal = document.getElementById('catalog-modal');
    const drawer = document.getElementById('mobile-drawer');
    const drawerScrim = document.getElementById('drawer-scrim');
    if (catalogModal?.classList.contains('open')) {
      catalogModal.classList.remove('open');
      catalogModal.setAttribute('aria-hidden', 'true');
    }
    if (drawer?.classList.contains('open')) {
      drawer.classList.remove('open');
      drawer.setAttribute('aria-hidden', 'true');
      drawerScrim?.classList.remove('open');
    }

    if (service) {
      const match = Array.from(serviceEl.options).find(opt => opt.value === service);
      if (match) serviceEl.value = service;
    }
    if (look && notesEl) {
      notesEl.value = look;
    } else if (notesEl && !notesEl.value) {
      notesEl.value = '';
    }
    if (skipLink) {
      skipLink.href = fallbackHref || `https://wa.me/918925112709?text=${encodeURIComponent(`Hi! I want to inquire about ${serviceEl.value}.`)}`;
    }

    refreshPreview();
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    syncBodyScrollLock();
  }

  function closeBooking() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    syncBodyScrollLock();
  }

  window.openSmartWhatsAppBooking = openBooking;

  document.querySelectorAll('[data-booking-service]').forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const service = trigger.getAttribute('data-booking-service');
      const look = trigger.getAttribute('data-booking-look') || '';
      const href = trigger.getAttribute('href') || '';
      openBooking(service, look, href);
    });
  });

  [serviceEl, nameEl, dateEl, occasionEl, locationEl, notesEl].forEach(el => {
    if (el) {
      el.addEventListener('input', refreshPreview);
      el.addEventListener('change', refreshPreview);
    }
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const url = `https://wa.me/918925112709?text=${encodeURIComponent(buildMessage())}`;
    const win = window.open(url, '_blank', 'noopener,noreferrer');
    if (!win) {
      window.location.href = url;
    }
    closeBooking();
  });

  if (closeBtn) closeBtn.addEventListener('click', closeBooking);
  if (scrim) scrim.addEventListener('click', closeBooking);

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) {
      closeBooking();
    }
  });
}

/* ==========================================================================
   9. Mobile Slide Drawer Navigation
   ========================================================================== */
function initMobileDrawer() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const drawer = document.getElementById('mobile-drawer');
  const scrim = document.getElementById('drawer-scrim');
  const closeBtn = document.getElementById('close-drawer-btn');
  const links = document.querySelectorAll('.drawer-link');

  function openDrawer() {
    if (!drawer) return;
    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    if (scrim) scrim.classList.add('open');
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'true');
    syncBodyScrollLock();
  }

  function closeDrawer() {
    if (!drawer) return;
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    if (scrim) scrim.classList.remove('open');
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
    syncBodyScrollLock();
  }

  if (menuBtn) menuBtn.addEventListener('click', openDrawer);
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  if (scrim) scrim.addEventListener('click', closeDrawer);

  links.forEach(link => {
    link.addEventListener('click', closeDrawer);
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer?.classList.contains('open')) {
      closeDrawer();
    }
  });
}
