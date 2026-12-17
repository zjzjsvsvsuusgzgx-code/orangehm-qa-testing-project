import {expect} from "@playwright/test";
import {logger} from "../workflow/logger";

export class ADMINUserAddFormPage {
 /** @param {import('@playwright/test').Page} page */
    constructor(page){
       this.page = page;
       this.UserRoleGroup = this.page.locator(".oxd-form-row").locator(".oxd-input-group").filter({has:this.page.locator("label",{hasText:"User Role"})});
       this.EmployeeNameGroup = this.page.locator(".oxd-form-row").locator(".oxd-input-group").filter({has:this.page.locator("label",{hasText:"Employee Name"})});
       this.StatusGroup = this.page.locator(".oxd-form-row").locator(".oxd-input-group").filter({has:this.page.locator("label",{hasText:"Status"})});
       this.UserNameGroup = this.page.locator(".oxd-form-row").locator(".oxd-input-group").filter({has:this.page.locator("label",{hasText:"Username"})});
       this.PassWordGroup = this.page.locator(".oxd-form-row").locator(".oxd-input-group").filter({has:this.page.locator("label",{hasText:/^Password$/})});
       this.ConfirmPassWordGroup = this.page.locator(".oxd-form-row").locator(".oxd-input-group").filter({has:this.page.locator("label",{hasText:/^Confirm Password$/})});

       this.UserRoleSelection = this.UserRoleGroup.locator(".oxd-select-wrapper");
       this.EmployeeNameInputBox = this.EmployeeNameGroup.getByPlaceholder("Type for hints...");
       this.StatusSelection = this.StatusGroup.locator(".oxd-select-wrapper");
       this.UserNameInputBox = this.UserNameGroup.locator(".oxd-input");


       this.PasswordInputBox =  this.PassWordGroup.locator(".oxd-input");
       this.ConfirmPasswordInputBox = this.ConfirmPassWordGroup.locator(".oxd-input");

       //action
       this.CancelButton = this.page.locator(".oxd-form-actions").getByText("Cancel");
       this.SaveButton = this.page.locator(".oxd-form-actions").getByText("Save");


    }


    async waitADMINUserAddFormPageLoaded(){
        await expect(this.page).toHaveURL(/admin\/saveSystemUser/);
        await expect(this.EmployeeNameInputBox).toBeEditable({timeout:10000});
        await expect(this.UserNameInputBox).toBeEditable({timeout:10000});
    }


    async isCurrentPage(){
        return this.page.url().includes("saveSystemUser");
    }

    async expectADMINUserAddFormPageisVisible(){
       await expect(this.UserRoleSelection    ).toBeVisible()  ;
       await expect(this.EmployeeNameInputBox ).toBeVisible()  ;
       await expect(this.StatusSelection      ).toBeVisible()  ;
       await expect(this.UserNameInputBox     ).toBeVisible()  ;
       await expect(this.PasswordInputBox       ).toBeVisible();
       await expect(this.ConfirmPasswordInputBox).toBeVisible();
       await expect(this.CancelButton).toBeVisible();
       await expect(this.SaveButton).toBeVisible();
    }


    async fillUserRole(userrole=""){
        if(userrole?.trim()){
            await this.UserRoleSelection.click();
            const sel = this.UserRoleSelection.locator(".oxd-select-dropdown").getByText(userrole);
            await expect(sel).toBeVisible();
            await sel.click();
        }
    }



    async fillValidEmployeeName(fullname=""){

        console.log("employename:", fullname);
        if(!fullname?.trim()){
            return;
        }
            await this.EmployeeNameInputBox.clear();
            await this.EmployeeNameInputBox.fill(fullname);
            const ename = this.EmployeeNameGroup.locator(".oxd-autocomplete-dropdown").getByText(fullname,{exact:true});
            await expect(ename).toBeVisible();
            await ename.click();
    }

    async fillInvalidEmployeeName(fullname){

         console.log("employename:", fullname);
            await this.EmployeeNameInputBox.clear();
            await this.EmployeeNameInputBox.fill(fullname);
           // await expect(this.EmployeeNameGroup.locator(".oxd-autocomplete-dropdown")).toBeVisible();
            //await expect(this.EmployeeNameGroup.locator(".oxd-autocomplete-dropdown", {hasText:"No Records Found"})).toBeVisible();
            const empname = this.EmployeeNameGroup.locator(".oxd-autocomplete-dropdown").getByText("No Records Found");
            await expect(empname).toBeVisible();
            await empname.click();

    }




    async fillStatus(status=""){
        if(status?.trim()){
            await this.StatusSelection.click();
            const sel = this.StatusSelection.locator(".oxd-select-dropdown").getByText(status);
            await expect(sel).toBeVisible();
            await sel.click();
        }
    }


    async fillUserName(username=""){
             await this.UserNameInputBox.clear();
            await this.UserNameInputBox.fill(username);
    }

    async fillPassword(password=""){
             await this.PasswordInputBox.clear();
            await this.PasswordInputBox.fill(password);
    }

    async fillConfirmPassword(confirmpassword=""){
            await this.ConfirmPasswordInputBox.clear();
            await this.ConfirmPasswordInputBox.fill(confirmpassword);
    }

    async clickCancelButton(){
        await this.CancelButton.click();
    }

    async clickSaveButton(){
        await this.SaveButton.click();
    }

    async expectSuccessullySaveValidationVisible(msg){
        await expect(this.page.getByText(msg)).toBeVisible();
        //await expect(this.page.getByText(msg)).toBeHidden();
    }


    async expectUserRoleValidationMessageVisible(msg){
        await expect(this.UserRoleGroup.getByText(msg)).toBeVisible();
    }

    async expectEmployeeNameValidationMessageVisible(msg){
         await expect(this.EmployeeNameGroup.getByText(msg)).toBeVisible();

    }

    async expectStatusValidationMessageVisible(msg){
         await expect(this.StatusGroup.getByText(msg)).toBeVisible();

    }
    async expectUserNameValidationMessageVisible(msg){
         await expect(this.UserNameGroup.getByText(msg)).toBeVisible();

    }
    async expectPasswordValidationMessageVisible(msg){
         await expect(this.PassWordGroup.getByText(msg)).toBeVisible();

    }

    async expectConfirmPassWordValidationMessageVisible(msg){
         await expect(this.ConfirmPassWordGroup.getByText(msg)).toBeVisible();
    }


    //password validation
    async expectPassWordInvalidInfoVisible(msg){
        await expect(this.PassWordGroup).getByText(msg).toBeVisible();
    }

}