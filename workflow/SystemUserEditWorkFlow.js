import {expect} from "@playwright/test"
import { ADMINUserEditFormPage } from "../pages/SystemUserEditFormPage"


export const ValidationMessages = {REAUIRED:"Required", INVALID:"Invalid", UPDATED:"Successfully Updated", USERNAME_TOO_SHORT:"Should be at least 5 characters"};

export const PassWordValidationMessages = {MISATCHED:"Passwords do not match",TOO_SHORT:"Should have at least 8 characters", UPPERCASE_LETTER:"Your password must contain minimum 1 upper-case letter", NUMBER:"Your password must contain minimum 1 number",
SPECIAL_CHARACTER:"Your password must contain minimum 1 special character"}


export class AdminUserEditWorkFlow{
    constructor(page){
        this.page = page;
        this.adminUserEditPage = new ADMINUserEditFormPage(page);
    }

     async setUserRole(userrole=""){
                    await this.adminUserEditPage.fillUserRole(userrole);
        }

        async setValidEmployeeName(fullname=""){
                    await this.adminUserEditPage.fillValidEmployeeName(fullname);
        }

        async setInvalidEmployeeName(fullname=""){
                    await this.adminUserEditPage.fillInvalidEmployeeName(fullname);
        }

        async setStatus(status=""){
                    await this.adminUserEditPage.fillStatus(status);
        }

        async setUserName(username=""){
                    await this.adminUserEditPage.fillUserName(username);
        }

        async setPassword(password=""){
                    await this.adminUserEditPage.fillPassword(password);
        }
        async setConfirmPassword(confirmpassword=""){
                    await this.adminUserEditPage.fillConfirmPassword(confirmpassword);
        }

        async doUpdateAddAdminUser(){
            await this.adminUserEditPage.clickSaveButton();

        }

        async undoUpdateAddAdminUser(){
             await this.adminUserEditPage.clickCancelButton();

        }

        async verifyUpdateAdminUserSuccessully(msg){
            await this.adminUserEditPage.expectSuccessullyUpdateValidationVisible(msg);

        }

        async verifyUserRoleValidationMessage(msg){
            await this.adminUserEditPage.expectUserRoleValidationMessageVisible(msg);
        }

        async verifyEmployeeNameValidationMessage(msg){
            await this.adminUserEditPage.expectEmployeeNameValidationMessageVisible(msg);
        }

         async verifyEmployeeNameInvalid(msg){
              await this.adminUserEditPage.expectEmployeeNameValidationMessageVisible(msg);
        }


         async verifyStatusValidationMessage(msg){
                await this.adminUserEditPage.expectStatusValidationMessageVisible(msg);
         }

         async verifyUserNameValidationMessage(msg){
                await this.adminUserEditPage.expectUserNameValidationMessageVisible(msg);

         }

          async verifyPasswordValidationMessage(msg){
            await this.adminUserEditPage.expectPasswordValidationMessageVisible(msg);
        }

        async verifyConfirmPasswordValidationMessage(msg){
            await this.adminUserEditPage.expectConfirmPassWordValidationMessageVisible(msg);
        }


        async verifyPassWordValidationMessage(msg){
            await this.adminUserEditPage.expectPasswordValidationMessageVisible(msg);

        }

        async enableChangePassWord(){
            await this.adminUserEditPage.clickChangePasswordCheckBox();
        }

        async disableChangePassWord(){
            if(this.adminUserEditPage.ChangePasswordCheckBox.isChecked()){
                await this.adminUserEditPage.clickChangePasswordCheckBox();
            }
        }
}