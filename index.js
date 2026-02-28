function generatePassword() {
    console.log("hello world")
    // define the length of the password
    const length = 12;

    //defining the character to be used in the password
    const charset = "qwertyuiopasdfghjklzxcvbnmQWERTYUIOPASDFGHJKLZXCVBNM,./\';][=-0987654321`\|~!@#$%^&*()_+}{|?><";

    //initalize an empty string to store generated password
    let password = "";
    // loop through eachbto generate the password

    for (let i = 0; i < length; i++) {
        const randomindex = Math.floor(Math.random() * charset.length);

        // appending the character at the random index to the password string

        password += charset[randomindex];
    }
    // Display the generated password

    document.getElementById("Password").value = password;

};

console.log('hello world')


// question for this project
//1 write and ifelse statement the will print the random password only 5 time maximum