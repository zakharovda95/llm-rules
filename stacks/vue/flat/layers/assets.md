# Assets

- В `src/assets/` храни ресурсы, которые импортируются в коде.
- В `public/` храни только файлы, которым нужен постоянный URL или точное имя, например `robots.txt`.
- Внутри `src/assets/` группируй файлы сначала по типу ресурса, например `images/`, `icons/` и `fonts/`. При необходимости добавляй внутри папки типа группировку по предметной области, например `images/auth/`.
- Давай файлам осмысленные имена на английском в `kebab-case`, например `login-background.webp` и `arrow-left.svg`. Для файлов в `public/` с обязательным именем сохраняй требуемое имя.

## SVG

- Для элементов SVG задавай `fill="currentColor"`, `stroke="currentColor"` и другие цветовые атрибуты через `currentColor` там, где цвет должен настраиваться свойством `color`. Сохраняй `none` там, где заливка или обводка отсутствует.
- SVG в интерфейсе подключай как Vue-компоненты. В новом проекте на Vite для этого используй `vite-svg-loader` и явный импорт `.svg?component`. Тогда `currentColor` наследует CSS-свойство `color` от компонента или его родителя. [Документация vite-svg-loader](https://github.com/jpkleemans/vite-svg-loader#component)
- Для ресурсов, которые используются по URL, динамический путь при необходимости получай через `new URL(path, import.meta.url).href`. Чтобы Vite мог обработать путь при сборке, передавай строковый литерал или шаблон с фиксированным каталогом и расширением. [Статические ресурсы Vite](https://vite.dev/guide/assets.html#new-url-url-import-meta-url)

### Пример

Установи плагин как зависимость разработки.

```sh
npm install -D vite-svg-loader
```

Добавь `svgLoader()` к существующим плагинам в `vite.config.ts`. Минимальная конфигурация выглядит так:

```ts
import { fileURLToPath } from 'node:url';

import vue from '@vitejs/plugin-vue';
import { defineConfig } from 'vite';
import svgLoader from 'vite-svg-loader';

export default defineConfig({
  plugins: [vue(), svgLoader()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
});
```

В файле деклараций проекта, например `src/vite-env.d.ts`, подключи типы плагина.

```ts
/// <reference types="vite-svg-loader" />
```

`src/assets/icons/arrow-right.svg`

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none">
  <path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" stroke-width="2" />
</svg>
```

`src/components/NextButton.vue`

```vue
<template>
  <button type="button" class="inline-flex items-center gap-2 text-blue-600 hover:text-red-600">
    Далее
    <ArrowRightIcon class="size-5" aria-hidden="true" />
  </button>
</template>

<script setup lang="ts">
import ArrowRightIcon from '@/assets/icons/arrow-right.svg?component';
</script>
```
