import { expect,test } from "@playwright/test";
import { EmployeeApiClient} from "../../api/EmployeeApiClient.js";
import { EmployeeMetaData } from "../../data/EmployeeMetaData.js";


test("search_user_by_username", async({page})=>{

    const employeeApiClient = new EmployeeApiClient(page.request);
    let empNumber_tmp;
    try{
        //create an employee using api
        const employee = new EmployeeMetaData();
        const respData = await employeeApiClient.createEmployee({firstName:employee.firstname, middleName:employee.middlename, lastName:employee.lastname, employeeId:employee.employee_id});
          //console.log("respData:", respData);
          empNumber_tmp = respData.empNumber;

        //create an user
        employee.password = "Qa123456!";
        employee.confirmpassword = employee.password;

        const respUserData = await employeeApiClient.createUser({username:employee.username, password:employee.password, status:employee.loginstatus, userRoleId:employee.userrole=="ESS"?2:1, empNumber:respData.empNumber});



        //search user by username
        const respSearchData = await employeeApiClient.searchUser({username:respUserData.userName});
        console.log("respSearchData:",respSearchData);
        expect(respSearchData.length).toBe(1);


    }finally{
        if(empNumber_tmp!=undefined){
            console.log("delete");
            await employeeApiClient.deleteEmployee(empNumber_tmp);
        }
    }
})



test("search_user_by_employeename", async({page})=>{

    let empNumber_tmp;
    const employeeApiClient = new EmployeeApiClient(page.request);
    let Name;
    try{
        //create an employee using api
         const employee = new EmployeeMetaData();
         const respData = await employeeApiClient.createEmployee({firstName:employee.firstname, middleName:employee.middlename, lastName:employee.lastname, employeeId:employee.employee_id});
         empNumber_tmp = respData.empNumber;
        //create admin
        employee.password = "Qa123456!";
        employee.confirmpassword = employee.password ;

        const respUserData = await employeeApiClient.createUser({username:employee.username, password:employee.password, status:employee.loginstatus, userRoleId:employee.userrole=="ESS"?2:1, empNumber:respData.empNumber});

        const searchRespData = await employeeApiClient.searchUser({empNumber:respUserData.employee.empNumber});
        expect(searchRespData.length).toBe(1);

    }finally{
        if(empNumber_tmp!=undefined){
            //await employeeApiClient.deleteEmployee(employeeApiClient.EMP_BASE_URL, empNumber_tmp);
            await employeeApiClient.deleteEmployee(empNumber_tmp);
        }
    }

})


test("search_user_by_userRole", async({page})=>{

    let empNumber_tmp;
    const employeeApiClient = new EmployeeApiClient(page.request);

    try{
        //create an employee using api
        const employee = new EmployeeMetaData();
        const  respData = await employeeApiClient.createEmployee({firstName:employee.firstname, middleName:employee.middlename, lastName:employee.lastname, employeeId:employee.employee_id});
        empNumber_tmp = respData.empNumber;
        //create admin
        employee.password = "Qa123456!";
        employee.confirmpassword = employee.password ;

        const respUserData = await employeeApiClient.createUser({username:employee.username, password:employee.password, status:employee.loginstatus, userRoleId:employee.userrole=="ESS"?2:1, empNumber:respData.empNumber});

        const searchRespData = await employeeApiClient.searchUser({userrole:respUserData.userrole});
        expect(searchRespData.length).toBeGreaterThan(0);

    }finally{
        if(empNumber_tmp!=undefined){
             await employeeApiClient.deleteEmployee(empNumber_tmp);
        }
    }

})


test("search_user_no_result", async({page})=>{

    let empNumber_tmp;
    const employeeApiClient = new EmployeeApiClient(page.request);

    try{
        //create an employee using api
        const employee = new EmployeeMetaData();
        const  respData = await employeeApiClient.createEmployee({firstName:employee.firstname, middleName:employee.middlename, lastName:employee.lastname, employeeId:employee.employee_id});
        empNumber_tmp = respData.empNumber;

        //create admin
        employee.password = "Qa123456!";
        employee.confirmpassword = employee.password ;

        await employeeApiClient.createUser({username:employee.username, password:employee.password, status:employee.loginstatus, userRoleId:employee.userrole=="ESS"?2:1, empNumber:respData.empNumber});

        const searchRespData = await employeeApiClient.searchUser({username:"none_user"});
        expect(searchRespData.length).toBe(0);

    }finally{
        if(empNumber_tmp!=undefined){
             await employeeApiClient.deleteEmployee(empNumber_tmp);
        }
    }

})



test("update_user", async({page})=>{

    let empNumber_tmp;

    const employeeApiClient = new EmployeeApiClient(page.request);
    try{
        //create an employee using api
        const employee = new EmployeeMetaData();
        const  respData = await employeeApiClient.createEmployee({firstName:employee.firstname, middleName:employee.middlename, lastName:employee.lastname, employeeId:employee.employee_id});
        console.log("respData:", respData);
        empNumber_tmp = respData.empNumber;

        //create admin
        employee.password = "Qa123456!";
        employee.confirmpassword = employee.password ;


        const respUserData = await employeeApiClient.createUser({username:employee.username, password:employee.password, status:employee.loginstatus, userRoleId:employee.userrole=="ESS"?2:1, empNumber:respData.empNumber});

        const searchRespData = await employeeApiClient.searchUser({username:respUserData.userName});
        console.log("searchRespData:", searchRespData);
        expect(searchRespData.length).toBe(1);

        searchRespData.status = false;
        searchRespData.userName = "newUpdatedUser001";

        const respUpdateUserData = await employeeApiClient.updateUser({username:searchRespData[0].userName, password:employee.password, status:searchRespData[0].status, userRoleId:searchRespData[0].userRole.id, empNumber:searchRespData[0].employee.empNumber, changePassword:false}, respUserData.id);
        //console.log("responseUpdateUserData:", respUpdateUserData);

    }finally{
        if(empNumber_tmp!=undefined){
            await employeeApiClient.deleteEmployee(empNumber_tmp);
        }
    }

})

test("delete_user", async({page})=>{

    let empNumber_tmp;
    const employeeApiClient = new EmployeeApiClient(page.request);

    try{
        //create an employee using api
        const employee = new EmployeeMetaData();
        const  respData = await employeeApiClient.createEmployee({firstName:employee.firstname, middleName:employee.middlename, lastName:employee.lastname, employeeId:employee.employee_id});
        empNumber_tmp = respData.empNumber;
        //create admin
        employee.password = "Qa123456!";
        employee.confirmpassword = employee.password ;
        employee.enablelogin = false;

        const respUserData = await employeeApiClient.createUser({username:employee.username, password:employee.password, status:employee.loginstatus, userRoleId:employee.userrole=="ESS"?2:1, empNumber:respData.empNumber});


        const searchRespData = await employeeApiClient.searchUser({username:respUserData.userName});
        expect(searchRespData.length).toBe(1);


    }finally{
        if(empNumber_tmp!=undefined){
            //await employeeApiClient.deleteEmployee(employeeApiClient.EMP_BASE_URL, empNumber_tmp);
              await employeeApiClient.deleteEmployee(empNumber_tmp);
        }
    }

})