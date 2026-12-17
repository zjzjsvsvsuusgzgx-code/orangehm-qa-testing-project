import { JobWorkFlow } from "../../workflow/JobWorkFlow.js";
import { IndexFormPage } from "../../pages/IndexFormPage.js";
import { JobValidationMessages, AttachmentValidationMessages } from "../../workflow/JobWorkFlow.js";
import {fixture as test, expect} from "../fixtures/fixture_new.js"
import * as employeeUiData from "../../data/EmployeeUiData.js";
import { EmployeeApiClient } from "../../api/EmployeeApiClient.js";
import { get_hs_hr_employee, get_ohrm_job_info,get_hs_hr_emp_attachment} from "../db/employeeDb.js";



const FILEDIR = "test_data";

test("add_valid_jobDetails", async({page,temporaryEmployee})=>{

         const employee = await temporaryEmployee();
         const employeeInfo = employee.employeeInfo;
         const employeeApiClient = new EmployeeApiClient(page.request);

        const indexPage = new IndexFormPage(page);
        await indexPage.gotoJobDetailsPage(employeeInfo.empNumber);

        const jobData = employeeUiData.jobDetailsUiData({joined_date:"2018-06-19", job_title:"staff engineer", job_category:"Professionals",sub_unit:"development"});
        const contractData = employeeUiData.contratcDetailsUiData({start_date:"2018-06-19", end_date:"2028-06-18", filename:"contract.pdf"});

        const jobWorkFlow = new JobWorkFlow(page);
        await jobWorkFlow.setJobJoinedDate(jobData.joined_date);
        await jobWorkFlow.setJobTitle(jobData.job_title);
        await jobWorkFlow.setJobCategory(jobData.job_category);
        await jobWorkFlow.setSubUnit(jobData.sub_unit);

        await jobWorkFlow.IncludeEmploymentContractDetails();
        await jobWorkFlow.setContractStartDate(contractData.start_date);
        await jobWorkFlow.setContractEndDate(contractData.end_date);
        await jobWorkFlow.BrowseContract();
        await jobWorkFlow.setContractPath(`${FILEDIR}/${contractData.filename}`);
        await jobWorkFlow.SaveJobDetails();
        await jobWorkFlow.verifyValidationMessageVisible(JobValidationMessages.UPDATED);


        let jobInfo = await employeeApiClient.getJobDetails(employeeInfo.empNumber);
      //  console.log("jobInfo:", jobInfo);

        expect(jobInfo.joinedDate).toBe(jobData.joined_date);
        expect(jobInfo.jobTitle.title).toBe(jobData.job_title);
        expect(jobInfo.jobCategory.name).toBe(jobData.job_category);
        expect(jobInfo.subunit.name).toBe(jobData.sub_unit);


        let ContractInfo = await employeeApiClient.getEmployeeContract(employeeInfo.empNumber);
        expect(ContractInfo.startDate).toBe(contractData.start_date);
        expect(ContractInfo.endDate).toBe(contractData.end_date);
        const fileName = ContractInfo.contractAttachment.filename;
        expect(contractData.filename).toBe(fileName);
        expect(ContractInfo.empNumber).toBe(employee.empNumber);


        //goto
        //await indexPage.gotoJobDetailsPage(empNumber);
        await jobWorkFlow.verifyJobDetails(jobData);
        await jobWorkFlow.verifyContractDetails(contractData);

        const dbUsers0 = await get_hs_hr_employee(employeeInfo.empNumber);
        console.log("employee from mysql:", dbUsers0);

        const dbUsers1 = await get_hs_hr_emp_attachment(employeeInfo.empNumber);
        console.log("employee attachment info from mysql:", dbUsers1);

        const dbUsers2 = await get_ohrm_job_info(employeeInfo.empNumber);
        console.log("job info from mysql:", dbUsers2);


})


test("update_valid_jobDetails", async({page,temporaryEmployee})=>{
       // test.setTimeout(60000);
  const employee = await temporaryEmployee();
   const employeeInfo = employee.employeeInfo;
  const employeeApiClient = new EmployeeApiClient(page.request);

        const indexPage = new IndexFormPage(page);
        await indexPage.gotoJobDetailsPage(employeeInfo.empNumber);

        let jobData = employeeUiData.jobDetailsUiData({joined_date:"2018-06-19", job_title:"staff engineer", job_category:"Professionals",
                           sub_unit:"development"});
        let contractData = employeeUiData.contratcDetailsUiData({start_date:"2018-06-19", end_date:"2028-06-18", filename:"contract.pdf"});

        const jobWorkFlow = new JobWorkFlow(page);
        await jobWorkFlow.setJobJoinedDate(jobData.joined_date);
        await jobWorkFlow.setJobTitle(jobData.job_title);
        await jobWorkFlow.setJobCategory(jobData.job_category);
        await jobWorkFlow.setSubUnit(jobData.sub_unit);

        await jobWorkFlow.IncludeEmploymentContractDetails();
        await jobWorkFlow.setContractStartDate(contractData.start_date);
        await jobWorkFlow.setContractEndDate(contractData.end_date);
        await jobWorkFlow.BrowseContract();
        await jobWorkFlow.setContractPath(`${FILEDIR}/${contractData.filename}`);
        await jobWorkFlow.SaveJobDetails();
        await jobWorkFlow.verifyValidationMessageVisible(JobValidationMessages.UPDATED);

        //goto
        //await indexPage.gotoJobDetailsPage(empNumber);
        await jobWorkFlow.verifyJobDetails(jobData);
        await jobWorkFlow.verifyContractDetails(contractData);

        let jobInfo = await employeeApiClient.getJobDetails(employeeInfo.empNumber);
        console.log("jobInfo:", jobInfo);
        expect(jobInfo.joinedDate).toBe("2018-06-19");
        expect(jobInfo.jobTitle.title).toBe("staff engineer");
        expect(jobInfo.jobCategory.name).toBe("Professionals");
        expect(jobInfo.subunit.name).toBe("development");


        let ContractInfo = await employeeApiClient.getEmployeeContract(employeeInfo.empNumber);
       console.log("ContractInfo:", ContractInfo);
        expect(ContractInfo.startDate).toBe("2018-06-19");
        expect(ContractInfo.endDate).toBe("2028-06-18");
        const fileName = ContractInfo.contractAttachment.filename;
        expect(contractData.filename).toBe(fileName);


        //update
        //await indexPage.gotoJobDetailsPage(empNumber);
        jobData = employeeUiData.jobDetailsUiData({joined_date:"2020-06-19", job_title:"engineer2", job_category:"Craft Workers",
                           sub_unit:"design"});
        contractData = employeeUiData.contratcDetailsUiData({start_date:"2020-06-19", end_date:"2038-06-18"});


        await jobWorkFlow.setJobJoinedDate(jobData.joined_date);
        await jobWorkFlow.setJobTitle(jobData.job_title);
        await jobWorkFlow.setJobCategory(jobData.job_category);
        await jobWorkFlow.setSubUnit(jobData.sub_unit);

        //await jobWorkFlow.IncludeEmploymentContractDetails();
        await jobWorkFlow.setContractStartDate(contractData.start_date);
        await jobWorkFlow.setContractEndDate(contractData.end_date);
        await jobWorkFlow.KeepCurrentEmploymentContract();
        await jobWorkFlow.SaveJobDetails();
        await jobWorkFlow.verifyValidationMessageVisible(JobValidationMessages.UPDATED);


        jobInfo = await employeeApiClient.getJobDetails(employeeInfo.empNumber);
        //console.log("jobInfo:", jobInfo);
        expect(jobInfo.joinedDate).toBe("2020-06-19");
        expect(jobInfo.jobTitle.title).toBe("engineer2");
        expect(jobInfo.jobCategory.name).toBe("Craft Workers");
        expect(jobInfo.subunit.name).toBe("design");


        ContractInfo = await employeeApiClient.getEmployeeContract(employeeInfo.empNumber);
        console.log("ContractInfo:", ContractInfo);
        expect(ContractInfo.startDate).toBe("2020-06-19");
        expect(ContractInfo.endDate).toBe("2038-06-18");


         //goto
        //await indexPage.gotoJobDetailsPage(empNumber);
        await jobWorkFlow.verifyJobDetails(jobData);
        await jobWorkFlow.verifyContractDetails(contractData);


})



test("terminate_and_activate_employee", async({page, temporaryEmployee})=>{

        const employee = await temporaryEmployee();
         const employeeInfo = employee.employeeInfo;
        const indexPage = new IndexFormPage(page);
        await indexPage.gotoJobDetailsPage(employeeInfo.empNumber);
        const jobWorkFlow = new JobWorkFlow(page);
        await jobWorkFlow.TerminateEmployment();
        await jobWorkFlow.setTerminationDate("2026-11-11");
        await jobWorkFlow.setTerminationReason("Other");
        await jobWorkFlow.SaveTerminationEmployment();
        await jobWorkFlow.verifyValidationMessageVisible(JobValidationMessages.UPDATED);


        //await indexPage.gotoJobDetailsPage(empNumber);
        await jobWorkFlow.verifyEmployeeTermination("2026-11-11");
        await jobWorkFlow.ActivateEmployment();
        await jobWorkFlow.verifyValidationMessageVisible(JobValidationMessages.UPDATED);
        await jobWorkFlow.verifyEmployeeActivation("2026-11-11");



})


test("add_attachment", async({page, temporaryEmployee})=>{
        test.setTimeout(200_000);
         const employee = await temporaryEmployee();
          const employeeInfo = employee.employeeInfo;

        const files = ["first_testing.docx","testing2.docx"]
        let filenamelist = employeeUiData.jobAttachmentDetailData(files);

        const indexPage = new IndexFormPage(page);
        await indexPage.gotoJobDetailsPage(employeeInfo.empNumber);
        const jobWorkFlow = new JobWorkFlow(page);
        await jobWorkFlow.AddAttachment();
        await jobWorkFlow.BrowseAttachment();
        await jobWorkFlow.setAttachmentPath(`${FILEDIR}/${filenamelist[0]}`);
        await jobWorkFlow.SaveAttachment();
        await jobWorkFlow.verifyValidationMessageVisible(AttachmentValidationMessages.SAVED);

        await jobWorkFlow.AddAttachment();
        await jobWorkFlow.BrowseAttachment();
        await jobWorkFlow.setAttachmentPath(`${FILEDIR}/${filenamelist[1]}`);
        await jobWorkFlow.SaveAttachment();
        await jobWorkFlow.verifyValidationMessageVisible(AttachmentValidationMessages.SAVED);

        await jobWorkFlow.verifyAttachmentRecord(filenamelist);


})


test("contract_details_validation", async({page, temporaryEmployee})=>{
        const employee = await temporaryEmployee();
         const employeeInfo = employee.employeeInfo;

        const indexPage = new IndexFormPage(page);
        await indexPage.gotoJobDetailsPage(employeeInfo.empNumber);
        const jobWorkFlow = new JobWorkFlow(page);
        await jobWorkFlow.IncludeEmploymentContractDetails();

        const filenamelist = ["invalid_file.js", "extra_large_file.pdf"];
        await jobWorkFlow.BrowseContract();
        //file type not allowed
        await jobWorkFlow.setContractPath(`${FILEDIR}/${filenamelist[0]}`);
        //await jobWorkFlow.SaveJobDetails();
        await jobWorkFlow.verifyContractValidationMessageVisible(AttachmentValidationMessages.TYPE_ERROR);

         //file size exceed
        await jobWorkFlow.BrowseContract();
        await jobWorkFlow.setContractPath(`${FILEDIR}/${filenamelist[1]}`);
        //await jobWorkFlow.SaveJobDetails();
        await jobWorkFlow.verifyContractValidationMessageVisible(AttachmentValidationMessages.OVERSIZE);

})


test("attachment_validation", async({page, temporaryEmployee})=>{
test.setTimeout(200_000);
       const employee = await temporaryEmployee();
        const employeeInfo = employee.employeeInfo;
        const indexPage = new IndexFormPage(page);
        await indexPage.gotoJobDetailsPage(employeeInfo.empNumber);
        const jobWorkFlow = new JobWorkFlow(page);

        const filenamelist = ["", "invalid_file.js", "extra_large_file.pdf"];
        await jobWorkFlow.AddAttachment();

        //file required
        await jobWorkFlow.BrowseAttachment();
        await jobWorkFlow.setAttachmentPath(`${FILEDIR}/${filenamelist[0]}`);
        await jobWorkFlow.SaveAttachment();
        await jobWorkFlow.verifyAttachmentValidationMessageVisible(AttachmentValidationMessages.REAUIRED);

        //file invalid
        await jobWorkFlow.BrowseAttachment();
        await jobWorkFlow.setAttachmentPath(`${FILEDIR}/${filenamelist[1]}`);
        //await jobWorkFlow.SaveAttachment();
        await jobWorkFlow.verifyAttachmentValidationMessageVisible(AttachmentValidationMessages.TYPE_ERROR);

         //file size exceed
        await jobWorkFlow.BrowseAttachment();
        await jobWorkFlow.setAttachmentPath(`${FILEDIR}/${filenamelist[2]}`);
        //await jobWorkFlow.SaveAttachment();
        await jobWorkFlow.verifyAttachmentValidationMessageVisible(AttachmentValidationMessages.OVERSIZE);

})


