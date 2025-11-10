/*
import { test, expect } from '@playwright/test';

await page.getByRole('button', { name: 'Next: payment info' }).click();
test('test', async ({ page }) => {
  await page.goto('https://www.originenergy.com.au/');
  await page.getByRole('link', { name: 'Internet-icon Internet plans' }).click();
  await page.getByRole('combobox', { name: 'Enter your address' }).click();
  await page.getByRole('combobox', { name: 'Enter your address' }).fill('2/22 gordon parade');
  await page.getByText('Unit 2 22 Gordon Parade,').click();
  await page.getByRole('button', { name: 'Select Plan' }).nth(2).click();
  await page.getByRole('button', { name: 'No' }).click();
  await page.getByLabel('I want to').selectOption('newproperty');
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('button', { name: 'Enter details' }).click();
  await page.getByRole('button', { name: 'Next: your details' }).click();
  await page.getByRole('button', { name: 'Continue without points' }).click();
  await page.getByRole('textbox', { name: 'First name' }).click();
  await page.getByRole('textbox', { name: 'First name' }).fill('test');
  await page.getByRole('textbox', { name: 'Surname' }).click();
  await page.getByRole('textbox', { name: 'Surname' }).fill('ras');
  await page.getByRole('textbox', { name: 'Date of birth (DD/MM/YYYY)' }).click();
  await page.getByRole('textbox', { name: 'Date of birth (DD/MM/YYYY)' }).fill('01/01/1978');
  await page.getByRole('textbox', { name: 'Email' }).click();
  await page.getByRole('textbox', { name: 'Email' }).fill('test@example.com');
  await page.getByRole('textbox', { name: 'Phone (landline or mobile)' }).click();
  await page.getByRole('textbox', { name: 'Phone (landline or mobile)' }).fill('0422192345');
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('button', { name: 'Close the survey' }).click();
  await page.getByLabel('What would you like to do?').selectOption('SWITCH_TO_ORIGIN');
  await page.getByLabel('What would you like to do?').selectOption('MOVING_TO_ADDRESS');
  await page.getByRole('button', { name: 'ASAP' }).click();
  await page.getByRole('button', { name: 'No' }).click();
  await page.getByRole('button', { name: 'Next: payment info' }).click();
});

Adding new prompt failed, please try again
*/