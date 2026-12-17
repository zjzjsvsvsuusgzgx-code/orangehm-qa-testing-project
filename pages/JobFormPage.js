import {expect} from "@playwright/test";


export class JobFormPage{
    /** @param {import('@playwright/test').Page} page */
    constructor(page){
        this.page = page;
        //job details
        this.job_details_group = this.page.locator(".orangehrm-horizontal-padding").filter({hasText:"Job Details"});
        this.JoinedDateSelection = this.job_details_group.locator(".oxd-input-group").filter({hasText:"Joined Date"}).locator(".oxd-date-wrapper");

        this.JobTitleSelection = this.job_details_group.locator(".oxd-input-group").filter({hasText:"Job Title"}).locator(".oxd-select-wrapper");

        this.JobSpecification = this.job_details_group.locator(".oxd-input-group").filter({hasText:"Job Specification"}).locator(".oxd-text");
        this.JobCategorySelection = this.job_details_group.locator(".oxd-input-group").filter({hasText:"Job Category"}).locator(".oxd-select-wrapper");
        this.SubUnitSelection = this.job_details_group.locator(".oxd-input-group").filter({hasText:"Sub Unit"}).locator(".oxd-select-wrapper");
        this.LocationSelection = this.job_details_group.locator(".oxd-input-group").filter({hasText:"Location"}).locator(".oxd-select-wrapper");
        this.EmploymentStatusSelection = this.job_details_group.locator(".oxd-input-group").filter({hasText:"Employment Status"}).locator(".oxd-select-wrapper");
        this.EmployContractDetailsRadio = this.job_details_group.locator(".oxd-form-row").filter({hasText:"Include Employment Contract Details"}).locator("span");
        this.ContractStartDateSelection = this.job_details_group.locator(".oxd-form-row").locator(".oxd-input-group").filter({hasText:"Contract Start Date"}).locator(".oxd-date-wrapper");
        this.ContractEndDateSelection = this.job_details_group.locator(".oxd-form-row").locator(".oxd-input-group").filter({hasText:"Contract End Date"}).locator(".oxd-date-wrapper");
        this.ContractBrowseButton = this.job_details_group.locator(".oxd-form-row").locator(".oxd-input-group").filter({hasText:"Contract Details"}).locator(".oxd-file-button");
        this.ContractPathInput = this.job_details_group.locator(".oxd-form-row").locator(".oxd-input-group").filter({hasText:"Contract Details"}).locator(".oxd-file-input");
        this.ContractPathInputDisplay = this.job_details_group.locator(".oxd-form-row").locator(".oxd-input-group").filter({hasText:"Contract Details"}).locator(".oxd-file-input-div");
        this.KeepCurrentButton = this.job_details_group.locator(".oxd-form-row").locator(".oxd-input-group").filter({hasText:"Contract Details"}).getByText("Keep Current", {exact:true});
        this.DeleteCurrentButton = this.job_details_group.locator(".oxd-form-row").locator(".oxd-input-group").filter({hasText:"Contract Details"}).getByText("Delete Current", {exact:true});
        this.ReplaceCurrentButton = this.job_details_group.locator(".oxd-form-row").locator(".oxd-input-group").filter({hasText:"Contract Details"}).getByText("Replace Current", {exact:true});

        this.ContractPreview = this.job_details_group.locator(".oxd-form-row").locator(".oxd-input-group").filter({hasText:"Contract Details"}).locator(".orangehrm-file-preview");

        this.JobDetailsSaveButton = this.job_details_group.locator(".oxd-form-actions").getByText("Save", {exact:true});


        // employee terminiation
        this.employee_termination_group = this.page.locator(".orangehrm-horizontal-padding").filter({hasText:"Employee Termination / Activiation"});

        this.TerminationLabel = this.employee_termination_group.locator("p");
        this.TerminateEmploymentButton =  this.employee_termination_group.getByTitle("Terminate Employment");
        this.ActivateEmploymentButton =  this.employee_termination_group.getByTitle("Activate Employment");

        this.employee_termination_diag = this.page.getByRole("dialog");
        this.TerminationEmployeementDiagCloseButton = this.employee_termination_diag.locator(".oxd-dialog-close-button");
        this.TerminateDateSelection = this.employee_termination_diag.locator(".oxd-input-group").filter({hasText:"Termination Date"}).locator(".oxd-date-wrapper");
        this.TerminationReasonSelection = this.employee_termination_diag.locator(".oxd-input-group").filter({hasText:"Termination Reason"}).locator(".oxd-select-wrapper");
        this.TerminationNoteInputText = this.employee_termination_diag.locator(".oxd-input-group").filter({hasText:"Note"}).getByPlaceholder("Type here");
        this.TerminationEmployeementSaveButton = this.employee_termination_diag.locator(".oxd-form-actions").getByText("Save");
        this.TerminationEmployeementCancelButton = this.employee_termination_diag.locator(".oxd-form-actions").getByText("Cancel");


        //attachments
        this.FileAddButton =this.page.locator(".orangehrm-attachment").getByText("Add", {exact:true});
        this.selectfile_group = this.page.locator(".orangehrm-attachment").locator(".oxd-input-group").filter({hasText:"Select File"});
        this.FileBrowseButton =  this.selectfile_group.getByText("Browse");
        this.FilePathInput = this.selectfile_group.locator(".oxd-file-input");
        this.FilePathInputDisplay = this.selectfile_group.locator(".oxd-file-input-div");
        this.FileCommentInputText = this.page.locator(".orangehrm-attachment").locator(".oxd-input-group").filter({hasText:"Comment"}).getByPlaceholder("Type comment here", {exact:true});
        this.FileAddSaveButton = this.page.locator(".orangehrm-attachment").locator(".oxd-form-actions").getByText("Save",{exact:true});
        this.FileAddCancelButton = this.page.locator(".orangehrm-attachment").locator(".oxd-form-actions").getByText("Cancel",{exact:true});

        this.FileTable = this.page.locator(".orangehrm-attachment").locator(".oxd-table");


    }


    async isCurrentPage(){
       return this.page.url().includes("viewJobDetails");
    }

    async waitLoaded(){
         await expect(this.page).toHaveURL(/pim\/viewJobDetails/, {timeout:15000});
         await expect( this.JoinedDateSelection.locator(".oxd-input")).toBeVisible();
         await expect (this.JobTitleSelection).toBeVisible();
         await expect(this.JobDetailsSaveButton).toBeVisible();
         await this.expectAttachmentRecordsVisible();
    }

    async expectAttachmentRecordsVisible(){
        await expect(this.page.locator(".oxd-table-header")).toBeVisible();
    }

    async expectJobDetailsSuccessfullyUpdatedMessageVisible(msg){
        await expect(this.page.getByText(msg)).toBeVisible();
    }


    async expectFileSuccessfullySavedMessageVisible(msg){
        await expect(this.page.getByText(msg)).toBeVisible();
    }

    async expectFileSuccessfullyDeletedMessageVisible(msg){
        await expect(this.page.getByText(msg)).toBeVisible();
    }

    async expectTerminationEmploymentMessageVisible(msg){
        await expect(this.page.getByText(msg)).toBeVisible();
    }

//Job Details Form
    async fillJobJoinedDate(joindate=""){
        const JoinedDate = await this.JoinedDateSelection.locator(".oxd-input").inputValue();
        if(joindate?.trim() && JoinedDate != joindate){
      //  console.log("JoinedDate:", JoinedDate);
      //  console.log("joindate:", joindate);
        await this.JoinedDateSelection.locator(".oxd-input").clear();
        await this.JoinedDateSelection.locator(".oxd-input").fill(joindate);
        }
    }

    async fillJobTitle(jobtitle=""){
        const JobTitle = await this.JobTitleSelection.locator(".oxd-select-text-input").innerText();
        if(jobtitle ?.trim() && JobTitle != jobtitle){
          //   console.log("JobTitle:", JobTitle);
          //   console.log("jobtitle:", jobtitle);
        await this.JobTitleSelection.click();
        await expect(this.JobTitleSelection.getByText(jobtitle,{exact:true})).toBeVisible();
        await this.JobTitleSelection.getByText(jobtitle,{exact:true}).click();
        }
    }

    async fillJobCategory(jobcategory=""){
         const JobCategory = await this.JobCategorySelection.locator(".oxd-select-text-input").innerText();
        if(jobcategory ?.trim() && JobCategory != jobcategory){
          //   console.log("JobCategory:", JobCategory);
          //   console.log("jobcategory:", jobcategory);
            await this.JobCategorySelection.click();
            await expect(this.JobCategorySelection.getByText(jobcategory,{exact:true})).toBeVisible();
            await this.JobCategorySelection.getByText(jobcategory,{exact:true}).click();
        }
    }

    async fillSubUnit(subunit=""){
        const SubUnit = await this.SubUnitSelection.locator(".oxd-select-text-input").innerText();
    if(subunit ?.trim() && subunit != SubUnit){
         //console.log("subunit:", subunit);
         //    console.log("SubUnit:", SubUnit);
        await this.SubUnitSelection.click();
        await expect(this.SubUnitSelection.getByText(subunit,{exact:true})).toBeVisible();
        await this.SubUnitSelection.getByText(subunit,{exact:true}).click();
    }
    }

    async fillJobLocation(joblocation=""){
        const Location = await this.LocationSelection.locator(".oxd-select-text-input").innerText();
       // console.log("joblocation:", joblocation);
       // console.log("Location:", Location);
        if(joblocation ?.trim() && joblocation != Location){
            await this.LocationSelection.click();
            await expect(this.LocationSelection.getByText(joblocation,{exact:true})).toBeVisible();
            await this.LocationSelection.getByText(joblocation,{exact:true}).click();
        }
    }

    async fillEmploymentStatus(status=""){

        const EmployeeStatus = await this.EmploymentStatusSelection.locator(".oxd-select-text-input").innerText();
       // console.log("status:", status);
       // console.log("EmployeeStatus:", EmployeeStatus);
        if(status?.trim() && EmployeeStatus != status){
            await this.EmploymentStatusSelection.click();
            await expect(this.EmploymentStatusSelection).getByText(status,{exact:true}).toBeVisible();
            await this.EmploymentStatusSelection.getByText(status,{exact:true}).click();
        }

    }


    async clickIncludeEmploymentContractDetailsButton(){
        await this.EmployContractDetailsRadio.click();
    }

    async clickKeepCurrentButton(){
        await this.KeepCurrentButton.click();

    }

    async clickDeleteCurrentButton(){
         await this.DeleteCurrentButton.click();

    }

    async clickReplaceCurrentButton(){
         await this.ReplaceCurrentButton.click();

    }

    async fillContractStartDate(startdate=""){
        const ContractStartDate = await this.ContractStartDateSelection.locator(".oxd-input").inputValue();
       // console.log("startdate:", startdate);
       // console.log("ContractStartDate:", ContractStartDate);
        if(startdate ?.trim() && startdate != ContractStartDate){
        await this.ContractStartDateSelection.locator(".oxd-input").clear();
        await this.ContractStartDateSelection.locator(".oxd-input").fill(startdate);
        }

    }

    async fillContractEndDate(enddate=""){
        const ContractEndDate = await this.ContractEndDateSelection.locator(".oxd-input").inputValue();
        //console.log("enddate:", enddate);
        //console.log("ContractEndDate:", ContractEndDate);
        if(enddate ?.trim() && enddate != ContractEndDate){
        await this.ContractEndDateSelection.locator(".oxd-input").clear();
        await this.ContractEndDateSelection.locator(".oxd-input").fill(enddate);
        }
    }

    async clickBrowseContractsButton(){
        await this.ContractBrowseButton.click();

    }

    async fillContractPath(filepath=""){
        await this.ContractPathInput.setInputFiles(filepath);
    }



    async verifyContractValidationMessageVisible(msg){
        await expect(this.job_details_group.locator(".oxd-form-row").locator(".oxd-input-group").filter({hasText:"Contract Details"}).getByText(msg, {exact:true})).toBeVisible();

    }


    async expectValidationMessageVisible(msg){

         await expect(this.page.locator(".oxd-toast-container")).toContainText(msg);
    }



    async clickJobDetailsSaveButton(){
        await this.JobDetailsSaveButton.click();
    }

    //terminate employment form
    async clickTerminateEmploymentButton(){
        await this.TerminateEmploymentButton.click();
    }

    async clickActivateEmploymentButton(){
        await this.ActivateEmploymentButton.click();
    }


    async fillTerminationDate(date=""){

        const TerminationDate = await this.TerminateDateSelection.locator(".oxd-input").inputValue();
      //  console.log("TerminationDate:", TerminationDate);
      //  console.log("date:", date);
        if(date?.trim()  && date != TerminationDate){
        await this.TerminateDateSelection.locator(".oxd-input").clear();
        await this.TerminateDateSelection.locator(".oxd-input").fill(date);
        }
    }

    async fillTerminationReason(reason=""){
        const TerminationReason = await this.TerminationReasonSelection.locator(".oxd-select-text-input").innerText();
       // console.log("TerminationReason:", TerminationReason);
      //  console.log("reason:", reason);
        if(TerminationReason != reason && reason ?. trim()){
        await this.TerminationReasonSelection.click();
        await expect((this.TerminationReasonSelection).getByText(reason, {exact:true})).toBeVisible();
        await this.TerminationReasonSelection.getByText(reason,{exact:true}).click();
        }

    }


    async fillNote(note=""){
        await this.TerminationNoteInputText.fill(note);

    }



    async expectTerminationDateRequriedVisible(msg){
        await expect((this.employee_termination_diag.locator(".oxd-input-group").filter({hasText:"Termination Date"})).getByText(msg,{exact:true})).toBeVisible();

    }

    async expectTerminationReasonRequriedVisible(msg){
        await expect((this.employee_termination_diag.locator(".oxd-input-group").filter({hasText:"Termination Reason"})).getByText(msg,{exact:true})).toBeVisible();

    }

    async clickTerminationEmploymentCancelButton(){
        await this.TerminationEmployeementCancelButton.click();
    }

     async clickTerminationEmploymentSaveButton(){
        await this.TerminationEmployeementSaveButton.click();

    }

    async clickTerminatEmploymentDiagCloseButton(){
      await this.TerminationEmployeementDiagCloseButton.click();
    }

    async expectTerminatEmploymentDiagNotVisible(){
        const isHidden = await this.employee_termination_diag.isHidden();
        expect(isHidden).toBe(true);

    }


     async expectTerminateDateVisible(date){
        await expect (this.TerminationLabel).toHaveText(`Terminated on: ${date}`, {timeout:15000});
     }

     async expectTerminateDateNotVisible(date){
        await expect (this.TerminationLabel).not.toHaveText(`Terminated on: ${date}`);
     }

//attachment form

    async clickAddFileButton(){
        await this.FileAddButton.click();

    }

    async clickBrowseFileButton(){
        await this.FileBrowseButton.click();

    }

    async fillFilePath(filepath=""){

        const filename = filepath.split("/");
        await this.FilePathInput.setInputFiles(filepath);
        await expect(this.FilePathInputDisplay).toContainText(filename[filename.length-1]);

    }

    async expectAttachmentValidationMessageVisible(msg){
         await expect(this.selectfile_group.getByText(msg, {exact:true})).toBeVisible();
    }


    async clickFileSaveButton(){
        await this.FileAddSaveButton.click();
    }

    async fillComment(comment=""){
        await this.FileCommentInputText.fill(comment);

    }


    async clickFileCancelButton(){
        await this.FileAddCancelButton.click();
    }


    async getFileRecordRow(filename=""){
        const row = this.page.locator(".oxd-table-body").locator(".oxd-table-card").locator(".oxd-table-row").filter({hasText:filename});
        if(await row.count() ==1){
            return row;
        }
        else {
            throw Error("file not exist");
        }
    }

    async selectFileRecordRow(row){
        await row.locator(".oxd-check-input").click();
    }

     async unselectFileRecordRow(row){
        const isChecked = await row.locator(".oxd-check-input").isChecked();
        if(isChecked){
             await row.locator(".oxd-check-input").click();
        }
    }

    async selectAllFileRecordsRow(){
        const selectAll = this.FileTable.locator(".oxd-table-header").locator(".oxd-checkbox-input");
        await selectAll.click();
    }

    async unselectAllFileRecordsRow(){
        const selectAll = this.FileTable.locator(".oxd-table-header").locator(".oxd-checkbox-input");
        if(await selectAll.isChecked()){
            selectAll.click();
        }
    }

    async clickDeleteSelectedButton(){
        await this.page.locator(".orangehrm-horizontal-padding").getByText("Delete Selected").click();

    }

    async clickAreYouSureFrameButton(msg){
        // No, Cancel
        // Yes, Delete
        await this.page.locator(".oxd-sheet").getByText(msg).click();
    }


    async clickFileEditButton(row){
         await row.locator(".oxd-table-cell-actions").locator(".oxd-icon.bi-pencil-fill").click();
    }

    async clickFileDeleteButton(row){
        await row.locator(".oxd-table-cell-actions").locator(".oxd-icon.bi-trash").click();
    }

    async clickFileDownLoadButton(row){
          await row.locator(".oxd-table-cell-actions").locator(".oxd-icon.bi-download").click();

    }


}