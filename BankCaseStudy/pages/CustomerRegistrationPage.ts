import type { Locator, Page } from '@playwright/test';


export interface RegistrationData {
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  phone: string;
  ssn: string;
  username: string;
  password: string;
}

export class CustomerRegistrationPage {

  // =====================================
  // 1. ATTRIBUTES
  // =====================================

  private readonly page: Page;


  // =====================================
  // 2. LOCATORS
  // =====================================

  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly address: Locator;
  readonly city: Locator;
  readonly state: Locator;
  readonly zipCode: Locator;
  readonly phone: Locator;
  readonly ssn: Locator;
  readonly username: Locator;
  readonly password: Locator;
  readonly confirmPassword: Locator;
  readonly registerButton: Locator;
  readonly registrationSuccess: Locator;


  // =====================================
  // 3. CONSTRUCTOR
  // =====================================

  constructor(page: Page) {
    this.page = page;

    this.firstName = page.locator('[name="customer.firstName"]');
    this.lastName = page.locator('[name="customer.lastName"]');
    this.address = page.locator('[name="customer.address.street"]');
    this.city = page.locator('[name="customer.address.city"]');
    this.state = page.locator('[name="customer.address.state"]');
    this.zipCode = page.locator('[name="customer.address.zipCode"]');
    this.phone = page.locator('[name="customer.phoneNumber"]');
    this.ssn = page.locator('[name="customer.ssn"]');
    this.username = page.locator('[name="customer.username"]');
    this.password = page.locator('[name="customer.password"]');
    this.confirmPassword = page.locator('#repeatedPassword');

    this.registerButton = page.locator(
      'input[type="submit"][value="Register"]'
    );

    this.registrationSuccess = page.getByText(
      'Your account was created successfully. You are now logged in.',
      { exact: true }
    );
  }


  // =====================================
  // 4. METHODS
  // =====================================

  async goto(): Promise<void> {
    await this.page.goto('/parabank/register.htm');
  }

  async fillRegistrationForm(data: RegistrationData): Promise<void> {
    await this.firstName.fill(data.firstName);
    await this.lastName.fill(data.lastName);
    await this.address.fill(data.address);
    await this.city.fill(data.city);
    await this.state.fill(data.state);
    await this.zipCode.fill(data.zipCode);
    await this.phone.fill(data.phone);
    await this.ssn.fill(data.ssn);
    await this.username.fill(data.username);
    await this.password.fill(data.password);
    await this.confirmPassword.fill(data.password);
  }

  async submitRegistration(): Promise<void> {
    await this.registerButton.click();
  }

  async registerCustomer(data: RegistrationData): Promise<void> {
    await this.goto();
    await this.fillRegistrationForm(data);
    await this.submitRegistration();
  }
}