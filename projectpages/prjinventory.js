export class Inventory{   
    constructor(page){
        this.page=page
        this.item = page.locator("//a[text()='Samsung galaxy s6']")
        this.monitor = page.locator("//a[text()='Monitors']")
        this.monitoritem=page.locator("//a[text()='Apple monitor 24']")
                     }

  async clickbutton5(){
        await this.item.click()
  }
  async clickbutton6(){
        await this.monitor.click()
        await this.monitoritem.click()    
                }
}