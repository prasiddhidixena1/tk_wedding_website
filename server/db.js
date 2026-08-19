import fs from 'fs'
import path from 'path'
import crypto from 'crypto'
import Database from 'better-sqlite3'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.join(__dirname, '..')
const DATA_DIR = path.join(ROOT, 'data')
const UPLOAD_DIR = path.join(ROOT, 'uploads')
const DB_PATH = path.join(DATA_DIR, 'tk-wedding.sqlite')

export const DEFAULT_ADMIN_PASSWORD = 'tkadmin123'

fs.mkdirSync(DATA_DIR, { recursive: true })
fs.mkdirSync(UPLOAD_DIR, { recursive: true })

const db = new Database(DB_PATH)
db.pragma('journal_mode = WAL')

db.exec(`
  CREATE TABLE IF NOT EXISTS settings (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS content (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    data TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS media (
    id TEXT PRIMARY KEY,
    filename TEXT NOT NULL,
    mime TEXT NOT NULL,
    path TEXT NOT NULL,
    created_at TEXT NOT NULL
  );
`)

function hashPassword(password, salt = crypto.randomBytes(16).toString('hex')) {
  const hash = crypto.scryptSync(password, `tk-ws:${salt}`, 64).toString('hex')
  return `${salt}:${hash}`
}

function verifyPasswordHash(password, stored) {
  if (!stored || !stored.includes(':')) return false
  const [salt, hash] = stored.split(':')
  const next = crypto.scryptSync(password, `tk-ws:${salt}`, 64).toString('hex')
  try {
    return crypto.timingSafeEqual(Buffer.from(hash, 'hex'), Buffer.from(next, 'hex'))
  } catch {
    return false
  }
}

function getSetting(key) {
  const row = db.prepare('SELECT value FROM settings WHERE key = ?').get(key)
  return row?.value ?? null
}

function setSetting(key, value) {
  db.prepare(
    `INSERT INTO settings (key, value) VALUES (?, ?)
     ON CONFLICT(key) DO UPDATE SET value = excluded.value`
  ).run(key, value)
}

/** Ensure default admin password exists */
export function ensureAdminPassword() {
  if (!getSetting('password_hash')) {
    setSetting('password_hash', hashPassword(DEFAULT_ADMIN_PASSWORD))
  }
}

export function verifyAdminPassword(password) {
  ensureAdminPassword()
  return verifyPasswordHash(password, getSetting('password_hash'))
}

export function changeAdminPassword(currentPassword, newPassword) {
  if (!verifyAdminPassword(currentPassword)) {
    throw new Error('Current password is incorrect')
  }
  if (!newPassword || newPassword.length < 6) {
    throw new Error('New password must be at least 6 characters')
  }
  setSetting('password_hash', hashPassword(newPassword))
}

export function getContentJson() {
  const row = db.prepare('SELECT data FROM content WHERE id = 1').get()
  if (!row) return null
  try {
    return JSON.parse(row.data)
  } catch {
    return null
  }
}

export function saveContentJson(data) {
  const json = JSON.stringify(data)
  const now = new Date().toISOString()
  db.prepare(
    `INSERT INTO content (id, data, updated_at) VALUES (1, ?, ?)
     ON CONFLICT(id) DO UPDATE SET data = excluded.data, updated_at = excluded.updated_at`
  ).run(json, now)
  return now
}

export function resetContentJson() {
  db.prepare('DELETE FROM content WHERE id = 1').run()
}

export function saveMediaBuffer(buffer, originalName, mime) {
  const ext = path.extname(originalName || '') || mimeToExt(mime)
  const id = `${Date.now()}-${crypto.randomBytes(6).toString('hex')}${ext}`
  const filePath = path.join(UPLOAD_DIR, id)
  fs.writeFileSync(filePath, buffer)
  const now = new Date().toISOString()
  db.prepare(
    `INSERT INTO media (id, filename, mime, path, created_at) VALUES (?, ?, ?, ?, ?)`
  ).run(id, originalName || id, mime || 'application/octet-stream', filePath, now)
  return { id, url: `/uploads/${id}`, mime: mime || 'application/octet-stream' }
}

export function saveMediaFromBase64(dataUrlOrBase64, originalName = 'upload.jpg') {
  let mime = 'image/jpeg'
  let base64 = dataUrlOrBase64
  const match = String(dataUrlOrBase64).match(/^data:([^;]+);base64,(.+)$/)
  if (match) {
    mime = match[1]
    base64 = match[2]
  }
  const buffer = Buffer.from(base64, 'base64')
  if (buffer.length > 25 * 1024 * 1024) {
    throw new Error('File too large (max 25MB)')
  }
  const name = originalName.includes('.')
    ? originalName
    : `${originalName}${mimeToExt(mime)}`
  return saveMediaBuffer(buffer, name, mime)
}

function mimeToExt(mime) {
  const map = {
    'image/jpeg': '.jpg',
    'image/jpg': '.jpg',
    'image/png': '.png',
    'image/webp': '.webp',
    'image/gif': '.gif',
    'image/avif': '.avif',
    'image/bmp': '.bmp',
    'video/mp4': '.mp4',
    'video/webm': '.webm',
    'video/quicktime': '.mov',
  }
  return map[mime] || '.bin'
}

export function createToken() {
  const token = crypto.randomBytes(32).toString('hex')
  const expires = String(Date.now() + 7 * 24 * 60 * 60 * 1000)
  setSetting(`token:${token}`, expires)
  return token
}

export function isValidToken(token) {
  if (!token) return false
  const expires = getSetting(`token:${token}`)
  if (!expires) return false
  if (Date.now() > Number(expires)) {
    db.prepare('DELETE FROM settings WHERE key = ?').run(`token:${token}`)
    return false
  }
  return true
}

export function revokeToken(token) {
  if (token) db.prepare('DELETE FROM settings WHERE key = ?').run(`token:${token}`)
}

export { UPLOAD_DIR, DB_PATH }
