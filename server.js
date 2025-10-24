import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 10000;

app.use(cors());

// Rota principal do proxy
app.get("/proxy", async (req, res) => {
  const url = req.query.url;
  if (!url) return res.status(400).send("URL não informada.");

  try {
    const resposta = await fetch(url);
    const dados = await resposta.text();
    res.set("Access-Control-Allow-Origin", "*");
    res.set("Content-Type", "text/plain; charset=utf-8");
    res.send(dados);
  } catch (erro) {
    res.status(500).send("Erro ao buscar o conteúdo: " + erro.message);
  }
});

app.listen(PORT, () => console.log(`✅ Proxy IPTV rodando na porta ${PORT}`));
