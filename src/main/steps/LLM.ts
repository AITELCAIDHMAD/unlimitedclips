import { getLlama, LlamaChatSession } from 'node-llama-cpp'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

const llama = await getLlama()
const model = await llama.loadModel({
  modelPath: path.join(__dirname, '../../resources/llm/Meta-Llama-3.1-8B-Instruct.Q4_K_M.gguf')
})
const context = await model.createContext()
const session = new LlamaChatSession({
  contextSequence: context.getSequence()
})

export async function askLLM(question: string): Promise<string> {
  return await session.prompt(question)
}
