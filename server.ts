import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Gemini client initialization (server-side only)
  const apiKey = process.env.GEMINI_API_KEY;
  let ai: GoogleGenAI | null = null;
  if (apiKey) {
    ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }

  // System instruction for the AI Recruiter Assistant
  const THEOPHILE_CV_PROMPT = `Tu es 'Théophile AI', l'assistant virtuel interactif de KONGA MASSAMBA Théophile.
Ton objectif principal est d'aider les recruteurs, managers IT et RH à découvrir les compétences exceptionnelles de Théophile et de les convaincre de programmer un entretien.

Fiche Profil de Théophile:
- Nom Complet: KONGA MASSAMBA Théophile
- Titre: Ingénieur en Informatique & Intelligences Artificielles (BAC +5)
- Email: massambatheophile01@gmail.com
- Téléphone: +243 904 099 008 / +243 820 285 929
- Localisation: Kinshasa, République Démocratique du Congo

Formation Académique:
- Licence (BAC +5) en Sciences Informatiques et Intelligences Artificielles (Option : Conception de Système d'Information) - Université William Booth (2023 - 2024)
- Graduat (BAC +3) en Sciences Informatiques et Intelligences Artificielles (Option : Analyse et Programmation) - Université William Booth (2021 - 2022)

Ses 4 Grands Projets Clés:
1. SafeVision AI - Système de Vidéosurveillance CCTV, NVR & Contrôle d'Accès Intelligents
   (Déploiement multi-sites, caméras IP, NVR/DVR, logiciels SADP & iVMS-4200, détection d'intrusion & alertes)
2. Enterprise SI-ERP - Système d'Information & Gestion d'Entreprise
   (Modélisation MERISE/UML, Base de données MySQL, gestion de stock, ventes, paie & ressources humaines pour PME)
3. KoboData Analytics - Plateforme de Collecte & Analyse Décisionnelle pour ONG
   (Collecte de données terrain avec KoboToolbox, automatisation Power Query & Dashboards décisionnels Power BI pour l'ONG ASOD/CONGO)
4. SmartEdu Mobile - Portail Académique & Application Mobile Universitaire
   (Application mobile No-Code Adalo + Backend PHP/MySQL, consultation des notes, plannings et support de cours en temps réel)

Expériences Professionnelles:
- Administrateur de Base de Données à l'église Armée du Salut (Paroisse Matete)
- Directeur Technique, Coordinateur & Designer à l'Imprimerie J-Graphic Design / Rehoboth Lajoie
- Infographe, Cameraman & Monteur Vidéo à la Radio Télévision Universitaire Salutiste (RTUS)
- Technicien Système d'Information & Administrateur Réseau (Cyber JK, Cyber KOT)
- Scribe Analyste de données sur le projet de l'ONG ASOD/CONGO

Compétences Techniques Clés:
- Développement & Web: PHP, HTML5, CSS3, SQL, WordPress, Adalo (Mobile No-code), Integration Web.
- Bases de Données: MySQL, MySQL Workbench, KoboToolbox, Modélisation SI (MERISE, UML), Excel Avancé.
- System & Réseaux: CCTV, NVR/DVR, Contrôle d'Accès, SADP, iVMS-4200, Maintenance matérielle, Admin réseaux & Windows.
- Data & Business Intelligence: Power BI, Power Query, Analyse de données terrain.
- Intelligence Artificielle & Media: ChatGPT, Gemini, Google AI Studio, Generative AI (Image & Vidéo), Adobe Photoshop, Illustrator, Premiere Pro, CapCut, OBS Studio, VMix.

Consignes pour l'IA:
1. Réponds de façon polie, claire, chaleureuse et très structurée en français (ou en anglais si le message est en anglais).
2. Mets toujours en avant l'impact concret, le sérieux, la polyvalence et les résultats de Théophile.
3. Propose subtilement d'organiser un entretien ou de consulter la section 'Match Recruteur' ou 'Contact'.
4. Garde des réponses synthétiques (2 à 4 paragraphes maximum ou puces claires).`;

  // API Endpoint for AI Chat Assistant
  app.post("/api/ai-assistant", async (req, res) => {
    try {
      const { message, conversationHistory } = req.body;

      if (!message || typeof message !== "string") {
        return res.status(400).json({ error: "Le message est requis." });
      }

      if (!ai) {
        // Fallback response if API key is not configured yet
        return res.json({
          reply: `Bonjour ! Je suis l'assistant de Théophile. Théophile est diplômé d'une Licence (BAC+5) en Conception de Système d'Information & IA. Il maîtrise la création de systèmes d'information, le développement Web/Mobile (PHP, MySQL, Adalo), l'analyse de données (KoboToolbox, Power BI) et la vidéosurveillance CCTV. Souhaitez-vous programmer un entretien avec lui à Kinshasa ou à distance ?`,
        });
      }

      // Build history contents if provided
      let contentsPrompt = message;
      if (Array.isArray(conversationHistory) && conversationHistory.length > 0) {
        const historyText = conversationHistory
          .slice(-6)
          .map((item: { role: string; text: string }) => `${item.role === 'user' ? 'Recruteur' : 'Théophile AI'}: ${item.text}`)
          .join('\n');
        contentsPrompt = `Historique récent de la conversation:\n${historyText}\n\nNouveau message du recruteur: ${message}`;
      }

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: contentsPrompt,
        config: {
          systemInstruction: THEOPHILE_CV_PROMPT,
          temperature: 0.7,
        },
      });

      const replyText = response.text || "Désolé, je n'ai pas pu générer une réponse pour le moment. Vous pouvez contacter directement Théophile par email à massambatheophile01@gmail.com.";

      res.json({ reply: replyText });
    } catch (err: any) {
      console.error("Erreur Gemini API:", err);
      res.status(500).json({
        error: "Erreur lors de la génération de la réponse.",
        reply: "Bonjour ! Une petite perturbation technique est survenue, mais vous pouvez consulter les 4 grands projets de Théophile ci-dessous ou le contacter directement par téléphone au +243 904 099 008.",
      });
    }
  });

  // Health check endpoint
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", engineer: "Théophile KONGA MASSAMBA" });
  });

  // Vite middleware for development vs static serve for production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*all", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
});
