// const fetch = require('node-fetch');
// const fs = require('fs');
// const path = require('path');
// var fileSize;

// const filePath = path.join(__dirname, 'ar_about-institute.txt');
// const fileContent = fs.readFileSync(filePath);
// const buffer = Buffer.from(fileContent);

// function getFileSize(fileName, callback) {

  
//   fs.stat(filePath, (err, stats) => {
//     if (err) {
//       callback(err, null);
//       return;
//     }
//     callback(null, stats.size);
//   });
// }

// getFileSize('ar_about-institute.txt', (err, size) => {
//   if (err) {
//     console.error('Error getting file size:', err);
//     return;
//   }
//   console.log(`File size: ${size} bytes`);
//   fileSize=size;
//   const url = 'https://api.botpress.cloud/v1/files';
// const options = {
//   method: 'PUT',
//   headers: {
//     accept: 'application/json',
//     'x-bot-id': '9a7c9eb8-7e42-459c-8ec1-feb65d094c6a',
//     'x-workspace-id': 'wkspace_01J8XZ42VTDB1T22E8KRQ6WBQ6',
//     'content-type': 'application/json',
//     'Authorization': 'Bearer bp_pat_PJu35PsHIP7um9845nsxBTY4FMBrm09ByPee'
//   },
//   body: JSON.stringify({
//     key: 'ar_about-institute.txt',
//     index: true,
//     size: fileSize,
//     tags: {
//       source: 'knowledge-base',
//       kbId: 'kb-adb40ff594',
//     }
//   })
// };

//  fetch(url, options)
//   .then(res => res.json())
//   .then(json => {
//     console.log(json);
//     fetch(json.file.uploadUrl, {
//         method: 'PUT',
//         body: buffer,
//       })
// })
//   .catch(err => console.error('error:' + err));


// // const url = 'https://api.botpress.cloud/v1/files?tags[source]=knowledge-base&tags[kbId]=kb-adb40ff594';
// // const options = {
// //   method: 'GET',
// //   headers: {
// //     accept: 'application/json',
// //     'x-bot-id': '9a7c9eb8-7e42-459c-8ec1-feb65d094c6a',
// //     'x-workspace-id': 'wkspace_01J8XZ42VTDB1T22E8KRQ6WBQ6',
// //      'Authorization': 'Bearer bp_pat_PJu35PsHIP7um9845nsxBTY4FMBrm09ByPee'
// //   },

// // };

// // fetch(url, options)
// //   .then(res => res.json())
// //   .then(json => console.log(json.files.length))
// //   .catch(err => console.error('error:' + err));


// // const url = 'https://api.botpress.cloud/v1/files/search?query=ar';
// // const options = {method: 'GET', headers: {accept: 'application/json',
// //         'x-bot-id': '9a7c9eb8-7e42-459c-8ec1-feb65d094c6a',
// //     'x-workspace-id': 'wkspace_01J8XZ42VTDB1T22E8KRQ6WBQ6',
// //      'Authorization': 'Bearer bp_pat_PJu35PsHIP7um9845nsxBTY4FMBrm09ByPee'
// // }};

// // fetch(url, options)
// //   .then(res => res.json())
// //   .then(json => console.log(json.passages[0]))
// //   .catch(err => console.error('error:' + err));


// });

// const fetch = require('node-fetch');
// const fs = require('fs');
// const path = require('path');

// const botpressConfig = {
//   'x-bot-id': '9a7c9eb8-7e42-459c-8ec1-feb65d094c6a',
//   'x-workspace-id': 'wkspace_01J8XZ42VTDB1T22E8KRQ6WBQ6',
//   'Authorization': 'Bearer bp_pat_PJu35PsHIP7um9845nsxBTY4FMBrm09ByPee'
// };

// function getFileSize(filePath, callback) {
//   fs.stat(filePath, (err, stats) => {
//     if (err) {
//       callback(err);
//     } else {
//       callback(null, stats.size);
//     }
//   });
// }

// function uploadFile(filePath, callback, maxRetries = 3) {
//   const fileName = path.basename(filePath);
  
//   fs.readFile(filePath, (readErr, fileContent) => {
//     if (readErr) {
//       callback(readErr);
//       return;
//     }

//     const buffer = Buffer.from(fileContent);
    
//     getFileSize(filePath, (sizeErr, fileSize) => {
//       if (sizeErr) {
//         callback(sizeErr);
//         return;
//       }

//       function attemptUpload(retryCount = 0) {
//         fetch('https://api.botpress.cloud/v1/files', {
//           method: 'PUT',
//           headers: {
//             'accept': 'application/json',
//             'content-type': 'application/json',
//             ...botpressConfig
//           },
//           body: JSON.stringify({
//             accessPolicies: ['public_content'],
//             key: fileName,
//             index: true,
//             size: fileSize,
//             tags: {
//               source: 'knowledge-base',
//               kbId: 'kb-adb40ff594',
//             }
//           })
//         })
//         .then(res => res.json())
//         .then(json => {
//           if (!json.file || !json.file.uploadUrl) {
//             throw new Error('Failed to get upload URL');
//           }
//           return fetch(json.file.uploadUrl, {
//             method: 'PUT',
//             body: buffer,
//           });
//         })
//         .then(uploadRes => {
//           if (!uploadRes.ok) {
//             throw new Error(`Failed to upload file content: ${uploadRes.statusText}`);
//           }
//           console.log(`Successfully uploaded ${fileName}`);
//           callback(null, fileName);
//         })
//         .catch(err => {
//           if (err.message === 'Failed to get upload URL' && retryCount < maxRetries) {
//             console.log(`Retrying upload for ${fileName}. Attempt ${retryCount + 1} of ${maxRetries}`);
//             setTimeout(() => attemptUpload(retryCount + 1), 1000); // Wait 1 second before retrying
//           } else {
//             console.error(`Error uploading ${fileName}:`, err);
//             callback(err);
//           }
//         });
//       }

//       attemptUpload();
//     });
//   });
// }

// function uploadFilesFromDirectory(directoryPath, callback) {
//   fs.readdir(directoryPath, (err, files) => {
//     if (err) {
//       callback(err);
//       return;
//     }

//     let completed = 0;
//     const results = [];
//     const errors = [];

//     files.forEach(file => {
//       uploadFile(path.join(directoryPath, file), (err, result) => {
//         completed++;
//         if (err) {
//           errors.push({ file, error: err });
//         } else {
//           results.push(result);
//         }

//         if (completed === files.length) {
//           callback(null, results, errors);
//         }
//       });
//     });
//   });
// }


// function getFileLength(nextToken, totalFiles){
//     var temp;
//     var url;

// if(nextToken!=null){
//     temp='?nextToken='
//      url = `https://api.botpress.cloud/v1/files${temp}${nextToken}&tags[source]=knowledge-base&tags[kbId]=kb-adb40ff594`;
//      console.log('Here2');
// }
// else{
//     url = 'https://api.botpress.cloud/v1/files?tags[source]=knowledge-base&tags[kbId]=kb-adb40ff594';
//     console.log("Here");
// }
//   const options = {
//     method: 'GET',
//     headers: botpressConfig,
//   };

//   fetch(url, options)
//     .then(res => res.json())
//     .then(json => {
//         console.log('Total files:', json.files.length);
//         totalFiles+=json.files.length;
//         if(json.meta.nextToken){
//         nxtToken=json.meta.nextToken;
//         console.log(json.meta.nextToken);
//         getFileLength(json.meta.nextToken, totalFiles);
//         }
//         else{
//             nxtToken=null;
//             console.log("End")
//             console.log(totalFiles);
//         }
//     })
//     .catch(err => console.error('error:' + err));
// }

// // Usage
// const directoryPath = '../extracted_content'; // Replace with your directory path

// uploadFilesFromDirectory(directoryPath, (err, results, errors) => {
//   if (err) {
//     console.error('Error reading directory:', err);
//     return;
//   }

//   console.log('Successfully uploaded files:', results);
//   getFileLength(null,0);


//   if (errors.length > 0) {
//     console.error('Errors occurred while uploading some files:', errors);
//   }
// });

const fetch = require('node-fetch');

const url = 'https://api.botpress.cloud/v1/chat/conversations/conv_01J9K4RB1T3TPGPMMV9B7QQAQK';
const options = {
  method: 'DELETE',
  headers: {
    accept: 'application/json',
    'x-integration-id': 'bp_pat_Onk95njJLw0EQQh4jaUUw87OtgMpuWfWnAiI',
    'x-bot-id': '9a7c9eb8-7e42-459c-8ec1-feb65d094c6a',
    'Authorization': 'bp_pat_Onk95njJLw0EQQh4jaUUw87OtgMpuWfWnAiI'
  }
};

fetch(url, options)
  .then(res => res.json())
  .then(json => console.log(json))
  .catch(err => console.error('error:' + err));