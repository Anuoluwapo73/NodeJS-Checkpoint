//Importing the package
const generatePassword = require("generate-password");

//Create a function to generate random passwords

function createPassword() {
  const password = generatePassword.generate({
    length: 12,
    numbers: true,
    symbols: true,
    uppercase: true,
    lowercase: true,
    strict: true,
  });

  console.log("Generate Password:", password);
}

//Call the function
createPassword();
