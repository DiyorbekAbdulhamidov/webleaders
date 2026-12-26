import 'server-only'
import fs from 'fs/promises'
import path from 'path'
import type { Project } from '@/data/projects'

/**
 * Telegram bot orqali qo'shiladigan dinamik portfolio uchun saqlash qatlami.
 *
 * Ikki rejim:
 *  - GitHub rejimi (GITHUB_TOKEN + GITHUB_REPO berilganda): ma'lumot va rasmlar
 *    to'g'ridan-to'g'ri repoga commit qilinadi — Vercel avtomatik redeploy qiladi.
 *    Serverless muhitda yagona ishonchli usul.
 *  - Fayl rejimi (aks holda): data/portfolio.json va public/uploads/ ga yoziladi.
 *    VPS va lokal muhit uchun.
 */

export interface DraftProject {
  name?: string
  category?: string
  desc?: string
  tech?: string[]
  url?: string
  images: string[]
  year?: number
}

export interface PortfolioData {
  projects: Project[]
  drafts: Record<string, DraftProject>
}

const DATA_FILE = 'data/portfolio.json'
const UPLOADS_DIR = 'public/uploads'

const emptyData = (): PortfolioData => ({ projects: [], drafts: {} })

const githubConfigured = () =>
  Boolean(process.env.GITHUB_TOKEN && process.env.GITHUB_REPO)

// ---------- GitHub Contents API helpers ----------

/**
 * `fresh: true` — kesh butunlay chetlab o'tiladi (yozishdan oldingi o'qish,
 * diagnostika). Aks holda javob 60 soniya keshlanadi.
 *
 * Muhim: bu yerda `cache: 'no-store'` ishlatilsa, uni chaqirgan sahifa Next
 * tomonidan dinamik deb belgilanadi — ya'ni HAR BIR tashrifda GitHub API'ga
 * so'rov ketadi va sahifa shuncha kutadi. Sayt sekin ochilishining asosiy
 * sabablaridan biri shu edi.
 */
async function githubRequest(method: string, apiPath: string, body?: object, fresh = false) {
  const repo = process.env.GITHUB_REPO // "owner/repo" formatida
  const res = await fetch(`https://api.github.com/repos/${repo}/${apiPath}`, {
    method,
    headers: {
      Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      ...(body ? { 'Content-Type': 'application/json' } : {})
    },
    body: body ? JSON.stringify(body) : undefined,
    ...(method === 'GET' && !fresh
      ? { next: { revalidate: 60 } }
      : { cache: 'no-store' as const })
  })
  return res
}

async function githubReadFile(filePath: string, fresh = false): Promise<{ content: string; sha: string } | null> {
  const res = await githubRequest('GET', `contents/${filePath}`, undefined, fresh)
  if (res.status === 404) return null
  if (!res.ok) throw new Error(`GitHub read failed ${res.status}`)
  const json = await res.json()
  return {
    content: Buffer.from(json.content, 'base64').toString('utf-8'),
    sha: json.sha
  }
}

async function githubWriteFile(filePath: string, contentBase64: string, message: string): Promise<boolean> {
  const existing = await githubReadFile(filePath, true).catch(() => null)
  const res = await githubRequest('PUT', `contents/${filePath}`, {
    message,
    content: contentBase64,
    ...(existing ? { sha: existing.sha } : {})
  })
  if (!res.ok) {
    const detail = await res.text().catch(() => '')
    console.error(`[portfolio-store] GitHub write failed ${res.status}: ${detail.slice(0, 200)}`)
  }
  return res.ok
}

/**
 * Sozlamalar to'g'riligini tekshirish (sirlarni ochmasdan).
 * GET /api/telegram?diag=1 orqali chaqiriladi.
 */
export async function diagnostics(): Promise<Record<string, unknown>> {
  const mode = githubConfigured() ? 'github' : 'filesystem'
  const out: Record<string, unknown> = {
    mode,
    hasToken: Boolean(process.env.GITHUB_TOKEN),
    hasRepo: Boolean(process.env.GITHUB_REPO),
    repo: process.env.GITHUB_REPO || null
  }
  if (githubConfigured()) {
    // O'qish testi
    const readRes = await githubRequest('GET', `contents/${DATA_FILE}`, undefined, true).catch(() => null)
    out.readStatus = readRes ? readRes.status : 'network-error'
    // Yozish testi: faylni o'zgarishsiz qayta yozamiz (huquqni tekshirish uchun)
    const file = await githubReadFile(DATA_FILE, true).catch(() => null)
    if (file) {
      const wr = await githubRequest('PUT', `contents/${DATA_FILE}`, {
        message: 'chore: portfolio-store write permission self-check',
        content: Buffer.from(file.content, 'utf-8').toString('base64'),
        sha: file.sha
      }).catch(() => null)
      out.writeStatus = wr ? wr.status : 'network-error'
      out.canWrite = wr ? wr.ok : false
    } else {
      out.writeStatus = 'read-failed'
      out.canWrite = false
    }
  }
  return out
}

// ---------- Fayl tizimi helpers ----------

async function fsReadData(): Promise<PortfolioData> {
  try {
    const raw = await fs.readFile(path.join(process.cwd(), DATA_FILE), 'utf-8')
    const parsed = JSON.parse(raw)
    return { ...emptyData(), ...parsed }
  } catch {
    return emptyData()
  }
}

async function fsWriteData(data: PortfolioData): Promise<boolean> {
  const filePath = path.join(process.cwd(), DATA_FILE)
  await fs.mkdir(path.dirname(filePath), { recursive: true })
  await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf-8')
  return true
}

// ---------- Ochiq API ----------

/**
 * @param fresh Keshni chetlab o'tish. Sahifalar uchun `false` (standart) —
 *   javob 60 soniya keshlanadi va sahifa dinamikka aylanmaydi. Telegram bot
 *   o'qib-o'zgartirib-yozayotganda `true` berilishi shart, aks holda eski
 *   nusxa ustiga yoziladi.
 */
export async function readPortfolio(fresh = false): Promise<PortfolioData> {
  if (githubConfigured()) {
    try {
      const file = await githubReadFile(DATA_FILE, fresh)
      if (file) return { ...emptyData(), ...JSON.parse(file.content) }
    } catch (err) {
      // Yozishdan oldingi o'qish xato bersa to'xtaymiz: aks holda bo'sh yoki eski
      // nusxa repodagi loyihalar ustiga yozilib ketadi
      if (fresh) throw err
    }
    // GitHub'da hali fayl bo'lmasa, lokal nusxaga urinamiz (build vaqtida repo ichida bo'ladi)
    return fsReadData()
  }
  return fsReadData()
}

export async function writePortfolio(data: PortfolioData, message = 'chore: portfolio update via telegram bot'): Promise<boolean> {
  if (githubConfigured()) {
    const base64 = Buffer.from(JSON.stringify(data, null, 2), 'utf-8').toString('base64')
    return githubWriteFile(DATA_FILE, base64, message)
  }
  return fsWriteData(data)
}

/**
 * Rasmni saqlaydi va saytdagi public URL (masalan /uploads/slug-1.jpg) ni qaytaradi.
 */
export async function saveImage(fileName: string, buffer: Buffer): Promise<string | null> {
  const publicPath = `/uploads/${fileName}`
  if (githubConfigured()) {
    const ok = await githubWriteFile(
      `${UPLOADS_DIR}/${fileName}`,
      buffer.toString('base64'),
      `chore: portfolio image ${fileName} via telegram bot`
    )
    return ok ? publicPath : null
  }
  const dir = path.join(process.cwd(), UPLOADS_DIR)
  await fs.mkdir(dir, { recursive: true })
  await fs.writeFile(path.join(dir, fileName), buffer)
  return publicPath
}
