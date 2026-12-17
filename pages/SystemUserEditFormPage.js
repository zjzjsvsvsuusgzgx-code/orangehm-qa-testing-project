import {expect} from "@playwright/test";
import { logger } from "../workflow/logger";

export class ADMINUserEditFormPage{
    constructor(page){
        /** @param {import('@playwright/test').Page} page */

        this.page = page;
        //inputbox

       this.UserRoleGroup = this.page.locator(".oxd-form-row").locator(".oxd-input-group").filter({has:this.page.locator("label",{hasText:"User Role"})});
       this.EmployeeNameGroup = this.page.locator(".oxd-form-row").locator(".oxd-input-group").filter({has:this.page.locator("label",{hasText:"Employee Name"})});
       this.StatusGroup = this.page.locator(".oxd-form-row").locator(".oxd-input-group").filter({has:this.page.locator("label",{hasText:"Status"})});
       this.UserNameGroup = this.page.locator(".oxd-form-row").locator(".oxd-input-group").filter({has:this.page.locator("label",{hasText:"Username"})});
       this.ChangePassWordGroup = this.page.locator(".oxd-form-row").locator(".oxd-input-group").filter({has:this.page.locator("label",{hasText:"Change Password ?"})});

       this.PassWordGroup = this.page.locator(".oxd-form-row.user-password-row").locator(".oxd-input-group").filter({has:this.page.locator("label",{hasText:/^Password$/})});
       this.ConfirmPassWordGroup = this.page.locator(".oxd-form-row.user-password-row").locator(".oxd-input-group").filter({has:this.page.locator("label",{hasText:/^Confirm Password$/})});



       this.UserRoleSelection = this.UserRoleGroup.locator(".oxd-select-wrapper");
       this.EmployeeNameInputBox = this.EmployeeNameGroup.getByPlaceholder("Type for hints...");
       this.StatusSelection = this.StatusGroup.locator(".oxd-select-wrapper");
       this.UserNameInputBox = this.UserNameGroup.locator(".oxd-input");
       this.ChangePasswordCheckBox = this.ChangePassWordGroup.locator(".oxd-checkbox-wrapper").getByText("Yes");
       this.PasswordInputBox = this.PassWordGroup.locator(".oxd-input");
       this.ConfirmPasswordInputBox = this.ConfirmPassWordGroup.locator(".oxd-input");


         //button
        this.CancelButton = this.page.locator(".oxd-form").locator(".oxd-form-actions").getByText("Cancel",{exact:true});
        this.SaveButton   = this.page.locator(".oxd-form").locator(".oxd-form-actions").getByText("Save",{exact:true});



    }

    async isCurrentPage(){
        return await this.page.url().includes("saveSystemUser");
    }

    async waitADMINUserEditFormPageLoaded(username){
        await expect(this.EmployeeNameInputBox).toBeEditable();
        await expect(this.UserNameInputBox).toHaveValue(username);
    }



    async expectADMINUserEditFormPageisVisible(){
        await expect(this.UserRoleSelection).toBeVisible({timeout:10000});
        await expect(this.EmployeeNameInputBox).toBeVisible();
        await expect(this.StatusSelection).toBeVisible();
        await expect(this.UserNameInputBox     ).toBeVisible();

        await this.ChangePasswordCheckBox.click();
        await expect(this.ConfirmPasswordInputBox).toBeVisible();
        await expect(this.PasswordInputBox).toBeVisible();

        await expect(this.SaveButton).toBeVisible();
        await expect(this.CancelButton).toBeVisible();
    }




    async clickSaveButton(){
        await this.SaveButton.click();
    }

    async clickCancelButton(){
        await this.CancelButton.click();
    }


    async fillValidEmployeeName(fullname){
        //const employeeName = [firstname, middlename, lastname].filter(name=>name?.trim()).join(" ");
        //console.log("employeeName:", employeeName);

            const partialName = fullname.slice(0,5);
            await this.EmployeeNameInputBox.clear();
            await this.EmployeeNameInputBox.fill(partialName);
            //await expect(this.EmployeeNameInputBox).toBeVisible();
            await expect(this.EmployeeNameGroup.locator(".oxd-autocomplete-dropdown")).toBeVisible();
            await this.EmployeeNameGroup.locator(".oxd-autocomplete-dropdown").getByText(fullname,{exact:true}).click();

    }

    async fillInvalidEmployeeName(fullname){
        //const employeeName = [firstname, middlename, lastname].filter(name=>name?.trim()).join(" ");
        //console.log("employeeName:", employeeName);
        if(fullname?.trim()){
            const partialName = fullname.slice(0,5);
            expect(partialName.length).toBeGreaterThan(2);
            await this.EmployeeNameInputBox.clear();
            await this.EmployeeNameInputBox.fill(partialName);
            await expect(this.EmployeeNameGroup.locator(".oxd-autocomplete-dropdown")).toBeVisible();
            await this.EmployeeNameGroup.locator(".oxd-autocomplete-dropdown").getByText("No Records Found").click();
        }

    }

    async fillStatus(status = ""){
        if(status?.trim()){

                await this.StatusSelection.click();
                await expect(this.StatusSelection.locator(".oxd-select-dropdown").getByText(status,{exact:true})).toBeVisible();
                await this.StatusSelection.locator(".oxd-select-dropdown").getByText(status,{exact:true}).click();
                console.log("STATUS AFTER SAVE:", await this.StatusSelection.locator(".oxd-select-text-input").innerText());
        }
    }

     async fillUserRole(userrole=""){
        if(userrole?.trim()){
            await this.UserRoleSelection.click();
            await expect(this.UserRoleSelection.locator(".oxd-select-dropdown").getByText(userrole,{exact:true})).toBeVisible();
            await this.UserRoleSelection.locator(".oxd-select-dropdown").getByText(userrole,{exact:true}).click();
            console.log("USERROLE AFTER SAVE:", await this.UserRoleSelection.locator(".oxd-select-text-input").innerText());
        }
    }

    async fillUserName(username=""){
            await this.UserNameInputBox.clear();
            await this.UserNameInputBox.fill(username);

    }

    async clickChangePasswordCheckBox(){
        await this.ChangePasswordCheckBox.click();
    }


    async fillPassword(password=""){
        await this.PasswordInputBox.clear();
            await this.PasswordInputBox.fill(password);
    }

    async fillConfirmPassword(confirmpassword=""){
            await this.ConfirmPasswordInputBox.clear();
            await this.ConfirmPasswordInputBox.fill(confirmpassword);

    }



    async expectSuccessullyUpdateValidationVisible(msg){
        await expect(this.page.getByText(msg)).toBeVisible({timeout:10000});
        //await expect(this.page.getByText(msg)).toBeHidden();
    }


    async expectUserRoleValidationMessageVisible(msg){
        await expect(this.UserRoleGroup.getByText(msg)).toBeVisible({timeout:10000});
    }

    async expectEmployeeNameValidationMessageVisible(msg){
         await expect(this.EmployeeNameGroup.getByText(msg)).toBeVisible({timeout:10000});

    }

    async expectStatusValidationMessageVisible(msg){
         await expect(this.StatusGroup.getByText(msg)).toBeVisible({timeout:10000});

    }
    async expectUserNameValidationMessageVisible(msg){
         await expect(this.UserNameGroup.getByText(msg)).toBeVisible({timeout:10000});

    }
    async expectPasswordValidationMessageVisible(msg){
         await expect(this.PassWordGroup.getByText(msg)).toBeVisible({timeout:10000});

    }

    async expectConfirmPassWordValidationMessageVisible(msg){
         await expect(this.ConfirmPassWordGroup.getByText(msg)).toBeVisible({timeout:10000});
    }

    //password validation
    async expectPassWordInvalidInfoVisible(msg){
        await expect(this.PassWordGroup).getByText(msg).toBeVisible({timeout:10000});
    }



}