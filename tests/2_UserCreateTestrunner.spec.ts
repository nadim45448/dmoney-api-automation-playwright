import {test, expect} from '@playwright/test';
import { reloadEnv, saveEnvVar } from '../utils/utils';
import { createUserRequest, CreateUserPayload } from '../service/createUser.service';
import * as dotenv from 'dotenv';
dotenv.config();

test("Admin can create user successfully", async({request})=>{
    const payLoad={
        
        name: "nadim",
        email: "nadim54@gmail.com",
        password: "1234",
        phone_number: "01204876558",
        nid: "123456789",
        role: "Customer"
    }

    const response =  await createUserRequest(request, payLoad as CreateUserPayload, process.env.admin_token);
    console.log(response);
    expect(response.message).toContain("User created");
    saveEnvVar("UserId", response.user.id);
    reloadEnv();

});