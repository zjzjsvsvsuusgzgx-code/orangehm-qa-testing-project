import {expect} from "@playwright/test";
import {logger} from "../workflow/logger"
import path from "path";

export class PersonalDetailsFormPage {
     /** @param {import('@playwright/test').Page} page */
    constructor(page){
        this.page = page;
        //personal details
        this.PersonalDetailsGroup = this.page.locator(".orangehrm-edit-employee-content").filter({has:this.page.locator("h6", {hasText:"Personal Details"})});

        this.EmployeeFullNameGroup = this.PersonalDetailsGroup.locator(".oxd-input-group").filter({has:this.page.getByText("Employee Full Name")});
        this.FirstNameGroup =  this.EmployeeFullNameGroup.locator(".oxd-input-group").filter({has:this.page.getByPlaceholder("First Name")});
        this.MiddleNameGroup =  this.EmployeeFullNameGroup.locator(".oxd-input-group").filter({has:this.page.getByPlaceholder("Middle Name")});
        this.LastNameGroup =  this.EmployeeFullNameGroup.locator(".oxd-input-group").filter({has:this.page.getByPlaceholder("Last Name")});
        this.FirstNameInputBox = this.FirstNameGroup.getByPlaceholder("First Name");
        this.MiddleNameInputBox = this.MiddleNameGroup.getByPlaceholder("Middle Name");
        this.LastNameInputBox = this.LastNameGroup.getByPlaceholder("Last Name");

        this.EmployeeIdGroup = this.PersonalDetailsGroup.locator(".oxd-input-group").filter({has:this.page.locator("label", {hasText:"Employee Id"})});
        this.EmloyeeIdInputBox = this.EmployeeIdGroup.locator(".oxd-input");

        this.OtherIdGroup = this.PersonalDetailsGroup.locator(".oxd-input-group").filter({has:this.page.locator("label", {hasText:"Other Id"})});
        this.OtherIdInputBox = this.OtherIdGroup.locator(".oxd-input");

        this.DriverLicenseNumberGroup = this.PersonalDetailsGroup.locator(".oxd-input-group").filter({has:this.page.locator("label", {hasText:"Driver's License Number"})});
        this.DriverLicenseNumberInputBox = this.DriverLicenseNumberGroup.locator(".oxd-input");

        this.LicenseNumberExpireDateGroup = this.PersonalDetailsGroup.locator(".oxd-input-group").filter({has:this.page.locator("label", {hasText:"License Expiry Date"})});
        this.LicenseNumberExpireDateInput = this.LicenseNumberExpireDateGroup.locator(".oxd-date-wrapper").getByPlaceholder("yyyy-mm-dd");

        this.NationalityGroup = this.PersonalDetailsGroup.locator(".oxd-input-group").filter({has:this.page.locator("label", {hasText:"Nationality"})});
        this.NationalitySelection = this.NationalityGroup.locator(".oxd-select-wrapper");
        this.NationalitySelectionText = this.NationalitySelection.locator(".oxd-select-text-input");
        this.NationalityDropDownList = this.NationalitySelection.getByRole("listbox");

        this.MaritalStatusGroup = this.PersonalDetailsGroup.locator(".oxd-input-group").filter({has:this.page.locator("label", {hasText:"Marital Status"})});
        this.MaritalStatusSelection =  this.MaritalStatusGroup.locator(".oxd-select-wrapper");
        this.MaritalStatusSelectionText = this.MaritalStatusSelection.locator(".oxd-select-text-input");
        this.MaritalStatusDropList = this.MaritalStatusSelection.getByRole("listbox");

        this.DateOfBirthGroup = this.PersonalDetailsGroup.locator(".oxd-input-group").filter({has:this.page.locator("label", {hasText:"Date of Birth"})});
        this.DateOfBirthInput =  this.DateOfBirthGroup.locator(".oxd-date-wrapper").getByPlaceholder("yyyy-mm-dd");


        this.GenderGroup = this.PersonalDetailsGroup.locator(".oxd-input-group").filter({has:this.page.locator("label", {hasText:"Gender"})});
        this.FemaleButton = this.GenderGroup.locator(".oxd-radio-wrapper").filter({has:this.page.locator("label", {hasText:/^Female$/})});
        this.MaleButton = this.GenderGroup.locator(".oxd-radio-wrapper").filter({has:this.page.locator("label", {hasText:/^Male$/})});

        this.PersonalDetailsSaveButton = this.PersonalDetailsGroup.getByText("Save", {exact:true});

        //attachment
        this.AttachmentGroup = this.page.locator(".orangehrm-attachment").filter({has:this.page.locator("h6", {hasText:"Attachment"})});

        this.AttachmentTable = this.AttachmentGroup.locator(".oxd-table");
        this.AttachmentAddButton = this.AttachmentGroup.getByText("Add", {exact:true});

        this.SelectAttachmentGroup = this.AttachmentGroup.locator(".oxd-input-group").filter({has:this.page.locator("label", {hasText:"Select File"})});
        this.Attachmentinput = this.SelectAttachmentGroup.locator(".oxd-file-input");
        this.BrowseAttachmentButton =  this.SelectAttachmentGroup.locator(".oxd-file-div").locator(".oxd-file-button");
        this.AttachmentPathInfo = this.SelectAttachmentGroup.locator(".oxd-file-div").locator(".oxd-file-input-div");
        this.AttachmentUploadButton = this.SelectAttachmentGroup.locator(".oxd-file-div").locator(".oxd-icon.bi-upload");


        this.CommentGroup = this.AttachmentGroup.locator(".oxd-input-group").filter({has:this.page.locator("label", {hasText:"Comment"})});
        this.CommentInputTextBox = this.CommentGroup.getByPlaceholder("Type comment here");

        this.AttachmentSaveButton = this.AttachmentGroup.getByText("Save", {exact:true});
        this.AttachmentCancelButton = this.AttachmentGroup.getByText("Cancel", {exact:true});


        //left navi tab
        this.PersonalDetailsTab = this.page.locator(".orangehrm-edit-employee-navigation").getByText("Personal Details");
        this.ContactDetailsTab = this.page.locator(".orangehrm-edit-employee-navigation").getByText("Contact Details");
        this.EmergencyContactsTab = this.page.locator(".orangehrm-edit-employee-navigation").getByText("Emergency Contacts");
        this.JobTab = this.page.locator(".orangehrm-edit-employee-navigation").getByText("Job");
        this.ReportToTab = this.page.locator(".orangehrm-edit-employee-navigation").getByText("Report-To");

    }


    async isCurrentPage(){
        return this.page.url().includes("viewPersonalDetails");
    }


    async waitLoaded(employeename){
        let firstname, middlename,lastname;
         [firstname, middlename, lastname] = employeename.split(" ");
         await expect( this.FirstNameInputBox).toHaveValue(firstname);
         await expect(this.LastNameInputBox).toHaveValue(lastname);
    }

    //main page function
    async clickPersonalDetailsTab(){
        await this.PersonalDetailsTab.click();
    }

    async clickContactDetailsTab(){
        await this.ContactDetailsTab.click();
    }

    async clickEmergencyContactsTab(){
        await this.EmergencyContactsTab.click();

    }

    async clickJobTab(){
        await this.JobTab.click();

    }
    async clickReportToTab(){
        await this.ReportToTab.click();

    }


//personal details

    async fillEmployeeFirstName(firstname){

             await this.FirstNameInputBox.clear();
             await this.FirstNameInputBox.fill(firstname);

    }
     async fillEmployeeMiddleName(middlename)
    {

             await this.MiddleNameInputBox.clear();
             await this.MiddleNameInputBox.fill(middlename);
    }

     async fillEmployeeLastName(lastname)
{
            await this.LastNameInputBox.clear();
            await this.LastNameInputBox.fill(lastname);

    }

    async fillEmployeeId(id=""){

            await this.EmloyeeIdInputBox.clear();
            await this.EmloyeeIdInputBox.fill(id);

    }

    async fillOtherId(otherid=""){

            await this.OtherIdInputBox.clear();
            await this.OtherIdInputBox.fill(otherid);

    }

    async fillDriverLicenseNumber(driverlicno=""){

            await this.DriverLicenseNumberInputBox.clear();
            await this.DriverLicenseNumberInputBox.fill(driverlicno);

    }


    async fillNationality(nationality=""){
        if(nationality?.trim()){
            await this.NationalitySelection.click();
            await expect(this.NationalityDropDownList.getByText(nationality, {exact:true})).toBeVisible();
            await this.NationalityDropDownList.getByText(nationality, {exact:true}).click();
        }
    }


    async fillMaritalStatus(maritalstatus=""){
        if(maritalstatus?.trim()){
            await this.MaritalStatusSelection.click();
            await expect((this.MaritalStatusDropList).getByText(maritalstatus,{exact:true})).toBeVisible();
            await (this.MaritalStatusDropList).getByText(maritalstatus,{exact:true}).click();
        }
    }

    async fillLicenseNumberExpireDate(expiredate=""){
        if(expiredate?.trim()){
            await this.LicenseNumberExpireDateInput.clear();
            await this.LicenseNumberExpireDateInput.fill(expiredate);
        }
    }

    async fillDateOfBirth(birthdate=""){
        if(birthdate?.trim()){
            await this.DateOfBirthInput.clear();
            await this.DateOfBirthInput.fill(birthdate);
        }
    }



    async fillGender(gender=""){

        if(gender == "Female") {
            await this.FemaleButton.click();
        }
        else if(gender=="Male"){
            await this.MaleButton.click();
        }
    }



     async clickPersonalDetailsSaveButton(){
        await this.PersonalDetailsSaveButton.click();
    }


    async clickBrowseAttachmentButton(){

        await this.BrowseAttachmentButton.click();
    }


    async selectAttachmentPath(filepath){
        if(filepath?.trim()){
            await this.Attachmentinput.setInputFiles(filepath);
            //await expect(this.AttachmentPathInfo).toContainText(filename);
        }
    }


    async clickUploadAttachmentButton(){
        await this.AttachmentUploadButton.click();
    }


    async fillCommentText(comment){
        if(comment?.trim()){
            this.CommentInputTextBox.fill(comment);
        }
    }

    async clickAttachmentAddButton(){

        await this.AttachmentAddButton.click();
    }


    async clickAttachmentCancelSavingButton(){
        await this.AttachmentCancelButton.click();
    }

    async clickAttachmentSaveButton(){
        await this.AttachmentSaveButton.click();
    }


    async getAttachmentRecordRow(filename){
        if(filename?.trim()){
        const rows = this.page.locator(".oxd-table-row").filter({hasText:filename},{exact:true});
        if((await rows.count())==1){
            return rows;
        }
        }
    }

      async clickAttachmentRecordEditButton(row){
        const EditButton = await row.locator(".oxd-table-cell").locator(".oxd-icon-button").filter({has:this.page.locator(".oxd-icon.bi-pencil-fill")});
        await EditButton.click();
    }

    async clickAttachmentRecordDeleteButton(row){
        const AttachmentRecordDeleteButton = await row.locator(".oxd-table-cell").locator(".oxd-icon-button").filter({has:this.page.locator(".oxd-icon.bi-trash")});
        await AttachmentRecordDeleteButton.click();
    }

    async selectAttachmentRecordRow(row){
        const AttachmentRecordCheckBoxButton = await row.locator(".oxd-table-cell").locator(".oxd-checkbox-input");
        await AttachmentRecordCheckBoxButton.click();
    }

    async unselectEmployeeRecordRow(row){
        const AttachmentRecordCheckBoxButton = await row.locator(".oxd-table-cell").locator(".oxd-checkbox-input");
        const isChecked = await AttachmentRecordCheckBoxButton.isChecked();
        if(isChecked)
            await AttachmentRecordCheckBoxButton.click();
    }

    async selectAllEmployeeRecord(){
        await expect(this.page.locator(".oxd-table-header").locator(".oxd-table-row").locator(".oxd-checkbox-input")).toBeVisible();
        this.page.locator(".oxd-table-header").locator(".oxd-table-row").locator(".oxd-checkbox-input").click();
    }

    async unselectAllEmployeeRecord(){
        const unselect = this.page.locator(".oxd-table-header").locator(".oxd-table-row").locator(".oxd-checkbox-input");
        const isChecked = await unselect.isChecked();
        if(isChecked)
            await unselect.click();
    }

    async clickAreYouSureButton(msg){
        await expect(this.page.getByText(msg,{exact:true})).toBeVisible();
        await this.page.getByText(msg,{exact:true}).click();
    }


    async expectFirstnameRquiredMessageVisible(msg){
         await expect(this.FirstNameGroup.getByText(msg)).toBeVisible();
    }

    async expectLastnameRquiredMessageVisible(msg){
        await expect(this.LastNameGroup.getByText(msg)).toBeVisible();
    }

    async expectAttachmentVailationMessageVisible(msg){
        const target = this.SelectAttachmentGroup.locator("span");
        await expect(target.getByText(msg)).toBeVisible();
    }

    async expectEmployeeIdExistMessageVisible(msg){
          await expect(this.EmployeeIdGroup.getByText(msg)).toBeVisible();
    }


    //  Attachment deleted/Attachment uploaded/PersoanlDetailsSuccesfullyUpdated
     async expectValidationMessageVisible(msg){
         await expect(this.page.locator(".oxd-toast-container")).toContainText(msg);
    }


    async expectAttachmentFormVisible(){
        await expect(this.page.locator(".orangehrm-container").locator(".oxd-table-header")).toBeVisible();
    }


    async verifyPersonalDetailsFormPageIsLoaded(employeename){
            await this.isCurrentPage();
            await this.waitLoaded(employeename);
            await expect(this.PersonalDetailsGroup               ).toBeVisible();
            await expect(this.EmployeeFullNameGroup).toBeVisible();
            await expect(this.FirstNameGroup                     ).toBeVisible();
            await expect(this.MiddleNameGroup                    ).toBeVisible();
            await expect(this.LastNameGroup                      ).toBeVisible();
            await expect(this.FirstNameInputBox                  ).toBeVisible();
            await expect(this.MiddleNameInputBox                 ).toBeVisible();
            await expect(this.LastNameInputBox                   ).toBeVisible();
            await expect(this.EmployeeIdGroup                    ).toBeVisible();
            await expect(this.EmloyeeIdInputBox                  ).toBeVisible();
            await expect(this.OtherIdGroup                       ).toBeVisible();
            await expect(this.OtherIdInputBox                    ).toBeVisible();
            await expect(this.DriverLicenseNumberGroup           ).toBeVisible();
            await expect(this.DriverLicenseNumberInputBox        ).toBeVisible();
            await expect(this.LicenseNumberExpireDateGroup       ).toBeVisible();
            await expect(this.LicenseNumberExpireDateInput       ).toBeVisible();
            await expect(this.NationalityGroup                   ).toBeVisible();
            await expect(this.NationalitySelection               ).toBeVisible();
            await this.NationalitySelection.click();
            await expect(this.NationalityDropDownList            ).toBeVisible();
            await this.NationalitySelection.click();
            await expect(this.MaritalStatusGroup                 ).toBeVisible();
            await expect(this.MaritalStatusSelection             ).toBeVisible();
            await this.MaritalStatusSelection.click();
            await expect(this.MaritalStatusDropList              ).toBeVisible();
            await this.MaritalStatusSelection.click();
            await expect(this.DateOfBirthGroup                   ).toBeVisible();
            await expect(this.DateOfBirthInput                   ).toBeVisible();
            await expect(this.GenderGroup                        ).toBeVisible();
            await expect(this.FemaleButton                       ).toBeVisible();
            await expect(this.MaleButton                         ).toBeVisible();
            await expect(this.SaveButton                         ).toBeVisible();

            await expect(this.AttachmentAddButton                ).toBeVisible();
            await this.AttachmentAddButton.click();
            await expect(this.SelectAttachmentGroup                    ).toBeVisible();
            await expect(this.BrowseAttachmentButton             ).toBeVisible();
            await expect(this.AttachmentPathInfo                       ).toBeVisible();
            await expect(this.AttachmentUploadButton                   ).toBeVisible();
            await expect(this.CommentGroup                       ).toBeVisible();
            await expect(this.CommentInputTextBox                ).toBeVisible();
            await expect(this.AttachmentSaveButton               ).toBeVisible();
            await expect(this.AttachmentCancelButton             ).toBeVisible();

 }
}