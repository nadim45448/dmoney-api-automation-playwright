import { APIRequestContext } from "@playwright/test";

let deleteUserUrl = "http://dmoney.roadtocareer.net/user/delete/";



export async function deleteUserRequest(request: APIRequestContext, token?: string, id?:string) {
    const responseData = await request.delete(deleteUserUrl + id,
         { 
            headers: { 
                "Authorization": `bearer ${token}`,
                "X-AUTH-SECRET-KEY":"ROADTOSDET"
            }
         });
    const response = await responseData.json();
    return response;
}

