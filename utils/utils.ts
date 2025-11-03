import { test, request } from "@playwright/test";
import fs from "fs";
import path from "path";
import * as dotenv from "dotenv";
dotenv.config();

export function generateRandomNumber(min:number,max:number){
    return (Math.floor(Math.random()*(max-min)+min)); 
}

export function reloadEnv() {
  dotenv.config({ override: true });
}

export function saveEnvVar(
  key: string,
  value: string,
  envFilePath?: string
): void {
  const envPath = envFilePath || path.resolve(__dirname, "..", ".env");
  const newLine = `${key}=${value}`;
  const exists = fs.existsSync(envPath);

  let content = exists ? fs.readFileSync(envPath, "utf-8") : "";

  // Replace existing key or append if missing
  content = content.match(new RegExp(`^${key}=`, "m"))
    ? content.replace(new RegExp(`^${key}=.*`, "m"), newLine)
    : `${content.trim()}\n${newLine}\n`;

  fs.writeFileSync(envPath, content.trim() + "\n", "utf-8");
  console.log(`Saved ${key} to ${envPath}`);
}




// export function saveJsonData(jsonObject: UserModel, fileUrl: string) : void {
// //   userData.push( jsonObject  );  
//   let dataArray: UserModel[] = userData;
//   dataArray.push(jsonObject);
//   fs.writeFileSync( "./resources/userData.json" , JSON.stringify( dataArray , null , 2 ) );
  
// }

async function fetchID() {
    const api = await request.newContext({
      baseURL: 'https://gmail.googleapis.com',
      extraHTTPHeaders: {
        "Accept" : "*/*",
        "Content-Type" : "application/json",
        "Authorization" : `Bearer ${process.env.google_access_token}`,
      }
    });
  
    const response = await api.get("/gmail/v1/users/me/messages");
    //const data = response.ok() ? await response.json() : null;
    const data = await response.json();
  
    const emailID = data.messages[0].id;
  
    return emailID;
  }
  

export  async function fetchEmail() {
    
    const emailId = await fetchID();
   console.log(typeof(emailId));
    const api = await request.newContext({
      baseURL: 'https://gmail.googleapis.com',
      extraHTTPHeaders: {
        "Accept" : "*/*",
        "Content-Type" : "application/json",
        "Authorization" : `Bearer ${process.env.google_access_token}`
      }
    });
  
    const response = await api.get("/gmail/v1/users/me/messages/"+ emailId);
    //const data = response.ok() ? await response.json() : null;
  
  
    const resJson = await  response.json();
    const latestEmail = resJson.snippet
    return latestEmail;
  }