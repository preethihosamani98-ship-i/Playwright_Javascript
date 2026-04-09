
import { readFileSync } from "fs"; //to read any file and to read data from external file its like import..
import { test, expect } from "@playwright/test";

// Reads the JSON file and saves it
let objects = readFileSync("./tests/TestData/WebOrder_data.json");
const users = JSON.parse(objects);

for (const record of users) {
  test(`demoweb: ${record.test_case}`, async ({ page }) => {
    //console.log(record.name, record.password, record.exp_result);

    await page.goto(
      "https://demowebshop.tricentis.com/login"
    );
    await page.getByLabel('Email:').fill(record.uname);
    await page.locator('#Password').fill(record.Password);
    await page.locator("input[value='Log in']").click();
    let msg;
    if (record.Exp_Result =="log out") {
      
      msg = page.getByText('Log out');
      await expect(msg).toBeVisible();
      //logout
      await page.locator("//a[@class='ico-logout']").click();
      //await page.getByRole("menuitem", { name: "Logout" }).click();
      await page.waitForLoadState();

    }else if ("//span[@for='Email']" == record.Exp_Result)
     {
      msg = page.locator("span[for='Email']")
      //msg = await page.getByText('Invalid credentials')
      await expect(msg).toContainText(record.Exp_Result);

    }else if ("div[class='validation-summary-errors'] ul li" == record.Exp_Result)
      {
      msg = page.locator(':text("No customer account found")')
      //msg = await page.getByText('Invalid credentials')
      await expect(msg).toContainText(record.Exp_Result);
      }else
      {
        //msg = page.locator(':text("The credentials provided are incorrect")');
        //msg = page.getByText('Required')
        await expect(':text("The credentials provided are incorrect")').toContain(record.Exp_Result);

       }
     //console.log(msg)
  });
}
