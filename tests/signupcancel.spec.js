import { Signup } from '../projectpages/projectsignup'
import{test,expect} from '@playwright/test'
const signupdata=require("../Utils/testdata.json")

test('signupcancel',async({page})=>{ 
        const projectsignup1 = new Signup(page)
        await projectsignup1.goto()
        await projectsignup1.clickbutton()
        await projectsignup1.signupdetails(signupdata[0].signupname,signupdata[0].signuppswd)
        await projectsignup1.clickcancel()
    })

