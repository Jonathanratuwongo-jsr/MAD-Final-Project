import { action } from './_generated/server';
import { v } from 'convex/values';

export const analyzeFoodImage = action({
  args: { imageUrl: v.string() },
  handler: async (ctx, args) => {
    const apiKey = process.env.OPENAI_API_KEY;
    
    // If no API key is set, return a smart mock response
    // This allows the user to test the UI flow immediately without setting up billing
    if (!apiKey) {
      console.warn("OPENAI_API_KEY is not set in Convex dashboard. Using mock AI response.");
      // We return a mock promise to simulate network delay
      await new Promise((resolve) => setTimeout(resolve, 1500));
      return {
        name: "Roti Cokelat Sisa Mulus",
        description: "Roti isi cokelat lumer yang masih dalam kondisi sangat baik, cocok untuk camilan manis.",
        category: "Roti",
        allergens: "Mengandung susu, gandum, telur",
      };
    }

    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          messages: [
            {
              role: "user",
              content: [
                {
                  type: "text",
                  text: "Analyze this food image. Provide a JSON response with the following keys:\n- name: A short, appealing name for the food (string)\n- description: A short description of the food (string)\n- category: Food category such as 'Roti', 'Makanan Berat', 'Camilan', 'Sayuran', dll (string)\n- allergens: Allergen warnings like 'mengandung kacang, susu', etc. If none, write 'Tidak ada' (string)\nOutput strictly JSON without markdown."
                },
                {
                  type: "image_url",
                  image_url: {
                    url: args.imageUrl
                  }
                }
              ]
            }
          ],
          max_tokens: 300
        })
      });

      if (!response.ok) {
        throw new Error(`OpenAI API Error: ${response.statusText}`);
      }

      const data = await response.json();
      const content = data.choices[0].message.content;
      
      // Attempt to parse JSON safely
      const jsonStr = content.replace(/```json/g, '').replace(/```/g, '').trim();
      return JSON.parse(jsonStr);
    } catch (error) {
      console.error("AI Analysis failed:", error);
      throw new Error("Gagal mengenali gambar makanan. Pastikan URL gambar valid dan API Key sudah diatur.");
    }
  },
});
