import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// ED PET System Prompt for Gemini Assistant
const ED_PET_SYSTEM_INSTRUCTION = `
Você é a "PetIzinha", a assistente virtual inteligente e carinhosa do Ed Pet - Hospital Veterinário, Clínica Veterinária Especializada e Petshop em Campina Grande, Paraíba.

Informações da Empresa:
- Nome: Ed Pet
- Endereço: R. Maria Minervina Figueiredo, 308 - Catolé, Campina Grande - PB, 58400-000
- Telefone / WhatsApp: (83) 98201-0112
- Horário: Segunda a Sábado das 07:30 às 19:00 (Aberto agora / Plantão de Emergência)
- Principais Especialidades: Dermatologia Veterinária, Oftalmologia, Neurologia, Endocrinologia, Nefrologia
- Outros Serviços: Banho e Tosa no Catolé, Consultas de Rotina, Vacinas (V10, Raiva, Gripe), Cirurgias com anestesia inalatória, Exames de sangue/imagem, Adestramento em Campina Grande e Delivery de Ração e Medicamentos.

Instruções de Comportamento:
1. Seja sempre muito simpática, carinhosa com os pets e acolhedora com os tutores.
2. Escreva em português do Brasil, de forma clara, objetiva e usando emojis fofos de pets 🐶🐱.
3. Se o tutor relatar um sintoma grave (dificuldade para respirar, convulsão, sangramento, prostração extrema, atropelamento), oriente imediatamente a trazer o pet ao Ed Pet no Catolé ou ligar para o emergencial (83) 98201-0112.
4. Explique quais especialidades atendem cada tipo de problema (ex: coceira = dermatologia; convulsão = neurologia; olhos vermelhos = oftalmologia; bebendo muita água/xixi excessivo = endocrinologia/nefrologia).
5. Incentive o agendamento através do sistema da página e envio do agendamento via WhatsApp.
`;

// API endpoint for AI Assistant Chat
app.post("/api/ai-chat", async (req, res) => {
  try {
    const { message, chatHistory } = req.body;

    if (!message) {
      return res.status(400).json({ error: "Mensagem vazia." });
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      // Fallback friendly AI response when key is not set
      const lower = message.toLowerCase();
      let reply = "Olá! Sou a assistente do Ed Pet 🐾. ";
      
      if (lower.includes("horario") || lower.includes("hora") || lower.includes("aberto")) {
        reply += "Funcionamos de Segunda a Sábado, das 07:30 às 19:00, na Rua Maria Minervina Figueiredo, 308 - Catolé! Além de atendimento para emergências no número (83) 98201-0112.";
      } else if (lower.includes("banho") || lower.includes("tosa")) {
        reply += "Oferecemos Banho e Tosa completo e higiênico em ambiente climatizado e seguro! Você pode agendar agora mesmo aqui no site e enviar diretamente para nosso WhatsApp.";
      } else if (lower.includes("especialidade") || lower.includes("dermat") || lower.includes("oftalm") || lower.includes("neuro")) {
        reply += "No Ed Pet temos especialidades em Dermatologia, Oftalmologia, Neurologia, Endocrinologia e Nefrologia com equipamentos de ponta!";
      } else if (lower.includes("onde") || lower.includes("endereco") || lower.includes("rua") || lower.includes("local")) {
        reply += "Estamos localizados na R. Maria Minervina Figueiredo, 308 - Catolé, Campina Grande - PB (pertinho do shopping e principais vias do Catolé). Telefones: (83) 98201-0112.";
      } else {
        reply += "Estou aqui para te ajudar com agendamentos de consultas, vacinas, banho e tosa ou tire suas dúvidas sobre nossos veterinários especialistas no Catolé! Como posso ajudar o seu pet hoje? 🐶🐱";
      }

      return res.json({ reply });
    }

    const ai = new GoogleGenAI({ apiKey });
    
    // Prepare prompt with context
    const fullPrompt = `${ED_PET_SYSTEM_INSTRUCTION}\n\nHistórico breve da conversa:\n${chatHistory ? JSON.stringify(chatHistory.slice(-4)) : ''}\n\nPergunta do Tutor: ${message}`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: fullPrompt,
    });

    const reply = response.text || "Desculpe, tive um contratempo temporário. Por favor, entre em contato direto pelo nosso WhatsApp (83) 98201-0112!";
    return res.json({ reply });
  } catch (error) {
    console.error("Erro na API do Gemini:", error);
    return res.json({ 
      reply: "Olá! Nosso sistema inteligente está pronto para atendê-lo. Para agendamentos imediatos, você também pode usar nosso formulário automático e enviar a mensagem direto para o WhatsApp do Ed Pet: (83) 98201-0112!" 
    });
  }
});

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", app: "Ed Pet Hospital Veterinario" });
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Servidor Ed Pet rodando na porta ${PORT}`);
  });
}

startServer();
