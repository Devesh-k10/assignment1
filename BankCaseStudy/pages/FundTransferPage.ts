// Transfer Funds Page Object for ParaBank

import {
  expect,
  type Locator,
  type Page
} from '@playwright/test';

export class FundTransferPage {

  // ATTRIBUTES
  private readonly page: Page;

  // LOCATORS
  readonly transferForm: Locator;
  readonly amount: Locator;
  readonly fromAccount: Locator;
  readonly fromOptions: Locator;
  readonly toAccount: Locator;
  readonly toOptions: Locator;
  readonly transferButton: Locator;
  readonly confirmationPanel: Locator;
  readonly confirmationMessage: Locator;

  // CONSTRUCTOR
  constructor(page: Page) {
    this.page = page;

    this.transferForm = page.locator('#transferForm');

    this.amount = this.transferForm.locator('#amount');

    this.fromAccount = this.transferForm.locator(
      '#fromAccountId'
    );

    this.toAccount = this.transferForm.locator(
      '#toAccountId'
    );

    this.fromOptions = this.fromAccount.locator('option');

    this.toOptions = this.toAccount.locator('option');

    this.transferButton = this.transferForm.locator(
      'input[type="submit"][value="Transfer"]'
    );

    this.confirmationPanel = page.locator('#rightPanel');

    this.confirmationMessage = this.confirmationPanel.getByText(
      'Transfer Complete!',
      { exact: true }
    );
  }

  // METHODS

  async goto(): Promise<void> {

    await this.page.goto('/parabank/transfer.htm');

    await this.transferForm.waitFor({
      state: 'visible'
    });

    // Wait for both dropdowns to contain account IDs.
    await expect.poll(
      async () => {

        const sourceIds = await this.getSourceAccountIds();
        const destinationIds =
          await this.getDestinationAccountIds();

        return (
          sourceIds.length > 0 &&
          destinationIds.length > 0
        );
      },
      {
        message: 'Waiting for Transfer Funds account options',
        timeout: 10000
      }
    ).toBe(true);
  }

  async getSourceAccountIds(): Promise<string[]> {

    return this.fromOptions.evaluateAll(options =>
      options
        .map(option => (option as HTMLOptionElement).value)
        .filter(Boolean)
    );
  }

  async getDestinationAccountIds(): Promise<string[]> {

    return this.toOptions.evaluateAll(options =>
      options
        .map(option => (option as HTMLOptionElement).value)
        .filter(Boolean)
    );
  }

  async prepareTransfer(
    sourceId: string,
    destinationId: string,
    amount: string
  ): Promise<void> {

    if (sourceId === destinationId) {
      throw new Error(
        'Source and destination must differ for this test'
      );
    }

    if (
      !/^\d+(?:\.\d{1,2})?$/.test(amount) ||
      Number(amount) <= 0
    ) {
      throw new Error(
        'Transfer amount must be a positive decimal with up to two places'
      );
    }

    await this.fromAccount.selectOption(sourceId);

    await this.toAccount.selectOption(destinationId);

    await this.amount.fill(amount);
  }

  async submitOnce(): Promise<void> {
    await this.transferButton.click();
  }

  async getConfirmationText(): Promise<string> {

    await this.confirmationMessage.waitFor({
      state: 'visible',
      timeout: 10000
    });

    return (
      await this.confirmationPanel.innerText()
    ).trim();
  }
}