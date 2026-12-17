import {expect} from "@playwright/test";

export class PIMHomeFormPage {

    /** @param {import('@playwright/test').Page} page */

    constructor(page){
        this.page = page;

        this.ConfigurationNaviTab = (this.page).getByText("Configuration", {exact:true});
        this.EmployeeListNaviTab = (this.page).getByText("Employee List", {exact:true});
        this.AddEmployeeNaviTab = (this.page).getByText("Add Employee", {exact:true});
        this.ReportsNaviTab = (this.page).getByText("Reports", {exact:true});

        this.UpgradeTab = this.page.locator(".oxd-topbar-header").getByText("Upgrade");
        this.UserdropdownTab = this.page.locator(".oxd-topbar-header-userarea").locator(".oxd-userdropdown-tab");
        this.UserdropdownTab_about = this.page.locator(".oxd-topbar-header-userarea").getByText("About");
        this.UserdropdownTab_support = this.page.locator(".oxd-topbar-header-userarea").getByText("Support");
        this.UserdropdownTab_changepassword = this.page.locator(".oxd-topbar-header-userarea").getByText("Change Password");
        this.UserdropdownTab_logout = this.page.locator(".oxd-topbar-header-userarea").getByText("Logout");


        this.EmployeeNameGroup = this.page.locator(".oxd-input-group").filter({has:this.page.locator("label",{hasText:"Employee Name"})});
        this.EmployeeNameAutoCompleteList = this.EmployeeNameGroup.getByRole("listbox");
        this.EmployeeIdGroup = this.page.locator(".oxd-input-group").filter({has:this.page.locator("label",{hasText:"Employee Id"})});
        this.EmploymentStatusGroup = this.page.locator(".oxd-input-group").filter({has:this.page.locator("label",{hasText:"Employment Status"})});
        this.IncludeGroup = this.page.locator(".oxd-input-group").filter({has:this.page.locator("label",{hasText:"Include"})});
        this.SupervisorNameGroup = this.page.locator(".oxd-input-group").filter({has:this.page.locator("label",{hasText:"Supervisor Name"})});
        this.JobTitleGroup = this.page.locator(".oxd-input-group").filter({has:this.page.locator("label",{hasText:"Job Title"})});
        this.SubUnitGroup = this.page.locator(".oxd-input-group").filter({has:this.page.locator("label",{hasText:"Sub Unit"})});

        this.EmployeeNameInputBox = this.EmployeeNameGroup.getByPlaceholder("Type for hints...");
        this.EmployeeIdInputBox = this.EmployeeIdGroup.locator("input");

        this.EmploymentStatusSelection = this.EmploymentStatusGroup.locator(".oxd-select-wrapper");
        this.EmploymentStatusDropDownList = this.EmploymentStatusSelection.getByRole("listbox");
        this.EmploymentStatusText = this.EmploymentStatusSelection.locator(".oxd-select-text-input");

        this.IncludeSelection = this.IncludeGroup.locator(".oxd-select-wrapper");
        this.IncludeDropDownList = this.IncludeSelection.getByRole("listbox");
        this.IncludeText = this.IncludeSelection.locator(".oxd-select-text-input");

        this.SupervisorNameInputBox = this.SupervisorNameGroup.getByPlaceholder("Type for hints...");

        this.JobTilteSelection = this.JobTitleGroup.locator(".oxd-select-wrapper");
        this.JobTilteDropDownList = this.JobTilteSelection.getByRole("listbox");
        this.JobTilteText = this.JobTilteSelection.locator(".oxd-select-text-input");


        this.SubUnitSelection = this.SubUnitGroup.locator(".oxd-select-wrapper");
        this.SubUnitDropDownList = this.SubUnitSelection.getByRole("listbox");
        this.SubUnitText = this.SubUnitSelection.locator(".oxd-select-text-input");


        this.SearchButton = this.page.locator(".oxd-form-actions").getByText("Search", {exact:true});
        this.ResetButton = this.page.locator(".oxd-form-actions").getByText("Reset", {exact:true});
        this.AddButton = this.page.locator("[type=button]").filter({hasText:"Add"});

    }



    async isCurrentPage(){
        return await this.page.url().includes("viewEmployeeList");
    }


    async switchConfigurationNaviTab(){

    }

    async switchEmployeeListTab(){
            await this.EmployeeListNaviTab.click();
            await expect(this.page).toHaveURL(/pim\/viewEmployeeList/);
    }


    async switchAddEmployeeTab(){
        await this.AddEmployeeNaviTab.click();
        await expect(this.page).toHaveURL(/pim\/addEmployee/);

    }


     async switchReportsNaviTab(){
        await this.ReportsNaviTab.click();
        await expect(this.page).toHaveURL(/pim\/viewDefinedPredefinedReports/);
    }




     async fillEmployeeName(partialName=""){
            await this.EmployeeNameInputBox.clear();
            await this.EmployeeNameInputBox.fill(partialName);
    }

    async expectEmployeeNameMatched(fullName){
        let hit = false;
        try{
        await expect(this.EmployeeNameAutoCompleteList.getByText(fullName, {exact:true})).toBeVisible();
        await this.EmployeeNameAutoCompleteList.getByText(fullName, {exact:true}).click();
        hit = true;
        } catch(error) {
            console.log(error.log);
        }
        return hit;
    }

    async fillSupervisorName(supervisorname=""){
         await this.SupervisorNameInputBox.clear();
          await this.SupervisorNameInputBox.fill(supervisorname);
    }



    async fillEmployeeId(employeeid=""){
            await this.EmployeeIdInputBox.clear();
            await this.EmployeeIdInputBox.fill(employeeid);
    }


    async fillEmploymentStatus(status=""){
      if(status?.trim()){
        await this.EmploymentStatusSelection.click();
        await expect(this.EmploymentStatusDropDownList.getByText(status,{exact:true})).toBeVisible();
        const target = this.EmploymentStatusDropDownList.getByText(status,{exact:true});
        await target.click();

      }

    }


    async fillEmloyeeIncludes(includes=""){
        if(includes?.trim()){
            await this.IncludeSelection.click();
            await expect(this.IncludeDropDownList.getByText(includes,{exact:true})).toBeVisible();
            await this.IncludeDropDownList.getByText(includes).click();
        }
    }




    async fillJobTitle(jobtitle=""){
        if(jobtitle?.trim()){
            await this.JobTilteSelection.click();
            await expect(this.JobTilteDropDownList.getByText(jobtitle)).toBeVisible();
            await this.JobTilteDropDownList.getByText(jobtitle).click();

        }
    }



    async fillSubUnit(subunit=""){
        if(subunit?.trim()){
            await this.SubUnitSelection.click();
            await expect(this.SubUnitDropDownList.getByText(subunit)).toBeVisible();
            await this.SubUnitDropDownList.getByText(subunit).click();
        }

    }


    async ClickAddButton(){

        await this.AddButton.click();
    }

    async clickResetButton(){

        await this.ResetButton.click();
    }

    async clickSearchButton(){

        await this.SearchButton.click();

    }


    async getEmployeeRecordRow(employeeid){
        if(employeeid?.trim()){
            await expect(this.page.locator(".oxd-table-card").locator(".oxd-table-row").filter({hasText:employeeid})).toBeVisible();
            const row = this.page.locator(".oxd-table-card").locator(".oxd-table-row").filter({hasText:employeeid});
            return row;
        }
    }

    async clickEmployeeRecordEditButton(row){
        const EditButton = await row.locator(".oxd-table-cell").locator(".oxd-icon-button").filter({has:this.page.locator(".oxd-icon.bi-pencil-fill")});
        await EditButton.click();
    }

    async clickEmployeeRecordDeleteButton(row){
        const EmployeeRecordDeleteButton = await row.locator(".oxd-table-cell").locator(".oxd-icon-button").filter({has:this.page.locator(".oxd-icon.bi-trash")});
        await EmployeeRecordDeleteButton.click();
    }

    async selectEmployeeRecordRow(row){
        const EmployeeRecordCheckBoxButton = await row.locator(".oxd-table-cell").locator(".oxd-checkbox-input");
        await EmployeeRecordCheckBoxButton.click();
    }

    async unselectEmployeeRecordRow(row){
        const EmployeeRecordCheckBoxButton = await row.locator(".oxd-table-cell").locator(".oxd-checkbox-input");
        const isChecked = await EmployeeRecordCheckBoxButton.isChecked();
        if(isChecked)
            await EmployeeRecordCheckBoxButton.click();
    }

    async selectAllEmployeeRecord(){
        await expect((await this.page).locator(".oxd-table-header").locator(".oxd-table-row").locator(".oxd-checkbox-input")).toBeVisible();
        this.page.locator(".oxd-table-header").locator(".oxd-table-row").locator(".oxd-checkbox-input").click();
    }

    async unselectAllEmployeeRecord(){
        const unselect = this.page.locator(".oxd-table-header").locator(".oxd-table-row").locator(".oxd-checkbox-input");
        const isChecked = await unselect.isChecked();
        if(isChecked)
            await unselect.click();
    }

    async clickFrameButton(msg){
        await expect(this.page.getByText(msg,{exact:true})).toBeVisible();
        await this.page.getByText(msg,{exact:true}).click();
    }



    async expectSuccessfullyDeletedMessageVisible(msg){
         await expect(this.page.locator(".oxd-toast-content").getByText(msg)).toBeVisible();
         await expect(this.page.locator(".oxd-toast-content").getByText(msg)).toBeHidden();
    }

    async expectNoRecordsFoundVisible(msg){
        await expect((this.page.locator(".oxd-toast-content").getByText(msg))).toBeVisible();
        await (this.page.locator(".oxd-toast-close-container").getByRole("button")).click();
        await expect((this.page.locator(".oxd-toast-content").getByText(msg))).toBeHidden();
    }


    async waitLoaded(){
        await expect(this.page.locator(".orangehrm-employee-list").locator(".oxd-table-header")).toBeVisible({timeout:10000});
    }



      async expectEmployeeRecordExistByEmployeeId(id){
       if (id?.trim()){
            const row = this.page.locator(".oxd-table-card").locator(".oxd-table-row").filter({hasText:id});
            const counts = await row.count();
            expect(counts).toBe(1);
        }
     }
      async expectEmployeeRecordExistByUserName(userename){
       if (id?.trim()){
            const row = this.page.locator(".oxd-table-card").locator(".oxd-table-row").filter({hasText:id});
            const counts = await row.count();
            expect(counts).toBe(1);
        }
     }

    async expectEmployeeRecordExistByEmployeeName(employeename){
       if (employeename?.trim()){
            const fullname = employeename.split(" ");//three elements
            console.log("fullname:", fullname);
            const row = this.page.locator(".oxd-table-card").locator(".oxd-table-row").filter({hasText:fullname[0]}).filter({hasText:fullname[1]});
            const counts = await row.count();
            expect(counts).toBeGreaterThan(0);
        }
    }

    async expectEmployeeRecordNoExistByEmployeeId(id){
        if (id?.trim()){
            const row = this.page.locator(".oxd-table-card").locator(".oxd-table-row").filter({hasText:id});
            const counts = await row.count();
            expect(counts).toBe(0);
        }
    }

     async expectEmployeeRecordNoExistByEmployeeId(id){
        if (id?.trim()){
            const row = this.page.locator(".oxd-table-card").locator(".oxd-table-row").filter({hasText:id});
            const counts = await row.count();
            expect(counts).toBe(0);
        }
    }




    async verifyPIMHomeFormPageisLoaded(){
        await this.isCurrentPage();
        await expect(this.ConfigurationNaviTab).toBeVisible() ;
        await this.ConfigurationNaviTab.click();
        await expect(this.page.locator(".oxd-dropdown-menu").getByText("Optional Fields",{exact:true})).toBeVisible();
        await expect(this.page.locator(".oxd-dropdown-menu").getByText("Custom Fields",{exact:true})).toBeVisible();
        await expect(this.page.locator(".oxd-dropdown-menu").getByText("Data Import",{exact:true})).toBeVisible();
        await expect(this.page.locator(".oxd-dropdown-menu").getByText("Reporting Methods",{exact:true})).toBeVisible();
        await expect(this.page.locator(".oxd-dropdown-menu").getByText("Termination Reasons",{exact:true})).toBeVisible();
        await expect(this.EmployeeListNaviTab ).toBeVisible() ;
        await expect(this.AddEmployeeNaviTab  ).toBeVisible() ;
        await expect(this.ReportsNaviTab      ).toBeVisible() ;

        await expect(this.UpgradeTab                     ).toBeVisible();
        await expect(this.UserdropdownTab                ).toBeVisible();
        await this.UserdropdownTab.click();
        await expect(this.UserdropdownTab_about          ).toBeVisible();
        await expect(this.UserdropdownTab_support        ).toBeVisible();
        await expect(this.UserdropdownTab_changepassword ).toBeVisible();
        await expect(this.UserdropdownTab_logout         ).toBeVisible();


        await expect(this.EmployeeNameInputBox   ).toBeVisible();
        await expect(this.EmployeeIdInputBox     ).toBeVisible();
        await expect(this.EmploymentStatusSelection).toBeVisible();
        await expect(this.IncludeSelection       ).toBeVisible();
        await expect(this.SupervisorNameInputBox ).toBeVisible();
        await expect(this.JobTilteSelection      ).toBeVisible();
        await expect(this.SubUnitSelection       ).toBeVisible();


        await expect(this.EmployeeNameInputBox).toHaveValue("");
        await expect(this.EmployeeIdInputBox).toHaveValue("");
        await expect(this.EmploymentStatusSelection).toHaveText("-- Select --");
        //await expect(this.IncludeSelection).toHaveText("Current Employees Only");
        //await expect(this.JobTilteSelection).toHaveText("-- Select --");
        //await expect(this.SubUnitSelection).toHaveText("-- Select --");
        await expect(this.IncludeText).toHaveText("Current Employees Only");
        await expect(this.JobTilteText).toHaveText("-- Select --");
        await expect(this.SubUnitText).toHaveText("-- Select --");



        await expect(this.SearchButton           ).toBeVisible();
        await expect(this.ResetButton            ).toBeVisible();
        await expect(this.AddButton              ).toBeVisible();



    }



}