import {test, expect} from '@playwright/test';
import { loginRequest } from '../service/login.service';
import { saveEnvVar } from '../utils/utils';

test("Admin can login successfully", async({request})=>{

    const payLoad={
        email:"admin@roadtocareer.net",
        password: "1234"
    }

    const response = await loginRequest(request, payLoad);
    // expect(response).toHaveProperty("token");
    saveEnvVar("admin_token", response.token);
    // console.log(response);
})