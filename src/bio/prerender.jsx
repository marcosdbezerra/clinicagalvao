// Usado só no build (vite.config.js): gera o HTML pronto de /bio com os dados embutidos.
import { renderToString } from 'react-dom/server'
import Biolink from './Biolink.jsx'
import { INICIAL } from './api.js'

export const render = () => renderToString(<Biolink dados={INICIAL} />)
