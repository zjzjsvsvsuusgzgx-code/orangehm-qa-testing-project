import { ADMINUserAddFormPage } from "../pages/SystemUserAddFormPage";
export const ValidationMessages = {REAUIRED:"Required", INVALID:"Invalid",  SAVED:"Successfully Saved"};
export const PassWordValidationMessages = {MISATCHED:"Passwords do not match",TOO_SHORT:"Should have at least 8 characters", UPPERCASE_LETTER:"Your password must contain minimum 1 upper-case letter", NUMBER:"Your password must contain minimum 1 number",
SPECIAL_CHARACTER:"Your password must contain minimum 1 special character"}

export class AdminUserAddWorkFlow{
    constructor(page){
        this.page = page;
        this.adminUserAddPage = new ADMINUserAddFormPage(page);
    }

    async waitPageLoaded(){
        await this.adminUserAddPage.waitADMINUserAddFormPageLoaded();
    }


    async setUserRole(userrole=""){
                await this.adminUserAddPage.fillUserRole(userrole);
    }

    async setValidEmployeeName(fullname=""){
                await this.adminUserAddPage.fillValidEmployeeName(fullname);
    }

    async setInvalidEmployeeName(fullname=""){
                await this.adminUserAddPage.fillInvalidEmployeeName(fullname);
    }

    async setStatus(status=""){
                await this.adminUserAddPage.fillStatus(status);
    }

    async setUserName(username=""){
                await this.adminUserAddPage.fillUserName(username);
    }

    async setPassword(password=""){
                await this.adminUserAddPage.fillPassword(password);
    }
    async setConfirmPassword(confirmpassword=""){
                await this.adminUserAddPage.fillConfirmPassword(confirmpassword);

    }

    async doSaveAddAdminUser(){
        await this.adminUserAddPage.clickSaveButton();

    }

    async undoSaveAddAdminUser(){
         await this.adminUserAddPage.clickCancelButton();

    }

    async verifyAddAdminUserSuccessully(msg){
        await this.adminUserAddPage.expectSuccessullySaveValidationVisible(msg);
    }

    async verifyUserRoleValidationMessage(msg){
        await this.adminUserAddPage.expectUserRoleValidationMessageVisible(msg);
    }

    async verifyEmployeeNameValidationMessage(msg){
        await this.adminUserAddPage.expectEmployeeNameValidationMessageVisible(msg);
    }

     async verifyEmployeeNameInvalid(msg){
          await this.adminUserAddPage.expectEmployeeNameValidationMessageVisible(msg);
    }


     async verifyStatusValidationMessage(msg){
            await this.adminUserAddPage.expectStatusValidationMessageVisible(msg);
     }

     async verifyUserNameValidationMessage(msg){
            await this.adminUserAddPage.expectStatusValidationMessageVisible(msg);

     }

      async verifyPasswordValidationMessage(msg){
        await this.adminUserAddPage.expectPasswordValidationMessageVisible(msg);
    }

    async verifyConfirmPasswordValidationMessage(msg){
        await this.adminUserAddPage.expectConfirmPassWordValidationMessageVisible(msg);
    }


    async verifyPassWordValidationMessage(msg){
        await this.adminUserAddPage.expectPasswordValidationMessageVisible(msg);
    }

}