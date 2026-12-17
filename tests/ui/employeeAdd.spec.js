import { EmployeeAddWorkFlow,ValidationMessages,PassWordValidationMessages } from "../../workflow/EmployeeAddWorkFlow";
import { EmployeeMetaData } from "../../data/EmployeeMetaData";
import * as employeeUiData from "../../data/EmployeeUiData.js";
import { PersonalDetailsWorkFlow } from "../../workflow/PersonalDetailsWorkFlow";
import { IndexFormPage } from "../../pages/IndexFormPage";
import { fixture as test, expect} from "../fixtures/fixture_new.js";
import { getEmployeeNumber } from "../db/employeeDb.js";
import { EmployeeApiClient } from "../../api/EmployeeApiClient.js";


test("add_valid_employee", async({page,adminRequest,temporaryEmployeeCleanup})=>{
    //goto html page directly
        const indexhomepage = new IndexFormPage(page);
        await indexhomepage.gotoAddEmployeePage();
        const employeeAddworkflow = new EmployeeAddWorkFlow(page);

    const employeeMetaData = EmployeeMetaData();

    await employeeAddworkflow.setFirstName(employeeMetaData.firstname);
    await employeeAddworkflow.setLastName(employeeMetaData.lastname);

    await employeeAddworkflow.setEmployeeId(employeeMetaData.employee_id);
    await employeeAddworkflow.setEnableLoginSystem();
    await employeeAddworkflow.setUserName(employeeMetaData.username);
    await employeeAddworkflow.setStatus(employeeMetaData.loginstatus);
    employeeMetaData.password = "Qa123456!";
    employeeMetaData.confirmpassword = employeeMetaData.password;
    await employeeAddworkflow.setPassword(employeeMetaData.password);
    await employeeAddworkflow.setConfirmPassword(employeeMetaData.confirmpassword);
    await employeeAddworkflow.saveEmployee();
    await employeeAddworkflow.verifySaveEmployeeSuccessfully(ValidationMessages.SAVED);


    //verify ui behavior
     const pdWorkflow = new PersonalDetailsWorkFlow(page);
     const personalUiData = employeeUiData.personalDetailsUiData({FirstName:employeeMetaData.firstname, MiddleName:employeeMetaData.middlename, LastName:employeeMetaData.lastname, EmployeeId:employeeMetaData.employee_id});
     //await pdWorkflow.verifyisOnCurrentPage();
     console.log("personalUiData:",personalUiData);
     await pdWorkflow.verifyPersonalDetails(personalUiData);


     //verify using mySQL
     const employeeApiClient = new EmployeeApiClient(adminRequest);
     const apiUsers = await employeeApiClient.searchEmployee({employeeId:personalUiData.EmployeeId});

     console.log("apiUsers:", apiUsers);
     const dbUsers = await getEmployeeNumber(apiUsers[0].empNumber);
     console.log("dbUsers:", dbUsers);
     expect(dbUsers).toHaveLength(1);

     //const empNumber = await employeeApiClient.deleteEmployee(apiUsers[0].empNumber);
     //console.log("delete employee info using api in add_valid_employee case from employeeAdd.spec.js, empNumber=", empNumber);


     await temporaryEmployeeCleanup(apiUsers[0].employeeId);

})



test("All_Fields_Requried_Validation", async({page})=>{

     //goto html page directly
        const indexhomepage = new IndexFormPage(page);
        await indexhomepage.gotoAddEmployeePage();
        const employeeAddworkflow = new EmployeeAddWorkFlow(page);

        const employeeMetaData = EmployeeMetaData();
        //console.log("employeeMetaData:", employeeMetaData);

    await employeeAddworkflow.setFirstName();
    await employeeAddworkflow.setLastName();

    //await employeeAddworkflow.setEmployeeId(employee.id);
    await employeeAddworkflow.setEnableLoginSystem();
    await employeeAddworkflow.setUserName();
    await employeeAddworkflow.setStatus(employeeMetaData.loginstatus);
    await employeeAddworkflow.setPassword();
    await employeeAddworkflow.setConfirmPassword();
    await employeeAddworkflow.saveEmployee();
    await employeeAddworkflow.verifyAddEmployeeFirstNameRquired(ValidationMessages.REAUIRED);
    await employeeAddworkflow.verifyAddEmployeeLastNameRquired(ValidationMessages.REAUIRED);
    await employeeAddworkflow.verifyAddEmployeeUserNameRquired(ValidationMessages.REAUIRED);
    await employeeAddworkflow.verifyAddEmployeePasswordRquired(PassWordValidationMessages.REAUIRED);
    await employeeAddworkflow.verifyAddEmployeeConfirmPasswordRquired(PassWordValidationMessages.MISATCHED);

})



test("EmployeeId_Duplicated_Validation", async({page,temporaryEmployee})=>{
    test.setTimeout(150_000);//150ms
    const employee1 = await temporaryEmployee();
    //goto html page directly
    const indexhomepage = new IndexFormPage(page);
    await indexhomepage.gotoAddEmployeePage();
    const employeeAddworkflow = new EmployeeAddWorkFlow(page);

    //create duplicated employee id with employee1
    const employee2 = new EmployeeMetaData({id:employee1.employeeInfo.employeeId});
    console.log("employeeMetaData2:", employee2);

    await employeeAddworkflow.setFirstName(employee2.firstname);
    //await employeeAddworkflow.setFirstName(employee.firstname);
    await employeeAddworkflow.setLastName(employee2.lastname);

    await employeeAddworkflow.setEmployeeId(employee2.id);
    await employeeAddworkflow.setEnableLoginSystem();
    await employeeAddworkflow.setUserName(employee2.username);
    await employeeAddworkflow.setStatus(employee2.loginstatus);
    employee2.password = "Qa123456!";
    employee2.confirmpassword = employee2.password;
    await employeeAddworkflow.setPassword(employee2.password);
    await employeeAddworkflow.setConfirmPassword(employee2.confirmpassword);
    await employeeAddworkflow.saveEmployee();
    await employeeAddworkflow.verifyEmployeeIdDuplicated(ValidationMessages.EMPLOYEEID_EXISTED);


})





