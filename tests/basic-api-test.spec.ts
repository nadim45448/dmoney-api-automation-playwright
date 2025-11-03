import {test, expect} from '@playwright/test';

test.skip("GET API", async ({request}) => {

    const response = await request.get("https://reqres.in/api/users/2",
        {headers:
            {
                "x-api-key":"reqres-free-v1"
            }
        }
    );
    console.log(await response.json());


});