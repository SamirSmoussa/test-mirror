import express from 'express';
import axios from 'axios';
import { fileURLToPath, pathToFileURL } from "url";
import path from 'path';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const router = express.Router();
let environment;

try {
  const environmentPath = pathToFileURL(path.join(__dirname, '..', 'environment.mjs')).href;
  const environmentModule = await import(environmentPath);
  environment = environmentModule.default;
  console.log('Environment loaded successfully:', environment.url);
} catch (err) {
  console.error('Error loading environment.mjs:', err);
  environment = null; // Set to null if not found or error occurs
}

// Example endpoint
router.get('/api/GetExternalDepartmentList', async (req, res) => {
  const cabId=11601 //Incoming to SWA, 11602 - Outgoing from SWA and 11603- Within SWA
  const UserId=U983318

  const thirdPartyUrl = environment.tarasuldepartmentListUrl+`?cabId=${cabId}&UserId=${UserId}`;
  try {
    const response = await axios({
      method: 'get',
      url: thirdPartyUrl,
      headers: {
        Authorization: environment.tarasulKey,
        'Content-Type': 'application/json',
      },
      transformRequest: [(data, headers) => {
        headers['Content-Length'] = JSON.stringify(data).length;
        return JSON.stringify(data);
      }],
    });
    res.status(200).send(response.data);
  } catch (error) {
    if (error.response) {
      res.status(error.response.status).send({
        error: error.response.data || 'Error from third-party API',
      });
    } else if (error.request) {
      res.status(500).send({ error: 'No response from third-party API', details: error.message });
    } else {
      res.status(500).send({ error: 'An unexpected error occurred', details: error.message });
    }
  }
});

export default router;