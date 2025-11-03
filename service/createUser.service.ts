import { APIRequestContext } from "@playwright/test";

let createUserUrl = "http://dmoney.roadtocareer.net/user/create";

export interface CreateUserPayload {
  "name": string,
  "email": string,
  "password": string,
  "phone_number": string,
  "nid": string,
  "role": string

}

export async function createUserRequest(request: APIRequestContext, payload: CreateUserPayload, token?: string) {
    const responseData = await request.post(createUserUrl,
         { 
            data: payload,
            headers: { 
                "Authorization": `bearer ${token}`,
                "X-AUTH-SECRET-KEY":"ROADTOSDET"
            }
         });
    const response = await responseData.json();
    return response;
}
