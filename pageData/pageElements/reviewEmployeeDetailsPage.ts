import { Page } from "@playwright/test";
import { webPage } from "../../commonUi/commondata";
import jreEmp from "../pageAddXpaths/reviewEmp.json"

export class reviewEmployeeDetailsPage{
    page:Page
    wb:webPage
    constructor(page:Page){
        this.page=page
        this.wb=new webPage(page)
    }
    async conAndSave(){
        await this.wb.clickData(jreEmp.xrevEmp)
    }
    
    
}