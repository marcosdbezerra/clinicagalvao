import { Brilho, Icone } from './icones.jsx'
import { INSTAGRAM, UNIDADES_RODAPE } from './dados.js'
import { registrar } from './api.js'
import diretores720 from './img/diretores-720.webp'
import diretores1080 from './img/diretores-1080.webp'
import fotoTrairi from './img/trairi.webp'
import fotoFlecheiras from './img/flecheiras.webp'
import fotoColeta from './img/coleta.webp'

// Ordem da cascata de entrada (ver --i em bio.css)
const passo = (i) => ({ '--i': Math.min(i, 9) })

function Logo({ className, nome }) {
  return (
    <span className={`logo ${className || ''}`} role="img" aria-label={`${nome}, vida com saúde`}>
      <svg className="logo-simbolo" aria-hidden="true">
        <use href="#arco-externo" />
        <use href="#arco-interno" />
        <use href="#arcos-menores" />
      </svg>
      <svg className="logo-letreiro" aria-hidden="true">
        <use href="#letreiro" />
      </svg>
    </span>
  )
}

// As últimas palavras da frase ganham o itálico serifado: "Consultas e exames *pertinho de você.*"
function Frase({ texto }) {
  const palavras = texto.split(/\s+/)
  const n = palavras.length >= 5 ? 3 : palavras.length >= 3 ? 2 : 0
  if (!n) return texto
  return (
    <>
      {palavras.slice(0, -n).join(' ')} <em>{palavras.slice(-n).join(' ')}</em>
    </>
  )
}

function Banner({ nome }) {
  return (
    <header className="banner">
      <div className="arcos" aria-hidden="true">
        <svg className="arco arco-1"><use href="#arco-externo" /></svg>
        <svg className="arco arco-2"><use href="#arco-interno" /></svg>
        <svg className="arco arco-3"><use href="#arcos-menores" /></svg>
      </div>
      <Brilho className="b1" />
      <Brilho className="b2" />
      <Brilho className="b3" />
      <h1 className="banner-logo">
        <Logo nome={nome} className="logo-branca" />
      </h1>
      <img
        className="diretores"
        src={diretores720}
        srcSet={`${diretores720} 720w, ${diretores1080} 1080w`}
        sizes="(min-width: 480px) 460px, 100vw"
        width="720"
        height="607"
        alt="Dra. Amanda Galvão e Dr. Pedro Henrique Galvão, diretores da clínica"
        fetchpriority="high"
        decoding="async"
      />
      <svg className="onda" viewBox="0 0 460 120" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="fita" x1="0" x2="1">
            <stop offset="0" stopColor="#0b6f69" />
            <stop offset=".5" stopColor="#22b1a9" />
            <stop offset="1" stopColor="#8fe0d9" />
          </linearGradient>
        </defs>
        <path fill="none" stroke="#fff" strokeOpacity=".75" strokeWidth="1.2" d="M0 34C116 100 262 100 460 10" />
        <path fill="url(#fita)" d="M0 46C120 108 270 104 460 26V120H0Z" />
        <path fill="#fff" d="M0 62C130 120 290 108 460 46V121H0Z" />
      </svg>
    </header>
  )
}

function Aviso({ texto }) {
  return (
    <div className={`aviso ${texto ? 'aberto' : ''}`} role="status">
      <div className="aviso-corte">
        {texto && (
          <p className="aviso-caixa">
            <Brilho />
            <span>{texto}</span>
          </p>
        )}
      </div>
    </div>
  )
}

// O CRM edita só textos e links; a foto de cada cartão é escolhida pelo que o link diz.
// Texto comprido fica sem foto, para usar a largura toda do cartão.
function fotoDoLink(link) {
  if (link.tipo !== 'whatsapp') return null
  if (link.titulo.length > 34 || (link.descricao || '').length > 60) return null
  if (link.icone === 'casa' || link.icone === 'exame') return { src: fotoColeta, chave: 'coleta' }
  if (link.icone !== 'whatsapp') return null
  const alvo = `${link.titulo} ${link.descricao || ''}`.toLowerCase()
  if (alvo.includes('flecheiras')) return { src: fotoFlecheiras, chave: 'flecheiras', selo: 'Nova unidade' }
  if (alvo.includes('trairi')) return { src: fotoTrairi, chave: 'trairi', selo: 'Sede' }
  return null
}

function LinkCartao({ link, foto, forma, ordem }) {
  const externo = /^https?:/i.test(link.url)
  const corte = forma === 'mapa' ? link.titulo.match(/^(.{3,24}):\s+(.+)$/) : null
  const classes = ['link', `link-${forma}`, foto && 'com-foto']
  return (
    <a
      className={classes.filter(Boolean).join(' ')}
      href={link.url}
      {...(externo ? { target: '_blank', rel: 'noopener' } : null)}
      onClick={() => registrar(link.id)}
      style={passo(ordem)}
    >
      {foto && (
        <span className="link-foto" aria-hidden="true">
          <img src={foto.src} width="300" height="300" alt="" loading={ordem < 2 ? 'eager' : 'lazy'} decoding="async" />
        </span>
      )}
      <span className="link-icone">
        <Icone nome={link.icone} />
      </span>
      <span className="link-texto">
        {foto?.selo && <span className="pilula">{foto.selo}</span>}
        <span className="link-titulo">
          {corte ? (
            <>
              <small>{corte[1]}</small>
              <span className="oculto">: </span>
              {corte[2]}
            </>
          ) : (
            link.titulo
          )}
          {link.icone === 'estrela' && (
            <>
              {' '}
              <span className="estrelas" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((n) => (
                  <Icone key={n} nome="estrela" />
                ))}
              </span>
            </>
          )}
        </span>
        {link.descricao && <span className="link-descricao">{link.descricao}</span>}
      </span>
      {!foto && forma !== 'mapa' && (
        <span className="link-fim" aria-hidden="true">
          <Icone nome="seta" />
        </span>
      )}
    </a>
  )
}

function Links({ links, nome }) {
  // Dois mapas seguidos ficam lado a lado; mapa sozinho vira linha normal.
  const emPar = new Set()
  links.forEach((l, i) => {
    const prox = links[i + 1]
    if (l.tipo === 'mapa' && prox?.tipo === 'mapa' && !l.destaque && !prox.destaque && !emPar.has(l.id)) {
      emPar.add(l.id).add(prox.id)
    }
  })
  const usadas = new Set()
  return (
    <nav aria-label={`Links da ${nome}`}>
      <ul className="links">
        {links.map((link, i) => {
          let foto = fotoDoLink(link)
          if (foto && usadas.has(foto.chave)) foto = null
          if (foto) usadas.add(foto.chave)
          const forma = link.destaque ? 'destaque' : emPar.has(link.id) ? 'mapa' : 'linha'
          return (
            <li key={link.id} className={forma === 'mapa' ? 'meio' : undefined}>
              <LinkCartao link={link} foto={foto} forma={forma} ordem={i} />
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

export default function Biolink({ dados }) {
  const { config: c, links } = dados
  return (
    <div className="folha">
      <Banner nome={c.nome} />
      <main>
        <div className="abertura">
          {c.frase && (
            <p className="frase">
              <Frase texto={c.frase} />
            </p>
          )}
          {c.apoio && <p className="apoio">{c.apoio}</p>}
          {c.selos.length > 0 && (
            <dl className="selos">
              {c.selos.map((s) => (
                <div key={s.rotulo}>
                  <dt>{s.rotulo}</dt>
                  <dd>{s.valor}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>

        <Aviso texto={c.aviso} />
        <Links links={links} nome={c.nome} />

        {c.mostrar_horarios && c.horarios.length > 0 && (
          <section className="bloco">
            <h2>
              Horários <em>de atendimento</em>
            </h2>
            <dl className="horarios">
              {c.horarios.map((h) => (
                <div key={h.rotulo}>
                  <dt>{h.rotulo}</dt>
                  <dd>{h.valor}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        {c.mostrar_especialidades && c.especialidades.length > 0 && (
          <section className="bloco">
            <h2>
              Nossas <em>especialidades</em>
            </h2>
            <ul className={`especialidades ${c.especialidades.length < 5 ? 'poucas' : ''}`}>
              {c.especialidades.map((e) => (
                <li key={e}>{e}</li>
              ))}
            </ul>
          </section>
        )}
      </main>

      <footer className="rodape">
        <svg className="rodape-onda" viewBox="0 0 460 60" preserveAspectRatio="none" aria-hidden="true">
          <path fill="#22b1a9" fillOpacity=".35" d="M0 40C150-8 300-6 460 30V60H0Z" />
          <path fill="#0b6660" d="M0 54C160 4 310 6 460 44V61H0Z" />
        </svg>
        <div className="rodape-corpo">
          <svg className="rodape-arco" aria-hidden="true"><use href="#arco-interno" /></svg>
          <Logo nome={c.nome} className="logo-branca" />
          <a className="instagram" href={INSTAGRAM} target="_blank" rel="noopener">
            <Icone nome="instagram" />
            @clinicamedicagalvao
          </a>
          <address>
            {UNIDADES_RODAPE.map((u) => (
              <span key={u.nome}>
                <b>{u.nome}</b> {u.endereco}
              </span>
            ))}
          </address>
          <p className="direitos">
            © {new Date().getFullYear()} {c.nome}
          </p>
        </div>
      </footer>
    </div>
  )
}
