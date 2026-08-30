import { expect,test } from "@playwright/test";
import {Loginpage} from "../../pageData/pageElements/loginPage"
import {homePage} from "../../pageData/pageElements/homePage"
import {addEmp} from "../../pageData/pageElements/addEmployeePage"
import {reviewEmployeeDetailsPage} from "../../pageData/pageElements/reviewEmployeeDetailsPage"

test.describe("test case on end to end page",async()=>{
    let lp:Loginpage
    let hp:homePage
    let aep:addEmp
    let redp:reviewEmployeeDetailsPage

    test.beforeEach("login page data",async({page})=>{
        lp=new Loginpage(page)
        hp=new homePage(page)
        aep=new addEmp(page)
        redp=new reviewEmployeeDetailsPage(page)

    })
    test("check the end to end functionality",async({page})=>{
       await lp.goto()
       await lp.welBack()
       await lp.signText()
       await lp.emailAddTestbox()
       await lp.passTextBox()
       await lp.signButton()
       await page.waitForTimeout(2000)
       await hp.tostMessage()
       await hp.clickAddEmp()
       await page.waitForTimeout(2000)
       await aep.perInfo("Louisa Hudson","Hudson","0011223344","AB+")
       await page.waitForTimeout(2000)
       await aep.empAndIdentiy("Junior Developer","June","2000","August","2026")

       await aep.addrInfo("C:/Users/kumar/Downloads/Variable Declaration.jpg","116 kukatpally hyderabad")
       await redp.conAndSave()
       await page.waitForTimeout(2000)
       
       
    })
})