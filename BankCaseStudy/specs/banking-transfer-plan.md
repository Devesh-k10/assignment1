# Banking Fund Transfer - Essential Playwright Plan

## Scope

Keep the Page Object Model and cover only high-value ParaBank flows. Credentials and transfer execution remain environment-controlled.

## Essential scenarios

### FT-01 - Sign-in and account readiness
- Priority: P0
- Read-only smoke test.
- Sign in with the existing synthetic user.
- Confirm account services are visible.
- Load Accounts Overview and verify at least two distinct accounts with live balances.
- Do not submit registration or transfer actions.

### FT-02 - Successful fund transfer
- Priority: P0
- Explicit transfer execution is required.
- Select a source with sufficient available funds and a distinct destination.
- Submit one positive in-range amount.
- Verify the transfer confirmation.
- Reconcile the exact source debit and destination credit.

### FT-03 - Insufficient available funds
- Priority: P1
- Submit an amount larger than the source available balance.
- Verify rejection and confirm no balance change.

### FT-04 - Invalid amount boundaries
- Priority: P1
- Reject values outside the approved minimum and maximum.
- Verify inclusive boundaries when all other preconditions pass.
- Confirm rejected attempts do not change balances.

## Page Objects

- SignInPage: authentication and login status.
- CustomerRegistrationPage: optional controlled customer setup.
- AccountOverviewPage: account snapshots and account setup.
- FundTransferPage: transfer form, submission, and confirmation.

## Execution safeguards

- Public ParaBank exploration remains read-only unless transfer execution is explicitly enabled.
- OTP, beneficiary, daily-limit, retry, and asynchronous-status behavior require a controlled approved environment.
- Never commit credentials or OTP values.
