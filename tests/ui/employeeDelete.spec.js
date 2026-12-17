import { EmployeeWorkFlow, ValidationMessages} from "../../workflow/EmployeeWorkFlow";
import { IndexFormPage } from "../../pages/IndexFormPage";
import { fixture as test, expect} from "../fixtures/fixture_new.js";
import { EmployeeApiClient} from "../../api/EmployeeApiClient.js"
import { getEmployeeNumber, getEmployeePersonalDetails, get_hs_hr_employee } from "../db/employeeDb.js";
test.setTimeout(100000);
test("delete_selected_employee_records", async({page,adminRequest,temporaryEmployee})=>{
test.setTimeout(120_000);
        let employee;
        let employeeIdList = [];
        let empNumberList = [];
        const employeeApiClient = new EmployeeApiClient(adminRequest);
         let jobDetails;

        const selected_jobtitle = "engineer2";
        const selected_subunit = "development";
        const selected_category = "Officials and Managers";

        const matched_jobtitle = await employeeApiClient.getJobTitleByName(selected_jobtitle);
        const matched_subunit = await employeeApiClient.getSubUnitByName(selected_subunit);
        const matched_category = await employeeApiClient.getJobCategoryByName(selected_category);


        for(let i = 0; i < 10; i++){
            employee = await temporaryEmployee();
            let employeeInfo = employee.employeeInfo;

            //jobDetails = await employeeApiClient.getJobDetails(employee.employeeInfo.empNumber);
            await employeeApiClient.putJobDetails(employeeInfo.empNumber, {joinedDate:"2016-7-18", jobTitleId:matched_category.id, subunitId:matched_subunit.id, jobCategoryId:matched_jobtitle.id});
            employeeIdList.push(employeeInfo.employeeId);
            empNumberList.push(employeeInfo.empNumber);
        }


    //goto html page directly
    const indexhomepage = new IndexFormPage(page);
    await indexhomepage.gotoPIMPage();
    const employeeworkflow = new EmployeeWorkFlow(page);


    await employeeworkflow.setEmployeeIncludes("Current Employees Only");
    await employeeworkflow.setJobTitle(matched_jobtitle.title);
    await employeeworkflow.doSearch();
    await employeeworkflow.waitPageLoaded();
    await employeeworkflow.deleteSelectedEmployee(employeeIdList, ValidationMessages.DELETE_SELECTED);
    await employeeworkflow.confirmOrCancelDelete(ValidationMessages.YES_DELETE);
    await employeeworkflow.verifyDeleteEmployeeSuccessfullyValidation(ValidationMessages.DELETED_SUCCESSFULLY);
    await employeeworkflow.waitPageLoaded();

    for(let i = 0; i < 10; i++){
        //using ui automation to check
        await employeeworkflow.setEmployeeId(employeeIdList[i]);
        await employeeworkflow.doSearch();
        await employeeworkflow.waitPageLoaded();
        await employeeworkflow.verifyNoSearchResultByEmployeeId(employeeIdList[i], ValidationMessages.NO_FOUND);
        await employeeworkflow.doReset();

        //using mysql to check
        const employeeRow = await getEmployeeNumber(empNumberList[i]);
        expect(employeeRow).toHaveLength(0);

    }

})



test("delete_single_employee_record", async({page, temporaryEmployee})=>{

    const employee = await temporaryEmployee();
    const employeeInfo = employee.employeeInfo;
    let is_deleted = false;

    //goto html page directly
    const indexhomepage = new IndexFormPage(page);
    await indexhomepage.gotoPIMPage();
    const employeeworkflow = new EmployeeWorkFlow(page);
    await employeeworkflow.waitPageLoaded();


    await employeeworkflow.setEmployeeId(employeeInfo.employeeId);
    await employeeworkflow.doSearch();
    await employeeworkflow.waitPageLoaded();
    await employeeworkflow.verifySearchResultByEmployeeId(employeeInfo.employeeId);
    await employeeworkflow.deleteSingleEmployee(employeeInfo.employeeId);
    await employeeworkflow.confirmOrCancelDelete(ValidationMessages.YES_DELETE);
    await employeeworkflow.verifyDeleteEmployeeSuccessfullyValidation(ValidationMessages.DELETED_SUCCESSFULLY);

    const  employeeRow = await getEmployeeNumber(employeeInfo.empNumber);
    expect(employeeRow).toHaveLength(0);

})










