import { expect } from "@playwright/test";
import { ADMINUserHomeFormPage } from "../pages/SystemUserHomeFormPage";
import { ADMINUserAddFormPage } from "../pages/SystemUserAddFormPage";
import { ADMINUserEditFormPage } from "../pages/SystemUserEditFormPage";
import { IndexFormPage } from "../pages/IndexFormPage";


export const ValidationMessages = {REAUIRED:"Required", INVALID:"Invalid",  SAVED:"Successfully Saved", DELETE_FAILED:"Cannot be deleted", NOFOUND:"No Records Found", DELETED_SUCCESSFULLY:"Successfully Deleted"};

export class AdminUserWorkFlow{
    constructor(page){
        this.page = page;
        this.adminUserAddPage = new ADMINUserAddFormPage(page);
        this.adminUserEditPage = new ADMINUserEditFormPage(page);
        this.adminUserHomePage = new ADMINUserHomeFormPage(page);
        this.indexFormPage = new IndexFormPage(page);
    }

    async openADMINUserHomePage(){
        if(await this.adminUserHomePage.isCurrentPage()){
            return;
        }
        else{
            await this.indexFormPage.switchAdmin();
            await this.adminUserHomePage.waitADMINUserHomeFormPageLoaded();
        }
    }

    async openADMINUserAddFormPage(){
        if (await this.adminUserAddPage.isCurrentPage())
            {return;
        }
        else {
            await this.openADMINUserHomePage();
            await this.adminUserHomePage.clickAddButton();
            await this.adminUserAddPage.waitADMINUserAddFormPageLoaded();
        }
    }

    async waitPageLoaded(){
        await this.adminUserHomePage.waitADMINUserHomeFormPageLoaded();
    }

    async setPartialEmployeeName(partialname){
        console.log("setPartialEmployeeName:", partialname);
        await this.adminUserHomePage.fillPartialEmployeeName(partialname);
    }

    async appendPartialEmployeeName(partialname){
        console.log("appendPartialEmployeeName:", partialname);
        await this.adminUserHomePage.EmployeeNameInputBox.pressSequentially(partialname, {delay:50});
    }



    async clearPartialEmployeeName(){
            await this.adminUserHomePage.EmployeeNameInputBox.clear();
    }



    async selectPartialEmployeeNameMatched(partialname, fullname){

            console.log("selectEmployeeNameMatched_error:", partialname,fullname);
            return await this.adminUserHomePage.expectEmployeeNameMatched(partialname,fullname);

    }

    async selectFullEmployeeNameMatched(fullname){

            console.log("selectFullEmployeeNameMatched:",fullname);
            return await this.adminUserHomePage.expectFullEmployeeNameMatched(fullname);

    }


    async selectEmployeeNameNoFound(){
        await this.adminUserHomePage.expectNoEmployeeNameMatched();
    }

    async setFullEmployeeName(fullname){

        if(fullname?.trim()){
                await this.adminUserHomePage.fillFullEmployeeName(fullname);
        }
    }



    async setUserName(username){

          if(username?.trim()){
               await this.adminUserHomePage.fillUsername(username);
            }
    }

    async setUserRole(userrole){

        if(userrole?.trim()){
                await this.adminUserHomePage.fillUserrole(userrole);
            }

    }

    async setStatus(loginstatus){

         if(loginstatus?.trim()){
                await this.adminUserHomePage.fillStatus(loginstatus);
            }

    }

    async clearSearch(){
        await this.adminUserHomePage.clickResetButton();
    }

    async doSearch(){
        await this.adminUserHomePage.clickSearchButton();
    }

    async verifyNoRecordsFoundMessageValidation(msg){
         await this.adminUserHomePage.expectNoRecordsFoundMessageValidation(msg);
    }

    async verifyNoRecordsExistByUserRole(userrole){

        if (userrole?.trim()){
                await this.adminUserHomePage.expectAdminUserRecordsNoExistByUserRole(userrole);
            }

    }

     async verifyNoRecordsExistByUserName(username){

        if (username?.trim()){
                await this.adminUserHomePage.expectAdminUserRecordNoExistByUserName(username);
            }
    }

     async verifyNoRecordsExistByEmployeeName(fullname){
         if(fullname?.trim() ){
                await this.adminUserHomePage.expectAdminUserRecordsNoExistByEmployeeName(fullname);
        }
    }

    async verifyNoRecordsExistByStatus(loginstatus){
          if(loginstatus?.trim()){
                await this.adminUserHomePage.expectAdminUserRecordsNoExistByStatus(loginstatus);
            }
    }



    async verifyRecordsExistByStatus(loginstatus){

            await this.adminUserHomePage.waitADMINUserHomeFormPageLoaded();
            if(loginstatus?.trim()){
                await this.adminUserHomePage.expectAdminUserRecordsExistByStatus(loginstatus);
            }


    }


    async verifyRecordsExistByUserName(username){

            await this.adminUserHomePage.waitADMINUserHomeFormPageLoaded();
            if(username?.trim()){
               await this.adminUserHomePage.expectAdminUserRecordExistByUserName(username);
            }

    }

    async verifyRecordsExistByEmployeeName(fullname){

            await this.adminUserHomePage.waitADMINUserHomeFormPageLoaded();
            if(fullname?.trim()){
                await this.adminUserHomePage.expectAdminUserRecordsExistByEmployeeName(fullname);
            }

    }

    async verifyRecordsExistByUserRole(userrole){

            await this.adminUserHomePage.waitADMINUserHomeFormPageLoaded();
            if(userrole?.trim()){
                await this.adminUserHomePage.expectAdminUserRecordsExistByUserRole(userrole);
            }
    }


    async selectUserRecordtoEdit(username){
            await this.adminUserHomePage.clickUserEditionButton(username);
            await this.adminUserEditPage.waitADMINUserEditFormPageLoaded(username);
    }

    async clickSingleUserRecordtoDelete(username){
            await this.adminUserHomePage.clickUserDeleteButton(username);
    }


    async selectUserRecord(username){
            if(username?.trim()){
            await this.adminUserHomePage.clickUserRowCheckBoxButton(username);
            }
    }

    async unSelectUserRecord(username){
            await this.adminUserHomePage.unClickUserRowCheckBoxButton(username);
    }

    async selectAllUserRecords(){
        await this.adminUserHomePage.clickAllUserRowsCheckBox();
    }

    async deleteSelectedUserRecord(){
        await this.adminUserHomePage.clickDeleteSelected();
    }

    async doDeleteUserRecord(){
          await this.adminUserHomePage.clickConfirmDeleteButton();
    }

    async cancelDeleteUserRecord(){
        await this.adminUserHomePage.clickCancelDeleteButton();
    }

    async verifyDeleteAdminUserValidationMessage(msg){
        await this.adminUserHomePage.expectFailedDeletedValidation(msg);
    }


    async verifySystemUserExists(username=""){
        //auto jump to adminhome after add systemuser
        await this.waitPageLoaded();
        await this.setUserName(username);
        await this.doSearch();
        const row = this.adminUserHomePage.userRecordsTable.locator(".oxd-table-row").filter({hasText:username});
        await expect(row).toBeVisible({timeout:15000});
    }



    async verifySystemUserNotExists(username=""){

        await this.setUserName(username);
        await this.doSearch();
        const row = this.adminUserHomePage.userRecordsTable.locator(".oxd-table-row").filter({hasText:username});
        await expect(row).not.toBeVisible({timeout:15000});
    }






}