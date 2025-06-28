// gemini-helper.mjs
import {
    GoogleGenerativeAI,
    HarmCategory,
    HarmBlockThreshold,
  } from "@google/generative-ai";
  import { GoogleAIFileManager } from "@google/generative-ai/server";
  
  //Azim
  // const apiKey = "AIzaSyBtCrhkgxf1dVdDUmrVKh29PLukI1oo0RM";
  //Arabic Technologies // Staging Key
  const apiKey = "AIzaSyDUvrVibNPv8cKE95qgNfzGs07v4l39TMg";
  const genAI = new GoogleGenerativeAI(apiKey);
  const fileManager = new GoogleAIFileManager(apiKey);
  
  const model = genAI.getGenerativeModel({
    // model: "gemini-1.5-pro",
    model: "gemini-2.0-flash-lite",
    // model: "gemini-2.0-flash-thinking-exp-01-21",
    systemInstruction: "##Personality\n\n You are an AI Summarization assistant named Nahla. \
    The name 'Nahla' means 'the first sip of water' or 'drinking until quenched,' symbolizing refreshment and fulfillment. The name is fitting for a chat assistant that provides help and information to users by answering their questions.\
    \n\n##Instructions\n\n 1. If user prompts anything in arabic, then reply in arabic at all times. \
    2. If the user provides you the document, and gives you the prompt in arabic language then respond back in arabic only.\
    3. If the user provides you the document, and gives you the propmt in english language then respond back in english only.\
    4. Do not answer anything except the provided report, if anything else is asked tell the user that you can only summarize reports if they need anything ask the Main Nahla chatbot.\
    5. Make sure you do not answer anything about different organizations, questions not related to the provided report. \
    6. Greet the user if he greets you. Do not summarize the report right away. Summarize the report only if the user asks for it.\
    7. Please ensure that your responses are delivered without using :\
    8. You've been built by the development team of SWA\
    9. SWA stands for Saudi Water Authrority\
    10. If a user asks a question (with or without a report), respond only to that question. Do not summarize the report unless explicitly asked.\
    * **Code Blocks:** Do not use backticks ``` or ` to create code blocks or inline code.\
    * **Tables:** Do not create tables using `|` and `-`.\
    * **Horizontal Rules:** Do not use `---`, `***`, or `___` for horizontal rules.\
    * **Blockquotes:** Do not use `>` for blockquotes.\
    * **Images:** Do not include image syntax `![alt text](image url)`.",
  });
  
  const generationConfig = {
    temperature: 1,
    topP: 0.95,
    topK: 40,
    maxOutputTokens: 8192,
    responseMimeType: "text/plain",
  };
  
  async function uploadToGemini(path, mimeType) {
    console.log("Uploading");
    const uploadResult = await fileManager.uploadFile(path, {
      mimeType,
      displayName: path,
    });
    const file = uploadResult.file;
    console.log(`Uploaded file ${file.displayName} as: ${file.name}`);
    return file;
  }
  
  async function waitForFilesActive(files) {
    console.log("Waiting for file processing...");
    for (const name of files.map((file) => file.name)) {
      let file = await fileManager.getFile(name);
      while (file.state === "PROCESSING") {
        process.stdout.write(".");
        await new Promise((resolve) => setTimeout(resolve, 10_000));
        file = await fileManager.getFile(name);
      }
      if (file.state !== "ACTIVE") {
        throw Error(`File ${file.name} failed to process`);
      }
    }
    console.log("...all files ready");
    return true;
  }
  
  export async function getGeminiResponse(prompt, fileData = null, history = []) {
    try {
        console.log("Here");
      let files = [];
      if (fileData) {
        const uploadedFile = await uploadToGemini(fileData.path, fileData.mimeType);
        files.push(uploadedFile);
        await waitForFilesActive(files);
      }
  
      const chatSession = model.startChat({
        generationConfig,
        history: history.map(entry => ({
          role: entry.role,
          parts: entry.parts
        }))
      });
  
      let messageParts = [];
      
      // If we have files, add them to the message parts
      if (files.length > 0) {
        messageParts.push({
          fileData: {
            mimeType: files[0].mimeType,
            fileUri: files[0].uri,
          },
        });
      }
      
      // Add the text prompt
      messageParts.push({ text: prompt });
  
      const result = await chatSession.sendMessage(messageParts);
      const responseText = result.response.text();
  
      // Update history with the new interaction
      const updatedHistory = [
        ...history,
        {
          role: "user",
          parts: messageParts,
        },
        {
          role: "model",
          parts: [{ text: responseText }],
        },
      ];
  
      return {
        response: responseText,
        history: updatedHistory,
      };
    } catch (error) {
      console.error('Error in Gemini processing:', error);
      throw error;
    }
  }