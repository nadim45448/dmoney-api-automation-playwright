import {test, expect} from '@playwright/test';
import { reloadEnv, saveEnvVar } from '../utils/utils';
import { deleteUserRequest } from '../service/userDelete';
import * as dotenv from 'dotenv';
dotenv.config();

test("Admin can delete user successfully", async({request})=>{
    const response =  await deleteUserRequest(request, process.env.admin_token, process.env.UserId);
    console.log(response);
    expect(response.message).toContain("User deleted successfully");
    reloadEnv();
});

     