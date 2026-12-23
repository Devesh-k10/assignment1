// Login Page Object for ParaBank

import { expect, type Locator, type Page } from '@playwright/test';

export type SignInStatus =
  | 'authenticated'
  | 'invalidCredentials'
  | 'applicationError';

export class SignInPage {

  // ATTRIBUTES
  private readonly page: Page;

  // LOCATORS
  readonly username: Locator;
  readonly password: Locator;
  readonly loginButton: Locator;
  readonly accountServices: Locator;
  readonly loginError: Locator;
  readonly applicationError: Locator;

  // CONSTRUCTOR
  constructor(page: Page) {
    this.page = page;

    this.username = page.locator('input[name="username"]');

    this.password = page.locator('input[name="password"]');

    this.loginButton = page.locator(
      'input[type="submit"][value="Log In"]'
    );

    this.accountServices = page.getByText(
      'Account Services',
      { exact: true }
    );

    this.loginError = page.getByText(
      'The username and password could not be verified.',
      { exact: true }
    );

    this.applicationError = page.getByText(
      'An internal error has occurred and has been logged.',
      { exact: true }
    );
  }

  // METHODS

  async goto(): Promise<void> {
    await this.page.goto('/parabank/index.htm');
  }

  async login(
    username: string,
    password: string
  ): Promise<void> {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.loginButton.click();
  }

  async isAuthenticated(): Promise<boolean> {
    return this.accountServices.isVisible();
  }

  async getSignInStatus(): Promise<SignInStatus> {

    let status: SignInStatus | 'unknown' = 'unknown';

    await expect.poll(
      async () => {

        if (await this.applicationError.isVisible()) {
          status = 'applicationError';
        } else if (await this.loginError.isVisible()) {
          status = 'invalidCredentials';
        } else if (await this.accountServices.isVisible()) {
          status = 'authenticated';
        }

        return status;

      },
      {
        message: 'Waiting for ParaBank login result',
        timeout: 10000,
        intervals: [250, 500, 1000]
      }
    ).not.toBe('unknown');

    return status as SignInStatus;
  }
}