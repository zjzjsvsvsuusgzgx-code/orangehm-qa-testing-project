
import { AdminUserAddWorkFlow,ValidationMessages,PassWordValidationMessages } from "../../workflow/SystemUserAddWorkFlow";
import { IndexFormPage } from "../../pages/IndexFormPage";
import { fixture as test, expect } from "../fixtures/fixture_new.js";
import * as employeeUiData from "../../data/EmployeeUiData.js";
import { AdminUserWorkFlow } from "../../workflow/SystemUserWorkFlow.js";
import { getUserInfo } from "../db/employeeDb.js";
import { EmployeeApiClient} from "../../api/EmployeeApiClient.js"

test.setTimeout(100000);
test("add_valid_systemUser", async({page, temporaryEmployee})=>{
   const employee = await temporaryEmployee();
   const employeeInfo = employee.employeeInfo;
   const userInfo = employee.userInfo;

   console.log("employeeInfo:", employeeInfo);
   console.log("userInfo:", userInfo);

    //goto html page directly
    const indexhomepage = new IndexFormPage(page);
    await indexhomepage.gotoAddSystemUserPage();
    const adminUserAddWorkFlow = new AdminUserAddWorkFlow(page);

    const addUiData = employeeUiData.systemUserUiData({
            firstname:employeeInfo.firstName, middlename:employeeInfo.middleName, lastname:employeeInfo.lastName, userrole:userInfo.userrole, username:userInfo.username, status:userInfo.loginstatus?"Enabled":"Disabled",password:"Qa123456!",confirmpassword:"Qa123456!"
    });

      addUiData.fullname = [addUiData.firstname, addUiData.middlename, addUiData.lastname].join(" ");

      await adminUserAddWorkFlow.setUserRole(addUiData.userrole);
      await adminUserAddWorkFlow.setValidEmployeeName(addUiData.fullname);
      await adminUserAddWorkFlow.setStatus(addUiData.status);
      await adminUserAddWorkFlow.setUserName(addUiData.username);
      await adminUserAddWorkFlow.setPassword(addUiData.password);
      await adminUserAddWorkFlow.setConfirmPassword(addUiData.confirmpassword);

      await adminUserAddWorkFlow.doSaveAddAdminUser();
      await adminUserAddWorkFlow.verifyAddAdminUserSuccessully(ValidationMessages.SAVED);

      const adminUserWorkFlow = new AdminUserWorkFlow(page);
      await adminUserWorkFlow.verifySystemUserExists(addUiData.username);


      //using api to get userInfo
      const employeeApiClient = new EmployeeApiClient(page.request);
      const apiUser =  await employeeApiClient.searchUser({username:addUiData.username});
      console.log("user from api:", apiUser);

      //using mySQL to check
      const dbUserRows = await getUserInfo(employeeInfo.empNumber);
      console.log("userInfo from mySQL:", dbUserRows);
      expect(dbUserRows).toHaveLength(1);
      expect(dbUserRows[0].userName).toBe(apiUser[0].userName);
      //expect(userRow.userPwd).toBe(user.password);
      expect(dbUserRows[0].Status).toBe(Number(apiUser[0].status));
      expect(dbUserRows[0].rName).toBe(apiUser[0].userRole.name);
      expect(dbUserRows[0].rId).toBe(apiUser[0].userRole.id);
      expect(dbUserRows[0].deleted).toBe(Number(apiUser[0].deleted));

})



test("missing_all_fields_required", async({page})=>{

   //goto html page directly
    const indexhomepage = new IndexFormPage(page);
    await indexhomepage.gotoAddSystemUserPage();
    const adminUserAddWorkFlow = new AdminUserAddWorkFlow(page);

      const addUiData = employeeUiData.systemUserUiData({});
      await adminUserAddWorkFlow.setUserRole(addUiData.userrole);
      await adminUserAddWorkFlow.setValidEmployeeName(addUiData.fullname);
      await adminUserAddWorkFlow.setStatus(addUiData.status);
      await adminUserAddWorkFlow.setUserName(addUiData.username);
      await adminUserAddWorkFlow.setPassword(addUiData.password);
      await adminUserAddWorkFlow.setConfirmPassword(addUiData.confirmpassword);

      await adminUserAddWorkFlow.doSaveAddAdminUser();

      await adminUserAddWorkFlow.verifyUserRoleValidationMessage(ValidationMessages.REAUIRED);
      await adminUserAddWorkFlow.verifyEmployeeNameValidationMessage(ValidationMessages.REAUIRED);
      await adminUserAddWorkFlow.verifyStatusValidationMessage(ValidationMessages.REAUIRED);
      await adminUserAddWorkFlow.verifyUserNameValidationMessage(ValidationMessages.REAUIRED);
      await adminUserAddWorkFlow.verifyPasswordValidationMessage(ValidationMessages.REAUIRED);
      await adminUserAddWorkFlow.verifyConfirmPasswordValidationMessage(PassWordValidationMessages.MISATCHED);


})


test.describe("add_systemUser_with_invalid_field", async()=>{

    test("add_systemUser_with_none_existing_employeename", async({page, temporaryEmployee})=>{
    const employee = await temporaryEmployee();
    const employeeInfo = employee.employeeInfo;
    const userInfo = employee.userInfo;

    console.log("employeeInfo:", employeeInfo);
    console.log("userInfo:", userInfo);

       //goto html page directly
    const indexhomepage = new IndexFormPage(page);
    await indexhomepage.gotoAddSystemUserPage();
    const adminUserAddWorkFlow = new AdminUserAddWorkFlow(page);


        const addUiData = employeeUiData.systemUserUiData({firstname:employeeInfo.firstName, middlename:employeeInfo.middleName, lastname:employeeInfo.lastName, username:userInfo.username, userrole:userInfo.userrole, fullname:"nonexisting", status:userInfo.loginstatus?"Enabled":"Disabled", password:"Qa123456!", confirmpassword:"Qa123456!"});

         addUiData.fullname = "non_existing";


        await adminUserAddWorkFlow.setUserName(addUiData.username);
        await adminUserAddWorkFlow.setInvalidEmployeeName(addUiData.fullname);
        await adminUserAddWorkFlow.setStatus(addUiData.status);
        await adminUserAddWorkFlow.setUserName(addUiData.username);
        await adminUserAddWorkFlow.setPassword(addUiData.password);
        await adminUserAddWorkFlow.setConfirmPassword(addUiData.confirmpassword);

        await adminUserAddWorkFlow.doSaveAddAdminUser();
        await adminUserAddWorkFlow.verifyEmployeeNameValidationMessage(ValidationMessages.INVALID);

    })

    test("add_systemUser_with_too_short_password", async({page, temporaryEmployee})=>{
    const employee = await temporaryEmployee();
    const employeeInfo = employee.employeeInfo;
    const userInfo = employee.userInfo;

    console.log("employeeInfo:", employeeInfo);
    console.log("userInfo:", userInfo);
    //console.log("employee:", employee);
       //goto html page directly
    const indexhomepage = new IndexFormPage(page);
    await indexhomepage.gotoAddSystemUserPage();
    const adminUserAddWorkFlow = new AdminUserAddWorkFlow(page);

    const addUiData = employeeUiData.systemUserUiData({firstname:employeeInfo.firstName, middlename:employeeInfo.middleName, lastname:employeeInfo.lastName,username:userInfo.username, userrole:userInfo.userrole, status:userInfo.loginstatus?"Enabled":"Disabled", password:"1A!a", confirmpassword:"1A!a"});
    addUiData.fullname = [addUiData.firstname, addUiData.middlename, addUiData.lastname].join(" ");


        await adminUserAddWorkFlow.setUserRole(addUiData.userrole);
        await adminUserAddWorkFlow.setValidEmployeeName(addUiData.fullname);
        await adminUserAddWorkFlow.setStatus(addUiData.status);
        await adminUserAddWorkFlow.setUserName(addUiData.username);
        await adminUserAddWorkFlow.setPassword(addUiData.password);
        await adminUserAddWorkFlow.setConfirmPassword(addUiData.confirmpassword);

        await adminUserAddWorkFlow.doSaveAddAdminUser();
        await adminUserAddWorkFlow.verifyPassWordValidationMessage(PassWordValidationMessages.TOO_SHORT);


    })

    test("add_systemUser_with_non_number_password", async({page,temporaryEmployee})=>{
    const employee = await temporaryEmployee();
    const employeeInfo = employee.employeeInfo;
    const userInfo = employee.userInfo;
    console.log("employeeInfo:", employeeInfo);
    console.log("userInfo:", userInfo);

    const indexhomepage = new IndexFormPage(page);
    await indexhomepage.gotoAddSystemUserPage();
    const adminUserAddWorkFlow = new AdminUserAddWorkFlow(page);

        const addUiData = employeeUiData.systemUserUiData({firstname:employeeInfo.firstName, middlename:employeeInfo.middleName, lastname:employeeInfo.lastName,username:userInfo.username, userrole:userInfo.userrole, status:userInfo.loginstatus?"Enabled":"Disabled", password:"awqwqwq!Q", confirmpassword:"awqwqwq!Q"});
        addUiData.fullname = [addUiData.firstname, addUiData.middlename, addUiData.lastname].join(" ");


        await adminUserAddWorkFlow.setUserRole(addUiData.userrole);
        await adminUserAddWorkFlow.setValidEmployeeName(addUiData.fullname);
        await adminUserAddWorkFlow.setStatus(addUiData.status);
        await adminUserAddWorkFlow.setUserName(addUiData.username);
        await adminUserAddWorkFlow.setPassword(addUiData.password);
        await adminUserAddWorkFlow.setConfirmPassword(addUiData.confirmpassword);

        await adminUserAddWorkFlow.doSaveAddAdminUser();
        await adminUserAddWorkFlow.verifyPassWordValidationMessage(PassWordValidationMessages.NUMBER);

    })

    test("add_systemUser_with_non_uppercaseLetter_password", async({page, temporaryEmployee})=>{
const employee = await temporaryEmployee();
const employeeInfo = employee.employeeInfo;
    const userInfo = employee.userInfo;
    console.log("employeeInfo:", employeeInfo);
    console.log("userInfo:", userInfo);
    //console.log("employee:", employee);
    const indexhomepage = new IndexFormPage(page);
    await indexhomepage.gotoAddSystemUserPage();
    const adminUserAddWorkFlow = new AdminUserAddWorkFlow(page);


        const addUiData = employeeUiData.systemUserUiData({firstname:employeeInfo.firstName, middlename:employeeInfo.middleName, lastname:employeeInfo.lastName,username:userInfo.username, userrole:userInfo.userrole, status:userInfo.loginstatus?"Enabled":"Disabled", password:"ab1213232!", confirmpassword:"ab1213232!"});
        addUiData.fullname = [addUiData.firstname, addUiData.middlename, addUiData.lastname].join(" ");

        await adminUserAddWorkFlow.setUserRole(addUiData.userrole);
        await adminUserAddWorkFlow.setValidEmployeeName(addUiData.fullname);
        await adminUserAddWorkFlow.setStatus(addUiData.status);
        await adminUserAddWorkFlow.setUserName(addUiData.username);
        await adminUserAddWorkFlow.setPassword(addUiData.password);
        await adminUserAddWorkFlow.setConfirmPassword(addUiData.confirmpassword);

        await adminUserAddWorkFlow.doSaveAddAdminUser();

        await adminUserAddWorkFlow.verifyPassWordValidationMessage(PassWordValidationMessages.UPPERCASE_LETTER);

    })


    test("add_systemUser_with_confirmpassword_mismatch", async({page,temporaryEmployee})=>{
     const employee = await temporaryEmployee();
     const employeeInfo = employee.employeeInfo;
    const userInfo = employee.userInfo;
    console.log("employeeInfo:", employeeInfo);
    console.log("userInfo:", userInfo);
    //console.log("employee:", employee);
       //goto html page directly
    const indexhomepage = new IndexFormPage(page);
    await indexhomepage.gotoAddSystemUserPage();
    const adminUserAddWorkFlow = new AdminUserAddWorkFlow(page);

        const addUiData = employeeUiData.systemUserUiData({firstname:employeeInfo.firstName, middlename:employeeInfo.middleName, lastname:employeeInfo.lastName,username:userInfo.username, userrole:userInfo.userrole, status:userInfo.loginstatus?"Enabled":"Disabled", password:"Qa123456!", confirmpassword:"Qa12345dfdfdfdf6!"});
        addUiData.fullname = [addUiData.firstname, addUiData.middlename, addUiData.lastname].join(" ");

        await adminUserAddWorkFlow.setUserRole(addUiData.userrole);
        await adminUserAddWorkFlow.setValidEmployeeName(addUiData.fullname);
        await adminUserAddWorkFlow.setStatus(addUiData.status);
        await adminUserAddWorkFlow.setUserName(addUiData.username);
        await adminUserAddWorkFlow.setPassword(addUiData.password);
        await adminUserAddWorkFlow.setConfirmPassword(addUiData.confirmpassword);

        await adminUserAddWorkFlow.doSaveAddAdminUser();
        await adminUserAddWorkFlow.verifyConfirmPasswordValidationMessage(PassWordValidationMessages.MISATCHED);
    })


})



