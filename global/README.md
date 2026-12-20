# Глобальный набор

Папка содержит всё для переноса набора. Правила в [AGENTS.md](AGENTS.md) подходят для разных LLM-агентов. В [codex](codex/) лежат дополнение к правилам и настройки Codex. В [skills](skills/) лежат пять полных навыков с файлами из их исходных каталогов.

## Применить в Codex

1. Определи каталог Codex. Используй значение `CODEX_HOME`, если оно задано, или `~/.codex`.
2. Перенеси общие правила из [AGENTS.md](AGENTS.md) и дополнение из [codex/AGENTS.md](codex/AGENTS.md) в глобальный `AGENTS.md` Codex. Если в нём уже есть правила, объедини их с набором, сохрани сторонние разделы и убери дубли.
3. Перенеси значения из [codex/config.toml](codex/config.toml) в существующий `config.toml`. Параметры модели относятся к корню файла. Если таблица `[agents]` уже есть, обнови её ключи в этой таблице. Остальные настройки сохрани.
4. Скопируй три файла из [codex/agents](codex/agents/) в каталог `agents/` Codex. Скопируй пять каталогов из [skills](skills/) в его `skills/` целиком. Если файлы или навыки с теми же именами уже есть, сравни их с набором перед заменой.
5. Проверь наличие правил, файлов ролей и пяти `SKILL.md`. Убедись, что по умолчанию выставлены Sol 6.2 и Medium. У открытого чата может быть своя выбранная модель. Для нового запуска проверь модель и уровень в интерфейсе.

Пример запроса агенту

> Прочитай README.md в папке global и примени этот набор в моём Codex. Сохрани мои остальные настройки. Покажи, что изменил и что проверил.

## Применить в другом LLM-клиенте

Добавь содержание [AGENTS.md](AGENTS.md) в глобальные инструкции агента, используя формат этого клиента. Если клиент поддерживает `SKILL.md`, перенеси нужные каталоги из [skills](skills/) в его каталог навыков. Если поддержка устроена иначе, используй `SKILL.md` как инструкцию вместе с файлами, на которые он ссылается. Проверь доступность инструментов. Например, Playwright использует CLI, а в его каталоге есть вспомогательный Bash-скрипт. Настройки из `codex/` применяются в Codex.

## Источники навыков

Копии сверены с указанными коммитами. Лицензии и уведомления сохранены рядом с навыками.

| Навык | Источник |
| --- | --- |
| `playwright` | [openai/skills](https://github.com/openai/skills/tree/49f948faa9258a0c61caceaf225e179651397431/skills/.curated/playwright) |
| `caveman` | [JuliusBrussee/caveman](https://github.com/JuliusBrussee/caveman/tree/c5fea1e0b4f1a619f1c92f0ca5faa78d746bff97/skills/caveman) |
| `stop-slop` | [hardikpandya/stop-slop](https://github.com/hardikpandya/stop-slop/tree/8da1f030185bdfe8471220585162991eaeb970e9) |
| `unslop` | [maxgoff/unslop](https://github.com/maxgoff/unslop/tree/39b3a60c51761ccf434e6677984c2ab9103aa034/skills/unslop) |
| `ponytail` | [DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail/tree/c01848810e995f356b91dfcf5d1d24fa8c5dda67/skills/ponytail) |
