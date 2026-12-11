import{Page,Locator} from '@playwright/test'

class LoginPage{

    page:Page;
    username:Locator;
    password:Locator;
    loginButton:Locator;

    Assertions : Locator;




    constructor(page:Page){
        this.page=page
        this.username =page.getByLabel("Username",{exact:true})
        this.password = page.getByLabel("Password",{exact:true})
        this.loginButton = page.locator("#submit")

         this.Assertions = page.locator("//div[@class='app_logo']");

    }
}
export default LoginPage;