
import { PersonalDetailsWorkFlow } from "../../workflow/PersonalDetailsWorkFlow.js";
import { IndexFormPage } from "../../pages/IndexFormPage.js";
import { LoginFormPage } from "../../pages/LoginFormPage.js";
import * as employeeUiData from "../../data/EmployeeUiData.js";
import { PeraonalDetailsValidationMessages} from "../../workflow/PersonalDetailsWorkFlow.js";
import { fixture as test, expect } from "../fixtures/fixture_new.js";
import { get_hs_hr_employee } from "../db/employeeDb.js";
import { EmployeeApiClient } from "../../api/EmployeeApiClient.js";
import "dotenv/config";

const username = process.env.QA_ADMIN_USERNAME;
const password = process.env.QA_ADMIN_PASSWORD;


test.use({
    storageState: {
        cookies:[],
        origins:[]
    },
});

test("update_ess_myInfo", async({page,adminRequest,temporaryUser})=>{

    const user = await temporaryUser({password:"Qa123456!", confirmpassword:"Qa123456!"});
    const employee = user.userData.employee;
    console.log("employee:", employee);

    const index = new IndexFormPage(page);
    const login = new LoginFormPage(page);
    //login as admin
    await page.goto("http://localhost:8080/web/index.php/dashboard/index");
    await index.expectOnLoginPage();
    await login.login(username, password);
    await index.expectOnDashboardPage();

    let uiState  = await page.context().storageState();
    let adminRequestState = await adminRequest.storageState();
    console.log("login with admin uiState:", uiState);
    console.log("login with admin adminRequestState:", adminRequestState);

    const fullName = [employee.firstName,employee.middleName,employee.lastName].join(" ");
    await index.gotoPersonalDetialsPage(fullName, employee.empNumber);
    const pdWorkflow = new PersonalDetailsWorkFlow(page);

    const employeeApiClient = new EmployeeApiClient(adminRequest);

    const personalUiData = employeeUiData.personalDetailsUiData({
        DriverLicenseNumber:"rwwe123434343", LicenseExpiryDate:"2028-11-23", Nationality:"Australian",MaritalStatus:"Married", Gender:"Female"});



    await pdWorkflow.setDriverLicenseNumber(personalUiData.DriverLicenseNumber);
    await pdWorkflow.setLicenseNumberExpireDate(personalUiData.LicenseExpiryDate);
    await pdWorkflow.setNationality(personalUiData.Nationality);
    await pdWorkflow.setMaritalStatus(personalUiData.MaritalStatus);
    await pdWorkflow.setGender(personalUiData.Gender);

    await pdWorkflow.savePersonalDetials();
    await pdWorkflow.verifyValidationMessageVisible(PeraonalDetailsValidationMessages.UPDATED);

    //using mySQL to check
    const apiUsers = await employeeApiClient.getPersonalDetails(employee.empNumber);
    console.log("apiUsers:", apiUsers);
    const dbUsers = await get_hs_hr_employee(employee.empNumber);
    console.log("dbUsers:", dbUsers);
    expect(dbUsers).toHaveLength(1);
    expect(dbUsers[0].emp_dri_lice_num).toBe(personalUiData.DriverLicenseNumber);
    expect(dbUsers[0].emp_dri_lice_exp_date).toBe(personalUiData.LicenseExpiryDate);
    expect(dbUsers[0].emp_marital_status).toBe(personalUiData.MaritalStatus);
    expect(dbUsers[0].nation_code).toBe(apiUsers.nationality.id);
    expect(dbUsers[0].emp_gender).toBe(apiUsers.gender);

    //logout as admin
    await index.gotoDashboardPage();
    await index.clickLogout();
    await index.expectOnLoginPage();

    uiState  = await page.context().storageState();
    adminRequestState = await adminRequest.storageState();
    console.log("logout with admin uiState:", uiState);
    console.log("logout with admin adminRequestState:", adminRequestState);

    await login.login(user.userData.userName, "Qa123456!");
    await index.expectOnDashboardPage();

     uiState  = await page.context().storageState();
    adminRequestState = await adminRequest.storageState();
    console.log("login with ess uiState:", uiState);
    console.log("login with ess adminRequestState:", adminRequestState);


    await index.gotoPersonalDetialsPage(fullName, employee.empNumber);
    [personalUiData.FirstName,personalUiData.MiddleName, personalUiData.LastName] = fullName.split(" ");
    await pdWorkflow.verifyPersonalDetails(personalUiData);
})