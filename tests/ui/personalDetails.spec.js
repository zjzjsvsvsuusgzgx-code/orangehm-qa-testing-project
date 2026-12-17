
import { PersonalDetailsWorkFlow } from "../../workflow/PersonalDetailsWorkFlow";
import { IndexFormPage } from "../../pages/IndexFormPage";
import * as employeeUiData from "../../data/EmployeeUiData.js";
import { PeraonalDetailsValidationMessages, AttachmentValidationMessages } from "../../workflow/PersonalDetailsWorkFlow";
import { fixture as test, expect } from "../fixtures/fixture_new.js";
import fs from 'node:fs/promises';
import { EmployeeApiClient } from "../../api/EmployeeApiClient.js";
import { get_hs_hr_emp_attachment, get_hs_hr_employee, get_ohrm_job_info } from "../db/employeeDb.js";



// @ts-check
const FILEDIR = "test_data";


test("add_valid_personal_details", async({page, temporaryEmployee})=>{

 const employee = await temporaryEmployee();
  const employeeInfo = employee.employeeInfo;

        const indexPage = new IndexFormPage(page);
        const fullName = [employeeInfo.firstName, employeeInfo.middleName, employeeInfo.lastName].join(" ");
        await indexPage.gotoPersonalDetialsPage(fullName, employeeInfo.empNumber);

        const pdWorkflow = new PersonalDetailsWorkFlow(page);

        const personalDetailsData = employeeUiData.personalDetailsUiData({DriverLicenseNumber:"rwwe123434343", LicenseExpiryDate:"2028-11-23", Nationality:"Australian", MaritalStatus:"Married", Gender:"Female"});

    await pdWorkflow.setDriverLicenseNumber(personalDetailsData.DriverLicenseNumber);
    await pdWorkflow.setLicenseNumberExpireDate(personalDetailsData.LicenseExpiryDate);
    await pdWorkflow.setNationality(personalDetailsData.Nationality);
    await pdWorkflow.setMaritalStatus(personalDetailsData.MaritalStatus);
    await pdWorkflow.setGender(personalDetailsData.Gender);

    await pdWorkflow.savePersonalDetials();
    await pdWorkflow.verifyValidationMessageVisible(PeraonalDetailsValidationMessages.UPDATED);

    //check
    [personalDetailsData.FirstName,personalDetailsData.MiddleName, personalDetailsData.LastName] = fullName.split(" ");
    await pdWorkflow.verifyPersonalDetails(personalDetailsData);

})


test("add_valid_personal_details_api", async({page, temporaryEmployee})=>{


 const employee = await temporaryEmployee();
 const employeeInfo = employee.employeeInfo;
 const employeeApiClient = new EmployeeApiClient(page.request);
 const buffer = await fs.readFile(`${FILEDIR}/first_testing.docx`);
 let PersonalDetails = await employeeApiClient.getPersonalDetails(employeeInfo.empNumber);


   const selected_nationality = "Australian";
   const matched_nationality = await employeeApiClient.getNationalityByName(selected_nationality);

   await employeeApiClient.putPersonalDetails(employeeInfo.empNumber,{firstName:PersonalDetails.firstName, lastName:PersonalDetails.lastName,employeeId:PersonalDetails.employeeId, drivingLicenseExpiredDate:"2029-03-21", nationalityId:matched_nationality.id} );

   await employeeApiClient.postPersonalDetailsAttachment(employeeInfo.empNumber,{name:"first_testing.docx",size:10447, type:"application/vnd.openxmlformats-officedocument.wordprocessingml.document", base64:buffer.toString('base64')});

   PersonalDetails = await employeeApiClient.getPersonalDetails(employeeInfo.empNumber);
   console.log("after update PersonalDetails:",PersonalDetails);
   let Attachments = await employeeApiClient.getPersonalDetailsAttachment(employeeInfo.empNumber);
   console.log("Attachments:",Attachments);

   //use mySQL to check
   const dbUsers0  = await get_hs_hr_employee(employeeInfo.empNumber);
   const dbUsers1 = await get_hs_hr_emp_attachment(employeeInfo.empNumber);
   console.log("employee:", dbUsers0);
   console.log("employee attachment:", dbUsers1);
   expect(dbUsers0).toHaveLength(1);
   expect(dbUsers1).toHaveLength(1);
    expect(dbUsers0[0].emp_dri_lice_exp_date).toBe(PersonalDetails.drivingLicenseExpiredDate);
   expect(dbUsers0[0].nation_code).toBe(PersonalDetails.nationality.id);
   expect(dbUsers1[0].eattach_filename).toBe(Attachments[0].filename);
   expect(dbUsers1[0].eattach_size).toBe(Attachments[0].size);

});



test("add_attachment", async({page, temporaryEmployee})=>{


     const employee = await temporaryEmployee();
      const employeeInfo = employee.employeeInfo;

        const indexPage = new IndexFormPage(page);
         const fullName = [employeeInfo.firstName, employeeInfo.middleName, employeeInfo.lastName].join(" ");
        await indexPage.gotoPersonalDetialsPage(fullName, employeeInfo.empNumber);

        const pdWorkflow = new PersonalDetailsWorkFlow(page);

        const files = ["first_testing.docx","testing2.docx"]
        let filenamelist = employeeUiData.jobAttachmentDetailData(files);

    await pdWorkflow.addAttachment();
    await pdWorkflow.browseAttachment();
    await pdWorkflow.selectAttachmentPath(`${FILEDIR}/${filenamelist[0]}`);
    await pdWorkflow.saveAttachment();
    await pdWorkflow.verifyValidationMessageVisible(AttachmentValidationMessages.SAVED);

    await pdWorkflow.addAttachment();
    await pdWorkflow.browseAttachment();
    await pdWorkflow.selectAttachmentPath(`${FILEDIR}/${filenamelist[1]}`);
    await pdWorkflow.saveAttachment();
    await pdWorkflow.verifyValidationMessageVisible(AttachmentValidationMessages.SAVED);

    //check
    await pdWorkflow.verifyAttachmentRecord(filenamelist);

})


test("personal_details_validation", async({page, temporaryEmployee})=>{

     const employee = await temporaryEmployee();
      const employeeInfo = employee.employeeInfo;
        const indexPage = new IndexFormPage(page);
          const fullName = [employeeInfo.firstName, employeeInfo.middleName, employeeInfo.lastName].join(" ");
        await indexPage.gotoPersonalDetialsPage(fullName, employeeInfo.empNumber);

        const pdWorkflow = new PersonalDetailsWorkFlow(page);
        const personalDetailsData = employeeUiData.personalDetailsUiData({});

        await pdWorkflow.setEmployeeFirstName(personalDetailsData.FirstName);
        await pdWorkflow.setEmployeeMiddleName(personalDetailsData.MiddleName);
        await pdWorkflow.setEmployeeLastName(personalDetailsData.LastName);
        await pdWorkflow.setEmployeeId(personalDetailsData.EmployeeId);
    await pdWorkflow.setDriverLicenseNumber(personalDetailsData.DriverLicenseNumber);
    await pdWorkflow.setLicenseNumberExpireDate(personalDetailsData.LicenseExpiryDate);
    await pdWorkflow.setNationality(personalDetailsData.Nationality);
    await pdWorkflow.setMaritalStatus(personalDetailsData.MaritalStatus);
    await pdWorkflow.setGender(personalDetailsData.Gender);

    await pdWorkflow.savePersonalDetials();
    await pdWorkflow.verifyFirstNameRequried(PeraonalDetailsValidationMessages.REAUIRED);
     await pdWorkflow.verifyLastNameRequried(PeraonalDetailsValidationMessages.REAUIRED);


})


test("attachment_validation", async({page, temporaryEmployee})=>{
        const employee = await temporaryEmployee();
        const employeeInfo = employee.employeeInfo;

        const indexPage = new IndexFormPage(page);
        const fullName = [employeeInfo.firstName, employeeInfo.middleName, employeeInfo.lastName].join(" ");
        await indexPage.gotoPersonalDetialsPage(fullName, employeeInfo.empNumber);
        const pdWorkflow = new PersonalDetailsWorkFlow(page);

        const filenamelist = ["", "invalid_file.js", "extra_large_file.pdf"];
        await pdWorkflow.addAttachment();
        //file required
        await pdWorkflow.browseAttachment();
        await pdWorkflow.selectAttachmentPath(`${FILEDIR}/${filenamelist[0]}`);
        await pdWorkflow.saveAttachment();
        await pdWorkflow.verifyAttachmentValidationMessageVisible(AttachmentValidationMessages.REAUIRED);

        //file invalid
        await pdWorkflow.browseAttachment();
        await pdWorkflow.selectAttachmentPath(`${FILEDIR}/${filenamelist[1]}`);
        await pdWorkflow.saveAttachment();
        await pdWorkflow.verifyAttachmentValidationMessageVisible(AttachmentValidationMessages.TYPE_ERROR);

         //file size exceed
        await pdWorkflow.browseAttachment();
        await pdWorkflow.selectAttachmentPath(`${FILEDIR}/${filenamelist[2]}`);
        await pdWorkflow.saveAttachment();
        await pdWorkflow.verifyAttachmentValidationMessageVisible(AttachmentValidationMessages.OVERSIZE);

})


