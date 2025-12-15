# PetStore (Next.js 16)

Демо-застосунок на Next.js App Router, який працює з Swagger Petstore API (`https://petstore3.swagger.io`): каталог тварин з фільтрами/пагінацією та сторінка деталей.

## Вимоги

- Node.js `>=20`
- npm

## Швидкий старт

```bash
npm install
cp .env.example .env.local
npm run dev
```

Відкрити `http://localhost:3000`.

## Локалізація

- Підтримувані мови: `en`, `uk`
- Роути: `/{locale}/...` (наприклад ` /en`, `/uk`)
- Повідомлення: `src/locales/en.json`, `src/locales/uk.json`

## Корисні команди

- `npm run dev` — dev сервер
- `npm run build` / `npm run start` — production build + запуск
- `npm run lint` — ESLint
- `npm run check:types` — TypeScript
- `npm run check:i18n` — перевірка ключів `next-intl`
- `npm run test` — unit (Vitest)
- `npm run test:e2e` — Playwright
- `npm run storybook` / `npm run storybook:test` — Storybook

## Змінні середовища

Мінімум для запуску:

- `NEXT_PUBLIC_APP_URL` (default `http://localhost:3000`)
- `BASE_API_URL` (default `https://petstore3.swagger.io`)
- `API_URL_POSTFIX` (default `/api/`)
- `API_VERSION` (default `v3`)
