# Оптимизации производительности для достижения 90+ PageSpeed

## Выполненные оптимизации

### 1. ✅ Оптимизация изображений
- Добавлены форматы AVIF и WebP в `next.config.ts`
- Настроены оптимальные размеры изображений
- Добавлен `minimumCacheTTL: 31536000` (1 год)
- Hero изображение с `priority={true}` для LCP
- Preload для критичного Hero изображения

### 2. ✅ Оптимизация кэширования
- Добавлены Cache-Control headers для статических ресурсов
- `/media/*` - max-age=31536000, immutable
- `/_next/static/*` - max-age=31536000, immutable
- DNS prefetch для внешних ресурсов

### 3. ✅ Оптимизация шрифтов
- Добавлен `display: "swap"` для Inter шрифта
- Добавлен `preload: true`
- Fallback шрифты: system-ui, arial

### 4. ✅ Оптимизация анимаций
- Добавлен `will-change: transform, opacity` для анимированных элементов
- Использование `transform: translateZ(0)` для GPU ускорения
- Оптимизированы transition свойства (только transform/opacity где возможно)
- Добавлен `backface-visibility: hidden` и `perspective: 1000px`

### 5. ✅ Оптимизация Iconify
- Добавлены явные размеры (`width`, `height`) для всех иконок
- Это помогает браузеру резервировать место и избежать layout shifts

### 6. ✅ Общие оптимизации Next.js
- Включена компрессия (`compress: true`)
- Удален `X-Powered-By` header (`poweredByHeader: false`)
- Включен `reactStrictMode: true`

## Дополнительные рекомендации (опционально)

### 1. Оптимизация Iconify (если проблема сохраняется)
Если PageSpeed все еще показывает проблемы с JavaScript от Iconify:

**Вариант A:** Использовать только нужные иконки через динамический импорт:
```typescript
// Создать компонент OptimizedIcon
import dynamic from 'next/dynamic';

const OptimizedIcon = dynamic(
  () => import('@iconify/react').then(mod => ({ default: mod.Icon })),
  { ssr: false }
);
```

**Вариант B:** Заменить часто используемые иконки на inline SVG

### 2. Оптимизация видео
- Уже используется `preload="none"` ✅
- Рекомендуется добавить WebM версии для меньшего размера файлов
- Или использовать YouTube/Vimeo embed для экономии трафика

### 3. Code Splitting
- Уже используется `dynamic()` для не критичных компонентов ✅
- Можно добавить `loading="lazy"` для iframe (уже есть для Google Maps) ✅

### 4. Минификация CSS/JS
- Next.js автоматически минифицирует в production ✅

### 5. Service Worker (PWA)
- Опционально: добавить Service Worker для кэширования ресурсов

## Метрики для проверки

После деплоя проверьте:
1. **FCP (First Contentful Paint)** - должен быть < 1.8s
2. **LCP (Largest Contentful Paint)** - должен быть < 2.5s
3. **TBT (Total Blocking Time)** - уже хороший (< 200ms)
4. **CLS (Cumulative Layout Shift)** - уже идеальный (0)
5. **Speed Index** - должен быть < 3.4s

## Команды для проверки

```bash
# Локальная проверка производительности
npm run build
npm run start

# Затем проверьте через:
# - Chrome DevTools Lighthouse
# - PageSpeed Insights: https://pagespeed.web.dev/
```

## Ожидаемые результаты

После применения всех оптимизаций:
- **Производительность:** 90+ (было 69)
- **FCP:** < 2.0s (было 3.2s)
- **LCP:** < 3.0s (было 5.9s)
- **Speed Index:** < 3.5s (было 3.9s)
- **TBT:** < 200ms (уже хорошо)
- **CLS:** 0 (уже идеально)
