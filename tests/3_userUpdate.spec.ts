import {test, expect} from '@playwright/test';
import { reloadEnv, saveEnvVar } from '../utils/utils';
import { updateUserRequest, UpdateUserPayload } from '../service/updateUser.service';
import * as dotenv from 'dotenv';
dotenv.config();

test("Admin can update user information successfully", async({request})=>{
    const payLoad={
        
        name: "nadim hossain",
        email: "nadim54@gmail.com",
        password: "1234",
        phone_number: "01207776558",
        nid: "987654321",
        role: "Customer"
    }

    const response =  await updateUserRequest(request, payLoad as UpdateUserPayload, process.env.admin_token, process.env.UserId);
    console.log(response);
    expect(response.message).toContain("User updated");
    

});