export class Placeorder{   
    constructor(page){
        this.page=page
        this.cart = page.locator("#cartur")
        this.order = page.locator("//button[text()='Place Order']")
        this.name = page.locator("#name")
        this.country = page.locator("#country")
        this.city = page.locator('#city')
        this.card = page.locator('#card')
        this.month = page.locator('#month')
        this.year = page.locator('#year')
        this.purchase = page.locator("//button[text()='Purchase']")
        this.thanku = page.locator("//h2[text()='Thank you for your purchase!']")
                    }

  async clickbutton3(){
        await this.cart.click()
        await this.order.click()
        
                   }
  async userdetails(name1,country1,city1,card1,month1,year1){
         await this.name.fill(name1)
         await this.country.fill(country1)
         await this.city.fill(city1)
         await this.card.fill(card1)
         await this.month.fill(month1)
         await this.year.fill(year1)
         await this.purchase.click()
           }
}