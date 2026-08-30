import {Page} from "@playwright/test";
import { webPage } from "../../commonUi/commondata";
import jaddEmp from "../pageAddXpaths/addnewEmp.json"

export class addEmp{
    page:Page
    wp:webPage

    constructor(page:Page){
        this.page=page
        this.wp=new webPage(page)
            
    }
    async perInfo(fname:string,lname:string,pnum:string,drpText:string){
        await this.wp.enterData(jaddEmp.xfname,fname)
        await this.wp.enterData(jaddEmp.xlname,lname)
        await this.wp.enterData(jaddEmp.xpnum,pnum.toString())
        await this.wp.selectTheDrp(jaddEmp.xbgroupdrp,drpText)
    }
    async empAndIdentiy(roleTest:string,dobMonthdrp:string,dobyeardrp:string,dojMonthdrp:string,dojyeardrp:string){
        await this.wp.selectTheDrp(jaddEmp.xproledrp,roleTest)
        await this.wp.clickData(jaddEmp.xdobcal)
        await this.wp.selectTheDrp(jaddEmp.xmonthdrp,dobMonthdrp)
        await this.wp.selectTheDrp(jaddEmp.xyeardrp,dobyeardrp)
        await this.wp.getLabel(jaddEmp.gday)

        await this.wp.clickData(jaddEmp.xdojoincal)
        await this.wp.selectTheDrp(jaddEmp.xmonthjoindrp,dojMonthdrp)
        await this.wp.selectTheDrp(jaddEmp.xyearjoindrp,dojyeardrp)
        await this.wp.getLabel(jaddEmp.gjoinday)
        

    }
    async addrInfo(uFile:string,addText:string){
        await this.wp.scroll(jaddEmp.xscroll)
        await this.wp.uplTheFile(jaddEmp.xfile,uFile)
        await this.wp.enterData(jaddEmp.xcurradd,addText)
        await this.wp.clcikOnCheckBoxes(jaddEmp.xchebox)
        await this.wp.clickData(jaddEmp.xrevandsave)
    }

}