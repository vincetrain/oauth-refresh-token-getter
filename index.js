const readline = require('node:readline');
const path = require('node:path');
const process = require('node:process');
const fs = require('fs');

const { authenticate } = require('@google-cloud/local-auth');
const CREDENTIALS_PATH = path.join(process.cwd(), 'credentials.json');
const SCOPES = ['https://www.googleapis.com/auth/calendar.events'];

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Do you want to generate a new refresh token? (type yes/NO)\n', (action) => {
    if (action.toLowerCase() == 'yes') {
        getNewRefreshToken();
    }
    else {
        getCurrentRefreshToken();
    }
    rl.close();
});

function getCurrentRefreshToken() {
    fs.readFile('./current_token', 'utf8', (err, data) => {
        if (err) {
            console.error('Could not read file.');
            return;
        }
        if (data.length > 1) {
            console.log(data);
        }
        else {
            console.log('No refresh token found.');
        }
    })
}

async function getNewRefreshToken() {
    const auth = await authenticate({
        keyfilePath: CREDENTIALS_PATH,
        scopes: SCOPES,
        access_type: 'offline'  
    });
    fs.writeFile('./current_token', auth.credentials.refresh_token, (err) => {
        if (err) {
            console.error('WARNING: Could not write to file.', err);
        }
    });
    console.log(auth.credentials.refresh_token);
}
