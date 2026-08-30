
import { Page } from "@playwright/test";
import { webPage } from "../../commonUi/commondata";
import jHome from "../pageAddXpaths/Homepgxpath.json"
export class homePage{
    page:Page
    web:webPage
    constructor(page:Page){
        this.page=page
        this.web=new webPage(page)
    }
    async tostMessage(){
        await this.web.getTheText(jHome.xtext)

    }
    async clickAddEmp(){
        await this.web.clickData(jHome.xaddemp)
    }
}