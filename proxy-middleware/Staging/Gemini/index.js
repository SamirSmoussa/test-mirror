const {
    GoogleGenerativeAI,
    HarmCategory,
    HarmBlockThreshold,
  } = require("@google/generative-ai");
  const { GoogleAIFileManager } = require("@google/generative-ai/server");
  
  const apiKey = process.env.GEMINI_API_KEY;
  const genAI = new GoogleGenerativeAI(apiKey);
  const fileManager = new GoogleAIFileManager(apiKey);
  

  async function uploadToGemini(path, mimeType) {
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
        process.stdout.write(".")
        await new Promise((resolve) => setTimeout(resolve, 10_000));
        file = await fileManager.getFile(name)
      }
      if (file.state !== "ACTIVE") {
        throw Error(`File ${file.name} failed to process`);
      }
    }
    console.log("...all files ready\n");
  }
  
  const model = genAI.getGenerativeModel({
    model: "gemini-1.5-pro",
  });
  
  const generationConfig = {
    temperature: 1,
    topP: 0.95,
    topK: 40,
    maxOutputTokens: 8192,
    responseMimeType: "text/plain",
  };
  
  async function run() {
    // TODO Make these files available on the local file system
    // You may need to update the file paths
    const files = [
      await uploadToGemini("Guidance_Manual_for_Environmental_Compliance_in_the_Water_Sector.pdf", "application/pdf"),
    ];
  
    // Some files have a processing delay. Wait for them to be ready.
    await waitForFilesActive(files);
  
    const chatSession = model.startChat({
      generationConfig,
      history: [
        // {
        //   role: "user",
        //   parts: [
        //     {
        //       fileData: {
        //         mimeType: files[0].mimeType,
        //         fileUri: files[0].uri,
        //       },
        //     },
        //     {text: "Summary on this please"},
        //   ],
        // },
        // {
        //   role: "model",
        //   parts: [
        //     {text: "This document is the Saudi Water Authority's Environmental Compliance Guide for the Water Sector. It outlines environmental regulations, compliance standards, and best practices for sustainable water management in Saudi Arabia.  Key aspects covered include:\n\n* **Definitions:**  Clearly defines terms related to water resources, environmental management, and waste handling.\n* **Purpose and Scope:** Explains the guide's objective to promote environmental compliance and sustainability within the water sector.\n* **National Water Strategy (2030):**  Connects the guide to the broader national strategy for sustainable water resource management.\n* **Organizational Structure:**  Describes the roles and responsibilities of different governmental bodies overseeing the water sector, including the Ministry of Environment, Water and Agriculture and the Saudi Water Authority.\n* **Relevant Regulations:** Summarizes key environmental laws and regulations applicable to the water sector, such as the Environmental Law, the Water Law, and the Waste Management Law.  It also references relevant international agreements.\n* **Environmental Compliance in the Water Sector:**  Details environmental considerations, permit requirements, and operational compliance procedures for various stages of water projects, from initial planning and construction to operation and closure.\n* **Environmental Monitoring:**  Emphasizes the importance of environmental monitoring and lists key aspects to be monitored, including air quality, noise levels, and waste management.\n* **Role of the Saudi Water Authority in Monitoring:**  Outlines the Authority's role in overseeing and enforcing environmental compliance within the water sector. This includes conducting inspections and collecting environmental data from water sector entities.\n* **Appendices:** Includes a detailed list of referenced laws, regulations, and other relevant documents.\n\nIn essence, this document serves as a practical guide for all stakeholders in the Saudi Arabian water sector to ensure their operations are environmentally sound and align with national sustainability goals. It emphasizes the importance of adherence to environmental laws, proactive monitoring, and the responsible management of resources and waste.\n"},
        //   ],
        // },
      ],
    });
  
    const result = await chatSession.sendMessage("INSERT_INPUT_HERE");
    console.log(result.response.text());
  }
  
  run();