import{Projectlogin} from "../projectpages/projectlogin"
import{Inventory} from "../projectpages/prjinventory"
import{Addtocart} from "../projectpages/prjaddtocart"
import{Placeorder} from "../projectpages/prjplaceorder"
import{expect,test} from "@playwright/test"
const logindata=require("../Utils/testdata.json")

    test('mobilecheckout',async({page})=>{ 
        const Projectlogin1 = new Projectlogin(page)
        await Projectlogin1.goto()
        await Projectlogin1.clickbutton()
        await Projectlogin1.logindetails(logindata[1].username,logindata[1].password)
        await Projectlogin1.clickbutton1()

        const phones = page.locator("//a[text()='Phones']")
        await phones.click()
        const item = page.locator("//a[text()='Nokia lumia 1520']")
        await item.click()

        const addcart1 = new Addtocart(page)
        page.on('dialog',async dialog=>{
                 expect(dialog.message()).toBe('Product added.')
                 await dialog.accept()
        })
        await addcart1.clickbutton2()

        const Placeorder1 =new Placeorder(page)
        await Placeorder1.clickbutton3()
        await Placeorder1.userdetails(logindata[5].name1, logindata[5].country1, 
                       logindata[5].city1, logindata[5].card1, logindata[5].month1, logindata[5].year1)
        await expect (Placeorder1.thanku).toHaveText("Thank you for your purchase!")
           
        
        


      
    })

