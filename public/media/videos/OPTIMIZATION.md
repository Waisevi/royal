# Оптимизация видео для сайта

## Рекомендуемые варианты:

### Вариант 1: Конвертация в WebM (VP9) - как с WebP для фото
**Преимущества:**
- Меньший размер файла (30-50% меньше чем MP4)
- Лучшее качество при том же размере
- Поддержка в современных браузерах
- MP4 как fallback для старых браузеров

**Команды для конвертации:**
```bash
# WebM VP9 (лучшее качество/размер)
ffmpeg -i input.mp4 -c:v libvpx-vp9 -b:v 0 -crf 30 -c:a libopus -b:a 128k output.webm

# MP4 оптимизированный (fallback)
ffmpeg -i input.mp4 -c:v libx264 -preset slow -crf 23 -c:a aac -b:a 128k -movflags +faststart output_optimized.mp4
```

**Использование в коде:**
```html
<video controls preload="none" poster="/media/videos/poster.jpg">
  <source src="/media/videos/video.webm" type="video/webm" />
  <source src="/media/videos/video.mp4" type="video/mp4" />
</video>
```

### Вариант 2: YouTube/Vimeo (РЕКОМЕНДУЕТСЯ)
**Преимущества:**
- Видео не грузятся с вашего сервера (экономия трафика)
- Автоматическая оптимизация качества
- Адаптивная загрузка под скорость интернета
- Встроенный плеер с контролами
- Лучше для SEO (YouTube)
- Бесплатный хостинг

**Использование:**
```html
<!-- YouTube -->
<iframe 
  src="https://www.youtube.com/embed/VIDEO_ID" 
  frameborder="0" 
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
  allowfullscreen
></iframe>

<!-- Vimeo -->
<iframe 
  src="https://player.vimeo.com/video/VIDEO_ID" 
  frameborder="0" 
  allow="autoplay; fullscreen; picture-in-picture" 
  allowfullscreen
></iframe>
```

### Вариант 3: Poster изображения + Lazy Loading
**Преимущества:**
- Показываем превью (статичное изображение)
- Видео загружается только при клике
- Экономия трафика и быстрая загрузка страницы

**Использование:**
```html
<video 
  controls 
  preload="none" 
  poster="/media/videos/poster.webp"
  className="lazy-video"
>
  <source src="/media/videos/video.webm" type="video/webm" />
  <source src="/media/videos/video.mp4" type="video/mp4" />
</video>
```

## Рекомендация:
**Использовать комбинацию:**
1. YouTube для основных демо-видео (Service in Action)
2. WebM + Poster для коротких видео на страницах услуг
3. Всегда использовать `preload="none"` для экономии трафика

## Размеры файлов:
- **MP4 (оригинал):** ~10-50 MB на видео
- **WebM (VP9):** ~3-15 MB на видео (70% экономии)
- **Poster изображение:** ~50-200 KB (WebP)

## Пример структуры:
```
/media/videos/
  /optimized/
    video-name.webm      (основной формат)
    video-name.mp4       (fallback)
    video-name-poster.webp (превью)
```
