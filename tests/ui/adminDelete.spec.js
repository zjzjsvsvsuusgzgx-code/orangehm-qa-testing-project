
import { AdminUserWorkFlow, ValidationMessages, adminUserWorkFlow } from "../../workflow/SystemUserWorkFlow.js";
import * as employeeUiData from "../../data/EmployeeUiData.js";
import { IndexFormPage } from "../../pages/IndexFormPage.js";
import { fixture as test, expect } from "../fixtures/fixture_new.js";
import { getUserInfo } from "../db/employeeDb.js";
import { EmployeeApiClient} from "../../api/EmployeeApiClient.js"
import "dotenv/config";

test.setTimeout(100000);
const username = process.env.QA_ADMIN_USERNAME;
const password = process.env.QA_ADMIN_PASSWORD;

test("delete_a_systemUser", async({page,temporaryUser})=>{

    const resp_user = await temporaryUser({password:"Qa123456!", confirmpassword:"Qa123456!", userrole:"user"});
    const userData = resp_user.userData;
    console.log("user:", userData);

    const indexPage = new IndexFormPage(page);
    await indexPage.gotoAdminPage();
    const adminUserWorkFlow = new AdminUserWorkFlow(page);

    const searchUiData = employeeUiData.systemUserUiData({username:userData.userName});

 // update systemuser using ui
    await adminUserWorkFlow.setUserName(searchUiData.username);
    await adminUserWorkFlow.doSearch();
    await adminUserWorkFlow.waitPageLoaded();
    await adminUserWorkFlow.verifyRecordsExistByUserName(searchUiData.username);
    await adminUserWorkFlow.clickSingleUserRecordtoDelete(searchUiData.username);
    await adminUserWorkFlow.doDeleteUserRecord();
    await adminUserWorkFlow.verifyDeleteAdminUserValidationMessage(ValidationMessages.DELETED_SUCCESSFULLY);

    await adminUserWorkFlow.clearSearch();
    await adminUserWorkFlow.waitPageLoaded();
    await adminUserWorkFlow.verifySystemUserNotExists(searchUiData.username);
    //await adminUserWorkFlow.verifyNoRecordsFoundMessageValidation(ValidationMessages.NOFOUND);


    //using api to check
    const employeeApiClient = new EmployeeApiClient(page.request);
    const apiUser = await employeeApiClient.searchUser({username:searchUiData.username});
    console.log("apiUser:", apiUser);
    //using mySQL to check
    const dbUsers = await getUserInfo(userData.employee.empNumber);
    console.log("dbUsers:", dbUsers);
    expect(dbUsers).toHaveLength(0);

})


test("delete_oneself_failed", async({page})=>{

    const indexPage = new IndexFormPage(page);
    await indexPage.gotoAdminPage();
    const adminUserWorkFlow = new AdminUserWorkFlow(page);


    console.log("username:", username);
    let searchUiData = employeeUiData.systemUserUiData({username:username});


    await adminUserWorkFlow.setUserName(searchUiData.username);
    await adminUserWorkFlow.doSearch();
    await adminUserWorkFlow.waitPageLoaded();
    await adminUserWorkFlow.clickSingleUserRecordtoDelete(searchUiData.username);
    await adminUserWorkFlow.verifyDeleteAdminUserValidationMessage(ValidationMessages.DELETE_FAILED);

    await adminUserWorkFlow.verifySystemUserExists(searchUiData.username);



})

test("delete_selected_systemUsers", async({page,temporaryUser})=>{
    test.setTimeout(220_000);
    let userDatalist = [];

    for(let i = 0; i < 3; i++){
        let user = await temporaryUser({password:"Qa123456!", confirmpassword:"Qa123456!", userrole:"ESS"});
        //console.log("employeeMetaData:", user.employee.employeeMetaData);
        userDatalist.push(user.userData);
    }

    const indexPage = new IndexFormPage(page);
    await indexPage.gotoAdminPage();
    const adminUserWorkFlow = new AdminUserWorkFlow(page);


    let searchUiData = employeeUiData.systemUserUiData({userrole:"ESS"});
    await adminUserWorkFlow.setUserRole(searchUiData.userrole);
    await adminUserWorkFlow.doSearch();
    await adminUserWorkFlow.verifyRecordsExistByUserRole(searchUiData.userrole);

    // select systemUser results with username
    for(let i = 0; i< 3; i++){
    searchUiData = employeeUiData.systemUserUiData({username:userDatalist[i].userName});
    await adminUserWorkFlow.selectUserRecord(searchUiData.username);
    }

    // bulk delete systemUsers
   await adminUserWorkFlow.deleteSelectedUserRecord();
   await adminUserWorkFlow.doDeleteUserRecord();
   await adminUserWorkFlow.verifyDeleteAdminUserValidationMessage(ValidationMessages.DELETED_SUCCESSFULLY);

// ui check
   for(let i = 0; i< 3; i++){
    searchUiData = employeeUiData.systemUserUiData({username:userDatalist[i].userName});
    await adminUserWorkFlow.verifySystemUserNotExists(searchUiData.username);
    await adminUserWorkFlow.clearSearch();
   }



   //mySQL check
   for(let i = 0; i <3; i++){
        let dbUsers = await getUserInfo(userDatalist[i].employee.empNumber);
        console.log("dbUsers:", dbUsers);
        expect(dbUsers).toHaveLength(0);
   }

})

