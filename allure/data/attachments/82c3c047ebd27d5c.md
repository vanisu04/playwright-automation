# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: superlogin.spec.js >> login
- Location: supermarket\superlogin.spec.js:3:6

# Error details

```
Error: locator.fill: value: expected string, got undefined
```

# Page snapshot

```yaml
- generic [ref=e2]:
  - link "7rmart supermarket" [ref=e4] [cursor=pointer]:
    - /url: https://groceryapp.uniqassosiates.com/admin/login
  - generic [ref=e7]:
    - paragraph [ref=e8]: Sign in to start your session
    - generic [ref=e9]:
      - textbox "Username" [ref=e10]
      - generic [ref=e13]: 
    - generic [ref=e14]:
      - textbox "Password" [ref=e15]
      - generic [ref=e18]: 
    - generic [ref=e19]:
      - generic [ref=e21]:
        - checkbox "Remember Me" [ref=e22]
        - generic [ref=e23] [cursor=pointer]: Remember Me
      - button "Sign In" [ref=e25] [cursor=pointer]
```

# Test source

```ts
  1  | export class Login{
  2  |     constructor(page){
  3  |     this.page=page
  4  |     this.user=page.locator("//input[@name='username']")
  5  |     this.password=page.locator("//input[@name='password']")
  6  |     this.signin=page.locator("//button[text()='Sign In']")
  7  |     }
  8  |     
  9  |     async goto(){
  10 |          await this.page.goto('https://groceryapp.uniqassosiates.com/admin/login')
  11 |     }
  12 | 
  13 |     async logindetails(user1,password1){
> 14 |         await this.user.fill(user1)
     |                         ^ Error: locator.fill: value: expected string, got undefined
  15 |         await this.password.fill(password1)
  16 |     }
  17 | 
  18 |     async clickbutton(){
  19 |         await this.signin.click()
  20 |         
  21 |     }
  22 | }
```