import {expect} from "@playwright/test";
import {logger} from "../workflow/logger";


export class ADMINUserHomeFormPage{
      /** @param {import('@playwright/test').Page} page */
    constructor(page){

        this.page = page;

        this.UserManagementTab    =this.page.locator(".oxd-topbar-body-nav").locator(".oxd-topbar-body-nav-tab").filter({hasText:"User Management"});
        this.JobTab               =this.page.locator(".oxd-topbar-body-nav").locator(".oxd-topbar-body-nav-tab").filter({hasText:"Job"});
        this.OrgTab               =this.page.locator(".oxd-topbar-body-nav").locator(".oxd-topbar-body-nav-tab").filter({hasText:"Organization"});
        this.QualificationTab     =this.page.locator(".oxd-topbar-body-nav").locator(".oxd-topbar-body-nav-tab").filter({hasText:"Qualifications"});
        this.NationalitiesTab     =this.page.locator(".oxd-topbar-body-nav").locator(".oxd-topbar-body-nav-tab").filter({hasText:"Nationalities"});
        this.CpbrandTab           =this.page.locator(".oxd-topbar-body-nav").locator(".oxd-topbar-body-nav-tab").filter({hasText:"Corporate Branding"});
        this.ConfigurationTab     =this.page.locator(".oxd-topbar-body-nav").locator(".oxd-topbar-body-nav-tab").filter({hasText:"Configuration"});

        this.OtherSubTab = this.ConfigurationTab.locator(".oxd-dropdown-menu");


        //tablefilter
        this.TableFilterRow = this.page.locator(".oxd-table-filter").locator(".oxd-form-row");
        this.TableFilterAction = this.page.locator(".oxd-table-filter").locator(".oxd-form-actions");


        this.UserRoleGroup = this.TableFilterRow.locator(".oxd-input-group").filter({has:this.page.locator("label", {hasText:"User Role"})});
        this.UserNameGroup = this.TableFilterRow.locator(".oxd-input-group").filter({has:this.page.locator("label", {hasText:"UserName"})});
        this.EmployeeNameGroup  = this.TableFilterRow.locator(".oxd-input-group").filter({has:this.page.locator("label", {hasText:"Employee Name"})});
        this.StatusGroup = this.TableFilterRow.locator(".oxd-input-group").filter({has:this.page.locator("label", {hasText:"Status"})});

        this.UserNameInputBox = this.UserNameGroup.locator(".oxd-input");
        this.UserRoleSelection = this.UserRoleGroup.locator(".oxd-select-wrapper");
        this.EmployeeNameInputBox = this.EmployeeNameGroup.getByPlaceholder("Type for hints...");
        this.StatusSelection = this.StatusGroup.locator(".oxd-select-wrapper");

        this.ResetButton          =  this.TableFilterAction.getByText("Reset",{exact:true});
        this.SearchButton         =  this.TableFilterAction.getByText("Search",{exact:true});
        this.AddButton            = this.page.locator(".orangehrm-paper-container").getByText("Add", {exact:true});

        //user records tabel
        this.userRecordsTable = this.page.locator(".orangehrm-container");

    }

    async waitADMINUserHomeFormPageLoaded(){
        await expect(this.page).toHaveURL(/admin\/viewSystemUsers/);
        await expect(this.page.locator(".oxd-table-header")).toBeVisible({timeout:10000});
    }


    async isCurrentPage(){
        return await this.page.url().includes("viewSystemUsers");
    }

    async switchJobTab(){

    }



    async expectADMINUserHomeFormPageisVisible(){
       await expect(this.UserManagementTab    ).toBeVisible();
       await expect(this.UserManagementTab).toBeVisible();
       await this.JobTab.click();
       await expect(this.JobTab).toBeVisible();
       await this.OrgTab.click();
       await expect(this.OrgTab).toBeVisible();
       await this.QualificationTab.click();
       await expect(this.QualificationTab).toBeVisible();

       await this.ConfigurationTab.click();
       await expect(this.ConfigurationTab).toBeVisible();
       await expect(this.OtherSubTab).toBeVisible();

       //await this.NationalitiesTab.click();
       await expect(this.NationalitiesTab).toBeVisible();
       //await this.CpbrandTab.click();
       await expect(this.CpbrandTab).toBeVisible();


       await expect(this.AddButton).toBeVisible();
       await expect(this.ResetButton).toBeVisible();
       await expect(this.SearchButton).toBeVisible();

       await expect(this.UserNameInputBox).toBeVisible();
       await expect(this.UserRoleSelection).toBeVisible();
       await this.UserRoleSelection.click();
       await expect(this.UserRoleSelection.locator(".oxd-select-dropdown")).toBeVisible();
       await expect(this.EmployeeNameInputBox).toBeVisible();
       await this.StatusSelection.click();
       await expect(this.StatusSelection.locator(".oxd-select-dropdown")).toBeVisible();

       await expect(this.page.locator(".oxd-table-body")).toBeVisible({timeout:10000});

    }


    async clickAddButton(){
        await this.AddButton.click();

    }

    async clickResetButton(){
        await this.ResetButton.click();
    }

    async clickSearchButton(){
        await this.SearchButton.click();
    }


async fillUsername(username=""){
        await this.UserNameInputBox.clear();
        await this.UserNameInputBox.fill(username);


}


async fillUserrole(userrole=""){
    if(userrole?.trim()){
        await this.UserRoleSelection.click();
        await expect(this.UserRoleSelection.locator(".oxd-select-dropdown").getByText(userrole,{exact:true})).toBeVisible();
        await this.UserRoleSelection.locator(".oxd-select-dropdown").getByText(userrole,{exact:true}).click();
    }
}


async fillPartialEmployeeName(partialname){
    await this.EmployeeNameInputBox.clear();
    await this.EmployeeNameInputBox.fill(partialname);
}



async expectEmployeeNameMatched(partailName,fullName){
    let hit = false;
    let dropdown;
    console.log("expectEmployeeNameMatched:", partailName, fullName);
    try{
    dropdown = this.EmployeeNameGroup.locator(".oxd-autocomplete-dropdown");
    //await expect(dropdown.getByText("Searching...", {exact:true})).toBeHidden();
    await expect(dropdown.getByText(fullName)).toBeVisible();
    } catch(error){
         console.log("error message", error.message);
         const texts = await dropdown.allTextContents();
         console.log("dropdown list:", texts);
         return hit;
    }
    console.log("matched");
    const target = dropdown.getByText(fullName, {exact:true});
    await target.click();
    hit = true;
    return hit;
}



//old debug
async expectPartialEmployeeNameMatched(partailName, fullName, time){

    const dropdown = this.EmployeeNameGroup.locator(".oxd-autocomplete-dropdown");
    const options = dropdown.locator(".oxd-autocomplete-option");
    let target;
    let hit = false;
    if(time==1){

  //await expect(dropdown.getByText("Searching...", { exact: true })).toBeHidden();
    await expect(options.nth(1)).toBeVisible();
    const texts = await options.allTextContents();
    console.log("time == 1 texts:", texts);
    texts.forEach(text=>{
        if(text == partailName){
            console.log("exact matching found:", text);
            hit = true;
        }
    });
    }
    if(time==2){
        await expect(dropdown).toBeVisible();
        let texts = await options.allTextContents();
        console.log("time== 2 texts:", texts);
        //await expect(dropdown.getByText("Searching...", { exact: true })).toBeHidden();

        await expect(dropdown.getByText(fullName,{exact:true})).toBeVisible();
        texts = await options.allTextContents();
        console.log("time== 2 new texts:", texts);

        hit = true;
    }
    if(time > 2){
         throw new Error("only two chances to input name");
    }
    if(hit==true){
        const target = dropdown.getByText(fullName,{exact:true});
        await target.click();
    }
    console.log("hit:",hit);
    return hit;
}

async expectFullEmployeeNameMatched(fullName){

    const dropdown = this.EmployeeNameGroup.locator(".oxd-autocomplete-dropdown");
    const options = dropdown.locator(".oxd-autocomplete-option");
    let target;
    let hit = false;

        await expect(dropdown).toBeVisible();
        let texts = await options.allTextContents();
        console.log("texts:", texts);
        //await expect(dropdown.getByText("Searching...", { exact: true })).toBeHidden();
        await expect(dropdown.getByText(fullName,{exact:true})).toBeVisible();
        hit = true;

    if(hit==true){
        const target = dropdown.getByText(fullName,{exact:true});
        await target.click();
    }
    console.log("hit:",hit);
    return hit;
}




async expectNoEmployeeNameMatched(){
    const dropdown = this.EmployeeNameGroup.locator(".oxd-autocomplete-dropdown");
    await expect((dropdown).getByText("Searching...", {exact:true})).toBeHidden();
    const target = dropdown.getByText("No Records Found", { exact: true });
    if(await target.isVisible()){
        await target.click();
        return true;
    }
    else
        return false;
}


async fillFullEmployeeName(fullname=""){
    //const employeeName = [firstname, middlename, lastname].filter(name=>name?.trim()).join(" ");
    console.log("fillFullEmployeeName:", fullname);
    await this.EmployeeNameInputBox.clear();
    await this.EmployeeNameInputBox.fill(fullname);

}


async fillStatus(status=""){
    if(status?.trim()){
        await this.StatusSelection.click();
        await expect(this.StatusSelection.locator(".oxd-select-dropdown").getByText(status,{exact:true})).toBeVisible();
        await this.StatusSelection.locator(".oxd-select-dropdown").getByText(status,{exact:true}).click();

    }
}




async getUserCheckBoxButton(row){
    return row.locator(".oxd-table-cell").nth(0).locator(".oxd-checkbox-wrapper").locator("input[type=checkbox]");
}


async clickUserRowCheckBoxButton(username=""){
    const  row = await this.getUserRow(username);
    const button = await this.getUserCheckBoxButton(row);
    if(!(await button.isChecked())){
        await row.locator("label").click();
        //await button.check();
    }
}

async unClickUserRowCheckBoxButton(username=""){
     const  row = await this.getUserRow(username);
            const button = await this.getUserCheckBoxButton(row);
            if(button.isChecked()){
               //await button.click();
               await row.locator("label").click();
            }
}


async getUserDeleteButton(row){
     return row.locator(".oxd-table-cell").nth(5).locator(".oxd-icon-button").nth(0);
}

async clickUserDeleteButton(username=""){
    const row = await this.getUserRow(username);
    if(row){
    const button = await this.getUserDeleteButton(row);
    await button.click();
    }
}

async getUserRow(username=""){
    if(username?.trim()){
        return this.page.locator(".oxd-table-body").locator(".oxd-table-row").filter({hasText:username});
    }
    else {
        return null;
    }

}
async getUserEditButton(row){
    return row.locator(".oxd-table-cell").nth(5).locator(".oxd-icon-button").nth(1);
}


async clickUserEditionButton(username=""){
    const row = await this.getUserRow(username);
    if(row){
    const button = await this.getUserEditButton(row);
    await button.click();
    }
}


async getUserHeaderRow(){
    return this.page.locator(".oxd-table-header").locator(".oxd-table-row");
}

async getHeaderCheckBox(row){
    return header.locator(".oxd-table-cell").nth(0);
}

async clickAllUserRowsCheckBox(){
    const row = await this.getUserHeaderRow();
    if(row){
    const button  =  await this.getHeaderCheckBox(row);
    await button.click();
    }
}

async clickDeleteSelected(){
    const del_btn = this.page.locator(".orangehrm-horizontal-padding").getByText("Delete Selected");
    await expect(del_btn).toBeVisible();
    await del_btn.click();

}

async clickCancelDeleteButton(){
    await expect(this.page.locator(".oxd-sheet").getByText("Are you Sure?")).toBeVisible();
    const condel = this.page.locator(".oxd-sheet").getByText("No, Cancel");
    await condel.click();
}

async clickConfirmDeleteButton(){
    await expect(this.page.locator(".oxd-sheet").getByText("Are you Sure?")).toBeVisible();
    const candel = this.page.locator(".oxd-sheet").getByText("Yes, Delete");
    await candel.click();
}

async expectSuccessfullyDeletedValidation(msg){
      await expect(this.page.getByText(msg)).toBeVisible({timeout:10000});
      await expect(this.page.getByText(msg)).toBeHidden();
}

async expectFailedDeletedValidation(msg){
    await expect(this.page.getByText(msg)).toBeVisible();
}


async expectAdminUserRecordExistByUserName(username){

if(username?.trim()){
    await expect(this.page.locator(".oxd-table-body").locator(".oxd-table-row").filter({hasText:username})).toBeVisible();
}

}

async expectAdminUserRecordsExistByUserRole(userrole){
    if(userrole?.trim()){
        const rows = this.page.locator(".oxd-table-body").locator(".oxd-table-row").filter({hasText:userrole});
        expect(await rows.count()).toBeGreaterThan(0);
    }

}

async expectAdminUserRecordsExistByEmployeeName(fullname){

    //const employeename = middlename == "" ? firstname+" "+lastname:firstname+middlename+" "+lastname;
    if(fullname?.trim()){
        const rows = this.page.locator(".oxd-table-body").locator(".oxd-table-row").filter({hasText:fullname});
        expect(await rows.count()).toBeGreaterThan(0);
    }

}

async expectAdminUserRecordsExistByStatus(status){
     if(status?.trim()){
        const rows = this.page.locator(".oxd-table-body").locator(".oxd-table-row").filter({hasText:status});
        expect(await rows.count()).toBeGreaterThan(0);
    }

}

async expectNoRecordsFoundMessageValidation(msg){
    await expect(this.page.locator(".oxd-toast-container.oxd-toast-container--bottom").getByText(msg)).toBeVisible();
    //await expect(this.page.locator(".oxd-toast-container.oxd-toast-container--bottom").getByText(msg)).toBeHidden();

}


async expectAdminUserRecordNoExistByUserName(username){
if(username?.trim()){
    await expect(this.page.locator(".oxd-table-body").locator(".oxd-table-row").filter({hasText:username})).not.toBeVisible();
}

}

async expectAdminUserRecordsNoExistByUserRole(userrole){
    if(userrole?.trim()){
        const rows = this.page.locator(".oxd-table-body").locator(".oxd-table-row").filter({hasText:userrole});
        expect(await rows.count()).toBe(0);
    }

}

async expectAdminUserRecordsNoExistByEmployeeName(fullname){

    //const employeename = middlename == "" ? firstname+" "+lastname:firstname+middlename+" "+lastname;
    if(fullname?.trim()){
        const rows = this.page.locator(".oxd-table-body").locator(".oxd-table-row").filter({hasText:fullname});
        expect(await rows.count()).toBe(0);
    }

}

async expectAdminUserRecordsNoExistByStatus(status){
     if(status?.trim()){
        const rows = this.page.locator(".oxd-table-body").locator(".oxd-table-row").filter({hasText:status});
        expect(await rows.count()).toBe(0);
    }

}


}