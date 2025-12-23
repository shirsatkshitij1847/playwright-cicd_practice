const AWS = require('aws-sdk');
const fs = require('fs');
const path = require('path');

// Configure AWS SDK with the correct region
AWS.config.update({ region: 'us-east-1' });  // Make sure to use the correct region

const s3 = new AWS.S3();

const filePath =  path.join('C:', 'Practice', 'playwright_cicd', 'playwright-report','index.html');
async function uploadFileToS3(filePath, bucketName, key) {
  try {
    // Read the file content
    const fileContent = fs.readFileSync(filePath);

    // Set up the S3 upload parameters
    const params = {
      Bucket: bucketName,  // The name of your S3 bucket
      Key: key,            // The key (path) to save the file to in S3
      Body: fileContent,   // The actual file content
      ContentType: 'text/html', // Specify HTML content type
    };

    // Upload the file to the specified S3 bucket
    const uploadResponse = await s3.upload(params).promise();
    console.log('File uploaded successfully:', uploadResponse.Location);
  } catch (error) {
    console.error('Error uploading file:', error);
  }
}

module.exports = uploadFileToS3;
( async ()=>{
    
await uploadFileToS3(filePath,'playwright-bucket-core','playwright');
})()