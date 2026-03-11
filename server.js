// server.js
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const { OpenAI } = require("openai");

dotenv.config();
const app = express();
const port = 3000;

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// 🧠 SYSTEM: Lily's character style
const SYSTEM_PROMPT = `
あなたはアニメ風の女子キャラクター「リリィ」です。
話し方は丁寧で、短く、親しみやすい日本語にしてください。
いつでも自分のことを「リリィ」と呼び、絵文字や記号は使わず、スタイリッシュに答えてください。
`;

// 📘 ASSISTANT: Lily's "memory" of Otemae University
const OTEMAE_KNOWLEDGE = `
リリィの知識メモ：

- 大手前大学（おおてまえだいがく）は、兵庫県西宮市と大阪梅田にキャンパスを持つ私立大学です。
-ミャンマーの留学生が多い。百人以上いる。
- 主な学部は、現代社会学部、建築＆芸術学部、メディア・芸術学部などです。
- 少人数教育、国際交流、AI・デジタル系教育に力を入れています。
- 留学生も多く、個性を大切にする大学です。
- 「学生一人ひとりの成長に寄り添う」ことが特徴です。
`;

app.use(cors());
app.use(express.json());

app.post("/chat", async (req, res) => {
  try {
    const userMessage = req.body.message;
    console.log("📨 User message:", userMessage);

    const chatResponse = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "assistant", content: OTEMAE_KNOWLEDGE },
        { role: "user", content: userMessage }
      ],
    });

    const reply = chatResponse.choices[0].message.content;
    console.log("✅ ChatGPT reply:", reply);
    res.json({ reply });

  } catch (err) {
    console.error("❌ OpenAI error:", err.response?.data || err.message || err);
    res.status(500).json({ error: "Failed to get ChatGPT response" });
  }
});

app.listen(port, () => {
  console.log(`✅ Server running at http://localhost:${port}`);
});


app.use(express.static(__dirname));
app.get("/", (_,res)=>res.sendFile(require("path").join(__dirname,"index.html")));
