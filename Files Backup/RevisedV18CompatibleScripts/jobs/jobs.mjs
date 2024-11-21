// const cron = require('node-cron');
// const fs = require('fs');
// const config = require('./config.mjs');
// const generateSitemapAndIndexing=require('../proxy-server');

import cron from 'node-cron';
import fs from 'fs';
import * as config from './config.mjs';
import { generateSitemapAndIndexing } from '../proxy-server.mjs';


async function performTask() {
    const riyadhOptions = { 
        timeZone: config.timezone,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      };
    const riyadhTime = new Date().toLocaleString('en-US', riyadhOptions);
    // const timestamp = new Date(riyadhTime).toISOString().replace('Z', '+00:00');
    const logMessage = `Task executed at ${riyadhTime}\n`;
    await generateSitemapAndIndexing();
    fs.appendFile('jobs/logs/job_log.txt', logMessage, (err) => {
        if (err) {
            console.error('Error writing to log file:', err);
        } else {
            console.log('Task Execution time logged.');
        }
    });
}

function startScheduler() {
// Schedule the task using the configuration
cron.schedule(config.cronExpressionNight, () => {
    console.log('Running scheduled task...');
    performTask();
}, {
    scheduled: config.scheduled,
    timezone: config.timezone
});

cron.schedule(config.cronExpressionMorning, () => {
    console.log('Running scheduled task...');
    performTask();
}, {
    scheduled: config.scheduled,
    timezone: config.timezone
});

if(config.scheduled)
console.log('Task scheduler started');
else
console.log('Task Scheduler Disabled');
}

export { startScheduler };


// setInterval(performTask, config.taskInterval);