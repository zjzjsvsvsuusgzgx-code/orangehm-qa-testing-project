import {expect, firefox} from "@playwright/test";
import { copyFileSync } from "node:fs";
import { convertProcessSignalToExitCode } from "node:util";

/**
 * @typedef  {Object} req_create_employee
 * @property {string} [firstName]
 * @property {string} [middleName]
 * @property {string} [lastName]
 * @property {number} [employeeId]

 *
 *
 */

/**
 * @typedef  {Object} resp_create_employee
 * @property {string} [firstName]
 * @property {string} [middleName]
 * @property {string} [lastName]
 * @property {number} [employeeId]
 * @property {string} [terminationId]
 * @property {number} [empNumber]
 */

/**
 * * @typedef  {Object} req_create_user
 * @property {string} [username]
 * @property {string} [password]
 * @property {boolean} [status]
 * @property {number} [userRoleId]
 * @property {number} [empNumber]
 */

/**
 * * @typedef  {Object} resq_create_user
 * @property {number} [id]
 * @property {string} [userName]
 * @property {boolean}[deleted]
 * @property {string} [password]
 * @property {boolean} [status]
 * @property {resp_create_employee} [employee]
 * @property {userRole} [userrole]
 */

/**
 * @typedef {Object} userRole
 *@property {number} [id]
 *@property {string} [name]
 *@property {string} [displayname]
 */


 /**
 * * @typedef  {Object} req_update_user
 * @property {string} [username]
 * @property {string} [password]
 * @property {boolean}} [changePassword]
 *
 * @property {boolean} [status]
 * @property {number} [userRoleId]
 * @property {number} [empNumber]
 */


/**
 * @typedef  {Object} req_search_employee
 * @property {string} [includeEmployees]
 * @property {string} [nameOrId]
 *  @property {string} [jobTitleId]
 * @property {number} [empNumber]
 * @property {number} [employeeId]
 */

/**
 * @typedef  {Object} resp_search_employee
 * @property {number} [empNumber]
 *  @property {string} [firstName]
 * @property {string} [middleName]
 * @property {string} [lastName]
 * @property {number} [employeeId]
 * @property {string} [terminationId]
 * @property {resp_jobTitle}[jobTitle]
 * @property {resp_subunit} [subunit]
 * @property {resp_empStatus}[empStatus]
 * @property {string} [supervisors]
 */


/**
 * @typedef {Object} req_Attachment
 * @property {string} [name]
 * @property {string} [type]
 * @property {string} [size]
 * @property {string} [base64]
 * @property {string} [description]
 *
 */


/**
 * @typedef {Object} resp_Attachment
 * @property {string} [filename]
 * @property {string} [fileType]
 * @property {string} [size]
 * @property {number} [id]
 * @property {string} [description]
 * @property {number} [attachedBy]
 * @property {string} [attachedByName]
 * @property {string} [attachedTime]
 * @property {string} [attachedDate]
 * @property {number} [empNumber]
 * @property {string} [screen]
 *
 */

/**
 * @typedef {Object} req_Nationality
 * @property {number} [id]
 */

/**
 * @typedef {Object} resp_Nationality
 * @property {number} [id]
 * @property {string} [name]
 */


/**
 * @typedef {Object} resp_PersonalDetails
 * @property {string} [firstName]
 * @property {string} [middleName]
 * @property {string} [lastName]
 * @property {number} [employeeId]
 * @property {string} [otherId]
 * @property {string} [drivingLicenseNo]
 * @property {string} [drivingLicenseExpiredDate]
 * @property {string} [gender]
 * @property {string} [maritalStatus]
 * @property {string} [birthday]
 * @property {resp_Nationality} [nationality]
 * @property {string} [terminationId]
 * @property {number} [empNubmer]
 *
 */


/**
 * @typedef {Object} req_PersonalDetails
 * @property {string} [firstName]
 * @property {string} [middleName]
 * @property {string} [lastName]
 * @property {number} [employeeId]
 * @property {string} [otherId]
 * @property {string} [drivingLicenseNo]
 * @property {string} [drivingLicenseExpiredDate]
 * @property {string} [gender]
 * @property {string} [maritalStatus]
 * @property {string} [birthday]
 * @property {number} [nationalityId]
 * @property {string} [terminationId]
 * @property {req_Attachment} [attachment]
 *
 */

/***********************************************/
/**
 * @typedef {Object} req_contractAttachment
 * @property {string} [name]
 * @property {string} [type]
 * @property {string} [size]
 * @property {string} [base64]
 */


/**
 * @typedef {Object} resp_contractAttachment
 * @property {number} [id]
 * @property {string} [filename]
 * @property {string} [fileType]
 * @property {number} [attachedBy]
 * @property {string} [attachedByName]
 * @property {string} [attachedTime]
 * @property {string} [attachedDate]
 */


/**
 * @typedef {Object} req_contract
 * @property {string} [startDate]
 * @property {string} [endDate]
 * //deleteCurrent, replaceCurrent
 * @property {string} [currentContractAttachment]
 * @property {req_contractAttachment} [contractAttachment]

 */

/**
 * @typedef {Object} resp_contract
 * @property {string} [startDate]
 * @property {string} [endDate]
 * @property {resp_contractAttachment} [contractAttachment]
 */


/****************************** */

/**
 * * @typedef {Object} resp_jobTitle
 * * @property {number} [id]
 * @property {string} [title]
 * @property {boolean} [isDeleted]
 */
/**
 * * @typedef {Object} resp_jobSpecificationAttachment
 * * @property {number} [id]
 * @property {string} [filename]
 * @property {boolean} [isDeleted]
 */

/**
 * * @typedef {Object} resp_empStatus
 * * @property {number} [id]
 * @property {string} [name]
 */

/**
 * * @typedef {Object} resp_jobCategory
 * * @property {number} [id]
 * @property {string} [name]
 *  @property {string} [unitId]
 */

/**
 * * @typedef {Object} req_jobCategory
 * * @property {number} [id]
 * @property {string} [name]
 *  @property {string} [unitId]
 */

/**
 * * @typedef {Object} resp_location
 * * @property {number} [id]
 * @property {string} [name]
 */

/**
 * * @typedef {Object} resp_employeeTerminationRecord
 * * @property {number} [id]
 * @property {string} [date]
 */

/**
 * * @typedef {Object} resp_subunit
 * * @property {number} [id]
 * @property {string} [name]
 */


/**
 * @typedef {Object} req_JobDetials
 * @property {string} [joinedDate]
 * @property {number} [jobTitleId]
 * @property {number} [jobCategoryId]
 * @property {number} [subunitId]
 *
 */

/**
 * @typedef {Object} resp_JobDetials
 * @property {number} [empNumber]
 * @property {string} [joinedDate]
 * @property {resp_jobTitle} [jobTitle]
 * @property {resp_jobSpecificationAttachment} [jobSpecificationAttachment]
 * @property {resp_empStatus} [empStatus]
 * @property {resp_jobCategory} [jobCategory]
 * @property {resp_subunit} [subunit]
 * @property {resp_location} [location]
 * @property {resp_employeeTerminationRecord} [employeeTerminationRecord]
 *
 */

/**
 * * @typedef {Object} resp_Job
 * @property {resp_JobDetials} [jobDetialsData]
 * @property {resp_contract} [contractData]
 */


export class EmployeeApiClient {
    constructor(request){
        this.request  = request;
        this.EMP_BASE_URL = "http://localhost:8080/web/index.php/api/v2/pim/employees";
        this.EMP_JOB_TITLES_URL = "http://localhost:8080/web/index.php/api/v2/admin/job-titles";
        this.EMP_SUB_UNITS_URL = "http://localhost:8080/web/index.php/api/v2/admin/subunits";
        this.EMP_JOB_CATEGORIES_URL = "http://localhost:8080/web/index.php/api/v2/admin/job-categories"
        this.USER_BASE_URL = "http://localhost:8080/web/index.php/api/v2/admin/users";
    }


/**
   * @param {req_create_employee} data
   * @returns {Promise <resp_create_employee>}
*/
    async createEmployee(data){
    const responseCreate = await this.request.post(this.EMP_BASE_URL, {data:data});
    const responseCreateBody = await responseCreate.json();
    expect(responseCreate.status()).toBe(200);
    return responseCreateBody.data;
   }




/**
 * @param {number} empNumber
 * @returns {Promise <number>}
 *
*/
async deleteEmployee(empNumber){
    const empData = Array.isArray(empNumber) ? {ids:empNumber}:{ids:[empNumber]};
    const responseDelete = await this.request.delete(this.EMP_BASE_URL, {data:empData});
    const responseDeleteData = await responseDelete.json();
    expect(responseDelete.status()).toBe(200);
    return responseDeleteData.data;
}




/**
   * @param {req_search_employee} data
   * @returns {Promise<resp_search_employee>}
   */
async searchEmployee(data){
    const responseSearch = await this.request.get(this.EMP_BASE_URL, {params:data});
    const responseSearchBody = await responseSearch.json();
    expect(responseSearch.status()).toBe(200);
        return responseSearchBody.data;
}



/***
 * @returns {Promise<resp_jobTitle>}
 */

async getJobTitles(jobid){
    const url = jobid===undefined ? this.EMP_JOB_TITLES_URL:`${this.EMP_JOB_TITLES_URL}/${jobid}`
    const responseSearch = await this.request.get(url);
    const responseSearchBody = await responseSearch.json();
    //console.log("getJobTitles:", JSON.stringify(responseSearchBody, null,2));
    expect(responseSearch.status()).toBe(200);
    return responseSearchBody.data;
}

/***
 * @returns {Promise<resp_jobTitle>}
 */
async getJobTitleByName(name){
        const jobTilte = await this.getJobTitles();
        const matched = jobTilte.find(item=>item.title === name);
        if(!matched){
            throw new Error(`can not find position:${name}`);
        }
        return matched;
}

/**
 * @returns {Promise<resp_subunit>}
 */
async getSubUnits(subunitid){
    const url = subunitid === undefined ? this.EMP_SUB_UNITS_URL:`${this.EMP_SUB_UNITS_URL}/${subunitid}`
    const responseSearch = await this.request.get(url);
    const responseSearchBody = await responseSearch.json();
    //console.log("getSubUnits:", JSON.stringify(responseSearchBody, null,2));
    expect(responseSearch.status()).toBe(200);
    return responseSearchBody.data;

}

/**
 * @returns {Promise<resp_subunit>}
 */
async getSubUnitByName(name){
     const subunit = await this.getSubUnits();
     const matched = subunit.find(item=>item.name === name);
     if(!matched){
            throw new Error("can not find sub unit:", name);
     }
     return matched;
}


/**
 *
 * @param {number} empNumber
 * @returns {Promise<resp_PersonalDetails}
 */
async getPersonalDetails(empNumber){
    const url = `${this.EMP_BASE_URL}/${empNumber}/personal-details`;
    const response = await this.request.get(url);
    expect(response.status()).toBe(200);
    const responseBody = await response.json();
    return responseBody.data;
}

 /**
   * @param {number} empNumber
   * @param {req_PersonalDetails} data
   * @returns {Promise<resp_PersonalDetails>}
   */
async putPersonalDetails(empNumber, data){
    //console.log("putPersonalDetails request:", JSON.stringify(data, null,2));
    const url = `${this.EMP_BASE_URL}/${empNumber}/personal-details`;
    const response = await this.request.put(url, {data:data});
    expect(response.status()).toBe(200);
    const responseBody = await response.json();
    return responseBody.data;
}


/**
 * @param {number} empNumber
   * @param {req_Attachment} data
   * @returns {Promise<resp_Attachment>}
   */

async postPersonalDetailsAttachment(empNumber, data){
    const url = `${this.EMP_BASE_URL}/${empNumber}/screen/personal/attachments`;
    const response = await this.request.post(url, {data:{attachment:data}});
    expect(response.status()).toBe(200);
    const responseBody = await response.json();
    return responseBody.data;
}


/**
 * @param {number} empNumber
   * @returns {Promise<resp_Attachment>}
   */

async getPersonalDetailsAttachment(empNumber){
    const url = `${this.EMP_BASE_URL}/${empNumber}/screen/personal/attachments`;
    const response = await this.request.get(url);
    expect(response.status()).toBe(200);
    const responseBody = await response.json();

        return responseBody.data;

}


/**
 * @param {number} empNumber
 * @returns {Promise<resp_JobDetials>}
 */

async getJobDetails(empNumber){
    const url = `${this.EMP_BASE_URL}/${empNumber}/job-details`;
    const response = await this.request.get(url);
    expect(response.status()).toBe(200);
    const responseBody = await response.json();
    return responseBody.data;
}


/**
   * @param {number} empNumber
   * @param {req_JobDetials} data
   * @returns {Promise<resp_JobDetials>}
   */
async putJobDetails(empNumber, data){
    const url = `${this.EMP_BASE_URL}/${empNumber}/job-details`;
    const response = await this.request.put(url, {data:data});
    expect(response.status()).toBe(200);
    const responseBody = await response.json();
    return responseBody.data;
}



/**
 * @param {number} empNumber
   * @returns {Promise<resp_Attachment>}
   */
async getJobDetailsAttachment(empNumber){
    const url = `${this.EMP_BASE_URL}/${empNumber}/screen/job/attachments`;
    const response = await this.request.get(url);
    expect(response.status()).toBe(200);
    const responseBody = await response.json();

        return responseBody.data;
}

/**
 * @param {number} empNumber
 * @param {req_Attachment} data
   * @returns {Promise<resp_Attachment>}
   */
async postJobDetailsAttachment(empNumber,data){
    const url = `${this.EMP_BASE_URL}/${empNumber}/screen/job/attachments`;
    const response = await this.request.post(url, {data:data});
    expect(response.status()).toBe(200);
    const responseBody = await response.json();
    return responseBody.data;
}


/**
 * @param {number} empNumber
   * @returns {Promise<resp_contract>}
   */
async getEmployeeContract(empNumber){
    const url = `${this.EMP_BASE_URL}/${empNumber}/employment-contract`;
    const response = await this.request.get(url);
    expect(response.status()).toBe(200);
    const responseBody = await response.json();
    return responseBody.data;
}

/**
 *
 * @param {req_contract} data
 *  * @returns {Promise<resp_contract>}
 *
 */
async putEmployeeContract(empNumber, data){
    const url = `${this.EMP_BASE_URL}/${empNumber}/employment-contract`;
    const response = await this.request.put(url,{data:data});
    expect(response.status()).toBe(200);
    const responseBody = await response.json();
    return responseBody.data;
}



/**
 * @param {number} empNumber
   * @returns {Promise<resp_create_employee>}
   */

async getEmployeeInfo(empNumber){
    const url = empNumber === undefined ? this.EMP_BASE_URL:`${this.EMP_BASE_URL}/${empNumber}`;
    const response = await this.request.get(url);
    expect(response.status()).toBe(200);
    const responseBody = await response.json();
    return responseBody.data;
}

/**
   * @returns {Promise<resp_jobCategory>}
   */
async getJobCategories(id){
    const url = id === undefined ? this.EMP_JOB_CATEGORIES_URL:`${this.EMP_JOB_CATEGORIES_URL}/${id}`;
    const response = await this.request.get(url);
    expect(response.status()).toBe(200);
    const responseBody = await response.json();
    return responseBody.data;
}

/**
 * @returns {Promise<resp_jobCategory>}
 */
async getJobCategoryByName(name){
    const category = await this.getJobCategories();
     const matched = category.find(item=>item.name === name);
     if(!matched){
            throw new Error("can not find category:", name);
     }
     return matched;
}

/**
 *
 * @param {*} id
 * @return {Promise<resp_Nationality}
 */

async getNationalities(id){
     const url = id === undefined ? "http://localhost:8080/web/index.php/api/v2/admin/nationalities":`http://localhost:8080/web/index.php/api/v2/admin/nationalities/${id}`;
    const response = await this.request.get(url);
    expect(response.status()).toBe(200);
    const responseBody = await response.json();
    return responseBody.data;


}
/**
 * @returns {Promise<resp_Nationality>}
 */
async getNationalityByName(name){
    const nationality = await this.getNationalities();
     const matched = nationality.find(item=>item.name === name);
     if(!matched){
            throw new Error("can not find nationality:", name);
     }
     return matched;
}




/**
 * @typedef  {Object} SystemUserData
 * @property {string} [username]
 * @property {string} [password]
 * @property {string} [status]
 * @property {string} [userRoleId]
 * @property {string} [empNumber]
 * @property {string} [nameOrId]
 * @property {string} [middlename]
 * @property {string} [lastname]
 * @property {string} [changePassword]
 *changePassword false
  status:true or false
userRoleId:ESS for 2 Admin for 1
 */



/**
   * @param {req_create_user} userdata
   * @returns {Promise<resq_create_user>}
   */
    async createUser(userdata){

        const responseCreate = await this.request.post(this.USER_BASE_URL,{data:userdata});
        const responseCreateBody = await responseCreate.json();

        expect(responseCreate.status()).toBe(200);
        return responseCreateBody.data;
    }

/**
   * @returns {Promise<resq_create_user>} data
   */
    async searchUser(data){
    //console.log("searchUser request:", JSON.stringify(data, null,2));
    const responseSearch = await this.request.get(this.USER_BASE_URL, {params:data});
    const responseSearchBody = await responseSearch.json();
    //console.log("searchUser response:", JSON.stringify(responseSearchBody, null,2));
    expect(responseSearch.status()).toBe(200);
    return responseSearchBody.data;
    }


    /**
   * @param {req_update_user} userdata
   * @returns {Promise<resq_create_user>}
   */
    async updateUser(userdata, userId){

        const responseUpdate = await this.request.put(`${this.USER_BASE_URL}/${userId}`,{data:userdata});
        const responseUpdateBody = await responseUpdate.json();

        expect(responseUpdate.status()).toBe(200);
        return responseUpdateBody.data;
    }
}