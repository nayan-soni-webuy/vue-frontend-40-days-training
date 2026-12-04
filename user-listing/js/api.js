// fetch all users from api
const users_url = 'https://dummyjson.com/users?limit=0';

export async function fetchAllUsers() {
    const response = await fetch(users_url);

    if(!response.ok) {
        throw new Error('Users not fetched, status: ' + response.status);
    }

    const data = await response.json();

    // console.log(data.users);
    return data.users; //return's users array of user objects
}

// fetchAllUsers(); //tested
