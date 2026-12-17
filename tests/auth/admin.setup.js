
import { test as setup, expect } from "@playwright/test";
import "dotenv/config";

const authAdminFile = "playwright/.auth/admin.json";

const username = process.env.QA_ADMIN_USERNAME;
const password = process.env.QA_ADMIN_PASSWORD;
if(!username || !password){
  throw new Error("not found username and password!!");
}
console.log("username:", username);
console.log("password already set:", Boolean(password));

setup("authenticate_admin", async ({ page }) => {

   let loginResponse = await page.request.get("http://localhost:8080/web/index.php/auth/login");
   expect(loginResponse.status()).toBe(200);
   const html = await loginResponse.text();
   console.log("html:", html);

    const match  = html.match(/:token="&quot;([^&]+)&quot;"/);
    const token = match?.[1];
    console.log("token:", token);
    if (!token) {
      throw new Error("Login CSRF token not found");
    }
    loginResponse = await page.request.post("http://localhost:8080/web/index.php/auth/validate",{form:{ _token:token, username:username, password:password}, maxRedirects:0});

    expect(loginResponse.status()).toBe(302);
    console.log("response:",loginResponse);

    loginResponse = await page.request.get("http://localhost:8080/web/index.php/dashboard/index");
    expect(loginResponse.status()).toBe(200);

    await page.context().storageState({
        path: authAdminFile
    });

    console.log("page context:",
    await page.context().cookies());

});

