import { EmployeeMetaData } from "../../data/EmployeeMetaData.js";
import { EmployeeApiClient} from "../../api/EmployeeApiClient.js"
import {test as base, expect} from "@playwright/test";
import "dotenv/config";
import { cpSync } from "node:fs";

export const fixture = base.extend({

    adminRequest:async({playwright}, use)=>{
        const adminRequest = await playwright.request.newContext({
            baseURL:"http://localhost:8080",
            storageState:{
                cookies:[],
                origins:[],
            }
        });

        try{
            // get login http and CSRF token
            let loginResponse = await adminRequest.get("http://localhost:8080/web/index.php/auth/login");
            expect(loginResponse.status()).toBe(200);
               const html = await loginResponse.text();
               //console.log("html:", html);

                const match  = html.match(/:token="&quot;([^&]+)&quot;"/);
                const token = match?.[1];
                //console.log("token:", token);
                if (!token) {
                  throw new Error("Login CSRF token not found");
                }

                // login as admin role in this API context
                loginResponse = await adminRequest.post("http://localhost:8080/web/index.php/auth/validate",{form:{ _token:token, username:process.env.QA_ADMIN_USERNAME, password:process.env.QA_ADMIN_PASSWORD,}, maxRedirects:0});

                expect(loginResponse.status()).toBe(302);
                //console.log("response:",loginResponse);

                //verify admin authoriticaiton
                loginResponse = await adminRequest.get("http://localhost:8080/web/index.php/dashboard/index");
                expect(loginResponse.status()).toBe(200);

               //approve used for fixture
               await use(adminRequest);

        }finally{
            await adminRequest.dispose();
        }

    },

    temporaryEmployee:async({adminRequest}, use)=>{
    const employeeApiClient = new EmployeeApiClient(adminRequest);
    let employeeInfoArray = [];

    const create = async(employeeOverrides={})=>{
        const employeeMetaData = EmployeeMetaData({...employeeOverrides});
        const respData  = await employeeApiClient.createEmployee({firstName:employeeMetaData.firstname, middleName:employeeMetaData.middlename, lastName:employeeMetaData.lastname, employeeId:employeeMetaData.employee_id});
        const resp_empNumber = respData.empNumber;
        const resp_employeeId = respData.employeeId;

        const employeeInfo = await employeeApiClient.getEmployeeInfo(resp_empNumber);
        if(employeeInfo.employeeId == resp_employeeId && employeeInfo.empNumber == resp_empNumber){
            employeeInfoArray.push(employeeInfo);
            const userInfo = {loginstatus:employeeMetaData.loginstatus, username:employeeMetaData.username, password:employeeMetaData.password, enablelogin:employeeMetaData.enablelogin, userrole: employeeMetaData.userrole};
            return {employeeInfo,userInfo};
        }
    }
        //provide data for test to use and wait for test finish
    await use(create);

        //teardown for all cases
    for(const employeeInfo of employeeInfoArray){
        const respSearchData = await employeeApiClient.searchEmployee({employeeId:employeeInfo.employeeId});
        if(respSearchData.length==1) {
            const empNumber = await employeeApiClient.deleteEmployee(employeeInfo.empNumber);
            if(empNumber == employeeInfo.empNumber){
            console.log(`api deleted employee id:${employeeInfo.employeeId} emp: ${employeeInfo.empNumber} successfully`);
            }
        }
        else {
            console.log(`ui deleted employee id:${employeeInfo.employeeId} emp: ${employeeInfo.empNumber} successfully`);
        }
    }
},



    temporaryUser: async({adminRequest, temporaryEmployee},use)=>{
        const employeeApiClient = new EmployeeApiClient(adminRequest);
        const create = async(employeeOverrides={})=>{
        //create employee first
        const employee = await temporaryEmployee({...employeeOverrides});
        console.log("[temporaryUser]employee:", employee);
        const userData = await employeeApiClient.createUser({username:employee.userInfo.username, password:employee.userInfo.password, status:employee.userInfo.loginstatus, userRoleId:employee.userInfo.userrole=="ESS"?2:1, empNumber:employee.employeeInfo.empNumber});
        //const systemUserId = respBodyData.id;
        console.log("[temporaryUser] userData:", userData);
        return {userData};
        }

        await use(create);
    },

    temporaryEmployeeCleanup:async({adminRequest}, use)=>{
            const employeeApiClient = new EmployeeApiClient(adminRequest);
            const cleanupEmployee = async(employeeid)=>{
            const respSearchData = await employeeApiClient.searchEmployee({employeeId:employeeid});
            console.log("temporaryEmployeeCleanup, employeeId:", employeeid);
            console.log("temporaryEmployeeCleanup, respSearchData:", respSearchData);

            if(respSearchData.length === 1) {
                console.log(`temporaryEmployeeCleanup api deleted employee: ${respSearchData[0].employeeId} successfully`);
               await employeeApiClient.deleteEmployee(respSearchData[0].empNumber);
            }
            else if(respSearchData.length === 0) {
                console.log(`temporaryEmployeeCleanup ui deleted employee: ${respSearchData[0].employeeId} successfully`);
            }
            }

            await use(cleanupEmployee);

},

})

export {expect};




//cleanup
const DEBUG = false;
export async function cleanup(api, empNumber, employeeName="", testInfo=""){
if(DEBUG){
if(Array.isArray(empNumber) && Array.isArray(employeeName)){
  for(let i = 0; i < empNumber.length; i++){
    console.log("DELETE:");
    console.log(`${testInfo.project.name} | ${testInfo.title} | empNubmer=${empNumber[i]} | employeeName=${employeeName[i]}`);
  }
}

console.log(`DELETE | ${testInfo.project.name} | ${testInfo.title} | empNubmer=${empNumber} | employeeName=${employeeName}`);
}

const response = await api.deleteEmployee(api.EMP_BASE_URL, empNumber);
if(DEBUG){
if(Array.isArray(empNumber) && Array.isArray(employeeName)){
  for(let i = 0; i < empNumber.length; i++){
    console.log("DELETE RESULT:");
    console.log(`${testInfo.project.name} | ${testInfo.title} | empNubmer=${empNumber[i]} | employeeName=${employeeName[i]}`);
  }
}

console.log(`DELETE RESULT | ${testInfo.title} | empNubmer=${empNumber} | employeeName=${employeeName} | status=${response.status()}`);
}
}