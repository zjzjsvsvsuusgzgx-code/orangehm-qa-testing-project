import {test, expect} from "@playwright/test";
import { EmployeeMetaData } from "../../data/EmployeeMetaData.js";
import { EmployeeApiClient} from "../../api/EmployeeApiClient.js";

test("search_empolyee_by_employeeId", async({page, request})=>{
    const pageState = await page.context().storageState();
    const page_requestState = await page.request.storageState();
    const requestState = await request.storageState()

    console.log("page_requestState:", page_requestState);
    console.log("pageState:", pageState);
    console.log("requestState:", requestState);

    const employeeApiClient = new EmployeeApiClient(page.request);
    const employee = new EmployeeMetaData();
    let empNumber;
    let Name;

    try{
    const respData = await employeeApiClient.createEmployee({firstName:employee.firstname, middleName:employee.middlename, lastName:employee.lastname, employeeId:employee.employee_id});

    console.log("respData:", respData);
    empNumber = respData.empNumber;

    const respSearchData = await employeeApiClient.searchEmployee({employeeId:respData.employeeId});
     console.log("respSearchData[0]:", respSearchData[0]);

    expect(respSearchData.length).toBe(1);
    expect(respSearchData[0].employeeId).toBe(employee.employee_id);
    } finally{
        if(empNumber!=undefined){
             await employeeApiClient.deleteEmployee(empNumber);
        }

    }

})

test("search_by_partial_employee_name", async({request})=>{
    const employeeApiClient = new EmployeeApiClient(request);
    const employee = new EmployeeMetaData();

    let empNumber;
    let fullName;

    try{
     const respData = await employeeApiClient.createEmployee({firstName:employee.firstname, middleName:employee.middlename, lastName:employee.lastname, employeeId:employee.employee_id});
    empNumber = respData.empNumber;

    fullName = [respData.firstName,respData.middleName, respData.lastName].join(" ");


    let respSearchData = await employeeApiClient.searchEmployee({nameOrId:respData.firstName});

    console.log("responseSearchPartialName:", respSearchData);

    expect(respSearchData.length).toBeGreaterThan(0);
    expect(respSearchData[0].firstName).toBe(respData.firstName);


    respSearchData = await employeeApiClient.searchEmployee({nameOrId:fullName});
    console.log("responseSearchFullName:", respSearchData[0]);
    expect(respSearchData.length).toBe(1);
    expect(respSearchData[0].lastName).toBe(respData.lastName);
    expect(respSearchData[0].firstName).toBe(respData.firstName);

    } finally{
        if(empNumber!=undefined){
            await employeeApiClient.deleteEmployee(empNumber);
    }

    }
})

test("search_return_no_results", async({request})=>{
    const employeeApiClient = new EmployeeApiClient(request);
    const employee = new EmployeeMetaData();
    employee.id = 100000;
    const respSearchData = await employeeApiClient.searchEmployee({employeeId:employee.id});
    expect(respSearchData.length).toBe(0);
})



test("create_valid_employee", async({request})=>{

    const employee = new EmployeeMetaData();
    const employeeApiClient = new EmployeeApiClient(request);
    let empNumber;
    try{
    const respData = await employeeApiClient.createEmployee({firstName:employee.firstname, middleName:employee.middlename, lastName:employee.lastname, employeeId:employee.employee_id});

    expect(respData.firstName).toBe(employee.firstname);
    expect(respData.lastName).toBe(employee.lastname);
    expect(respData.employeeId).toBe(employee.employee_id);
    empNumber = respData.empNumber;

    const respSearchData= await employeeApiClient.searchEmployee({employeeId:respData.employeeId});

    expect(respSearchData.length).toBe(1);
    expect(respSearchData[0].employeeId).toBe(employee.employee_id);
    expect(respSearchData[0].firstName).toBe(employee.firstname);
    expect(respSearchData[0].lastName).toBe(employee.lastname);
     expect(respSearchData[0].middleName).toBe(employee.middlename);



} finally{
    if(empNumber!=undefined){
         await employeeApiClient.deleteEmployee(empNumber);
    }
}
})

test("delete_valid_employee", async({request})=>{

    const employee = new EmployeeMetaData();
    const employeeApiClient = new EmployeeApiClient(request);

    let empNumber;
    let deleteAttempted = false;

    try{
    const respData = await employeeApiClient.createEmployee({firstName:employee.firstname, middleName:employee.middlename, lastName:employee.lastname, employeeId:employee.employee_id});

    empNumber = respData.empNumber;
    let respSearcData = await employeeApiClient.searchEmployee({employeeId:respData.employeeId});

    expect(respSearcData.length).toBe(1);
    expect(respSearcData[0].employeeId).toBe(employee.employee_id);
    expect(respSearcData[0].firstName).toBe(employee.firstname);
     expect(respSearcData[0].middleName).toBe(employee.middlename);
    expect(respSearcData[0].lastName).toBe(employee.lastname);

    if(empNumber!=undefined){
      deleteAttempted = true;
      await employeeApiClient.deleteEmployee(empNumber);
    }

    respSearcData = await employeeApiClient.searchEmployee({employeeId:employee.employee_id});
    expect(respSearcData.length).toBe(0);

} finally{
     if(empNumber!=undefined && deleteAttempted == false){
         await employeeApiClient.deleteEmployee(empNumber);
     }
}

})


test("update_employee_personal_details", async({request})=>{
    const employee = new EmployeeMetaData();
    const employeeApiClient = new EmployeeApiClient(request);
let Name;

    let empNumber;

    try{
        const respData = await employeeApiClient.createEmployee({firstName:employee.firstname, middleName:employee.middlename, lastName:employee.lastname, employeeId:employee.employee_id});

        empNumber = respData.empNumber;

        const employeeOtherId = respData.firstName+empNumber;
        const respPersonalD = await employeeApiClient.putPersonalDetails(empNumber, {birthday:"1995-10-01", drivingLicenseNo:"qwe1234hj89opl", drivingLicenseExpiredDate:"2039-09-12", otherId:employeeOtherId, firstName: respData.firstName, lastName:respData.lastName});

        expect(respPersonalD.birthday).toBe("1995-10-01");
        expect(respPersonalD.drivingLicenseNo).toBe("qwe1234hj89opl");
        expect(respPersonalD.drivingLicenseExpiredDate).toBe("2039-09-12");
        expect(respPersonalD.otherId).toBe(employeeOtherId);


    } finally{
    if(empNumber!=undefined){
       await employeeApiClient.deleteEmployee(empNumber);
    }
    }
})

test("update_employee_job", async({request})=>{
    const employee = new EmployeeMetaData();
    const employeeApiClient = new EmployeeApiClient(request);

    let empNumber;

    try{
         const respData = await employeeApiClient.createEmployee({firstName:employee.firstname, middleName:employee.middlename, lastName:employee.lastname, employeeId:employee.employee_id});

        empNumber = respData.empNumber;

        const respJobD = await employeeApiClient.putJobDetails(empNumber,{"joinedDate":"2026-08-01","jobTitleId":2,"jobCategoryId":2} )

        expect(respJobD.empNumber).toBe(empNumber);
        expect(respJobD.joinedDate).toBe("2026-08-01");
        expect(respJobD.jobTitle.id).toBe(2);
        expect(respJobD.jobCategory.id).toBe(2);


    } finally {
        if(empNumber !== undefined){
          await employeeApiClient.deleteEmployee(empNumber);
        }
    }
})


