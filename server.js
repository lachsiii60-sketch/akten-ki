import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

app.post("/api/generate-sachverhalt", async (req, res) => {
  try {
    const data = req.body;

    const prompt = `Du bist ein Assistent für Strafakten.
Keine erfundenen Fakten.
Ein TV = der Beschuldigte, mehrere TVs = die Beschuldigten.

Daten:
${JSON.stringify(data, null, 2)}`;

    const response = await client.chat.completions.create({
      model: "gpt-5-mini",
      messages: [
        { role: "developer", content: "Sachlich schreiben." },
        { role: "user", content: prompt }
      ]
    });

    res.json({ sachverhalt: response.choices[0].message.content });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.listen(3000, () => console.log("Server läuft auf http://localhost:3000"));
