# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Login.spec.js >> invalid pswd
- Location: tests\Login.spec.js:25:9

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: "Wrong password."
Received: "User does not exist."
```

# Test source

```ts
  1  | import{Projectlogin} from '../projectpages/projectlogin'
  2  | import{expect,test} from '@playwright/test'
  3  | const logindata=require("../Utils/testdata.json")
  4  | test.beforeEach('main URL',async({page})=>{                              
  5  |     await page.goto("https://demoblaze.com/") 
  6  | })
  7  | 
  8  |     test('valid login',async({page})=>{ 
  9  |             const Projectlogin1 = new Projectlogin(page)
  10 |             await Projectlogin1.clickbutton()
  11 |             await Projectlogin1.logindetails(logindata[1].username,logindata[1].password)
  12 |             await Projectlogin1.clickbutton1()
  13 |             await expect(Projectlogin1.welcome).toContainText(logindata[1].popupMessage)
  14 |     })
  15 |      test('invalid user',async({page})=>{ 
  16 |             const Projectlogin1 = new Projectlogin(page)
  17 |             await Projectlogin1.clickbutton()
  18 |             await Projectlogin1.logindetails(logindata[2].username,logindata[2].password)
  19 |             page.on('dialog',async dialog=>{
  20 |             expect(dialog.message()).toBe(logindata[2].popupMessage)
  21 |              await dialog.accept()
  22 |             })
  23 |             await Projectlogin1.clickbutton1()
  24 |     })
  25 |     test('invalid pswd',async({page})=>{ 
  26 |             const Projectlogin1 = new Projectlogin(page)
  27 |             await Projectlogin1.clickbutton()
  28 |             await Projectlogin1.logindetails(logindata[3].username,logindata[3].password)
  29 |             page.on('dialog',async dialog=>{
> 30 |             expect(dialog.message()).toBe(logindata[3].popupMessage)
     |                                      ^ Error: expect(received).toBe(expected) // Object.is equality
  31 |              await dialog.accept()
  32 |             })
  33 |             await Projectlogin1.clickbutton1()
  34 |     })
  35 |     test('invalid login',async({page})=>{ 
  36 |             const Projectlogin1 = new Projectlogin(page)
  37 |             await Projectlogin1.clickbutton()
  38 |             await Projectlogin1.logindetails(logindata[4].username,logindata[4].password)
  39 |             page.on('dialog',async dialog=>{
  40 |             expect(dialog.message()).toBe(logindata[4].popupMessage)
  41 |              await dialog.accept()   
  42 |             })
  43 |             await Projectlogin1.clickbutton1()
  44 |              })
  45 |  
```