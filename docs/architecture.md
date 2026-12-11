# Cinematic architecture

Keep V1’s static delivery model. The V2 homepage opens with the cinematic stage, built with native video and
JavaScript and a CSS fallback with five chapter palettes. The final actions
link directly to the work and contact sections of the same page.

The page includes a noindex directive during development. Review it when
preparing the approved production release.

The pinned stage maps its parent’s scrollable distance to the full video
duration. Scrolling in either direction updates a single seek target. The video
stays paused. Seek completion reconciles any newer target so a slow decoder
cannot generate an unbounded queue. The overlay derives from the same progress.

Set the video URL through the cinematic element’s `data-src` attribute when
a test asset is ready. Supply a single seekable H.264 MP4 with fast-start
metadata, a dense keyframe cadence as a starting point, and HTTP byte ranges.
Measure seek latency and download size with real footage before committing to
a production encoding. Keep model weights, raw generations and local Python
environments outside the site.

Without video, use the chapter treatments. With reduced motion or without
JavaScript, present the full narrative in normal document flow. Defer the
video request until the cinematic stage approaches the viewport.

## Open verification

- Compare short-GOP encoding variants with the actual film and verify chapter transitions.
- Measure forward and reverse seeking and idle frame stability on Safari,
  Firefox, Chromium, and mobile Safari and Chrome.
- Review final mobile framing, keyboard and screen-reader navigation, social
  sharing artwork, and preview deployment before release.
- Determine whether an authenticated private GitHub remote already exists.
