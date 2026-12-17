import {expect} from "@playwright/test";
import { IndexFormPage } from "./IndexFormPage";


export class DashBoardFormPage{
    constructor(page){
        this.page= page;
    }


    async isCurrentPage(){
        return await this.page.url().includes("dashboard/index");
    }



}


