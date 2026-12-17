import {expect} from "@playwright/test";
import { logger } from "./logger";
import {PersonalDetailsFormPage} from "../pages/PersonalDetailsFormPage";
import { JobFormPage } from "../pages/JobFormPage";
import {PIMHomeFormPage} from "../pages/EmployeeHomeFormPage";
import { PIMAddEmployeeFormPage } from "../pages/EmployeeAddFormPage";
import { IndexFormPage } from "../pages/IndexFormPage";

export const ValidationMessages = {YES_DELETE:"Yes, Delete", NO_CANCEL:"No, Cancel",  DELETE_SELECTED:"Delete Selected", DELETE_FAILED:"Cannot be deleted", NO_FOUND:"No Records Found", DELETED_SUCCESSFULLY:"Successfully Deleted"};

export class EmployeeWorkFlow{
    /** @param {import('@playwright/test').Page} page */
    constructor(page){
        this.pimHomePage = new PIMHomeFormPage(page);
        this.indexFormPage = new IndexFormPage(page);
        this.addPage = new PIMAddEmployeeFormPage(page);
        this.pdetailPage = new PersonalDetailsFormPage(page);
        this.jobPage = new JobFormPage(page);
        this.page = page;
    }


//navi
    async gotoEmployeeListPage(){
        await this.page.goto("http://localhost:8080/web/index.php/pim/viewEmployeeList");
    }
    async openPIMHomePage(){
        if(await this.pimHomePage.isCurrentPage()){
           //await this.pimHomePage.waitLoaded();
            return;
        }
        await this.indexFormPage.switchPIM();
        await this.pimHomePage.waitLoaded();
    }

    async openAddEmployeePage(){
        if(await this.addPage.isCurrentPage()){
            //await this.addPage.waitLoaded();
            return;
        }
        else{
        await this.openPIMHomePage();
        await this.pimHomePage.switchAddEmployeeTab();
        await this.addPage.waitLoaded();
        }
    }

    async openEditEmployeePage(employee){
        if(await this.pdetailPage.isCurrentPage()){
           // await this.pdetailPage.waitLoaded();
            return;
        }
        else {
        await this.openPIMHomePage();
        const employeeReocrd = await this.pimHomePage.getEmployeeRecordRow(employee);
        await this.pimHomePage.clickEmployeeRecordEditButton(employeeReocrd);
        await this.pdetailPage.waitLoaded();
        }
    }


    async openEmployeeJobPage(employee){
        if(await this.jobPage.isCurrentPage()){
           // await this.jobPage.waitLoaded();
            return;
        }
        else{
            await this.openEditEmployeePage(employee);
            await this.pdetailPage.clickJobTab();
            await this.jobPage.waitLoaded();
        }
    }

    async waitPageLoaded(){
        await this.pimHomePage.waitLoaded();
    }



//delete
    async deleteSelectedEmployee(employeeIdList, msg){
         if(employeeIdList.length>0){
            let employeeReocrd;
            for(let i= 0; i<employeeIdList.length; i++){
               employeeReocrd =  await this.getEmployeeRecord(employeeIdList[i]);
               await this.selectEmployeeRecord(employeeReocrd);
            }
            await this.pimHomePage.clickFrameButton(msg);
         }

    }

    async deleteSingleEmployee(employeeId){
        const employeeRecord = await this.getEmployeeRecord(employeeId);
        await this.pimHomePage.clickEmployeeRecordDeleteButton(employeeRecord);
    }


    async editSingleEmployee(employeeId){
        const employeeRecord = await this.getEmployeeRecord(employeeId);
        await this.pimHomePage.clickEmployeeRecordEditButton(employeeRecord);
    }


    async confirmOrCancelDelete(msg){
         await this.pimHomePage.clickFrameButton(msg);
    }

    async verifyDeleteEmployeeSuccessfullyValidation(msg){
         await this.pimHomePage.expectSuccessfullyDeletedMessageVisible(msg);
    }

    async getEmployeeRecord(employeeId){
        return await this.pimHomePage.getEmployeeRecordRow(employeeId);
    }

    async selectEmployeeRecord(row){
        await this.pimHomePage.selectEmployeeRecordRow(row);
    }



    async verifySelectedEmployeeDeleted(employeeList){
        if(employeeList.length>0){
         for(let i = 0; i < employeeList.length;i++){
              await this.clearSearchResult();
              await this.setEmployeeId(employeeList[i].id);
              await this.doSearch();
              await this.pimHomePage.expectEmployeeRecordNoExist(employeeList[i].id);
         }
        }
    }


//search

    async setEmployeeId(id=""){
            await this.pimHomePage.fillEmployeeId(id);
    }

    async setEmployeeName(partialname=""){
            await this.pimHomePage.fillEmployeeName(partialname);
    }

    async verifyEmployeeNameMatched(fullname){
        return await this.pimHomePage.expectEmployeeNameMatched(fullname);
    }

    async setEmployeeStatus(status=""){
            await this.pimHomePage.fillEmploymentStatus(status);
    }

     async setEmployeeIncludes(includes=""){
        await this.pimHomePage.fillEmloyeeIncludes(includes);
    }

    async setSupervisorName(supervisorname=""){
            await this.pimHomePage.fillSupervisorName(supervisorname);
    }

     async setJobTitle(jobtitle=""){
           await this.pimHomePage.fillJobTitle(jobtitle);
    }

     async setSubUnit(subunit=""){
            await this.pimHomePage.fillSubUnit(subunit);
    }

    async doSearch(){
         await this.pimHomePage.clickSearchButton();
         await this.pimHomePage.waitLoaded();
    }



    async verifySearchResultByEmployeeId(id){
        await this.pimHomePage.expectEmployeeRecordExistByEmployeeId(id);
    }

    async verifySearchResultByEmployeeName(fullname){
        await this.pimHomePage.expectEmployeeRecordExistByEmployeeName(fullname);
    }



    async verifyNoSearchResultByEmployeeId(id,msg){
        await this.pimHomePage.expectEmployeeRecordNoExistByEmployeeId(id);
        //await this.pimHomePage.expectNoRecordsFoundVisible(msg);
    }

    async doReset(){
          await this.pimHomePage.clickResetButton();
    }



}