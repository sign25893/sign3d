# Создание Favicon из logo.png

## Что нужно сделать:

### 1. Конвертировать logo.png в PNG favicon разных размеров:

**Онлайн конвертеры:**
- https://favicon.io/favicon-converter/ - лучший вариант
- https://www.favicon-generator.org/
- https://realfavicongenerator.net/

**Или использовать ImageMagick:**
```bash
# Установить ImageMagick
# Windows: скачать с официального сайта
# macOS: brew install imagemagick
# Linux: sudo apt install imagemagick

# Конвертировать в разные размеры
convert logo.png -resize 16x16 favicon-16x16.png
convert logo.png -resize 32x32 favicon-32x32.png
convert logo.png -resize 180x180 apple-touch-icon.png
convert logo.png -resize 192x192 android-chrome-192x192.png
convert logo.png -resize 512x512 android-chrome-512x512.png
```

### 2. Создать ICO файл:
```bash
# Создать ICO с несколькими размерами
convert logo.png -resize 16x16 logo.png -resize 32x32 logo.png -resize 48x48 favicon.ico
```

### 3. Заменить placeholder файлы:
- `favicon-16x16.png` - заменить на реальный PNG
- `favicon-32x32.png` - заменить на реальный PNG  
- `apple-touch-icon.png` - заменить на реальный PNG
- `android-chrome-192x192.png` - заменить на реальный PNG
- `android-chrome-512x512.png` - заменить на реальный PNG

## Рекомендуемые размеры:
- **16x16** - для вкладок браузера
- **32x32** - для закладок и панели задач
- **180x180** - для Apple Touch Icon
- **192x192** - для Android Chrome
- **512x512** - для Android Chrome (высокое разрешение)

## Качество:
- Используйте PNG для лучшего качества
- Убедитесь, что логотип читается в маленьких размерах
- Проверьте отображение на разных устройствах
