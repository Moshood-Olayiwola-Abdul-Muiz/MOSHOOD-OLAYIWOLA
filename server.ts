import express from "express";
import { createServer as createViteServer } from "vite";
import nodemailer from "nodemailer";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route for sending messages (Email)
  app.post("/api/send-message", async (req, res) => {
    const { name, email, message } = req.body;

    const gmailUser = process.env.GMAIL_USER || "contact.officialolastech@gmail.com";
    const gmailPass = process.env.GMAIL_APP_PASSWORD;

    if (!gmailPass) {
      console.log(`[SIMULATED EMAIL] From: ${name} (${email}), Message: ${message}`);
      return res.json({ status: "success", info: "Simulated due to missing credentials" });
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: gmailUser,
        pass: gmailPass,
      },
    });

    const mailOptions = {
      from: gmailUser,
      to: "contact.officialolastech@gmail.com",
      subject: `STRATEGIC INQUIRY | ${name}`,
      text: `INCOMING LEAD DATA\n\nNAME: ${name}\nEMAIL: ${email}\n\nOBJECTIVE:\n${message}`,
    };

    try {
      await transporter.sendMail(mailOptions);
      res.json({ status: "success" });
    } catch (error) {
      console.error("SMTP Error:", error);
      res.status(500).json({ error: "Failed to send message" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
