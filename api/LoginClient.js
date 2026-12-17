import{expect} from "@playwright/test";
import { AdminApiClient,AdminApiData } from "./AdminApiClient";

const LOIGN_URL = "http://localhost:8080/web/index.php/auth/login";
const VALIDATION_URL = "http://localhost:8080/web/index.php/auth/validate";
const DASHBOARD_URL = "http://localhost:8080/web/index.php/dashboard/index";

export class LoginClient{
    constructor(request){
        this.request = request;
    }

    async login(username, password){
           let loginResponse = await this.request.get(LOIGN_URL);
           expect(loginResponse.status()).toBe(200);
           const html = await loginResponse.text();
           console.log("html:", html);
           const match  = html.match(/:token="&quot;([^&]+)&quot;"/);
            const token = match?.[1];
            console.log("token:", token);
            if (!token) {
              throw new Error("Login CSRF token not found");
            }
            loginResponse = await this.request.post(VALIDATION_URL,{form:{ _token:token, username:username, password:password}, maxRedirects:0});
            expect(loginResponse.status()).toBe(302);
            console.log("response:",loginResponse);
            loginResponse = await this.request.get(DASHBOARD_URL);
            expect(loginResponse.status()).toBe(200);


             const adminApiData = new AdminApiData();
                    adminApiData.username = username;
                    const adminData = await adminApiData.formatUserNameData();
                    const adminApiClient = new AdminApiClient(this.request);
                    const data = await adminApiClient.searchUser(adminApiClient.ADMIN_BASE_URL, adminData);
                    let firstname =data.data[0].employee.firstName;
                    let middlename = data.data[0].employee.middleName;
                    let lastname = data.data[0].employee.lastName;
                    const employeename = [firstname,middlename,lastname].join(" ");

                    return {username:username, password:password, employeename:employeename};
    }

}