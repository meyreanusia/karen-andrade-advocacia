<script>
import LogoMarca from '@/components/elementos/LogoMarca.vue'
import navegacao from '@/dados/navegacao.json'
import site from '@/dados/site.json'

export default {
  name: 'MenuNavegacao',
  components: { LogoMarca },
  data() {
    return {
      aberto: false,
      rolado: false,
      oculto: false,
      secaoAtiva: null,
      // Tom do que está atrás do menu: 'claro', 'escuro' ou 'foto'
      tom: 'claro',
      // Cor de fundo da seção que está atrás do menu
      fundo: 'transparent',
      navegacao,
      site,
    }
  },
  watch: {
    // Menu em tela cheia: trava a rolagem da página enquanto está aberto
    aberto(valor) {
      document.documentElement.style.overflow = valor ? 'hidden' : ''
      if (valor) this.oculto = false
    },
  },
  // Eventos de fora do componente (página inteira e janela) não podem ser
  // ligados pelo template: são registrados em mounted e removidos em beforeUnmount.
  mounted() {
    this.ultimaRolagem = window.scrollY
    this.rolado = window.scrollY > 10
    this.telaComputador = window.matchMedia('(min-width: 768px)')
    document.addEventListener('keydown', this.aoTeclar)
    window.addEventListener('scroll', this.aoRolar, { passive: true })
    window.addEventListener('resize', this.atualizarTom, { passive: true })
    this.telaComputador.addEventListener('change', this.aoMudarTela)
    this.corDaBarra = document.querySelector('meta[name="theme-color"]')
    this.$nextTick(() => {
      this.observarSecoes()
      this.atualizarTom()
    })
  },
  beforeUnmount() {
    document.removeEventListener('keydown', this.aoTeclar)
    window.removeEventListener('scroll', this.aoRolar)
    window.removeEventListener('resize', this.atualizarTom)
    this.telaComputador.removeEventListener('change', this.aoMudarTela)
    if (this.observador) this.observador.disconnect()
    document.documentElement.style.overflow = ''
  },
  methods: {
    alternar() {
      this.aberto = !this.aberto
    },
    fechar() {
      this.aberto = false
    },
    // Fecha com Esc
    aoTeclar(e) {
      if (e.key === 'Escape') this.fechar()
    },
    // Fecha se a tela passar para o layout de computador
    aoMudarTela(e) {
      if (e.matches) this.fechar()
    },
    // O menu não tem cor própria: no topo é transparente e, fora dele, usa a cor
    // de fundo da seção que está atrás, como se fosse parte dela.
    // Some ao rolar para baixo, volta ao rolar para cima. Fora do topo, fica mais baixo.
    aoRolar() {
      if (this.agendado) return
      this.agendado = true
      requestAnimationFrame(() => {
        const y = window.scrollY
        const delta = y - this.ultimaRolagem
        this.rolado = y > 10
        if (!this.aberto) {
          if (y > 160 && delta > 4) this.oculto = true
          else if (delta < -4 || y <= 160) this.oculto = false
        }
        this.ultimaRolagem = y
        this.atualizarTom()
        this.agendado = false
      })
    },
    // Descobre a seção que está atrás do menu (na altura do meio dele):
    // copia a cor de fundo dela e troca a cor da logo e dos links
    // (verde no claro, off-white no escuro e por cima da foto do topo).
    atualizarTom() {
      const meio = this.$refs.cabecalho.offsetHeight / 2
      const contem = (elemento) => {
        const caixa = elemento.getBoundingClientRect()
        return caixa.top <= meio && caixa.bottom > meio
      }
      const secao = [...document.querySelectorAll('main section[id]')].find(contem)
      if (!secao) return
      this.fundo = getComputedStyle(secao).backgroundColor
      // Barra de status do celular (topo do iPhone) acompanha a cor da seção
      if (this.corDaBarra) this.corDaBarra.setAttribute('content', this.fundo)
      const foto = secao.querySelector('.inicio__foto--imagem')
      if (!this.rolado && foto && contem(foto)) this.tom = 'foto'
      else this.tom = navegacao.secoesEscuras.includes(secao.id) ? 'escuro' : 'claro'
    },
    // Marca no menu a seção que está no meio da tela
    // Observa todas as seções da página (inclusive as que não estão no menu,
    // como Avaliações): assim nenhum link fica marcado por engano.
    observarSecoes() {
      this.observador = new IntersectionObserver(
        (entradas) => {
          entradas.forEach((entrada) => {
            if (entrada.isIntersecting) this.secaoAtiva = entrada.target.id
          })
        },
        { rootMargin: '-45% 0px -50% 0px' },
      )
      document.querySelectorAll('main section[id]').forEach((secao) => this.observador.observe(secao))
    },
    estaAtivo(link) {
      return Boolean(link.destino) && this.secaoAtiva === link.destino.slice(1)
    },
  },
}
</script>

<template>
  <a class="pular" href="#conteudo">Pular para o conteúdo</a>
  <header
    ref="cabecalho"
    class="cabecalho"
    :style="{ '--fundo': fundo }"
    :class="{
      'cabecalho--sobre-foto': tom === 'foto' && !aberto,
      'cabecalho--escuro': tom === 'escuro' && !aberto,
      'cabecalho--aberto': aberto,
      'cabecalho--rolado': rolado && !aberto,
      'cabecalho--oculto': oculto && !aberto,
    }"
    @focusin="oculto = false"
  >
    <div class="conteiner cabecalho__inner">
      <a
        class="cabecalho__logo"
        href="#inicio"
        :aria-label="`${site.nome} — início`"
        @click="fechar"
      >
        <LogoMarca />
      </a>
      <nav id="menu-principal" class="menu" aria-label="Principal">
        <template v-for="(link, indice) in navegacao.links" :key="link.rotulo">
          <a
            v-if="link.destino"
            :href="link.destino"
            class="menu__link"
            :style="{ '--i': indice }"
            :aria-current="estaAtivo(link) ? 'true' : null"
            @click="fechar"
          >
            {{ link.rotulo }}
          </a>
          <!-- Sem destino (ex.: Blog, página ainda não criada): aparece, mas não é link -->
          <span v-else class="menu__link menu__link--inativo" :style="{ '--i': indice }" aria-disabled="true">
            {{ link.rotulo }}
          </span>
        </template>
      </nav>
      <button
        class="cabecalho__toggle"
        type="button"
        aria-controls="menu-principal"
        :aria-expanded="aberto"
        :aria-label="aberto ? 'Fechar menu' : 'Abrir menu'"
        @click="alternar"
      >
        <span class="cabecalho__toggle-linha" aria-hidden="true"></span>
        <span class="cabecalho__toggle-linha" aria-hidden="true"></span>
      </button>
    </div>
  </header>
</template>

<style lang="scss" scoped src="@/scss/secoes/menu-navegacao.scss"></style>
