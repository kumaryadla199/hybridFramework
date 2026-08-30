import { Page } from "@playwright/test";
import { webPage } from "../../commonUi/commondata";
import jconfig from "../../configData/config.json"
import jlogin from "../pageAddXpaths/LoginpgXpath.json"

export class Loginpage{
    page:Page
     web:webPage
     constructor(page:Page){
        this.page=page
        this.web=new webPage(page)
     }
     async goto(){
        await this.web.launchApp(jconfig.url,jconfig.title)
     }
     async welBack(){
        await this.web.checkTheText(jlogin.welxpath)
     }
     async signText(){
        await this.web.getTheText(jlogin.signtextXpath)
     }
     async emailAddTestbox(){
        await this.web.enterData(jlogin.xtestbox,jconfig.username)
     }
     async passTextBox(){
        await this.web.enterData(jlogin.xpass,jconfig.password)
     }
     async signButton(){
        await this.web.clickData(jlogin.xsignbu)
     }
  
}