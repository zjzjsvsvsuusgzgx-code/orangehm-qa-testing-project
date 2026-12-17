import {expect} from "@playwright/test";

import { ADMINUserHomeFormPage } from "./SystemUserHomeFormPage";
import { ADMINUserAddFormPage } from "./SystemUserAddFormPage";
import { ADMINUserEditFormPage } from "./SystemUserEditFormPage";


import {PersonalDetailsFormPage} from "./PersonalDetailsFormPage";
import { JobFormPage } from "./JobFormPage";
import {PIMHomeFormPage} from "./EmployeeHomeFormPage";
import { PIMAddEmployeeFormPage } from "./EmployeeAddFormPage";


export class IndexFormPage{
    constructor(page){
        this.page= page;

        this.adminUserAddPage = new ADMINUserAddFormPage(page);
        this.adminUserEditPage = new ADMINUserEditFormPage(page);
        this.adminUserHomePage = new ADMINUserHomeFormPage(page);


        this.pimHomePage = new PIMHomeFormPage(page);
        this.pimAddPage = new PIMAddEmployeeFormPage(page);
        this.pdetailPage = new PersonalDetailsFormPage(page);
        this.jobPage = new JobFormPage(page);


        //topbar
        this.userDropDownTab = this.page.locator(".oxd-topbar").locator(".oxd-userdropdown-tab");
        this.userAboutTab = this.page.locator(".oxd-topbar").locator(".oxd-dropdown-menu").getByText("About");
        this.userSupportTab = this.page.locator(".oxd-topbar").locator(".oxd-dropdown-menu").getByText("Support");
        this.userChangePasswordTab =  this.page.locator(".oxd-topbar").locator(".oxd-dropdown-menu").getByText("Change Password");
        this.userLogOutTab = this.page.locator(".oxd-topbar").locator(".oxd-dropdown-menu").getByText("Logout");

        this.UpgradeSystemButton = this.page.locator(".oxd-topbar").locator(".orangehrm-upgrade-container").getByText("Upgrade");

        //navigation bar
        this.AdminTab = this.page.locator(".oxd-main-menu").getByText("Admin");
        this.PimTab = this.page.locator(".oxd-main-menu").getByText("PIM");
        this.MyInfoTab = this.page.locator(".oxd-main-menu").getByText("My Info");
        this.LeaveTab = this.page.locator(".oxd-main-menu").getByText("Leave");
        this.TimeTab = this.page.locator(".oxd-main-menu").getByText("Time");
        this.RecruitmentTab = this.page.locator(".oxd-main-menu").getByText("Recruitment");
        this.MyInfoTab = this.page.locator(".oxd-main-menu").getByText("My Info");
        this.PerformanceTab = this.page.locator(".oxd-main-menu").getByText("Performance");
        this.DashBoardTab = this.page.locator(".oxd-main-menu").getByText("Dashboard");
        this.DirectoryTab = this.page.locator(".oxd-main-menu").getByText("Directory");
        this.MaintenanceTab = this.page.locator(".oxd-main-menu").getByText("Maintenance");
        this.ClaimTab = this.page.locator(".oxd-main-menu").getByText("Claim");
        this.BuzzTab = this.page.locator(".oxd-main-menu").getByText("Buzz");

    }

    async switchAdmin(){
        await this.AdminTab.click();
    }

    async switchPIM(){
            await this.PimTab.click();
    }

    async switchMyInfo(){
            await this.MyInfoTab.click();
    }


    async clickLogout(){
             await this.userDropDownTab.click();
             await this.userLogOutTab.click();
    }



    async gotoAddSystemUserPage(){
        await this.page.goto("http://localhost:8080/web/index.php/admin/saveSystemUser");
        await expect(this.page).toHaveURL(/saveSystemUser/);
        await this.adminUserAddPage.waitADMINUserAddFormPageLoaded();
    }

    async gotoAddEmployeePage(){
        await this.page.goto("http://localhost:8080/web/index.php/pim/addEmployee");
        await expect(this.page).toHaveURL(/addEmployee/);
        await this.pimAddPage.waitLoaded();
    }

    async gotoEditSystemUserPage(userName, userId){
        await this.page.goto(`http://localhost:8080/web/index.php/admin/saveSystemUser/${userId}`);
        await expect(this.page).toHaveURL(new RegExp(`${userId}`));
        await this.adminUserEditPage.waitADMINUserEditFormPageLoaded(userName);
    }
    async gotoDashboardPage(){
                await this.page.goto("http://localhost:8080/web/index.php/dashboard/index");
                await expect(this.page).toHaveURL(/dashboard/);
    }


    async gotoPIMPage(){
                await this.page.goto("http://localhost:8080/web/index.php/pim/viewEmployeeList");
                await expect(this.page).toHaveURL(/viewEmployeeList/);
                await this.pimHomePage.waitLoaded();
    }


    async waitPIMPageUpdated(){
                await expect(this.page).toHaveURL(/viewEmployeeList/);
                await this.pimHomePage.waitLoaded();
    }

    async gotoAdminPage(){
             await this.page.goto("http://localhost:8080/web/index.php/admin/viewSystemUsers");
             await expect(this.page).toHaveURL(/viewSystemUsers/);
             await this.adminUserHomePage.waitADMINUserHomeFormPageLoaded();
    }

    async expectOnAdminPage(){
             await expect(this.page).toHaveURL(/admin\/viewSystemUsers/);
             await this.adminUserHomePage.waitADMINUserHomeFormPageLoaded();
    }

    async expectOnDashboardPage(){
            await expect(this.page).toHaveURL(/dashboard\/index/);
    }

    async expectOnLoginPage(){
        await expect (this.page).toHaveURL(/auth\/login/);
    }




    async gotoPersonalDetialsPage(employeeName, empNumber){
                await this.page.goto(`http://localhost:8080/web/index.php/pim/viewPersonalDetails/empNumber/${empNumber}`);
                await expect(this.page).toHaveURL(/viewPersonalDetails/);
                await this.pdetailPage.waitLoaded(employeeName);
    }

    async gotoContactDetailsPage(empNumber){
                await this.page.goto(`http://localhost:8080/web/index.php/pim/contactDetails/empNumber/${empNumber}`);
                await expect(this.page).toHaveURL(/contactDetails/);
    }

     async gotoJobDetailsPage(empNumber){
                await this.page.goto(`http://localhost:8080/web/index.php/pim/viewJobDetails/empNumber/${empNumber}`);
                await expect(this.page).toHaveURL(/viewJobDetails/);
                await this.jobPage.waitLoaded();

    }


}


