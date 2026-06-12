import{Projectlogin} from '../projectpages/projectlogin'
import{expect,test} from '@playwright/test'
const logindata=require("../Utils/testdata.json")
test.beforeEach('main URL',async({page})=>{                              
    await page.goto("https://demoblaze.com/") 
})

    test('valid login',async({page})=>{ 
            const Projectlogin1 = new Projectlogin(page)
            await Projectlogin1.clickbutton()
            await Projectlogin1.logindetails(logindata[1].username,logindata[1].password)
            await Projectlogin1.clickbutton1()
            await expect(Projectlogin1.welcome).toContainText(logindata[1].popupMessage)
    })
     test('invalid user',async({page})=>{ 
            const Projectlogin1 = new Projectlogin(page)
            await Projectlogin1.clickbutton()
            await Projectlogin1.logindetails(logindata[2].username,logindata[2].password)
            page.on('dialog',async dialog=>{
            expect(dialog.message()).toBe(logindata[2].popupMessage)
             await dialog.accept()
            })
            await Projectlogin1.clickbutton1()
    })
    test('invalid pswd',async({page})=>{ 
            const Projectlogin1 = new Projectlogin(page)
            await Projectlogin1.clickbutton()
            await Projectlogin1.logindetails(logindata[3].username,logindata[3].password)
            page.on('dialog',async dialog=>{
            expect(dialog.message()).toBe(logindata[3].popupMessage)
             await dialog.accept()
            })
            await Projectlogin1.clickbutton1()
    })
    test('invalid login',async({page})=>{ 
            const Projectlogin1 = new Projectlogin(page)
            await Projectlogin1.clickbutton()
            await Projectlogin1.logindetails(logindata[4].username,logindata[4].password)
     //       await Projectlogin1.clickbutton1()
            page.on('dialog',async dialog=>{
            expect(dialog.message()).toBe(logindata[4].popupMessage)
             await dialog.accept()   
            })
            await Projectlogin1.clickbutton1()
             })
 