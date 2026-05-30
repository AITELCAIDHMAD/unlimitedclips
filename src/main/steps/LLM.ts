import { app, ipcMain } from 'electron'
import path from 'path'

let session: any | null = null

async function initLlama(): Promise<any> {
  if (session) {
    return session
  }

  // Dynamic import to handle ESM module with top-level await
  const { getLlama, LlamaChatSession } = await import('node-llama-cpp')

  const llama = await getLlama()
  const modelPath = app.isPackaged
    ? path.join(process.resourcesPath, 'llm/qwen2.5-3b-instruct-q4_k_m.gguf')
    : path.join(__dirname, '../../resources/llm/qwen2.5-3b-instruct-q4_k_m.gguf')

  const model = await llama.loadModel({ modelPath })
  const context = await model.createContext()
  session = new LlamaChatSession({
    contextSequence: context.getSequence()
  })
  return session
}

export async function askLLM(question: string): Promise<string> {
  session = await initLlama()
  console.log('start chat with question: ', question)
  const response = await session.prompt(question)
  console.log('response: ', response)
  return response
}

export function setupChatHandler(): void {
  ipcMain.handle('chat', async (_, message: string) => {
    return await askLLM(message)
  })
}
