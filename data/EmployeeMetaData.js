
const firstNames = [
        "Alice",
        "Emma",
        "Olivia",
        "Sophia",
        "Mia",
        "Lucas",
        "Ethan",
        "James",
        "Daniel",
        "Henry"
    ];

const lastNames = [
        "Wang",
        "Zhang",
        "Li",
        "Chen",
        "Liu",
        "Smith",
        "Brown",
        "Wilson",
        "Taylor",
        "Martin"
    ];

/**
 *@typedef {Object} EmployeeData
 * @property {string} [firstname]
 *  @property {string} [middlename]
 *  @property {string} [lastname]
 *  @property {string} [fullname]
 *  @property {string} [id]
 *  @property {string} [loginstatus]
 *  @property {string} [username]
 *  @property {string} [password]
 *  @property {string} [confirmpassword]
 *  @property {string} [enablelogin]
 * @property {string} [userrole]
 */

 /**
  *
  * @param {EmployeeData} overrides
  * @returns {Promise<EmployeeData>}
  */
    export function EmployeeMetaData(overrides){
        const baseFirstName =firstNames[Math.floor(Math.random() * firstNames.length)];
        const suffix =`${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
        const firstName = `${baseFirstName}${suffix}`;
        const random_id = Math.floor((Math.random()*90000000+10000000)).toString();
        const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];

        return {
        firstname       : firstName,
        middlename      : "",
        lastname        : lastName,
        fullname        : [firstName, "", lastName].join(" "),
        employee_id              : `${random_id}`,
        loginstatus     : true,//true or false
        username        : `qa_${suffix}`,
        password        : "",
        confirmpassword : "",
        enablelogin     : false,// false for not create system account by default
        userrole        : "ESS",
        ...overrides,
        }

    }




