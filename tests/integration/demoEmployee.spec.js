import { EmployeeApiClient } from "../../api/EmployeeApiClient.js";
import { fixture as test, expect} from "../fixtures/fixture_new.js";
import { IndexFormPage } from "../../pages/IndexFormPage.js";
import { LoginFormPage } from "../../pages/LoginFormPage.js";
import {PersonalDetailsWorkFlow} from "../../workflow/PersonalDetailsWorkFlow.js";

/**
 * this case is for whole life periods of an employee
 * step1 use api to create an employee
 * step2 use api update the employee info such as driving license no etc
 * step3 use api to create an ESS account for the employee: role=ESS, status:enabled
 * step4 use ui to exit the current logined Admin account
 * step5 use new created ESS account to login
 * step6 go to MyInfo to check the employee name, employee id and other updated info in step2
 * step7 use ui to exit the current ESS account
 * step8 use fixture to teardown
 */
import "dotenv/config";

test.use({
    storageState: {
        cookies: [],
        origins: [],
    },
});

test.beforeEach(async({page,adminRequest})=>{
    let uiState  = await page.context().storageState();
    let adminRequestState = await adminRequest.storageState();
    console.log("before case uiState:", uiState);
    console.log(" before case adminRequestState:", adminRequestState);
})

test("employee_whole_period", async({page, temporaryUser, adminRequest})=>{

    const resp_user = await temporaryUser({userrole:"ESS", loginstatus:true, enablelogin:true, password:"Qa123456!", confirmpassword:"Qa123456!"});

   const userData = resp_user.userData;
   const employeeApiClient = new EmployeeApiClient(adminRequest);

    const personalD = await employeeApiClient.putPersonalDetails(userData.employee.empNumber,{firstName:userData.employee.firstName, lastName:userData.employee.lastName,employeeId:userData.employee.employeeId, drivingLicenseExpiredDate:"2029-03-21", drivingLicenseNo:"QAZfg122123456"});

    console.log("personalD from api:", personalD);

    const employeeD = await employeeApiClient.searchEmployee({employeeId:userData.employee.employeeId});
    console.log("employeeD from api:", employeeD);


    const index = new IndexFormPage(page);
    await page.goto("http://localhost:8080/web/index.php/dashboard/index");
    await index.expectOnLoginPage();

    const login = new LoginFormPage(page);

    await login.login(userData.userName, "Qa123456!");
    await index.expectOnDashboardPage();

    let uiState  = await page.context().storageState();
    let adminRequestState = await adminRequest.storageState();
    console.log("login with ess uiState:", uiState);
    console.log("login with ess adminRequestState:", adminRequestState);

    await index.switchMyInfo();

    const personalW = new PersonalDetailsWorkFlow(page);
    await personalW.verifyisOnCurrentPage(employeeD[0].empNumber);
    await personalW.verifyPersonalDetails({FirstName:employeeD[0].firstName, MiddleName:employeeD[0].middleName, LastName:employeeD[0].lastName, EmployeeId:employeeD[0].employeeId, DriverLicenseNumber:personalD.drivingLicenseNo});

    await index.clickLogout();
    await index.expectOnLoginPage();

    uiState  = await page.context().storageState();
    adminRequestState = await adminRequest.storageState();
    console.log("logout with ess uiState:", uiState);
    console.log("logout with ess adminRequestState:", adminRequestState);

})
