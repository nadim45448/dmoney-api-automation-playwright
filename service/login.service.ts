import { APIRequestContext } from "@playwright/test";

let loginUrl = "http://dmoney.roadtocareer.net/user/login";

export interface LoginPayload{
    email: string,
    password: string
}

export async function loginRequest(request:APIRequestContext, payload:LoginPayload){

    const responseData = await request.post(loginUrl, {data: payload});
    const response = await responseData.json();
    return response;
}

