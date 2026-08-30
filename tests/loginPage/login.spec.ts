import { expect,test } from "@playwright/test";
import {Loginpage} from "../../pageData/pageElements/loginPage"

test.describe("test case on login page",async()=>{
    let lp:Loginpage

    test.beforeEach("login page data",async({page})=>{
        lp=new Loginpage(page)

    })
    test("check the login page functionality",async({page})=>{
       await lp.goto()
       await lp.welBack()
       await lp.signText()
       await lp.emailAddTestbox()
       await lp.passTextBox()
       await lp.signButton()
       await page.waitForTimeout(2000)
       
    })
})