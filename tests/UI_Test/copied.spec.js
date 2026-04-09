//import { readFileSync } from 'fs';

import { test, expect } from '@playwright/test';
 
// Read JSON test data

//const objects = readFileSync('./tests/UI_Test/TestData/users.json', 'utf-8');

//const users = JSON.parse(objects);
 
//for (const [index, record] of users.entries()) {

  //test(`Login Test ${index + 1}: ${record.uname} - ${record.Password}`, async ({ page }) => {

    // Go to demo webshop login page

    await page.goto('https://demowebshop.tricentis.com/login');
 
    // Wait for the login form to appear

    await page.waitForSelector('#Email');
 
    // Fill email and password

    await page.fill('#Email', record.uname);

    await page.fill('#Password', record.Password);
 
    // Click login

    await page.click('input[value="Log in"]');
 
    // Wait for navigation or result

    await page.waitForTimeout(2000); // small wait to ensure page updates
 
    // Validate expected result

    if (record.Exp_Result === 'My account') {

      // Check if the "My account" link is visible after login

      await expect(page.locator('a[href="/customer/info"]')).toBeVisible();

    } else {

      // Check for login error message

      await expect(page.locator('.message-error')).toContainText(record.Exp_Result);

    }

 // });

//}
 
 