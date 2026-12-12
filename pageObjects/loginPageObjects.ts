import { Page } from '@playwright/test';

/**
 * PageObject для страницы логина Saucedemo.
 * Инкапсулирует все элементы формы и действия авторизации.
 */
export class LoginPageObject {
  readonly page: Page;

  // --- Селекторы элементов (найдены через Playwright MCP) ---
  readonly usernameInput = '[data-test="username"]';
  readonly passwordInput = '[data-test="password"]';
  readonly loginButton = '[data-test="login-button"]';
  readonly errorMessage = '[data-test="error"]';
  readonly productsTitle = '[data-test="title"]';

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Заполняет форму логина указанными данными.
   */
  async fillCredentials(username: string, password: string): Promise<void> {
    await this.page.fill(this.usernameInput, username);
    await this.page.fill(this.passwordInput, password);
  }

  /**
   * Нажимает кнопку Login.
   */
  async clickLogin(): Promise<void> {
    await this.page.click(this.loginButton);
  }

  /**
   * Выполняет полный сценарий логина.
   */
  async login(username: string, password: string): Promise<void> {
    await this.fillCredentials(username, password);
    await this.clickLogin();
  }

  /**
   * Возвращает текст сообщения об ошибке.
   */
  async getErrorMessage(): Promise<string | null> {
    const errorElement = this.page.locator(this.errorMessage);
    const isVisible = await errorElement.isVisible();
    return isVisible ? await errorElement.textContent() : null;
  }

  /**
   * Проверяет, виден ли заголовок Products (признак успешного логина).
   */
  async isProductsPageVisible(): Promise<boolean> {
    const locator = this.page.locator(this.productsTitle);
    return locator.isVisible();
  }

  /**
   * Возвращает URL текущей страницы.
   */
  async getCurrentUrl(): Promise<string> {
    return this.page.url();
  }
}
