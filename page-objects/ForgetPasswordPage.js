import { expect, Locator, Page } from '@playwright/test';
import { AbstractPage } from './AbstractPage';

export class ForgetpasswordPage extends AbstractPage {
//exports.LoginPage = class LoginPage {
  // Define selectors
  // readonly page: Page
  EmailInput = Locator
  ForgottentPasswordHeading = Locator
  SendButton = Locator
  confirmMessage = Locator
  
  // Init selectors using constructor
  constructor(page = Page) {
    // this.page = page
    super(page)
    this.EmailInput = page.getByRole('textbox')
    this.ForgottentPasswordHeading = page.getByRole('heading')
    this.SendButton = page.getByRole('button')
    this.confirmMessage = (/html/body/div[1]/div[2]/div/div/div/text())
    
  }

  // Define Forgetpassword page methods
  async Forgetpassword(email) {
    await this.usernameInput.type(email) 
    await this.SendButton.click()
    await this.confirmMessage.toContainText("Your password will be sent to the following email:")

  }
}


  // async snapshotLoginForm() {
  //   await expect(this.page.screenshot()).toMatchSnapshot('login-form.png')
  // }

  // async snapshotErrorMessage() {
  //   await expect(this.errorMessage.screenshot()).toMatchSnapshot('login-error.png')
  // }

   // async enterUserName(username = string) {
  //   await this.usernameInput.type(username)
  // }
  
  // async enterPassword(password = string) {
  //   await this.passwordInput.type(password)
  // }

  // async clickOnSignInButton() {
  //   await this.submitButton.click()
  // }