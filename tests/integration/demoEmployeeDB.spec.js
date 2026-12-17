
import { fixture as test, expect} from "../fixtures/fixture_new.js";
import { EmployeeApiClient } from "../../api/EmployeeApiClient.js";
import { getEmployeeNumber, get_ohrm_job_info, get_hs_hr_employee, get_hs_hr_emp_attachment } from "../db/employeeDb.js";
import fs from 'node:fs/promises';

const FILEDIR = "test_data";

test("update_employee_records", async({adminRequest, temporaryEmployee})=>{

        let employee;
        const employeeApiClient = new EmployeeApiClient(adminRequest);

        const selected_jobtitle = "staff engineer";
        const selected_subunit = "function";
        const selected_category = "Craft Workers";

        const matched_jobtitle = await employeeApiClient.getJobTitleByName(selected_jobtitle);
        const matched_subunit = await employeeApiClient.getSubUnitByName(selected_subunit);
        const matched_category = await employeeApiClient.getJobCategoryByName(selected_category);

        const selected_nationality = "Chinese";
        const selected_maritalStatus = "Single";
        const matched_nationality = await employeeApiClient.getNationalityByName(selected_nationality);



        for(let i = 0; i < 1; i++){
            employee = await temporaryEmployee();
            const employeeInfo = employee.employeeInfo;
            const PersonalD = await employeeApiClient.putPersonalDetails(employeeInfo.empNumber, {firstName:employeeInfo.firstName, middleName:employeeInfo.middleName, lastName:employeeInfo.lastName, nationalityId:matched_nationality.id, employeeId:employeeInfo.employeeId, maritalStatus:selected_maritalStatus, drivingLicenseExpiredDate:"2029-09-10", drivingLicenseNo:"18181818181818"});

            const AttachB = await fs.readFile(`${FILEDIR}/first_testing.docx`);
            const AttachD =  await employeeApiClient.postPersonalDetailsAttachment(employeeInfo.empNumber,{name:"first_testing.docx",size:10447, type:"application/vnd.openxmlformats-officedocument.wordprocessingml.document", base64:AttachB.toString('base64')});


            const jobD = await employeeApiClient.putJobDetails(employeeInfo.empNumber, {joinedDate:"2016-7-18", jobTitleId:matched_jobtitle.id, subunitId:matched_subunit.id, jobCategoryId:matched_category.id});
            const contractB = await fs.readFile(`${FILEDIR}/contract.pdf`);
            const contractD = await employeeApiClient.putEmployeeContract(employeeInfo.empNumber,{startDate:"2026-10-01", endDate:"2029-11-11", contractAttachment:{name:"contract.pdf", type:"application/pdf", size:1345, base64:contractB.toString('base64')}})



            const dbUsers0 = await get_hs_hr_employee(employeeInfo.empNumber);
            console.log("get_hs_hr_employee from mysql:", dbUsers0);
            expect(dbUsers0).toHaveLength(1);
            expect(dbUsers0[0].employee_id).toBe(employeeInfo.employeeId);
            expect(dbUsers0[0].nation_code).toBe(PersonalD.nationality.id);
            expect(dbUsers0[0].emp_marital_status).toBe(PersonalD.maritalStatus);
            expect(dbUsers0[0].emp_dri_lice_num).toBe(PersonalD.drivingLicenseNo);


            const dbUsers1 = await get_hs_hr_emp_attachment(employeeInfo.empNumber);
            console.log("get_hs_hr_emp_attachment from mysql:", dbUsers1);
            expect(dbUsers1).toHaveLength(2);
            expect(dbUsers1[0].eattach_filename).toBe(AttachD.filename);
            expect(dbUsers1[1].eattach_filename).toBe(contractD.contractAttachment.filename);


            const dbUsers2 = await get_ohrm_job_info(employeeInfo.empNumber);
            console.log("get_ohrm_job_info from mysql:", dbUsers2);
            expect(dbUsers2).toHaveLength(1);
            expect(dbUsers2[0].job_title).toBe(jobD.jobTitle.title);
            expect(dbUsers2[0].job_title_id).toBe(jobD.jobTitle.id);
            expect(dbUsers2[0].subunit_name).toBe(jobD.subunit.name);
            expect(dbUsers2[0].subunit_id).toBe(jobD.subunit.id);
            expect(dbUsers2[0].category_id).toBe(jobD.jobCategory.id);
            expect(dbUsers2[0].category_name).toBe(jobD.jobCategory.name);

        }

})







