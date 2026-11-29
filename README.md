# Документация БЭВМ

Статический сайт-документация по учебной ЭВМ.

## Локальный запуск

Так как сайдбар грузится через `fetch`, открывать `index.html` двойным кликом
нельзя (CORS на `file://`). Нужен любой HTTP-сервер:

    python3 -m http.server 8000
    # или
    npx serve .

Затем открой http://localhost:8000

## Добавить страницу

1. Скопировать `_template.html` → `<имя>.html`
2. Вписать содержимое и `<title>`
3. Добавить ссылку в `partials/sidebar.html`
4. Активный пункт подсветится сам (по `pathname`)

## Деплой

Подходит любой статик-хостинг: GitHub Pages, Netlify, Vercel, Cloudflare Pages.
Убедитесь, что `partials/sidebar.html` тоже публикуется.