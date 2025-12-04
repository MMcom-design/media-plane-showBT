import { GoogleGenAI } from "@google/genai";

export const generatePromoVideo = async (): Promise<string> => {
  // Ensure the user has selected an API key
  // @ts-ignore
  if (!window.aistudio || !window.aistudio.hasSelectedApiKey()) {
     // @ts-ignore
    await window.aistudio.openSelectKey();
  }

  // Initialize the client with the selected key
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  // Prompt based on the PDF content analysis
  // Incorporating: SHOWBT Brand, +175% Growth, 1 Million Players, and Brazil context.
  const prompt = "A cinematic commercial presentation for SHOWBT Beach Tennis TV media kit. " +
    "Sequence: 1. Animated logo 'SHOWBT' in bold white and orange (#F28C00) on black background. " +
    "2. High-energy slow-motion action shot of a beach tennis smash in sunny Brazil. " +
    "3. Dynamic text overlay appearing: '+1 MILHÃO DE PRATICANTES' and '+175% CRESCIMENTO'. " +
    "4. Quick cut to professional broadcast cameras filming a match. " +
    "5. Final screen with text 'SEJA PARCEIRO - MEDIA KIT 2026'. " +
    "Style: Professional sports broadcast, 4k, vibrant orange and black theme, energetic.";

  // Using the high-quality generation model for a presentation video
  let operation = await ai.models.generateVideos({
    model: 'veo-3.1-generate-preview',
    prompt: prompt,
    config: {
      numberOfVideos: 1,
      resolution: '1080p',
      aspectRatio: '16:9'
    }
  });

  // Poll for completion - this model takes longer but yields better quality
  while (!operation.done) {
    await new Promise(resolve => setTimeout(resolve, 10000)); // Poll every 10 seconds
    operation = await ai.operations.getVideosOperation({ operation: operation });
  }

  const videoUri = operation.response?.generatedVideos?.[0]?.video?.uri;

  if (!videoUri) {
    throw new Error("Video generation failed to return a URI.");
  }

  // Append API key to fetch the protected resource
  return `${videoUri}&key=${process.env.API_KEY}`;
};