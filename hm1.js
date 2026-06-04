
const userName = " joHn";
const userLastName = " dOE ";
const userAge = 55;
const isSubscribed = true;


const cleanedUserName = userName.trim().toLowerCase();
const capitalizedUserName = cleanedUserName[0].toUpperCase() + cleanedUserName.slice(1); 
const cleanedUserLastName = userLastName.trim().toLowerCase();



console.log(`
    === User Profile ===
    Name: ${capitalizedUserName}
    Last Name: ${cleanedUserLastName}
    Age: ${userAge}
    Subscribed: ${isSubscribed}
    Email: ${cleanedUserName}.${cleanedUserLastName}@qa-test.com
    ====================`);

