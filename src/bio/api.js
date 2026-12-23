// Conversa com o Supabase por fetch simples (sem supabase-js, para a página ficar leve).
// Sem variáveis de ambiente, sem rede ou com erro: silêncio, a página segue com o que tem.
import { DADOS_INICIAIS } from './dados.js'

const URL_BASE = (import.meta.env.VITE_SUPABASE_URL || '').replace(/\/+$/, '')
const CHAVE = import.meta.env.VITE_SUPABASE_ANON_KEY || ''
const CACHE = 'clinicagalvao:biolink' // a mesma chave é lida no <head> de bio/index.html
const VISITA = 'clinicagalvao:biolink-visita'

const rpc = (funcao, corpo, extra) =>
  fetch(`${URL_BASE}/rest/v1/rpc/${funcao}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', apikey: CHAVE, Authorization: `Bearer ${CHAVE}` },
    body: JSON.stringify(corpo),
    ...extra,
  })

const texto = (v) => (typeof v === 'string' && v.trim() ? v.trim() : null)
const pares = (lista) =>
  (Array.isArray(lista) ? lista : [])
    .map((p) => ({ valor: texto(p?.valor), rotulo: texto(p?.rotulo) }))
    .filter((p) => p.valor && p.rotulo)

// Só endereços que a página sabe abrir. Barra "javascript:" e afins.
const urlSegura = (v) => {
  const u = texto(v)
  return u && /^(https?:\/\/|tel:\+?\d|\/(?!\/))/i.test(u) ? u : null
}

export function normalizar(bruto) {
  const c = bruto?.config
  if (!c || !Array.isArray(bruto.links)) return null
  const links = bruto.links
    .map((l) => ({
      id: Number(l?.id) || 0,
      tipo: texto(l?.tipo) || 'url',
      titulo: texto(l?.titulo),
      descricao: texto(l?.descricao),
      icone: texto(l?.icone),
      destaque: l?.destaque === true,
      url: urlSegura(l?.url),
    }))
    .filter((l) => l.id && l.titulo && l.url)
  if (!links.length) return null
  return {
    config: {
      nome: texto(c.nome) || DADOS_INICIAIS.config.nome,
      frase: texto(c.frase),
      apoio: texto(c.apoio),
      selos: pares(c.selos).slice(0, 3),
      aviso: texto(c.aviso),
      mostrar_especialidades: c.mostrar_especialidades === true,
      especialidades: (Array.isArray(c.especialidades) ? c.especialidades : []).map(texto).filter(Boolean),
      mostrar_horarios: c.mostrar_horarios === true,
      horarios: pares(c.horarios),
    },
    links,
  }
}

export const INICIAL = normalizar(DADOS_INICIAIS)
const igual = (a, b) => JSON.stringify(a) === JSON.stringify(b)

export function lerGuardado() {
  try {
    const dados = normalizar(JSON.parse(localStorage.getItem(CACHE)))
    return dados && !igual(dados, INICIAL) ? dados : null
  } catch {
    return null
  }
}

function guardar(dados) {
  try {
    // Só guarda o que difere do embutido: sem nada guardado, a próxima visita
    // pinta direto do HTML, sem esperar o JavaScript.
    if (igual(dados, INICIAL)) localStorage.removeItem(CACHE)
    else localStorage.setItem(CACHE, JSON.stringify(dados))
  } catch {
    /* navegador sem armazenamento: segue sem guardar */
  }
}

/** Busca o conteúdo atual. Devolve null se não houver nada novo ou se algo falhar. */
export async function buscarConteudo(atual) {
  if (!URL_BASE || !CHAVE) return null
  const limite = new AbortController()
  const relogio = setTimeout(() => limite.abort(), 8000)
  try {
    const r = await rpc('clinicagalvao_biolink_publico', {}, { signal: limite.signal })
    if (!r.ok) return null
    const dados = normalizar(await r.json())
    if (!dados) return null
    guardar(dados)
    return igual(dados, atual) ? null : dados
  } catch {
    return null
  } finally {
    clearTimeout(relogio)
  }
}

/** Soma 1 no contador anônimo do dia. Nunca espera resposta nem atrasa a navegação. */
export function registrar(linkId = 0) {
  if (!URL_BASE || !CHAVE) return
  try {
    if (linkId === 0) {
      if (sessionStorage.getItem(VISITA)) return // recarregar a página não conta de novo
      sessionStorage.setItem(VISITA, '1')
    }
  } catch {
    /* sem sessionStorage: conta mesmo assim */
  }
  try {
    rpc('clinicagalvao_biolink_registrar', { p_link_id: linkId }, { keepalive: true }).catch(() => {})
  } catch {
    /* contagem nunca atrapalha o visitante */
  }
}
