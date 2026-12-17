import {expect, test} from "@playwright/test";
import { logger } from "../workflow/logger";

export class PIMAddEmployeeFormPage{

    /** @param {import('@playwright/test').Page} page */

    constructor(page){
        this.page = page;
        //this.EmployeeFullNameGroup = this.page.locator(".oxd-input-group").filter({has:this.page.locator("label", {hasText:"Employee Full Name"})});
        this.EmployeeFullNameGroup = this.page.locator(".oxd-input-group").filter({hasText:"Employee Full Name"});
        this.FirstNameGroup = this.EmployeeFullNameGroup.locator(".oxd-input-group").filter({has:this.page.getByPlaceholder("First Name")});
        this.MiddleNameGroup = this.EmployeeFullNameGroup.locator(".oxd-input-group").filter({has:this.page.getByPlaceholder("Middle Name")});
        this.LastNameGroup = this.EmployeeFullNameGroup.locator(".oxd-input-group").filter({has:this.page.getByPlaceholder("Last Name")});
        this.UserNameGroup = this.page.locator(".oxd-input-group").filter({hasText:"Username"});
        this.EmployeeIdGroup = this.page.locator(".oxd-input-group").filter({hasText:"Employee Id"});
        this.PasswordGroup = this.page.locator(".oxd-input-group").filter({hasText:"Password"});
        this.ConfirmPasswordGroup = this.page.locator(".oxd-input-group").filter({hasText:"Confirm Password"});

        this.FirstNameInputBox =  this.page.getByPlaceholder("First Name");
        this.MiddleNameInputBox = this.page.getByPlaceholder("Middle Name");
        this.LastNameInputBox = this.page.getByPlaceholder("Last Name");
        this.EmployeeIdInputBox = this.page.locator(".oxd-input-group").filter({has:this.page.locator("label", {hasText:"Employee Id"})}).locator(".oxd-input");


        this.LoginInCheckBox  = this.page.locator(".oxd-form-row").filter({has:this.page.locator("p",{hasText:"Create Login Details"})}).locator(".oxd-switch-input");
        this.UserNameInputBox = this.page.locator(".oxd-input-group").filter({has:this.page.locator("label", {hasText:"Username"})}).locator(".oxd-input");
        this.StatusSelectionGroup = this.page.locator(".oxd-input-group").filter({has:this.page.locator("label", {hasText:"Status"})});
        this.EnabledStatusRadioButton = this.StatusSelectionGroup.locator(".--status-grouped-field").getByText("Enabled", {exact:true});
        this.DisabledStatusRadioButton = this.StatusSelectionGroup.locator(".--status-grouped-field").getByText("Disabled", {exact:true});
        this.PasswordInputBox = this.page.locator(".oxd-input-group").filter({has:this.page.locator("label", {hasText:/^Password$/})}).locator(".oxd-input");
        this.ConfirmPasswordInputBox = this.page.locator(".oxd-input-group").filter({has:this.page.locator("label", {hasText:/^Confirm Password$/})}).locator(".oxd-input");

        this.EmployeeImageGroup = this.page.locator(".oxd-input-group").filter({has:this.page.locator(".employee-image-wrapper")});
        this.EmployeeImageUploadButton = this.EmployeeImageGroup.locator(".oxd-icon-button");
        this.EmployeeImage = this.EmployeeImageGroup.locator(".employee-image-wrapper").locator(".employee-image");


        this.SaveButton = this.page.getByText("Save", {exact:true});
        this.CancelButton = this.page.getByText("Cancel", {exact:true});

    }


    async isCurrentPage(){
        return this.page.url().includes("addEmployee");
    }

    async waitLoaded(){
          await expect(this.page).toHaveURL(/pim\/addEmployee/, {timeout:5000});
          await expect (this.FirstNameInputBox  ).toBeEditable();
          await expect (this.MiddleNameInputBox).toBeEditable();
          await expect (this.LastNameInputBox).toBeEditable();
    }



    async clickSaveButton(){
        await this.SaveButton.click();
    }

    async clickCancelButton(){
        await this.CancelButton.click();
    }



    async fillEmployeeFirstName(firstname=""){
        await this.FirstNameInputBox.clear();
        await this.FirstNameInputBox.fill(firstname);
    }

    async fillEmployeeMiddleName(middlename=""){
         await this.MiddleNameInputBox.clear();
        await this.MiddleNameInputBox.fill(middlename);
    }

    async fillEmployeeLastName(lastname=""){
        await this.LastNameInputBox.clear();
        await this.LastNameInputBox.fill(lastname);
    }

    async fillEmployeeId(employeeid=""){
            await this.EmployeeIdInputBox.clear();
            await this.EmployeeIdInputBox.fill(employeeid);
    }



    async selectCreateLoginDetailsCheckBox(){
        await this.LoginInCheckBox.click();
    }

    async fillUserName(username=""){
        await this.UserNameInputBox.clear();
            await this.UserNameInputBox.fill(username);
    }


    async selectStatus(status="Enabled"){
            if(status == "Enabled"){
                await this.EnabledStatusRadioButton.click();
            }
            else if(status == "Disabled"){
                await this.DisabledStatusRadioButton.click();
            }
    }

    async fillPassword(password=""){
        await this.PasswordInputBox.clear();
        await this.PasswordInputBox.fill(password);

    }

    async fillConfirmPassword(confirmpassword=""){
         await this.ConfirmPasswordInputBox.clear();
        await this.ConfirmPasswordInputBox.fill(confirmpassword);
    }



    async expectFirstNameRequiredMessageVisible(msg){
          await expect((this.FirstNameGroup).getByText(msg, {exact:true})).toBeVisible();
    }

    async expectLastNameRequiredMessageVisible(msg){
         await expect((this.LastNameGroup).getByText(msg, {exact:true})).toBeVisible();

    }

    async expectUserNameRequiredMessageVisible(msg){
          await expect((this.UserNameGroup).getByText(msg, {exact:true})).toBeVisible();
    }

    async expectPasswordRequiredMessageVisible(msg){
         await expect((this.PasswordGroup).getByText(msg, {exact:true})).toBeVisible();

    }

    async expectConfirmPasswordNotMatchedMessageVisible(msg){
         await expect((this.ConfirmPasswordGroup).getByText(msg, {exact:true})).toBeVisible();
    }


    async expectEmployeeIdExistsMessageVisible(msg){
           await expect((this.EmployeeIdGroup).getByText(msg, {exact:true})).toBeVisible();
    }

    async expectUserNameExistsMessageVisible(msg){
            await expect((this.UserNameGroup).getByText(msg, {exact:true})).toBeVisible();
    }


    async expectSaveEmployeeSuccessfullyValidation(msg){
            await expect(this.page.getByText(msg,{exact:true})).toBeVisible();
    }

    async verifyPIMAddFormPageisLoaded(){
        await this.isCurrentPage();
        await expect(this.FirstNameGroup).toBeVisible();
        await expect(this.FirstNameInputBox         ).toBeVisible();
        await expect(this.MiddleNameInputBox).toBeVisible();
        await expect(this.LastNameInputBox).toBeVisible();
        await expect(this.EmployeeIdInputBox).toBeVisible();
        await expect(this.LoginInCheckBox).toBeVisible();
        await this.LoginInCheckBox.click();
        await expect(this.UserNameInputBox).toBeVisible();
        await expect(this.StatusSelectionGroup).toBeVisible();
        await expect(this.EnabledStatusRadioButton).toBeVisible();
        await expect(this.DisabledStatusRadioButton).toBeVisible();


        await expect(this.PasswordInputBox).toBeVisible();
        await expect(this.ConfirmPasswordInputBox).toBeVisible();
        await expect(this.SaveButton).toBeVisible();
        await expect(this.CancelButton).toBeVisible();


        await expect(this.EmployeeImageGroup).toBeVisible();
        await expect(this.EmployeeImageUploadButton).toBeVisible();
        await expect(this.EmployeeImage).toBeVisible();

    }
}