
import { expect,Page,Locator } from "@playwright/test";

export class webPage{
    page:Page
    constructor(page:Page){
    this.page=page
    }
    elementsLoc(loc:string) : Locator{
       return this.page.locator(loc)
    }
    async getLabel(lElem:string){
        await this.page.getByLabel(lElem).click()
    }
    async launchApp(url:string,title:string){
       await this.page.waitForTimeout(1000)
        await this.page.goto(url)
        await expect(this.page).toHaveTitle(title)
        console.log(title)
        
    }
    async enterData(loc:string,text:string){
        await this.elementsLoc(loc).fill(text)  //this methos will fill in to text boxes
    }
    async clickData(loc:string){
        await this.elementsLoc(loc).click()  //this methos will clcik the buttons
    }
    async checkTheText(loc:string){
        await expect( this.elementsLoc(loc)).toBeVisible()
        console.log(await this.elementsLoc(loc).textContent())
    }
       async getTheText(loc:string){
        console.log(await this.elementsLoc(loc).textContent())
       //this will get the inner text of the element
    }
    async selectTheDrp(loc:string,drpText:string){
        await this.elementsLoc(loc).selectOption(drpText)
    }
    async uplTheFile(loc:string,file:string){
        await this.elementsLoc(loc).setInputFiles(file)
    }
    async clcikOnCheckBoxes(loc:string){
        await this.elementsLoc(loc).check() //this method clicks the checkboxes
    }
    async screenshot(ssFile:string){
        await this.page.screenshot({path:ssFile})
    }
    async scroll(loc:string){
        await this.page.locator(loc).scrollIntoViewIfNeeded()
    }
}