// Desenhos da marca em um único sprite SVG, embutido no HTML de /bio pelo vite.config.js.
// Assim o navegador já pinta a logo antes de o JavaScript chegar e o traçado não pesa no bundle.
// As cores vêm de variáveis CSS (--m-cinza, --m-teal-a, --m-teal-b), então a mesma logo
// serve para fundo claro e, em branco, para fundo teal.
import {
  ARCO_EXTERNO,
  ARCO_INTERNO,
  ARCOS_MENORES,
  CLINICA,
  GALVAO,
  ASSINATURA,
  ASSINATURA_X,
} from './logoCaminhos.js'

const CAIXA_SIMBOLO = '150 75 876 1046'

export const spriteMarca = `<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>
<symbol id="arco-externo" viewBox="${CAIXA_SIMBOLO}"><path fill="var(--m-cinza,#6E7072)" d="${ARCO_EXTERNO}"/></symbol>
<symbol id="arco-interno" viewBox="${CAIXA_SIMBOLO}"><path fill="var(--m-teal,#18A098)" d="${ARCO_INTERNO}"/></symbol>
<symbol id="arcos-menores" viewBox="${CAIXA_SIMBOLO}"><path fill="var(--m-teal,#18A098)" d="${ARCOS_MENORES}"/></symbol>
<symbol id="letreiro" viewBox="84 22 1500 310"><path fill="var(--m-cinza,#6E7072)" stroke="var(--m-cinza,#6E7072)" stroke-width="4" stroke-linejoin="round" d="${CLINICA}"/><path fill="var(--m-teal,#18A098)" d="${GALVAO}"/><path fill="var(--m-cinza,#6E7072)" transform="translate(${ASSINATURA_X})" d="${ASSINATURA}"/></symbol>
<symbol id="brilho" viewBox="0 0 24 24"><path fill="currentColor" d="M12 0c.9 7.2 4.8 11.1 12 12-7.2.9-11.1 4.8-12 12-.9-7.2-4.8-11.1-12-12C7.2 11.1 11.1 7.2 12 0Z"/></symbol>
</defs></svg>`
