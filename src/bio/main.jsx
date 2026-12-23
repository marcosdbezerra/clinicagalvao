import { useEffect, useLayoutEffect, useState } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './bio.css'
import Biolink from './Biolink.jsx'
import { INICIAL, buscarConteudo, lerGuardado, registrar } from './api.js'

// Não troca o conteúdo enquanto o dedo está na tela: evita tocar em um link e abrir outro.
let dedoNaTela = false
const soltou = () => (dedoNaTela = false)
addEventListener('pointerdown', () => (dedoNaTela = true), { passive: true })
addEventListener('pointerup', soltou, { passive: true })
addEventListener('pointercancel', soltou, { passive: true })

function quandoLivre(fn) {
  if (!dedoNaTela) return fn()
  setTimeout(() => quandoLivre(fn), 250)
}

function App() {
  // Começa igual ao HTML pronto (hidratação) e troca pelo guardado antes de pintar.
  const [dados, setDados] = useState(INICIAL)

  useLayoutEffect(() => {
    const guardado = lerGuardado()
    if (guardado) setDados(guardado)
    document.documentElement.classList.remove('espera')
  }, [])

  useEffect(() => {
    let vivo = true
    registrar(0)
    buscarConteudo(lerGuardado() || INICIAL).then((novo) => {
      if (novo) quandoLivre(() => vivo && setDados(novo))
    })
    return () => {
      vivo = false
    }
  }, [])

  return <Biolink dados={dados} />
}

const raiz = document.getElementById('root')
if (raiz.firstElementChild) hydrateRoot(raiz, <App />)
else createRoot(raiz).render(<App />)
