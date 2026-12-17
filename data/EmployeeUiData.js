/**
 * @typedef {Object} PersonalDetailsUiData
        @property {string} FirstName
        @property {string} MiddleName
        @property {string} LastName
        @property {string} EmployeeId
        @property {string} OtherId
        @property {string} DriverLicenseNumber
        @property {string} LicenseExpiryDate
        @property {string} Nationality
        @property {string} MaritalStatus
        @property {string} DateOfBirth
        @property {string} Gender
**/
export{};

/**
 * @typedef {Object} JobUiData
*  @property {string} joined_date
* @property {string} job_title
* @property {string} job_sepc
* @property {string} sub_unit
* @property {string} location
* @property {string} employment_status
* @property {Object} ContractDetailsUiData
* @property {Object} JobAttachmentData
**/
export{};

/**
 * @typedef {Object} ContractDetailsUiData
*  @property {string} start_date
* @property {string} end_date
* @property {string} filename
**/
export{};

/**
 * @typedef {Object} JobAttachmentData
 * @property {string} [name]
 * @property {string} [type]
 * @property {string} [size]
 * @property {string} [base64]
 * @property {string} [description]
 *
 */
export{};

/**
* @typedef {Object} SystemUserUiData
* @property {string} [username]
* @property {string} [userrole]
* @property {string} [firstname]
* @property {string} [middlename]
* @property {string} [lastname]
* @property {string} [fullname]
*
* //Enabled or Disabled
* @property {string} [status]
* @property {string} [password]
* @property {string} [confirmpassword]
 */
export{};

/**
 * @param {JobUiData} data
 **/

export function jobDetailsUiData(data){
    return data;
}

/**
 * @param {ContractDetailsUiData} data
 **/
export function contratcDetailsUiData(data){
     return data;
}


/**
 * @param {JobAttachmentData} data
 **/
export function jobAttachmentDetailData(data){
     return data;

}



/**
 * @param {SystemUserUiData} data
 *@returns {Promise<SystemUserUiData>}
 **/
export function systemUserUiData(data){
    return data;
}


/**
 * @param {PersonalDetailsUiData} data
  *@returns {Promise<PersonalDetailsUiData>}
 **/
export function personalDetailsUiData(data){
return data;
}

