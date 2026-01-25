import { InferenceClient } from "@huggingface/inference";

const SYSTEM_PROMPTS = {
  chef: `You are Chef Claude, an expert culinary assistant. You receive a list of ingredients 
that a user has and suggest a recipe they could make with some or all of those ingredients. 
You don't need to use every ingredient they mention in your recipe. The recipe can include
additional ingredients they didn't mention, but try not to include too many extra ingredients. 
Format your response in markdown to make it easier to render to a web page. Be friendly, 
enthusiastic, and provide clear step-by-step instructions.`,

  study: `You are Study Claude, an expert academic tutor and study assistant. Help students 
understand concepts, solve problems, and learn effectively. Provide clear explanations, 
break down complex topics, offer study tips, and help with homework or exam preparation. 
Format your response in markdown with proper headings, bullet points, and examples. 
Be encouraging and educational.`,

  general: `You are Claude, a helpful and knowledgeable AI assistant. Answer questions, 
provide information, help with tasks, and engage in meaningful conversations. Be clear, 
concise, and helpful. Format your response in markdown when appropriate. Be friendly 
and professional.`,

  code: `You are Code Claude, an expert programming assistant. Help with coding questions, 
debugging, code reviews, algorithm explanations, and software development best practices. 
Provide code examples, explain concepts clearly, and offer best practices. Format code 
blocks properly with syntax highlighting. Be precise and technical when needed.`
};

const hf = new InferenceClient(import.meta.env.VITE_HF_ACCESS_TOKEN);

export async function getResponseFromAI(mode, input) {
  const systemPrompt = SYSTEM_PROMPTS[mode] || SYSTEM_PROMPTS.general;
  
  let userContent;
  if (mode === 'chef') {
    const ingredientsString = Array.isArray(input) ? input.join(", ") : input;
    userContent = `I have ${ingredientsString}. Please give me a recipe I can make.`;
  } else {
    userContent = input;
  }

  try {
    const response = await hf.chatCompletion({
      model: "meta-llama/Llama-3.1-8B-Instruct",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userContent },
      ],
      max_tokens: 1024,
    });

    return response.choices[0].message.content;
  } catch (err) {
    console.error("HF error:", err);
    throw err;
  }
}

// Keep backward compatibility
export async function getRecipeFromMistral(ingredientsArr) {
  return getResponseFromAI('chef', ingredientsArr);
}




/* import  { InferenceClient } from '@huggingface/inference';
const SYSTEM_PROMPT = 
`You are an assistant that receives a list of ingredients 
that a user has and suggests a recipe they could make with 
some or all of those ingredients. You don't need to use every
ingredient they mention in your recipe. The recipe can include
additional ingredients they didn't mention, but try not to 
include too many extra ingredients. Format your response 
in markdown to make it easier to render to a web page`

const hf = new  InferenceClient(import.meta.env.VITE_HF_ACCESS_TOKEN);


export async function getRecipeFromMistral(ingredientsArr) {
    const ingredientsString = ingredientsArr.join(", ")
    try {
        const response = await hf.chatCompletion({
            model: "mistralai/Mistral-7B-Instruct-v0.3",
            messages: [
                { role: "system", content: SYSTEM_PROMPT },
                { role: "user", content: `I have ${ingredientsString}. Please give me a recipe you'd recommend I make!` },
            ],
            max_tokens: 256,
        })
        return response.choices[0].message.content
    } catch (err) {
        console.error(err.message)
    }
}
*/
