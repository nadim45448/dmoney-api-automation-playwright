import { APIRequestContext } from "@playwright/test";

let updateUserUrl = "http://dmoney.roadtocareer.net/user/update/";

export interface UpdateUserPayload {
  "name": string,
  "email": string,
  "password": string,
  "phone_number": string,
  "nid": string,
  "role": string

}

export async function updateUserRequest(request: APIRequestContext, payload: UpdateUserPayload, token?: string, id?:string) {
    const responseData = await request.put(updateUserUrl + id,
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
