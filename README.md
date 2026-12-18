# ORIGINS Coffee Shop · Bălți

Next.js, React, TypeScript, Tailwind CSS. RO / RU.

## Запуск

Используйте Node.js 22 или 24.

```sh
npm ci --legacy-peer-deps
npm run dev
```

Для статической сборки выполните `npm run build`. Содержимое папки `out` размещается в корне домена.

## GitHub Pages

Сайт https://milkiees6dev.github.io/originscoffee/ публикуется из корня ветки main.
После изменения исходников выполните `npm run pages` и добавьте в коммит обновлённые index.html, _next, .nojekyll и исходники. Изображения берутся из public.
Обычный `npm run build` по-прежнему создаёт версию для корня домена в out.
