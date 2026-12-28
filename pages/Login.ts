import {Page} from "@playwright/test";

export  class Login {
    constructor(private page: Page) {}

async Loginapp(user:any){
    await this.page.goto("https://www.saucedemo.com/");;
   await this.page.fill("#user-name",String(user.Username||""));
   await this.page.fill("#password",String(user.Password||""));
   // await this.page.locator("#user-name").fill(username);
  //  await this.page.locator("#password").fill(password);
    await this.page.screenshot({ path: 'screenshot/login.png' });
    await this.page.locator("#login-button").click(); 

}
}