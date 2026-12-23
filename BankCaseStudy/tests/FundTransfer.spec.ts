import 'dotenv/config';
import { expect, test } from '@playwright/test';
import { AccountOverviewPage } from '../pages/AccountOverviewPage';
import {
  CustomerRegistrationPage,
  type RegistrationData
} from '../pages/CustomerRegistrationPage';
import { SignInPage } from '../pages/SignInPage';
import { FundTransferPage } from '../pages/FundTransferPage';

test.describe('Fund Transfer', () => {
  test('Transfers funds and reconciles balances', async ({ page }) => {
    const username = process.env.PARABANK_USERNAME;
    const password = process.env.PARABANK_PASSWORD;
    const transferAmount = process.env.PARABANK_TRANSFER_AMOUNT;

    expect(username, 'PARABANK_USERNAME must be configured').toBeTruthy();
    expect(password, 'PARABANK_PASSWORD must be configured').toBeTruthy();
    expect(transferAmount, 'PARABANK_TRANSFER_AMOUNT must be configured').toMatch(/^\d+(?:\.\d{1,2})?$/);

    test.skip(process.env.RUN_PARABANK_TRANSFER !== 'yes', 'Transfer execution is disabled');

    const loginPage = new SignInPage(page);
    const registrationPage = new CustomerRegistrationPage(page);
    const accountsPage = new AccountOverviewPage(page);
    const transferPage = new FundTransferPage(page);

    // 1. Sign in and open account data
    await loginPage.goto();
    await loginPage.login(username!, password!);

    const loginStatus = await loginPage.getSignInStatus();

    if (loginStatus === 'invalidCredentials') {
      expect(
        process.env.RUN_PARABANK_REGISTRATION,
        'Automatic registration is disabled'
      ).toBe('yes');

      const registrationData: RegistrationData = {
        firstName: 'Test',
        lastName: 'Customer',
        address: '123 Demo Street',
        city: 'Demo City',
        state: 'Test State',
        zipCode: '12345',
        phone: '5550101234',
        ssn: '999001234',
        username: username!,
        password: password!
      };

      await registrationPage.registerCustomer(registrationData);
      await expect(registrationPage.registrationSuccess).toBeVisible();
    }

    if (loginStatus === 'applicationError') {
      throw new Error('ParaBank application error during login');
    }

    await expect(loginPage.accountServices).toBeVisible();
    await accountsPage.gotoOverview();

    let accounts = await accountsPage.getAccountSnapshots();

    if (accounts.length === 1) {
      expect(
        process.env.RUN_PARABANK_ACCOUNT_SETUP,
        'Automatic account setup is disabled'
      ).toBe('yes');

      const fundingAccountId = accounts[0].id;
      await accountsPage.gotoOpenAccount();
      await accountsPage.chooseAccountType('SAVINGS');
      await accountsPage.chooseFundingAccount(fundingAccountId);
      await accountsPage.openNewAccount();

      await accountsPage.gotoOverview();
      accounts = await accountsPage.getAccountSnapshots();
    }
    const transferCents = Math.round(Number(transferAmount) * 100);
    const source = accounts.find(account => account.availableCents >= transferCents);
    const destination = source
      ? accounts.find(account => account.id !== source.id)
      : undefined;

    expect(source, 'A source account with sufficient funds is required').toBeDefined();
    expect(destination, 'A distinct destination account is required').toBeDefined();

    // 2. Submit the transfer
    await transferPage.goto();
    await transferPage.prepareTransfer(source!.id, destination!.id, transferAmount!);

    await transferPage.submitOnce();
    const confirmation = await transferPage.getConfirmationText();
    expect(confirmation).toContain('Transfer Complete!');

    // 3. Reconcile source and destination balances
    await accountsPage.gotoOverview();
    const updatedAccounts = await accountsPage.getAccountSnapshots();
    const sourceAfter = updatedAccounts.find(account => account.id === source!.id);
    const destinationAfter = updatedAccounts.find(account => account.id === destination!.id);

    expect(sourceAfter).toBeDefined();
    expect(destinationAfter).toBeDefined();
    expect(sourceAfter!.balanceCents).toBe(source!.balanceCents - transferCents);
    expect(destinationAfter!.balanceCents).toBe(destination!.balanceCents + transferCents);
  });
});
