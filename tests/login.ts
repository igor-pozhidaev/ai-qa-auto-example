import { test, expect } from '@playwright/test';
import { LoginPageObject } from '../pageObjects/loginPageObjects';

const LOGIN_URL = 'https://www.saucedemo.com';

test.describe('Форма логина — Saucedemo', () => {
  let loginPage: LoginPageObject;

  test.beforeEach(async ({ page }) => {
    await page.goto(LOGIN_URL, { waitUntil: 'domcontentloaded', timeout: 10000 });
    loginPage = new LoginPageObject(page);
  });

  // =============================================
  // Успешный вход с валидными данными
  // =============================================
  test('Успешный логин с валидными данными standard_user', async () => {
    // Шаг 1: Ввожу валидные учётные данные
    await loginPage.fillCredentials('standard_user', 'secret_sauce');

    // Шаг 2: Нажимаю кнопку Login
    await loginPage.clickLogin();

    // Проверяю: URL перешёл на страницу товаров (не login)
    await expect(loginPage.page).toHaveURL(/.*inventory/);

    // Проверяю: заголовок "Products" виден — пользователь авторизован и видит каталог
    await expect(loginPage.page.locator('[data-test="title"]').filter({ hasText: 'Products' })).toBeVisible();
  });

  // =============================================
  // Вход с неверными данными — появляется ошибка
  // =============================================
  test('Ошибка при неверных логине и пароле', async () => {
    // Шаг 1: Ввожу неверные учётные данные
    await loginPage.fillCredentials('invalid_user', 'wrong_password');

    // Шаг 2: Нажимаю кнопку Login
    await loginPage.clickLogin();

    // Проверяю: страница остаётся на логине (перенаправления нет)
    await expect(loginPage.page).toHaveURL(LOGIN_URL);

    // Проверяю: появляется сообщение об ошибке
    const error = await loginPage.getErrorMessage();
    expect(error).not.toBeNull();
    expect(error).toContain('do not match any user');
  });

  // =============================================
  // Вход с пустыми полями — ошибка валидации
  // =============================================
  test('Ошибка при пустых полях логина и пароля', async () => {
    // Шаг 1: Не заполняю поля, сразу нажимаю Login
    await loginPage.clickLogin();

    // Проверяю: появляется сообщение об ошибке
    const error = await loginPage.getErrorMessage();
    expect(error).not.toBeNull();
  });

  // =============================================
  // Вход с пустым паролем — ошибка валидации
  // =============================================
  test('Ошибка при пустом пароле', async () => {
    // Шаг 1: Ввожу только логин, пароль оставляю пустым
    await loginPage.fillCredentials('standard_user', '');

    // Шаг 2: Нажимаю кнопку Login
    await loginPage.clickLogin();

    // Проверяю: появляется сообщение об ошибке
    const error = await loginPage.getErrorMessage();
    expect(error).not.toBeNull();
  });

  // =============================================
  // Вход с пустым логином — ошибка валидации
  // =============================================
  test('Ошибка при пустом логине', async () => {
    // Шаг 1: Ввожу только пароль, логин оставляю пустым
    await loginPage.fillCredentials('', 'secret_sauce');

    // Шаг 2: Нажимаю кнопку Login
    await loginPage.clickLogin();

    // Проверяю: появляется сообщение об ошибке
    const error = await loginPage.getErrorMessage();
    expect(error).not.toBeNull();
  });

});
