export class Projectlogin{
    constructor(page){
    this.page =page
    this.log=page.locator("#login2")
    this.username=page.locator("#loginusername")
    this.password=page.locator("#loginpassword")
    this.login=page.locator("//button[text()='Log in']")
    this.welcome=page.locator("#nameofuser")
    this.logout=page.locator("#logout2")
    }
    async goto(){
        await this.page.goto('https://demoblaze.com/')
    }
    async logindetails(username,password){
      await this.username.fill(username)
      await this.password.fill(password)
    }
    async clickbutton(){
        await this.log.click()
    }
    async clickbutton1(){
        await this.login.click()
    }
    async logoutbutton(){
        await this.logout.click()
    }
    


}