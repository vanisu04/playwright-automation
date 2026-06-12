import{Projectlogin} from '../projectpages/projectlogin'
import{expect,test} from '@playwright/test'
const logindata=require("../Utils/testdata.json")

    test('logout',async({page})=>{ 
        const Projectlogin1 = new Projectlogin(page)
        await Projectlogin1.goto()
        await Projectlogin1.clickbutton()
        await Projectlogin1.logindetails(logindata[1].username,logindata[1].password)
        await Projectlogin1.clickbutton1()
        await Projectlogin1.logoutbutton()
    })
