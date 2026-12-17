import {expect} from "@playwright/test";
import { PIMAddEmployeeFormPage } from "../pages/EmployeeAddFormPage";

export const ValidationMessages = {REAUIRED:"Required", INVALID:"Invalid",  SAVED:"Successfully Saved", EMPLOYEEID_EXISTED:"Employee Id already exists", USERNAME_EXISTED:"Username already exists"};

export const PassWordValidationMessages = {REAUIRED:"Required",MISATCHED:"Passwords do not match",TOO_SHORT:"Should have at least 8 characters", UPPERCASE_LETTER:"Your password must contain minimum 1 upper-case letter", NUMBER:"Your password must contain minimum 1 number",
SPECIAL_CHARACTER:"Your password must contain minimum 1 special character"}


export class EmployeeAddWorkFlow{
    constructor(page){
        this.page = page;
        this.addPage = new PIMAddEmployeeFormPage(page);

    }

    async waitPageLoaded(){
         await this.addPage.waitLoaded();
    }



    async createEmployee(employee){
       
         await this.setEmployeeFullName(employee.firstname, employee.middlename, employee.lastname);
         await this.setEmployeeId(employee.id);
         if(employee.enablelogin){
         await this.setEnableLoginSystem();
         await this.setUserName(employee.username);
         await this.setStatus(employee.status);
         await this.setPassword(employee.password);
         await this.setConfirmPassword(employee.confirmpassword);
         }
         await this.saveEmployee();
    }

    async setFirstName(firstname){
         await this.addPage.fillEmployeeFirstName(firstname);
    }


    async setMiddleName(middlename){
        await this.addPage.fillEmployeeMiddleName(middlename);

    }

     async setLastName(lastname){
         await this.addPage.fillEmployeeLastName(lastname);
    }


    async setUserName(username){
         await this.addPage.fillUserName(username);
    }

    async setEmployeeId(id){
        await this.addPage.fillEmployeeId(id);
    }

    async setEnableLoginSystem(){
        await this.addPage.selectCreateLoginDetailsCheckBox();
    }

    async setStatus(status){
        await this.addPage.selectStatus(status);
    }

    async setPassword(password){
        await this.addPage.fillPassword(password);

    }

    async setConfirmPassword(confirmpassword){
        await this.addPage.fillConfirmPassword(confirmpassword);
    }

    async saveEmployee(){
         await this.addPage.clickSaveButton();
    }


    async verifyAddEmployeeFirstNameRquired(msg){

            await this.addPage.expectFirstNameRequiredMessageVisible(msg);

    }


    async verifyAddEmployeeLastNameRquired(msg){

            await this.addPage.expectLastNameRequiredMessageVisible(msg);


    }


    async verifyAddEmployeeUserNameRquired(msg){

            await this.addPage.expectUserNameRequiredMessageVisible(msg);
    }

    async verifyAddEmployeePasswordRquired(msg){
        await this.addPage.expectPasswordRequiredMessageVisible(msg);
    }

    async verifyAddEmployeeConfirmPasswordRquired(msg){
            await this.addPage.expectConfirmPasswordNotMatchedMessageVisible(msg);
    }


    async verifyEmployeeIdDuplicated(msg){
        await this.addPage.expectEmployeeIdExistsMessageVisible(msg);
    }

    async verifyUserNameDuplicated(msg){
        await this.addPage.expectUserNameExistsMessageVisible(msg);
    }

    async verifyConfirmPasswordMismathed(msg){
        await this.addPage.expectConfirmPasswordNotMatchedMessageVisible(msg);
    }

    async verifySaveEmployeeSuccessfully(msg){
        await this.addPage.expectSaveEmployeeSuccessfullyValidation(msg);

    }
}