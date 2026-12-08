// Diretiva v-revelar: anima o elemento quando ele entra na tela ao rolar.
//
// Uso:
//   <h2 v-revelar>            → sobe 28px com fade
//   <p v-revelar="2">         → mesmo efeito, com atraso (2 ou 3, em cascata)
//   <div v-revelar.foto>      → foto revelada de baixo para cima
//   <div v-revelar.marcar>    → só ganha a classe "visivel" (o efeito fica no CSS da seção)
//
// Quem ativou "reduzir movimento" no sistema vê tudo direto, sem animação.

let observador = null
// Elemento observado → elementos que ele revela.
// Fotos começam recortadas (área zero) e o navegador não as "vê" entrar na tela,
// por isso observamos o elemento pai delas.
const alvos = new Map()

function obterObservador() {
  if (!observador) {
    observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (!entrada.isIntersecting) return
          alvos.get(entrada.target)?.forEach((el) => el.classList.add('visivel'))
          alvos.delete(entrada.target)
          observador.unobserve(entrada.target)
        })
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.12 },
    )
  }
  return observador
}

const revelar = {
  mounted(el, binding) {
    const foto = binding.modifiers.foto
    if (!binding.modifiers.marcar) {
      const classe = foto ? 'revela-foto' : 'revela'
      el.classList.add(classe)
      if (binding.value) el.classList.add(`${classe}--${binding.value}`)
    }
    const reduzirMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduzirMovimento || !('IntersectionObserver' in window)) {
      el.classList.add('visivel')
      return
    }
    const alvo = foto ? el.parentElement : el
    if (!alvos.has(alvo)) {
      alvos.set(alvo, new Set())
      obterObservador().observe(alvo)
    }
    alvos.get(alvo).add(el)
    el._alvoRevelar = alvo
  },
  unmounted(el) {
    const alvo = el._alvoRevelar
    const lista = alvo && alvos.get(alvo)
    if (!lista) return
    lista.delete(el)
    if (!lista.size) {
      alvos.delete(alvo)
      observador.unobserve(alvo)
    }
  },
}

export default {
  install(app) {
    app.directive('revelar', revelar)
  },
}
