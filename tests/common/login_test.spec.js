import {test, expect} from "@playwright/test";
import {LoginPage} from "../../pages/common/LoginFormPage";
import { loginUsers } from "../test_data/employee_info";


 for(let i = 0; i < loginUsers.length; i++) {
        test(`login_in_${i+1}`, async({page})=>{
            let username = loginUsers[i].userName;
            let password = loginUsers[i].password;
            let employeename = loginUsers[i].employeeName;
            let error = loginUsers[i].errorInfo;
            const loginpage = new LoginPage(page);
            await loginpage.loginAs(username, password);
            if(loginUsers[i].status === "Enabled") {
                 await loginpage.checkDashboard(employeename);
            }
            else {
                await expect(loginpage.page.getByText(error,{exact:true})).toBeVisible();
            }

        })
}


test("log_out", async({page})=>{
        const loginpage = new LoginPage(page);
        await loginpage.loginAs(loginUsers[0].userName, loginUsers[0].password);
        await loginpage.checkDashboard(loginUsers[0].employeeName);
        await loginpage.logout();
})
