import { config } from '../config.js'
import { createFileStore } from './file.js'
import { createMongoStore, connectMongo } from './mongo.js'

let fileStore
let mongoStore

// Returns the store for this request, or null when accounts aren't configured.
export async function getStore() {
  const cfg = config()
  if (cfg.storeKind === 'mongo') {
    await connectMongo(cfg.mongoUri)
    return (mongoStore ||= createMongoStore())
  }
  if (cfg.storeKind === 'file') return (fileStore ||= createFileStore(cfg.devDbPath))
  return null
}
