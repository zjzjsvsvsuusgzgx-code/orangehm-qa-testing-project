import mysql from 'mysql2/promise';

async function createDbConnection() {
    return mysql.createConnection({
        host: process.env.DB_HOST,
        port: Number(process.env.DB_PORT),
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME,
        dateStrings: ['DATE'],
    });

}


export async function  getEmployeeNumber(empNumber){
    const connection = await createDbConnection();

    try{
        const [rows] = await connection.execute(
            `select emp_number, employee_id, emp_firstname, emp_middle_name, emp_lastname
            from hs_hr_employee where emp_number=?`,[empNumber]
        );
        return rows;
    } finally {
        await connection.end()
    }
}


export async function  get_hs_hr_employee(empNumber){
    const connection = await createDbConnection();

    try{
        const [rows] = await connection.execute(
            `select e.emp_number,
            e.employee_id,
            e.emp_lastname,
            e.emp_firstname,
            e.emp_middle_name,
            e.emp_nick_name,
            e.emp_smoker,
            e.ethnic_race_code,
            e.emp_birthday,
            e.nation_code,
            e.emp_gender,
            e.emp_marital_status,
            e.emp_ssn_num,
            e.emp_sin_num,
            e.emp_other_id,
            e.emp_dri_lice_num,
            e.emp_dri_lice_exp_date,
            e.emp_military_service,
            e.emp_status,
            e.job_title_code,
            e.eeo_cat_code,
            e.work_station,
            e.emp_street1,
            e.emp_street2,
            e.city_code,
            e.coun_code,
            e.provin_code,
            e.emp_zipcode,
            e.emp_hm_telephone,
            e.emp_mobile,
            e.emp_work_telephone,
            e.emp_work_email,
            e.sal_grd_code,
            e.joined_date,
            e.emp_oth_email,
            e.termination_id,
            e.custom1,
            e.custom2,
            e.custom3,
            e.custom4,
            e.custom5,
            e.custom6,
            e.custom7,
            e.custom8,
            e.custom9,
            e.custom10,
            e.purged_at
            from hs_hr_employee as e
            left join ohrm_job_title as j
            on e.job_title_code = j.id
            where emp_number=?`,[empNumber]
        );
        return rows;
    } finally {
        await connection.end()
    }
}




export async function get_hs_hr_emp_attachment(empNumber){
    const connection = await createDbConnection();
    try{
        const [rows] = await connection.execute(
            `select emp_number, eattach_id, eattach_desc, eattach_filename, eattach_size, eattach_attachment, eattach_type,screen,attached_by, attached_by_name,attached_time
            from hs_hr_emp_attachment
            where emp_number=?`,[empNumber]
        );
        return rows;
    } finally {
        await connection.end()
    }
}


export async function get_ohrm_job_info(empNumber){
    const connection = await createDbConnection();
    try{
        const [rows] = await connection.execute(
            `select  t.id AS job_title_id,
    t.job_title,
    c.id AS category_id,
    c.name AS category_name,
    sa.id AS specification_attachment_id,
    sa.job_title_id AS attachment_job_title_id,
    sa.file_name AS specification_file_name,
    su.id as subunit_id,
    su.name as subunit_name
FROM hs_hr_employee AS e
LEFT JOIN ohrm_job_title AS t
    ON e.job_title_code = t.id
LEFT JOIN ohrm_job_category AS c
    ON e.eeo_cat_code = c.id
LEFT JOIN ohrm_job_specification_attachment AS sa
    ON sa.job_title_id = t.id
    left join ohrm_subunit as su
    on su.id = e.work_station
            where emp_number=?`,[empNumber]
        );
        return rows;
    } finally {
        await connection.end()
    }

}



export async function getUserInfo(empNumber){
     const connection = await createDbConnection();

    try{
        const [rows] = await connection.execute(
            `select u.id as sysId, u.user_role_id as rId, r.name as rName, r.display_name, u.emp_number, u.user_name as userName, u.user_password as userPwd, u.deleted as deleted, u.status as Status, u.date_entered, u.date_modified, u.modified_user_id, u.created_by
            from ohrm_user as u
            left join ohrm_user_role as r
            on r.id = u.user_role_id
            where u.emp_number =? and u.deleted =0`,[empNumber]
            );
        return rows;
    } finally {
        await connection.end()
    }

}

