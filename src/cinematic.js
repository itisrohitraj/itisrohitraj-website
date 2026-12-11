const story = document.querySelector('.story');
const stage = story.querySelector('.stage');
const video = stage.querySelector('video');
const chapters = [...stage.querySelectorAll('.chapter')];
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let frame = null;
let progress = 0;
let activeChapter = -1;

function seek() {
  if (reducedMotion.matches || video.seeking || !Number.isFinite(video.duration)) return;

  // Stay within the playable range at the end of the film.
  const target = Math.min(progress * video.duration, Math.max(0, video.duration - 0.001));
  if (Math.abs(video.currentTime - target) > 0.001) video.currentTime = target;
}

function update() {
  frame = null;
  if (reducedMotion.matches) return;

  const bounds = story.getBoundingClientRect();
  const distance = bounds.height - stage.getBoundingClientRect().height;
  progress = distance > 0 ? Math.min(1, Math.max(0, -bounds.top / distance)) : 0;

  const chapter = Math.min(chapters.length - 1, Math.floor(progress * chapters.length));
  if (chapter !== activeChapter) {
    chapters.forEach((element, index) => { element.hidden = index !== chapter; });
    activeChapter = chapter;
  }
  seek();
}

function schedule() {
  if (frame === null && !reducedMotion.matches) frame = requestAnimationFrame(update);
}

function syncMotion() {
  story.toggleAttribute('data-scrub', !reducedMotion.matches);
  if (reducedMotion.matches) {
    stage.removeAttribute('data-video-ready');
    chapters.forEach(element => { element.hidden = false; });
    activeChapter = -1;
    return;
  }

  stage.toggleAttribute('data-video-ready', video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA);
  schedule();
  if (video.dataset.src && !video.hasAttribute('src') && !('IntersectionObserver' in window)) loadVideo();
}

function loadVideo() {
  video.preload = 'auto';
  video.src = video.dataset.src;
}

if (video.dataset.src && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting || reducedMotion.matches) return;
    loadVideo();
    observer.disconnect();
  }, { rootMargin: '200px' });
  observer.observe(story);
  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches || video.hasAttribute('src')) return;
    observer.disconnect();
    observer.observe(story);
  });
}

video.addEventListener('loadeddata', syncMotion);
video.addEventListener('seeked', schedule);
video.addEventListener('error', () => stage.removeAttribute('data-video-ready'));
window.addEventListener('scroll', schedule, { passive: true });
window.addEventListener('resize', schedule);
reducedMotion.addEventListener('change', syncMotion);
syncMotion();
