const fs = require('fs');

async function extract() {
    try {
        const pdf = require('pdf-parse');
        const dataBuffer = fs.readFileSync('C:/Users/samee/Downloads/Academic Peer Review Management Platform.pdf');
        const data = await pdf(dataBuffer);
        fs.writeFileSync('pdf_content.txt', data.text);
        console.log('Successfully extracted PDF text to pdf_content.txt');
    } catch (err) {
        console.error('Error reading PDF:', err);
    }
}
extract();
