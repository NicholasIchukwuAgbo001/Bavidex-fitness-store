import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import fs from 'fs';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Automatic Asset Synchronizer for generated images
try {
  const srcDir = path.join(__dirname, 'src', 'assets', 'images');
  const publicDir = path.join(__dirname, 'public');
  const publicImagesDir = path.join(__dirname, 'public', 'images');
  const distDir = path.join(__dirname, 'dist');
  const distImagesDir = path.join(__dirname, 'dist', 'images');

  // Ensure directories exist
  if (!fs.existsSync(publicDir)) fs.mkdirSync(publicDir);
  if (!fs.existsSync(publicImagesDir)) fs.mkdirSync(publicImagesDir);
  if (!fs.existsSync(distDir)) fs.mkdirSync(distDir);
  if (!fs.existsSync(distImagesDir)) fs.mkdirSync(distImagesDir);

  if (fs.existsSync(srcDir)) {
    const files = fs.readdirSync(srcDir);
    files.forEach((file) => {
      let targetName = '';
      if (file.startsWith('treadmill_main')) targetName = 'treadmill_main.jpg';
      else if (file.startsWith('walking_pad_main')) targetName = 'walking_pad_main.jpg';
      else if (file.startsWith('dumbbells_adjustable')) targetName = 'dumbbells_adjustable.jpg';
      else if (file.startsWith('strength_training')) targetName = 'strength_training.jpg';
      else if (file.startsWith('spin_bike_pro')) targetName = 'spin_bike_pro.jpg';
      else if (file.startsWith('weight_bench_adj')) targetName = 'weight_bench_adj.jpg';
      else if (file.startsWith('gym_setup_high')) targetName = 'gym_setup_high.jpg';
      else if (file.startsWith('avatar_emeka')) targetName = 'avatar_emeka.jpg';
      else if (file.startsWith('avatar_toyin')) targetName = 'avatar_toyin.jpg';
      else if (file.startsWith('avatar_tunde')) targetName = 'avatar_tunde.jpg';

      if (targetName) {
        fs.copyFileSync(path.join(srcDir, file), path.join(publicImagesDir, targetName));
        fs.copyFileSync(path.join(srcDir, file), path.join(distImagesDir, targetName));
        console.log(`[Asset-Sync] Successfully copied ${file} to ${targetName}`);
      }
    });
  }
} catch (e) {
  console.error('[Asset-Sync] Error syncing generated asset files:', e);
}

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use('/images', express.static(path.join(__dirname, 'public', 'images')));

// Initialize Gemini SDK with telemetry user agent as defined in gemini-api skill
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

// Bavidex Products mini schema reference for the AI to make true product suggestions
const bavidexProductsRef = [
  {
    name: 'Bavidex Commercial Heavy-Duty Treadmill pro',
    slug: 'commercial-heavy-duty-treadmill-pro',
    price: '₦850,000',
    type: 'Cardio / Running Machine',
    bestFor: 'Intense running, heavy weight loads up to 180kg, long-term cardio',
  },
  {
    name: 'Bavidex Ultra-Slim Foldable Walking Pad',
    slug: 'ultra-slim-foldable-walking-pad',
    price: '₦380,000',
    type: 'Cardio / Under-desk walking',
    bestFor: 'Compact spaces, light walking, remote work setup, easy storage',
  },
  {
    name: 'Bavidex 40kg Premium Adjustable Dumbbell Set',
    slug: '40kg-premium-adjustable-dumbbell-set',
    price: '₦185,000',
    type: 'Strength / Free Weights',
    bestFor: 'Full-body weight training, building muscles, space-saver free weights',
  },
  {
    name: 'Bavidex Heavy-Duty Multi-Gym Station Pro',
    slug: 'heavy-duty-multi-gym-station-pro',
    price: '₦1,250,000',
    type: 'Strength / All-in-one stack tower',
    bestFor: 'Complete full-body weighted strength conditioning in garage/home gyms',
  },
  {
    name: 'Bavidex Pro Stationary Spin Exercise Bike',
    slug: 'pro-stationary-spin-exercise-bike',
    price: '₦320,000',
    type: 'Cardio / Cycling',
    bestFor: 'Cardio, weight loss, low-impact high-intensity spinning',
  },
  {
    name: 'Bavidex Adjustable Multi-Position Weight Bench',
    slug: 'adjustable-multi-position-weight-bench',
    price: '₦145,000',
    type: 'Strength / Bench press & incline lifts',
    bestFor: 'Dumbbell routines, chest/shoulder presses, decline setups',
  },
  {
    name: 'Bavidex Solid Olympic Weight Plates',
    slug: 'solid-olympic-weight-plates',
    price: '₦95,000',
    type: 'Strength / Olympic Lifting',
    bestFor: 'Barbell compounds, powerlifts, deadlifts on home platforms',
  }
];

// AI Fitness Advisor API Endpoint
app.post('/api/advisor', async (req, res) => {
  try {
    const { goal, workspace, experience, budget, messages } = req.body;

    if (!ai) {
      return res.status(200).json({
        content: `👋 Welcome! Our AI Advisor is running in demonstration mode because no API key is set. Here are our quick recommendations:
- For intense cardio, the **Bavidex Commercial Heavy-Duty Treadmill pro (₦850,000)** is our premier choice.
- For space-saving workouts, consider our **Bavidex 40kg Premium Adjustable Dumbbells (₦185,000)**.
- For a complete fitness center at home, the **Bavidex Heavy-Duty Multi-Gym Station Pro (₦1,250,000)** has over 35 supported exercises.
Please contact our team directly at +2348162956215 and we will design your custom setup!`
      });
    }

    const conversationHistory = messages || [];
    const formattedHistory = conversationHistory
      .map((m: any) => `${m.sender === 'user' ? 'User' : 'Advisor'}: ${m.text}`)
      .join('\n');

    const promptObj = `You are the Official Premium AI Equipment Consultant of Bavidex Fitness Store based in Nigeria.
Your job is to provide luxury-standard fitness consultation, recommend specific Bavidex equipment, and help users construct their dream home gym.

Here are the real products available in Bavidex Inventory:
${JSON.stringify(bavidexProductsRef, null, 2)}

User's Profile information:
- Fitness Goal: ${goal || 'Not specified'}
- Available space/room: ${workspace || 'Not specified'}
- Exercise Experience Level: ${experience || 'Not specified'}
- Target Budget range: ₦${budget || 'Flexible'}

Recent Context:
${formattedHistory}

Write an engaging, highly professional, encouraging, and detailed response back to the user.
Guidelines:
1. Speak in the premium brand voice of Bavidex Fitness Store.
2. Directly recommend 1 or 2 specific products from the Bavidex inventory that fit their profile. Point out why that product is their optimal choice. Use product names in **bold** and mention their realistic price.
3. Keep the advice actionable, explaining the workout routine benefits (e.g. cardiac strength, muscle hypertrophy, or HIIT spin sessions).
4. Direct them to tap "Add to Cart" or request checkout via WhatsApp at the end.
5. Do not invent non-existent products. Keep it precise, professional, and within 3 paragraphs.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: promptObj,
    });

    const recommendationText = response.text || 'Apologies, our live advisor system is refreshing. Please check our dynamic product pages directly or speak with our sales representative on WhatsApp!';
    res.json({ content: recommendationText });
  } catch (error: any) {
    console.error('Gemini API Error:', error);
    res.status(500).json({ error: error.message || 'Advisor endpoint failed' });
  }
});

// Serve static compiled UI files
const distPath = path.join(__dirname, 'dist');
app.use(express.static(distPath));

// Fallback all unspecified routes to client index.html (React Router Refresh support!)
app.get('*', (req, res) => {
  res.sendFile(path.join(distPath, 'index.html'));
});

app.listen(port, () => {
  console.log(`Bavidex Premium e-commerce full-stack engine running on port ${port}`);
});
