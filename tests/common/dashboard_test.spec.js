import {test, expect} from "@playwright/test";
import {LoginFormPage} from "../../pages/common/LoginFormPage";
import { DashBoardFormPage } from "../../pages/common/DashBoardFormPage";
import { AuthenticationWorkFlow } from "../../workflow/AuthenticationWorkFlow";

test.beforeEach(async({page})=>{
    const authworkflow = new AuthenticationWorkFlow(page);
    await authworkflow.logInSystem("tinama", "Qa123456!");
})


test("basic_form_validation", async({page})=>{
    const dashboard = new DashBoardFormPage(page);
    await dashboard.checkDashBoardFormisVisible();
    await dashboard.switchAdmin();

    const authworkflow = new AuthenticationWorkFlow(page);
    await authworkflow.logOutSystem();


})