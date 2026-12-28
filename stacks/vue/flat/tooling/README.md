# ESLint и Prettier для Vue 3

В новом Vue 3 проекте ESLint проверяет код, а Prettier форматирует файлы. Скопируй [eslint.config.mjs](eslint.config.mjs) и [.prettierrc.json](.prettierrc.json) в корень проекта. Для существующего проекта сначала проверь его текущие конфиги и согласуй изменения по [порядку подключения Vue](../../README.md).

## Обязательные зависимости разработки

Установи перечисленные пакеты через менеджер пакетов проекта как `devDependencies` и сохрани lockfile. Пример установки через npm:

```sh
npm install -D eslint@^10.5.0 @eslint/js@^10 eslint-plugin-vue@^10.14.0 vue-eslint-parser@^10.5.1 globals@^17 typescript@^5.9 typescript-eslint@^8.77.0 @types/node@^24.13.2 eslint-plugin-simple-import-sort@^13.0.0 eslint-config-prettier@^10 prettier@^3.8.4 prettier-plugin-tailwindcss@^0.8.0
```

| Назначение | Пакеты |
| --- | --- |
| Базовый линтинг | `eslint`, `@eslint/js`, `globals` |
| Проверка Vue SFC | `eslint-plugin-vue`, `vue-eslint-parser` |
| Проверка TypeScript и типы Node.js | `typescript`, `typescript-eslint`, `@types/node` |
| Сортировка импортов и экспортов | `eslint-plugin-simple-import-sort` |
| Форматирование и сортировка Tailwind-классов | `prettier`, `prettier-plugin-tailwindcss` |
| Отключение конфликтующих правил форматирования ESLint | `eslint-config-prettier` |

ESLint 10 требует Node.js `^20.19.0`, `^22.13.0` или `>=24`. Используй [версию Node.js проекта или актуальную LTS](../README.md#настройки-проекта) и проверяй её совместимость с устанавливаемыми инструментами. Диапазон `@types/node` в примере взят из исходного конфига и относится к Node.js 24.

## Правила

- ESLint использует flat config с рекомендуемыми наборами для JavaScript, TypeScript и Vue 3. Vue SFC разбирает `vue-eslint-parser`, а код внутри `<script>` — парсер TypeScript.
- Сохраняй сортировку импортов и экспортов из шаблона для `.ts`, `.mts`, `.tsx` и `.vue`. Шаблон учитывает `@/` и `~/` при сортировке. Настройку алиасов выполняй в конфигурации проекта.
- Правила `vue/no-v-html`, `vue/no-v-text-v-html-on-component` и `@typescript-eslint/no-extraneous-class` отключены по принятому соглашению.
- Сохраняй параметры Prettier из шаблона. Плагин форматирования входит в набор. Если проект использует Tailwind CSS 4, укажи в конфиге Prettier `tailwindStylesheet` с путём к CSS-файлу проекта относительно конфига.

Перед запуском проверь [охват команд](../README.md#команды-проверок), включая шаблоны ESLint и исключения Prettier. Используй команды проекта. Для первичной проверки при использовании npm можно запустить инструменты напрямую:

```sh
npm exec -- eslint .
npm exec -- prettier --check .
```

[Настройка ESLint для Vue](https://eslint.vuejs.org/user-guide/) · [Настройка typescript-eslint](https://typescript-eslint.io/getting-started/) · [Плагин Prettier для Tailwind](https://github.com/tailwindlabs/prettier-plugin-tailwindcss#specifying-your-tailwind-stylesheet-path-tailwind-css-v4)
