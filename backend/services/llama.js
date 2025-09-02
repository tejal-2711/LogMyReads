//llama service for summary section
import path from "path";
import { fileURLToPath } from "url";
import { getLlama, LlamaChatSession } from "node-llama-cpp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
let session;

export async function initLlama() {
  const llama = await getLlama();
  const model = await llama.loadModel({
    modelPath: path.join(
      __dirname,
      "../models/Meta-Llama-3-8B-Instruct.Q4_K_M.gguf"
    ),
  });
  const context = await model.createContext();
  session = new LlamaChatSession({ contextSequence: context.getSequence() });
}

export function getSession() {
  if (!session) throw new Error("LLaMA not initialized");
  return session;
}
