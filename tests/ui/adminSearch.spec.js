import * as employeeUiData from "../../data/EmployeeUiData.js";
import { IndexFormPage } from "../../pages/IndexFormPage.js";
import { fixture as test, expect } from "../fixtures/fixture_new.js";
import { AdminUserWorkFlow } from "../../workflow/SystemUserWorkFlow.js";

test("search_admin_by_username", async({page, temporaryUser})=>{

    const resp_user = await temporaryUser({password:"Qa123456!", confirmpassword:"Qa123456!", userrole:"Admin"
    });
    const userData = resp_user.userData;

       //goto html page directly
          const indexhomepage = new IndexFormPage(page);
          await indexhomepage.gotoAdminPage();
          const adminUserWorkFlow = new AdminUserWorkFlow(page);

          // update systemuser using ui
        await adminUserWorkFlow.clearSearch();
        await adminUserWorkFlow.waitPageLoaded();

        // switch Admin module and fill searchUiData
        const searchUiData = employeeUiData.systemUserUiData({username:userData.userName});

        await adminUserWorkFlow.setUserName(searchUiData.username);
        await adminUserWorkFlow.doSearch();
        await adminUserWorkFlow.verifyRecordsExistByUserName(searchUiData.username);

})

test("search_no_results_by_employee_name", async({page,temporaryUser})=>{

const resp_user = await temporaryUser({password:"Qa123456!", confirmpassword:"Qa123456!", userrole:"Admin"
    });
     const userData = resp_user.userData;
    //console.log("admin:", admin);
     //goto html page directly
        const indexhomepage = new IndexFormPage(page);
        await indexhomepage.gotoAdminPage();
        const adminUserWorkFlow = new AdminUserWorkFlow(page);

          // update systemuser using ui
        await adminUserWorkFlow.clearSearch();
        await adminUserWorkFlow.waitPageLoaded();

        //search an systemuser using ui
        // switch Admin module and fill searchUiData
        const searchUiData = employeeUiData.systemUserUiData({firstname:`${userData.employee.firstName}new`, middlename:`${userData.employee.middleName}new`, lastname:`${userData.employee.lastName}new`});
        searchUiData.fullname = [searchUiData.firstname,searchUiData.middlename, searchUiData.lastname].join(" ");

        await adminUserWorkFlow.setPartialEmployeeName(searchUiData.firstname);
        await adminUserWorkFlow.selectEmployeeNameNoFound();
        await adminUserWorkFlow.doSearch();
        await adminUserWorkFlow.verifyNoRecordsExistByEmployeeName(searchUiData.fullname);

})


test("search_admin_by_full_matching_employeename", async({page,temporaryUser})=>{

      const resp_user = await temporaryUser({password:"Qa123456!", confirmpassword:"Qa123456!", userrole:"Admin"
    });
      const userData = resp_user.userData;
    //console.log("admin:", admin);

       //goto html page directly
          const indexhomepage = new IndexFormPage(page);
          await indexhomepage.gotoAdminPage();
          const adminUserWorkFlow = new AdminUserWorkFlow(page);


  // update systemuser using ui
        await adminUserWorkFlow.clearSearch();
        await adminUserWorkFlow.waitPageLoaded();

        // switch Admin module and fill searchUiData
         const searchUiData = employeeUiData.systemUserUiData({firstname:userData.employee.firstName, middlename:userData.employee.middleName, lastname:userData.employee.lastName});
         searchUiData.fullname = [searchUiData.firstname,searchUiData.middlename, searchUiData.lastname].join(" ");

        await adminUserWorkFlow.setPartialEmployeeName(searchUiData.fullname);
        let isMatch = await adminUserWorkFlow.selectFullEmployeeNameMatched(searchUiData.fullname);
        if(!isMatch){
              throw new Error("matching failed please check the employee name you used");
        }

        await adminUserWorkFlow.doSearch();
        await adminUserWorkFlow.verifyRecordsExistByEmployeeName(searchUiData.fullname);

})


test("search_admin_by_partial_matching_employeename", async({page,temporaryUser})=>{
  let employeeList = [];
  for(let i = 0; i < 10; i++){
    let user = await temporaryUser({password:"Qa123456!", confirmpassword:"Qa123456!", userrole:"Admin"});
    employeeList.push(user.userData.employee);
  }

    //goto html page directly
    const indexhomepage = new IndexFormPage(page);
    await indexhomepage.gotoAdminPage();
    const adminUserWorkFlow = new AdminUserWorkFlow(page);
           // update systemuser using ui
        await adminUserWorkFlow.clearSearch();
        await adminUserWorkFlow.waitPageLoaded();

        // switch Admin module and fill searchUiData
        const searchUiData = employeeUiData.systemUserUiData({firstname:employeeList[2].firstName, middlename:employeeList[2].middleName, lastname:employeeList[2].lastName});

        searchUiData.fullname = [searchUiData.firstname,searchUiData.middlename, searchUiData.lastname].join(" ");

        let partialName = searchUiData.firstname.slice(0,6);
        await adminUserWorkFlow.setPartialEmployeeName(partialName);
        let isMatch = await adminUserWorkFlow.selectPartialEmployeeNameMatched(partialName,searchUiData.fullname);
        if(!isMatch){
          partialName = searchUiData.firstname.slice(6,50);
          await adminUserWorkFlow.appendPartialEmployeeName(partialName);
          isMatch = await adminUserWorkFlow.selectPartialEmployeeNameMatched(partialName,searchUiData.fullname);
          if(!isMatch){
              throw new Error("matching failed twice, please check the employee name you used");
          }
        }
        if(isMatch){
        await adminUserWorkFlow.doSearch();
        await adminUserWorkFlow.verifyRecordsExistByEmployeeName(searchUiData.fullname);
        }
})


