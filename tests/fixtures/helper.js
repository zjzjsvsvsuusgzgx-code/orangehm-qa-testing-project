import {test,expact} from "@playwright/test";
const DEBUG = true;
export async function cleanup(api, empNumber, employeeName, testInfo){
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