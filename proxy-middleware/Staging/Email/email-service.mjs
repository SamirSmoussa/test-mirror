import { createTransport } from 'nodemailer';
import * as config from '../jobs/config.mjs';
import * as env from '../environment.mjs';

const transporter = createTransport({
  host: config.host,
  port: config.port,
  secure: config.secure,
  auth: config.auth
});

export async function sendSitemapNotification(lastGeneratedTime) {
  try {
    const mailOptions = {
      from: `"SWA Middleware | ${env.default.production? 'Production' : 'Staging'} ${config.auth.user}"`,
      to: config.toField ,
      cc: config.ccField || undefined,
      bcc: config.bccField || undefined,
      subject: `Sitemap Generated Successfully | ${env.default.production? 'Production' : 'Staging'} `,
      text: `The sitemap has been generated successfully for ${env.default.production}? 'Production' : 'Staging' at ${lastGeneratedTime.toLocaleString()}.`,
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px;">
          <h2 style="color: #28a745;">Sitemap Generated Successfully</h2>
          <p>The sitemap has been generated successfully.</p>
          <ul>
            <li><strong>Hostname:</strong> ${env.default.url}</li>
            <li><strong>Time:</strong> ${lastGeneratedTime.toLocaleString()}</li>
            <li><strong>URL:</strong> <a href="${env.default.url}/sitemap.xml">${env.default.url}/sitemap.xml</a></li>
          </ul>
        </div>
      `
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('Email sent:', info.messageId);
    return true;
  } catch (error) {
    console.error('Error sending email:', error);
    return false;
  }
}