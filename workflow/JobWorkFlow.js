import {expect,test} from "@playwright/test";
import { logger } from "./logger";
import { JobFormPage } from "../pages/JobFormPage";
import { flushCompileCache } from "node:module";
import { isAbsolute } from "node:path";

export const JobValidationMessages = {REAUIRED:"Required", INVALID:"Invalid",  UPDATED:"Successfully Updated", EMPLOYEEID_EXISTED:"Employee Id already exists"};

export const AttachmentValidationMessages = {REAUIRED:"Required",OVERSIZE:"Attachment Size Exceeded", TYPE_ERROR:"File type not allowed", SAVED:"Successfully Saved", DELETED:"Successfully Deleted", CONFIRM_DELETE:"Yes,Delete", CONFIRM_CANCEL_DELETE:"No,Cancel"};


export class JobWorkFlow{
    /** @param {import('@playwright/test').Page} page */
    constructor(page){
        this.jobPage = new JobFormPage(page);
    }


    async verifyAttachmentRecordsVisible(){
        await this.jobPage.expectAttachmentRecordsVisible();
    }


    async  verifyAttachmentValidationMessageVisible(msg){
        await this.jobPage.expectAttachmentValidationMessageVisible(msg);
    }


    async  verifyValidationMessageVisible(msg){
        await this.jobPage.expectValidationMessageVisible(msg);
    }


    async  verifyTerminationEmploymentMessageVisible(date){
        await this.jobPage.expectTerminationEmploymentMessageVisible(date);
        //await expect(this.page.getByText(`Terminated on: ${date}`)).toBeVisible({timeout:10000})

    }

    //Job Details Form
    async setJobJoinedDate(joindate=""){
        await this.jobPage.fillJobJoinedDate(joindate);

    }

    async setJobTitle(jobtitle=""){
          await this.jobPage.fillJobTitle(jobtitle);
    }

    async setJobCategory(jobcategory=""){
          await this.jobPage.fillJobCategory(jobcategory);
    }

    async setSubUnit(subunit=""){
          await this.jobPage.fillSubUnit(subunit);
    }

    async setJobLocation(joblocation=""){
          await this.jobPage.fillJobLocation(joblocation);
    }

    async setEmploymentStatus(status=""){
          await this.jobPage.fillEmploymentStatus(status);
    }


    async IncludeEmploymentContractDetails(){
        await this.jobPage.EmployContractDetailsRadio.click();
    }

    async KeepCurrentEmploymentContract(){
        if(this.jobPage.KeepCurrentButton.isChecked()){
            return;
        }
        await this.jobPage.KeepCurrentButton.click();
    }

    async DeleteCurrentEmploymentContract(){
         await this.jobPage.DeleteCurrentButton.click();
    }

    async ReplaceCurrentEmploymentContract(){
         await this.jobPage.ReplaceCurrentButton.click();
    }

    async setContractStartDate(startdate=""){
        //const set_start_date = startdate.trim().replace(/-+/g,"");
        await this.jobPage.fillContractStartDate(startdate);
    }

    async setContractEndDate(enddate=""){
        //const set_end_date = enddate.trim().replace(/-+/g,"");
        await this.jobPage.fillContractEndDate(enddate);
    }

    async BrowseContract(){
        await this.jobPage.ContractBrowseButton.click();
    }

    async setContractPath(filepath=""){
        const contractname = filepath.split("/");
        console.log("contractname:", contractname[contractname.length-1]);
        if(contractname[contractname.length-1]?.trim()){
        await this.jobPage.fillContractPath(filepath);
        }
    }

    async verifyContractValidationMessageVisible(msg){
        await this.jobPage.verifyContractValidationMessageVisible(msg);
    }

    async SaveJobDetails(){
        await this.jobPage.JobDetailsSaveButton.click();
    }


    async verifyJobDetails(jobData={}){
        if(jobData.joined_date?.trim()){
            await expect(this.jobPage.JoinedDateSelection.locator(".oxd-input")).toHaveValue(jobData.joined_date);
        }

        if(jobData.job_title?.trim()){
             await expect(this.jobPage.JobTitleSelection.locator(".oxd-select-text-input")).toHaveText(jobData.job_title);
        }

        if(jobData.job_sepc?.trim()){

        }

        if(jobData.job_category?.trim()){
             await expect(this.jobPage.JobCategorySelection.locator(".oxd-select-text-input")).toHaveText(jobData.job_category);
        }

        if(jobData.sub_unit?.trim()){
            await expect(this.jobPage.SubUnitSelection.locator(".oxd-select-text-input")).toHaveText(jobData.sub_unit);

        }
        if(jobData.location?.trim()){
              await expect(this.jobPage.LocationSelection.locator(".oxd-select-text-input")).toHaveText(jobData.location);
        }
        if(jobData.employment_status?.trim()){
             await expect(this.jobPage.EmploymentStatusSelection.locator(".oxd-select-text-input")).toHaveText(jobData.employment_status);
        }

    }


    async verifyContractDetails(contractData={}){
        if(contractData.start_date?.trim()){
            await expect(this.jobPage.ContractStartDateSelection.locator(".oxd-input")).toHaveValue(contractData.start_date);
        }
         if(contractData.end_date?.trim()){
             await expect(this.jobPage.ContractEndDateSelection.locator(".oxd-input")).toHaveValue(contractData.end_date);
        }
        if(contractData.filename?.trim()){
            const contract = this.jobPage.ContractPreview.getByTitle(contractData.filename, {exact:true});
            await expect(contract).toBeVisible();

        }

    }






    async TerminateEmployment(){
        await expect(this.jobPage.employee_termination_group).toBeVisible();
        await this.jobPage.TerminateEmploymentButton.click();
        await expect(this.jobPage.employee_termination_diag).toBeVisible();
    }



    async ActivateEmployment(){
        await expect(this.jobPage.employee_termination_group).toBeVisible();
        await this.jobPage.ActivateEmploymentButton.click();
        //await expect(this.jobPage.employee_termination_diag).toBeVisible();
    }


    async setTerminationDate(date=""){
        //const set_date = date.trim().replace(/-+/g,"");
        await this.jobPage.fillTerminationDate(date);
    }

    async setTerminationReason(reason=""){
       await this.jobPage.fillTerminationReason(reason);

    }

    async setNote(note=""){
        await this.jobPage.fillNote(note);
    }

    async verifyTerminationDateRequriedVisible(){
        await this.jobPage.expectTerminationDateRequriedVisible();
    }

    async verifyTerminationReasonRequriedVisible(){
        await this.jobPage.expectTerminationReasonRequriedVisible();

    }

    async CancelTerminationEmployment(){
        await this.jobPage.TerminationEmployeementCancelButton.click();
    }


     async SaveTerminationEmployment(){
        await this.jobPage.TerminationEmployeementSaveButton.click();

    }

    async CloseTerminatEmploymentDiag(){
      await this.jobPage.TerminationEmployeementDiagCloseButton.click();
      await this.jobPage.expectTerminatEmploymentDiagNotVisible();
    }


    async verifyEmployeeTermination(date){
        if(date?.trim()){
            await this.jobPage.expectTerminateDateVisible(date);
            await expect(this.jobPage.ActivateEmploymentButton).toBeVisible();
        }

    }

    async verifyEmployeeActivation(){
            //await this.jobPage.expectTerminateDateNotVisible(date);
            await expect(this.jobPage.TerminateEmploymentButton).toBeVisible({timeout:15000});
    }


//attachment form

    async AddAttachment(){
        await expect(this.jobPage.FileAddButton).toBeVisible({timeout:10000});
        await this.jobPage.FileAddButton.click();

    }

    async BrowseAttachment(){
        await expect(this.jobPage.FileBrowseButton).toBeVisible({timeout:10000});
        await this.jobPage.FileBrowseButton.click();

    }

    async setAttachmentPath(filepath=""){
        const filename = filepath.split("/");
        if(filename[filename.length-1] ?.trim()){
        await this.jobPage.fillFilePath(filepath);
        }
    }


    async SaveAttachment(){
        await this.jobPage.FileAddSaveButton.click();
    }


    async setComment(comment=""){
        await this.jobPage.fillComment(comment);
    }


    async CancelAttachmentSaving(){
        await this.jobPage.FileAddCancelButton.click();
    }

    /*FileTable*/

    async getFileRecord(filename=""){
        return await this.jobPage.getFileRecordRow(filename);
    }

    async selectFileRecord(filerow){
        await this.jobPage.selectFileRecordRow(filerow);
    }

    async DeleteSelectedFileRecords(){
        await this.jobPage.clickDeleteSelectedButton();
    }

    async ConfirmDeletion(msg){
        await this.jobPage.clickAreYouSureFrameButton(msg);
    }


    async EditFile(filename){
        const row = await this.getFileRecord(filename);
        await this.jobPage.clickFileEditButton(row);
    }


    async DeleteFile(filename){
        const row = await this.getFileRecord(filename);
        await this.jobPage.clickFileDeleteButton(row);
        await this.jobPage.clickAreYouSureFrameButton(AttachmentValidationMessages.CONFIRM_DELETE);
        await this.verifyValidationMessageVisible(AttachmentValidationMessages.DELETED);
    }


    async verifyFileAdded(filename){
        const row = this.jobPage.FileTable.locator(".oxd-table-row").filter({hasText:filename});
        await expect(row).toBeVisible();
        const text = await row.locator(".oxd-table-cell").nth(1).innerText();
        console.log(`file ${text} is added`);
    }

    async verifyFileDeleted(filename){
        const row = this.jobPage.FileTable.locator(".oxd-table-row").filter({hasText:filename});
        await expect(row).not.toBeVisible();
        console.log(`file ${filename} is deleted`);
    }

    async DownLoadFile(filename){
        const row = await this.getFileRecord(filename);
        await this.jobPage.clickFileDownLoadButton(row);
    }

    async verifyAttachmentRecord(filenamelist){
        if(Array.isArray(filenamelist)){
        for(let i = 0; i< filenamelist.length; i++){
            await this.verifyFileAdded(filenamelist[i]);
        }
        }
        else{
            await this.verifyFileAdded(filenamelist);
        }
    }





}