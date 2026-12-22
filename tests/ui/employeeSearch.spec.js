import { EmployeeWorkFlow, ValidationMessages} from "../../workflow/EmployeeWorkFlow";
import { IndexFormPage } from "../../pages/IndexFormPage";
import { fixture as test, expect, cleanup} from "../fixtures/fixture_new.js";

test("search_by_id", async({page, temporaryEmployee})=>{

    const employee = await temporaryEmployee();
    const employeeInfo = employee.employeeInfo;

    //goto html page directly
    const indexhomepage = new IndexFormPage(page);
    await indexhomepage.gotoPIMPage();
    const employeeworkflow = new EmployeeWorkFlow(page);

    await employeeworkflow.setEmployeeId(employeeInfo.employeeId);
    await employeeworkflow.doSearch();
     await employeeworkflow.waitPageLoaded();
    await employeeworkflow.verifySearchResultByEmployeeId(employeeInfo.employeeId);

})


test("search_by_partial_name", async({page, temporaryEmployee})=>{
    const employee = await temporaryEmployee();
    const employeeInfo = employee.employeeInfo;

    //goto html page directly
    const indexhomepage = new IndexFormPage(page);
    await indexhomepage.gotoPIMPage();
    const employeeworkflow = new EmployeeWorkFlow(page);

    const fullName = [employeeInfo.firstName,employeeInfo.middleName,employeeInfo.lastName].join(" ");

    let partialName = fullName.slice(0,6);
    await employeeworkflow.setEmployeeName(partialName);
    let isMatched = await employeeworkflow.verifyEmployeeNameMatched(fullName);
    if(!isMatched){
        partialName = fullName.slice(6,50);
        await employeeworkflow.setEmployeeName(partialName);
        isMatched = await employeeworkflow.verifyEmployeeNameMatched(fullName);
        if(!isMatched){
             throw new Error("matching failed twice, please check the employee name you used");
        }
    }

    await employeeworkflow.doSearch();
    await employeeworkflow.waitPageLoaded();
    await employeeworkflow.verifySearchResultByEmployeeName(fullName);
})


test("search_by_fullname", async({page, temporaryEmployee})=>{
   const employee = await temporaryEmployee();
   const employeeInfo = employee.employeeInfo;
     //goto html page directly
            const indexhomepage = new IndexFormPage(page);
            await indexhomepage.gotoPIMPage();
            const employeeworkflow = new EmployeeWorkFlow(page);


    const fullName = [employeeInfo.firstName,employeeInfo.middleName,employeeInfo.lastName].join(" ");

    await employeeworkflow.setEmployeeName(fullName);
    let isMatched = await employeeworkflow.verifyEmployeeNameMatched(fullName);
    if(!isMatched){
        throw new Error("matching failed twice, please check the employee name you used");
    }

    await employeeworkflow.doSearch();
     await employeeworkflow.waitPageLoaded();
    await employeeworkflow.verifySearchResultByEmployeeName(fullName);
})



test("search_no_results_by_employeeId", async({page})=>{

     //goto html page directly
            const indexhomepage = new IndexFormPage(page);
            await indexhomepage.gotoPIMPage();
            const employeeworkflow = new EmployeeWorkFlow(page);

    // 5 bits random number
    const id = Math.floor(Math.random()*90000+1000).toString();

    await employeeworkflow.setEmployeeId(id);
    await employeeworkflow.doSearch();
     await employeeworkflow.waitPageLoaded();
    await employeeworkflow.verifyNoSearchResultByEmployeeId(id,ValidationMessages.NO_FOUND);

})






