import {expect} from "@playwright/test";

export class LoginFormPage{
    constructor(page){
        this.page = page;
        this.usernameInput = this.page.getByRole("textbox",{name:"Username", exact:true});
        this.passwordInput = this.page.getByRole("textbox",{name:"Password",exact:true});
        this.loginbutton = this.page.getByRole("button",{name:"Login",exact:true});
    }

    /**
     * / @param {string} username
     *  @param {string} password
    **/

    getPasswordResetLink(){
        return this.page.getByText("Forgot your password?");
    }


    async gotoLoginPage(){
        await this.page.goto("http://localhost:8080/web/index.php/auth/login");
        await expect(this.page).toHaveURL(/login/);
    }


    async login(username, password) {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginbutton.click();
    }




}
