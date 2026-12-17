import {expect} from "@playwright/test";
import { PersonalDetailsFormPage } from "../pages/PersonalDetailsFormPage";

export const PeraonalDetailsValidationMessages = {REAUIRED:"Required", INVALID:"Invalid",  UPDATED:"Successfully Updated", EMPLOYEEID_EXISTED:"Employee Id already exists"};

export const AttachmentValidationMessages = {REAUIRED:"Required",OVERSIZE:"Attachment Size Exceeded", TYPE_ERROR:"File type not allowed", SAVED:"Successfully Saved"};

export class PersonalDetailsWorkFlow{
     /** @param {import('@playwright/test').Page} page */
    constructor(page){
        this.page = page;
        this.homepage = new PersonalDetailsFormPage(page);
    }


//personal details
async setEmployeeFirstName(FirstName=""){
    await this.homepage.fillEmployeeFirstName(FirstName);
}

async setEmployeeMiddleName(MiddleName=""){
    await this.homepage.fillEmployeeMiddleName(MiddleName);
}

async setEmployeeLastName(LastName=""){
    await this.homepage.fillEmployeeLastName(LastName);
}

async setEmployeeId(employeeId=""){
    await this.homepage.fillEmployeeId(employeeId);
}

async setOtherId(employeeOtherId=""){
    await this.homepage.fillOtherId(employeeOtherId);
}

async setDriverLicenseNumber(licneseNumber=""){
    await this.homepage.fillDriverLicenseNumber(licneseNumber);
}


async setLicenseNumberExpireDate(licenseNumberExpireDate=""){
    await this.homepage.fillLicenseNumberExpireDate(licenseNumberExpireDate);
}

async setNationality(nationality=""){
    await this.homepage.fillNationality(nationality);

}

async setMaritalStatus(maritalStatus=""){
    await this.homepage.fillMaritalStatus(maritalStatus);

}

async setDateOfBirth(birthDate=""){
   await this.homepage.fillDateOfBirth(birthDate);
}

async setGender(gender=""){

    await this.homepage.fillGender(gender);

}

async savePersonalDetials(){
    await this.homepage.clickPersonalDetailsSaveButton();
}



async verifyPersonalDetails(personalDetailsData={}){

    const name = [personalDetailsData.FirstName, personalDetailsData.MiddleName, personalDetailsData.LastName].filter(name=>name != null).join(" ");
     console.log(" in verifyPersonalDetails, name:", name);
    await this.homepage.waitLoaded(name);

    if(personalDetailsData.FirstName?.trim()){
        await expect(this.homepage.FirstNameInputBox).toHaveValue(personalDetailsData.FirstName);
    }
    if(personalDetailsData.MiddleName?.trim()){
        await expect(this.homepage.MiddleNameInputBox).toHaveValue(personalDetailsData.MiddleName);
    }
    if(personalDetailsData.LastName?.trim()){
       await expect(this.homepage.LastNameInputBox).toHaveValue(personalDetailsData.LastName);
    }
    if(personalDetailsData.EmployeeId?.trim()){
        await expect(this.homepage.EmloyeeIdInputBox).toHaveValue(personalDetailsData.EmployeeId);
    }
    if(personalDetailsData.OtherId?.trim()){
        await expect(this.homepage.OtherIdInputBox).toHaveValue(personalDetailsData.OtherId);
    }

    if(personalDetailsData.DriverLicenseNumber?.trim()){
        await expect(this.homepage.DriverLicenseNumberInputBox).toHaveValue(personalDetailsData.DriverLicenseNumber);

    }
    if(personalDetailsData.LicenseExpiryDate?.trim()){
        await expect(this.homepage.LicenseNumberExpireDateInput).toHaveValue(personalDetailsData.LicenseExpiryDate);
    }
    if(personalDetailsData.Nationality?.trim()){
        await expect(this.homepage.NationalitySelectionText).toHaveText(personalDetailsData.Nationality);
    }

    if(personalDetailsData.MaritalStatus?.trim()){
        await expect(this.homepage.MaritalStatusSelectionText).toHaveText(personalDetailsData.MaritalStatus);
    }

    if(personalDetailsData.DateOfBirth?.trim()){
        await expect(this.homepage.DateOfBirthInput).toHaveText(personalDetailsData.DateOfBirth);
    }
     if(personalDetailsData.Gender?.trim()){
        if(personalDetailsData.Gender=="Female"){
            expect(await this.homepage.FemaleButton.locator(".oxd-radio-input").isChecked()).toBe(true);
        }
        if(personalDetailsData.Gender=="Male"){
            expect(await this.homepage.MaleButton.locator(".oxd-radio-input").isChecked()).toBe(true);
        }
    }

}

//attachment
async addAttachment(){
    await expect(this.homepage.AttachmentAddButton).toBeVisible({timeout:10000});
    await this.homepage.clickAttachmentAddButton();
}

async browseAttachment(){
    await expect(this.homepage.BrowseAttachmentButton).toBeVisible({timeout:10000});
    await this.homepage.clickBrowseAttachmentButton();
}


async selectAttachmentPath(filepath){
    console.log("filepath:", filepath);
    const filename = filepath.split("/");
    if(filename[filename.length-1] ?.trim()){
    await this.homepage.selectAttachmentPath(filepath);
    }
}

async setComment(comment){
    await this.homepage.fillCommentText(comment);

}

async saveAttachment(){
    await this.homepage.clickAttachmentSaveButton();

}

async cancelSavingAttachment(){
     await this.homepage.clickAttachmentCancelSavingButton();
}


async verifyAttachmentValidationMessageVisible(msg){
        await this.homepage.expectAttachmentVailationMessageVisible(msg);
}


async verifyAttachmentAdded(filename){
    const row = this.homepage.AttachmentTable.locator(".oxd-table-row").filter({hasText:filename});
    await expect(row).toBeVisible();
}


async verifyAttachmentDeleted(filename){
    const row = this.homepage.AttachmentTable.locator(".oxd-table-row").filter({hasText:filename});
    await expect(row).not.toBeVisible();
}

async verifyAttachmentRecord(filenamelist){
        if(Array.isArray(filenamelist)){
        for(let i = 0; i< filenamelist.length; i++){
            await this.verifyAttachmentAdded(filenamelist[i]);
        }
        }
        else{
            await this.verifyAttachmentAdded(filenamelist);
        }
}



async verifyFirstNameRequried(msg){
        await this.homepage.expectFirstnameRquiredMessageVisible(msg);
}

async verifyLastNameRequried(msg){
        await this.homepage.expectLastnameRquiredMessageVisible(msg);
}

async verifyEmployeeIdDuplicated(msg){
        await this.expectEmployeeIdExistMessageVisible(msg);
    }


async verifyValidationMessageVisible(msg){
        await this.homepage.expectValidationMessageVisible(msg);
}


async verifyisOnCurrentPage(empNumber){

    await expect(this.page).toHaveURL(new RegExp(`/pim/viewPersonalDetails/empNumber/${empNumber}(?:[/?#]|$)`));
}



}