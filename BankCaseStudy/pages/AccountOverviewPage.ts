// Accounts Page Object for ParaBank application

import { expect, type Locator, type Page } from '@playwright/test';

export type AccountSnapshot = {
  id: string;
  balanceCents: number;
  availableCents: number;
};

export class AccountOverviewPage {

  // ATTRIBUTES
  private readonly page: Page;

  // LOCATORS
  readonly accountsTable: Locator;
  readonly accountRows: Locator;
  readonly accountCells: (index: number) => Locator;
  readonly accountType: Locator;
  readonly fundingAccount: Locator;
  readonly openAccountButton: Locator;

  // CONSTRUCTOR
  constructor(page: Page) {
    this.page = page;

    this.accountsTable = page.locator('#accountTable');

    this.accountRows = this.accountsTable.locator('tbody tr');

    this.accountCells = index =>
      this.accountRows.nth(index).locator('td');

    this.accountType = page.locator('#type');

    this.fundingAccount = page.locator('#fromAccountId');

    this.openAccountButton = page.locator(
      'input[type="button"][value="Open New Account"]'
    );
  }

  // METHODS

  async gotoOverview(): Promise<void> {
    await this.page.goto('/parabank/overview.htm');

    await this.accountsTable.waitFor({
      state: 'visible'
    });
  }

  async gotoOpenAccount(): Promise<void> {
    await this.page.goto('/parabank/openaccount.htm');

    await this.accountType.waitFor({
      state: 'visible'
    });
  }

  async getAccountSnapshots(): Promise<AccountSnapshot[]> {

    // Wait until at least one valid account row is available.
    // Ignore total and information rows.
    await expect.poll(
      async () => {

        const count = await this.accountRows.count();

        for (let i = 0; i < count; i++) {

          const cells =
            await this.accountCells(i).allTextContents();

          if (
            cells.length >= 3 &&
            /^\d+$/.test(cells[0].trim())
          ) {
            return true;
          }
        }

        return false;
      },
      {
        message: 'Waiting for account data in Accounts Overview',
        timeout: 10000
      }
    ).toBe(true);

    const result: AccountSnapshot[] = [];

    const count = await this.accountRows.count();

    for (let i = 0; i < count; i++) {

      const cells =
        await this.accountCells(i).allTextContents();

      // Expected columns:
      // Account number, balance, available amount.
      // Ignore total and information rows.

      if (
        cells.length < 3 ||
        !/^\d+$/.test(cells[0].trim())
      ) {
        continue;
      }

      result.push({
        id: cells[0].trim(),
        balanceCents: AccountOverviewPage.parseMoney(cells[1]),
        availableCents: AccountOverviewPage.parseMoney(cells[2])
      });
    }

    if (result.length === 0) {
      throw new Error(
        'No valid account data available in Accounts Overview'
      );
    }

    return result;
  }

  async getAccountIds(): Promise<string[]> {
    return (await this.getAccountSnapshots()).map(
      account => account.id
    );
  }

  async chooseAccountType(
    type: 'CHECKING' | 'SAVINGS'
  ): Promise<void> {

    await this.accountType.selectOption({
      label: type
    });
  }

  async chooseFundingAccount(
    accountId: string
  ): Promise<void> {

    await this.fundingAccount.selectOption(accountId);
  }

  // Explicit action for controlled account setup only.
  async openNewAccount(): Promise<void> {
    await this.openAccountButton.click();
  }

  private static parseMoney(text: string): number {

    const normalized = text.trim().replace(/[$,\s]/g, '');

    // Accept positive and negative monetary amounts.
    if (!/^-?\d+(?:\.\d{1,2})?$/.test(normalized)) {
      throw new Error(
        `Unrecognized account amount: ${text}`
      );
    }

    const negative = normalized.startsWith('-');

    const unsigned = negative
      ? normalized.slice(1)
      : normalized;

    const [whole, fractional = ''] = unsigned.split('.');

    const cents =
      Number(whole) * 100 +
      Number(fractional.padEnd(2, '0'));

    return negative ? -cents : cents;
  }
}