import{Projectlogin} from "../projectpages/projectlogin"
import{Inventory} from "../projectpages/prjinventory"
import{Addtocart} from "../projectpages/prjaddtocart"
import{expect,test} from "@playwright/test"
const logindata=require("../Utils/testdata.json")

const validdata = logindata.filter(data=>data.scenario==="valid")

for (const data of validdata){
    test(`multiple login ${data.username} ${data.password}`,async({page})=>{ 
            const Projectlogin1 = new Projectlogin(page)
            await Projectlogin1.goto()
            await Projectlogin1.clickbutton()
            await Projectlogin1.logindetails(logindata[1].username,logindata[1].password)
            await Projectlogin1.clickbutton1()

            const Inventory1 = new Inventory(page)
            await Inventory1.clickbutton5()
            page.on('dialog',async dialog=>{
                     expect(dialog.message()).toBe('Product added.')
                     await dialog.accept()
            })

            const Addtocart1 = new Addtocart(page)
             await Addtocart1.clickbutton2()
    })

}