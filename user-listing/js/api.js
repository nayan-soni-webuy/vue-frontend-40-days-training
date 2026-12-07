// fetch all users from api
const users_url = 'https://dummyjson.com/users?limit=0';

const timeout_ms = 10000; //10 sec se jada time lga to req cacncel...

// api end point server error aane pe msg 
function getStatusMessage(status) {
    if(status === 404) {
        return 'The ussers list was not found (404).';
    }
    if(status >= 500) {
        return 'Server problem (' + status + '). Please try again later.';
    }

    return 'Something went wropg (' + status + ').';
}

export async function fetchAllUsers() {

    //AbortController se request ko beech me rok sakte hain
    const controller = new AbortController();
    const timerId = setTimeout(function() {
        controller.abort();
    }, timeout_ms);

    try {
        const response = await fetch(users_url, {
            signal: controller.signal
        });

        // if(!response.ok) {
        //     throw new Error('Users not fetched, status: ' + response.status);
        // }

        // if status is 404 oor 500 then show error 
        if(!response.ok) {
            throw new Error(getStatusMessage(response.status));
        }

        const data = await response.json();

        // checking data formate- users ka array milna chahhie 
        if(!data || !Array.isArray(data.users)) {
            throw new Error('We Received unexpected data from the server.');
        }


         // console.log(data.users);
        return data.users; //return's users array of user objects

    } catch(error) {

        // timeout hone par 
        if(error.name === 'AbortError') {
            throw new Error('The req is taking too long. Plese try again.');
        }
        // internet off h to fetch TypeError bheje 
        if(error instanceof TypeError) {
            throw new Error('No internet connection. Please check your network and try again.');
        }
        // json read ni hua toh 
        if(error instanceof SyntaxError) {
            throw new Error('We received unexpected data from the server.');
        }

        throw error; //if error that are not handled above 

    } finally {
        clearTimeout(timerId);
    }

    

}

// fetchAllUsers(); //tested
