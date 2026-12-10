import{Page,Locator} from '@playwright/test'

class LoginPage{

    page:Page;
    username:Locator;
    password:Locator;
    loginButton:Locator;

    constructor(page:Page){
        this.page=page
        this.username =page.getByLabel("Username",{exact:true})
        this.password = page.getByLabel("Password",{exact:true})
        this.loginButton = page.locator("#submit")
    }

    async loginMethod(Url:string,Username:string,Password:string){
        await this.page.goto(Url);
        await this.username.fill(Username)
        await this.password.fill(Password)
        await this.loginButton.click()
    }

}
export default LoginPage;