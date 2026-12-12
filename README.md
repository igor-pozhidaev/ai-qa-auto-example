# Playwright Test Suite — Saucedemo Login

Автоматизированные тесты для формы логина на https://www.saucedemo.com.

## Стек

- **Playwright** (TypeScript)
- **Page Object** паттерн
- Тесты написаны с помощью AI-инструмента GigaCode

## Структура

```
├── pageObjects/
│   └── loginPageObjects.ts   # PageObject: элементы и действия
├── tests/
│   └── login.ts              # Тесты с шагами и ассертами
├── playwright.config.ts      # Конфигурация Playwright
└── package.json
```

## PageObject

`LoginPageObject` инкапсулирует:

- `fillCredentials(username, password)` — заполнение полей
- `clickLogin()` — нажатие кнопки Login
- `login(username, password)` — полный сценарий логина
- `getErrorMessage()` — текст ошибки валидации
- `isProductsPageVisible()` — проверка успешного входа

## Тесты

| # | Тест | Что проверяет |
|---|------|---------------|
| 1 | Успешный логин | URL → inventory, заголовок Products виден |
| 2 | Неверные данные | Страница не перенаправлена, ошибка "do not match any user" |
| 3 | Пустые поля | Ошибка валидации при пустом логине и пароле |
| 4 | Пустой пароль | Ошибка валидации |
| 5 | Пустой логин | Ошибка валидации |

## Запуск

```bash
# Установка зависимостей
npm install

# Установка браузера Chromium
npx playwright install chromium

# Запуск всех тестов
npm test

# Запуск в видимом браузере
npx playwright test --headed

# Запуск с UI-репортом
npx playwright test --ui
```

## Конфигурация

- `locale: 'en-US'` — браузер всегда на английском, без попапа выбора языка
- Таймаут страницы: 10 сек
- Reporter: HTML
