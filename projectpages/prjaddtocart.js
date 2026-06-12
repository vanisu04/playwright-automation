export class Addtocart{   
    constructor(page){
        this.page=page
        this.addtocart = page.locator("//a[text()='Add to cart']")
                    }

  async clickbutton2(){
      await this.addtocart.click()
                     }
            }