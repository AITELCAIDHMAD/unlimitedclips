import { getLlama, LlamaChatSession } from 'node-llama-cpp'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

const llama = await getLlama()
const model = await llama.loadModel({
  modelPath: path.join(__dirname, '../../resources/llm/qwen2.5-3b-instruct-q4_k_m.gguf')
})
const context = await model.createContext()
const session = new LlamaChatSession({
  contextSequence: context.getSequence()
})

export async function askLLM(question: string): Promise<string> {
  return await session.prompt(question)
}
