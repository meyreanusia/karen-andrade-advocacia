<script>
import CartaoAvaliacao from '@/components/elementos/CartaoAvaliacao.vue'
import avaliacoes from '@/dados/avaliacoes.json'

export default {
  name: 'SecaoAvaliacoes',
  components: { CartaoAvaliacao },
  data() {
    return {
      avaliacoes,
      noInicio: true,
      noFim: false,
    }
  },
  mounted() {
    this.atualizarSetas()
    window.addEventListener('resize', this.atualizarSetas, { passive: true })
  },
  beforeUnmount() {
    window.removeEventListener('resize', this.atualizarSetas)
    cancelAnimationFrame(this.quadroRolagem)
  },
  methods: {
    // Avança ou volta o número de cartões que cabem na tela (3 no computador, 1 no celular)
    rolar(direcao) {
      const lista = this.$refs.lista
      const cartao = lista.firstElementChild
      if (!cartao) return
      const espaco = parseFloat(getComputedStyle(lista).columnGap) || 0
      const passo = cartao.offsetWidth + espaco
      const visiveis = Math.max(1, Math.floor((lista.clientWidth - this.recuo(lista) + espaco) / passo))
      const maximo = lista.scrollWidth - lista.clientWidth
      const alvo = Math.round(lista.scrollLeft / passo + direcao * visiveis) * passo
      this.animarRolagem(lista, Math.min(Math.max(alvo, 0), maximo))
    },
    // Rolagem suave com aceleração e desaceleração (mais macia que a do navegador)
    animarRolagem(lista, destino) {
      cancelAnimationFrame(this.quadroRolagem)
      const reduzirMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduzirMovimento) {
        lista.scrollLeft = destino
        return
      }
      const inicio = lista.scrollLeft
      const distancia = destino - inicio
      const duracao = 750
      const comeco = performance.now()
      const suavizar = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
      // O encaixe automático (scroll-snap) briga com a animação: desliga durante o movimento
      lista.style.scrollSnapType = 'none'
      const passo = (agora) => {
        const progresso = Math.min((agora - comeco) / duracao, 1)
        lista.scrollLeft = inicio + distancia * suavizar(progresso)
        if (progresso < 1) {
          this.quadroRolagem = requestAnimationFrame(passo)
        } else {
          lista.style.scrollSnapType = ''
        }
      }
      this.quadroRolagem = requestAnimationFrame(passo)
    },
    // Espaço interno nas laterais da lista (existe no celular, onde ela vai de borda a borda)
    recuo(lista) {
      const estilo = getComputedStyle(lista)
      return (parseFloat(estilo.paddingLeft) || 0) + (parseFloat(estilo.paddingRight) || 0)
    },
    // Desativa a seta da esquerda no começo e a da direita no fim
    atualizarSetas() {
      const lista = this.$refs.lista
      if (!lista) return
      this.noInicio = lista.scrollLeft <= 2
      this.noFim = lista.scrollLeft + lista.clientWidth >= lista.scrollWidth - 2
    },
  },
}
</script>

<template>
  <section v-if="avaliacoes.exibir" id="avaliacoes" class="avaliacoes" aria-labelledby="avaliacoes-titulo">
    <div class="conteiner">
      <div class="avaliacoes__topo">
        <div>
          <p v-revelar class="rotulo avaliacoes__rotulo">{{ avaliacoes.rotulo }}</p>
          <h2 id="avaliacoes-titulo" v-revelar="2" class="avaliacoes__titulo">{{ avaliacoes.titulo }}</h2>
        </div>
        <div v-revelar="3" class="avaliacoes__nota">
          <FontAwesomeIcon icon="fa-brands fa-google" class="avaliacoes__google" aria-hidden="true" />
          <strong class="avaliacoes__numero">{{ avaliacoes.google.nota }}</strong>
          <span
            class="avaliacoes__estrelas"
            role="img"
            :aria-label="`${avaliacoes.google.estrelas} de 5 estrelas`"
          >
            <FontAwesomeIcon v-for="n in 5" :key="n" icon="fa-solid fa-star" aria-hidden="true" />
          </span>
          <small v-if="avaliacoes.google.total" class="avaliacoes__total">{{ avaliacoes.google.total }}</small>
        </div>
      </div>
      <div
        id="avaliacoes-lista"
        ref="lista"
        v-revelar
        class="avaliacoes__lista"
        role="region"
        aria-label="Avaliações do Google"
        tabindex="0"
        @scroll.passive="atualizarSetas"
      >
        <CartaoAvaliacao
          v-for="item in avaliacoes.avaliacoes"
          :key="item.nome"
          :nome="item.nome"
          :texto="item.texto"
          :quando="item.quando"
          :estrelas="item.estrelas"
          class="avaliacoes__cartao"
        />
      </div>
      <div class="avaliacoes__rodape">
        <a
          v-if="avaliacoes.google.link"
          :href="avaliacoes.google.link"
          target="_blank"
          rel="noopener noreferrer"
          class="link-sublinhado avaliacoes__link"
        >
          {{ avaliacoes.google.botao }}
          <FontAwesomeIcon icon="fa-solid fa-arrow-right" class="avaliacoes__link-icone" aria-hidden="true" />
        </a>
        <div class="avaliacoes__setas">
          <button
            type="button"
            class="avaliacoes__seta"
            :aria-label="avaliacoes.setas.anterior"
            aria-controls="avaliacoes-lista"
            :disabled="noInicio"
            @click="rolar(-1)"
          >
            <FontAwesomeIcon icon="fa-solid fa-arrow-left" aria-hidden="true" />
          </button>
          <button
            type="button"
            class="avaliacoes__seta"
            :aria-label="avaliacoes.setas.proxima"
            aria-controls="avaliacoes-lista"
            :disabled="noFim"
            @click="rolar(1)"
          >
            <FontAwesomeIcon icon="fa-solid fa-arrow-right" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped src="@/scss/secoes/secao-avaliacoes.scss"></style>
