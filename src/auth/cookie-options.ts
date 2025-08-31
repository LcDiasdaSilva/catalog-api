import type { CookieOptions } from 'express'

export const isProd = process.env.NODE_ENV === 'production'

// 👉 Opções do cookie de acesso
export const accessCookieOptions: CookieOptions = {
  httpOnly: true,                 // não acessível via JS
  secure: isProd,                 // em prod precisa HTTPS
  sameSite: isProd ? 'none' : 'lax', // 'none' p/ domínios diferentes
  path: '/',                      // enviado para todo o site
  maxAge: 1000 * 60 * 15,         // 15 minutos
}

// 👉 Opções do cookie de refresh (pode ter vida maior)
export const refreshCookieOptions: CookieOptions = {
  ...accessCookieOptions,
  maxAge: 1000 * 60 * 60 * 24 * 7, // 7 dias
}