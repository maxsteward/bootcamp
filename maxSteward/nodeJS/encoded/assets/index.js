// Import the built-in modules 'fs' and 'crypto'
const fs = require('fs');
const crypto = require('crypto');

// Define the path and contents of the new file
const filePath = './encoded.txt';
const fileContents = 'This is some sample text that will be encrypted';

// Define a key and initialization vector for the encryption
const key = "doggyHorsedoggyHorsedoggyHorse12";
const iv = crypto.randomBytes(16);

// Create a new cipher using 'crypto.createCipheriv()'
const cipher = crypto.createCipheriv('aes-256-cbc', key, iv);

// Encrypt the file contents using the cipher
let encryptedContents = cipher.update(fileContents, 'utf8', 'hex');
encryptedContents += cipher.final('hex');

// Write the encrypted contents to a new file using 'fs.writeFile'
fs.writeFile(filePath, encryptedContents, function(error) {
    if (error) {
        console.log('Oops! Something went wrong while saving the file.');
    } else {
        console.log('Great! The file has been saved!');
    }
});
