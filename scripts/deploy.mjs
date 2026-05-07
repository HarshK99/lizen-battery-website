import { config } from 'dotenv'
import { Client } from 'basic-ftp'
import { fileURLToPath } from 'url'
import path from 'path'

config()

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const SOURCE_DIR = path.resolve(__dirname, '..', process.env.SOURCE_DIR || 'out')
const REMOTE_DIR = process.env.FTP_REMOTE_PATH || 'domains/lizenenergy.com/public_html'

const { FTP_HOST, FTP_USER, FTP_PASSWORD } = process.env

if (!FTP_HOST || !FTP_USER || !FTP_PASSWORD) {
  console.error('Missing FTP_HOST, FTP_USER or FTP_PASSWORD in .env')
  process.exit(1)
}

const client = new Client()
client.ftp.verbose = false

try {
  console.log(`Connecting to ${FTP_HOST}...`)
  await client.access({ host: FTP_HOST, user: FTP_USER, password: FTP_PASSWORD, port: 21 })
  console.log('Connected.')

  await client.cd(REMOTE_DIR)
  console.log(`Changed to ${REMOTE_DIR}`)

  console.log('Clearing remote directory...')
  await client.clearWorkingDir()

  console.log(`Uploading ${SOURCE_DIR}...`)
  await client.uploadFromDir(SOURCE_DIR)

  console.log('Done. Deployment complete.')
} catch (err) {
  console.error('Deploy failed:', err.message)
  process.exit(1)
} finally {
  client.close()
}
