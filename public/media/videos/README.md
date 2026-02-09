# Video assets

- **Preload:** All `<video>` tags use `preload="none"` so data loads only when the user presses play (saves bandwidth and improves LCP).
- **WebM (optional):** For smaller file size you can add WebM versions and use them as the first `<source>`:
  ```html
  <video controls preload="none">
    <source src="/videos/example.webm" type="video/webm" />
    <source src="/videos/example.mp4" type="video/mp4" />
  </video>
  ```
  Convert with: `ffmpeg -i input.mp4 -c:v libvpx-vp9 -b:v 0 -crf 30 output.webm`
