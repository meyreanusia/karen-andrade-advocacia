<script>
import MenuNavegacao from '@/components/secoes/MenuNavegacao.vue'
import SecaoInicio from '@/components/secoes/SecaoInicio.vue'
import SecaoSobre from '@/components/secoes/SecaoSobre.vue'
import SecaoAtuacao from '@/components/secoes/SecaoAtuacao.vue'
import SecaoComoTrabalhamos from '@/components/secoes/SecaoComoTrabalhamos.vue'
import SecaoAvaliacoes from '@/components/secoes/SecaoAvaliacoes.vue'
import SecaoOndeEstamos from '@/components/secoes/SecaoOndeEstamos.vue'
import SecaoContato from '@/components/secoes/SecaoContato.vue'
import BotaoWhatsapp from '@/components/elementos/BotaoWhatsapp.vue'

export default {
  name: 'App',
  components: {
    MenuNavegacao,
    SecaoInicio,
    SecaoSobre,
    SecaoAtuacao,
    SecaoComoTrabalhamos,
    SecaoAvaliacoes,
    SecaoOndeEstamos,
    SecaoContato,
    BotaoWhatsapp,
  },
  // Links internos (#sobre, #contato...) rolam até a seção sem colocar o # no endereço.
  // Assim, ao recarregar a página, ela abre no topo e não no meio.
  mounted() {
    document.addEventListener('click', this.irParaSecao)
  },
  beforeUnmount() {
    document.removeEventListener('click', this.irParaSecao)
  },
  methods: {
    irParaSecao(e) {
      const link = e.target.closest('a[href^="#"]')
      if (!link) return
      const id = link.getAttribute('href').slice(1)
      if (id === 'conteudo') return // "Pular para o conteúdo" mantém o comportamento padrão
      e.preventDefault()
      if (!id || id === 'inicio') {
        window.scrollTo({ top: 0 })
      } else {
        document.getElementById(id)?.scrollIntoView()
      }
      history.replaceState(null, '', location.pathname + location.search)
    },
  },
}
</script>

<template>
  <MenuNavegacao />

  <main id="conteudo">
    <SecaoInicio />
    <SecaoSobre />
    <SecaoAtuacao />
    <SecaoComoTrabalhamos />
    <SecaoAvaliacoes />
    <SecaoOndeEstamos />
    <SecaoContato />
  </main>
  <BotaoWhatsapp />
</template>

