export class Signup{
    constructor(page){
        this.page=page
        this.signup = page.locator("#signin2")
        this.signupname = page.locator("#sign-username")
        this.signuppswd = page.locator("#sign-password")
        this.signupbutton = page.locator("//button[@onclick ='register()']")
        this.signupcancel = page.locator("(//button[text()='Close'])[2]")
    }
    async goto(){
        await this.page.goto('https://demoblaze.com/')
    }
    async signupdetails(signupname,signuppswd){
         await this.signupname.fill(signupname)
         await this.signuppswd.fill(signuppswd)
    }
    async clickbutton(){
        await this.signup.click()
    }
    async clickbutton1(){
        await this.signupbutton.click()
    }
    async clickcancel(){
        await this.signupcancel.click()
    }
}