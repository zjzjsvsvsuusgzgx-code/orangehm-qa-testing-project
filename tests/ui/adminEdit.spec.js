import { ValidationMessages, PassWordValidationMessages, AdminUserEditWorkFlow } from "../../workflow/SystemUserEditWorkFlow.js";
import * as employeeUiData from "../../data/EmployeeUiData.js";
import { IndexFormPage } from "../../pages/IndexFormPage.js";
import { fixture as test, expect } from "../fixtures/fixture_new.js";
import { AdminUserWorkFlow } from "../../workflow/SystemUserWorkFlow.js";


test("edit_valid_admin_user", async({page,temporaryUser})=>{
     test.setTimeout(150_000);//150ms

 const resp_user = await temporaryUser({password:"Qa123456!", confirmpassword:"Qa123456!", userrole:"Admin"
    });
    //console.log("admin:", admin);
    const userData = resp_user.userData;

    const indexPage = new IndexFormPage(page);
    await indexPage.gotoEditSystemUserPage(userData.userName, userData.id);

    //edit admin using ui
    const adminUserEditWorkFlow = new AdminUserEditWorkFlow(page);
    const editUiData = employeeUiData.systemUserUiData({username:`${userData.userName}new`, userrole:userData.userRole.name});

    await adminUserEditWorkFlow.setUserRole(editUiData.userrole);
    await adminUserEditWorkFlow.setUserName(editUiData.username);
    await adminUserEditWorkFlow.doUpdateAddAdminUser();
    await adminUserEditWorkFlow.verifyUpdateAdminUserSuccessully(ValidationMessages.UPDATED);


    //check ui result
    await indexPage.expectOnAdminPage();
    const adminUserWorkFlow = new AdminUserWorkFlow(page);
    await adminUserWorkFlow.setUserName(editUiData.username);
    await adminUserWorkFlow.doSearch();
    await adminUserWorkFlow.verifyRecordsExistByUserName(editUiData.username);


})

test.describe("edit_invalid_admin_user", async()=>{
    test("edit_userrole_required", async({page, temporaryUser})=>{
        const user = await temporaryUser({password:"Qa123456!", confirmpassword:"Qa123456!", userrole:"Admin"
    });
    const userData = user.userData;
    //console.log("admin:", admin);
        const indexPage = new IndexFormPage(page);
         await indexPage.gotoEditSystemUserPage(userData.userName, userData.id);


    //edit admin using ui
    const adminUserEditWorkFlow = new AdminUserEditWorkFlow(page);
    const editUiData = employeeUiData.systemUserUiData({userrole:"-- Select --"});

    await adminUserEditWorkFlow.setUserRole(editUiData.userrole);
    await adminUserEditWorkFlow.doUpdateAddAdminUser();
    await adminUserEditWorkFlow.verifyUserRoleValidationMessage(ValidationMessages.REAUIRED);

    })

    test("edit_employename_invalid", async({page,temporaryUser})=>{
        const user = await temporaryUser({password:"Qa123456!", confirmpassword:"Qa123456!", userrole:"Admin"
    });
    const userData = user.userData;
    //console.log("admin:", admin);
        const indexPage = new IndexFormPage(page);
        await indexPage.gotoAdminPage();


    await indexPage.gotoEditSystemUserPage(userData.userName, userData.id);

    //edit admin using ui
    const adminUserEditWorkFlow = new AdminUserEditWorkFlow(page);
    const editUiData= employeeUiData.systemUserUiData({fullname:"dfdfd"});
    await adminUserEditWorkFlow.setInvalidEmployeeName(editUiData.fullname);
    await adminUserEditWorkFlow.verifyEmployeeNameInvalid(ValidationMessages.INVALID);
    await adminUserEditWorkFlow.doUpdateAddAdminUser();

    })

    test("edit_status_required", async({page,temporaryUser})=>{
         const user = await temporaryUser({password:"Qa123456!", confirmpassword:"Qa123456!", userrole:"Admin"
    });
    const userData = user.userData;
    //console.log("admin:", admin);

  const indexPage = new IndexFormPage(page);
   await indexPage.gotoEditSystemUserPage(userData.userName, userData.id);

    //edit admin using ui
    const adminUserEditWorkFlow = new AdminUserEditWorkFlow(page);
    const editUiData= employeeUiData.systemUserUiData({status:"-- Select -- "});
    await adminUserEditWorkFlow.setStatus(editUiData.status);
    await adminUserEditWorkFlow.verifyStatusValidationMessage(ValidationMessages.REAUIRED);
    await adminUserEditWorkFlow.doUpdateAddAdminUser();


    })


    test("edit_password_too_short", async({page,temporaryUser})=>{
            const user = await temporaryUser({password:"Qa123456!", confirmpassword:"Qa123456!", userrole:"Admin"
    });
     const userData = user.userData;
    //console.log("admin:", admin);
        const indexPage = new IndexFormPage(page);
        await indexPage.gotoAdminPage();

     await indexPage.gotoEditSystemUserPage(userData.userName, userData.id);


    //edit admin using ui
    const adminUserEditWorkFlow = new AdminUserEditWorkFlow(page);
    const editUiData= employeeUiData.systemUserUiData({password:"Qa123!",confirmpassword:"Qa123!"});
    await adminUserEditWorkFlow.enableChangePassWord();
    await adminUserEditWorkFlow.setPassword(editUiData.password);
    await adminUserEditWorkFlow.setConfirmPassword(editUiData.confirmpassword);
    await adminUserEditWorkFlow.verifyPassWordValidationMessage(PassWordValidationMessages.TOO_SHORT);
    await adminUserEditWorkFlow.doUpdateAddAdminUser();


    })

    test("edit_userename_too_short", async({page,temporaryUser})=>{
    test.setTimeout(150_000);//150ms
    const user = await temporaryUser({password:"Qa123456!", confirmpassword:"Qa123456!", userrole:"Admin"});
    //console.log("admin:", admin);
    const userData = user.userData;
    const indexPage = new IndexFormPage(page);
    await indexPage.gotoEditSystemUserPage(userData.userName, userData.id);

    const adminUserEditWorkFlow = new AdminUserEditWorkFlow(page);

    const editUiData= employeeUiData.systemUserUiData({username:"ad"});
    await adminUserEditWorkFlow.setUserName(editUiData.username);
    await adminUserEditWorkFlow.verifyUserNameValidationMessage(ValidationMessages.USERNAME_TOO_SHORT);
    await adminUserEditWorkFlow.doUpdateAddAdminUser();

})
})
