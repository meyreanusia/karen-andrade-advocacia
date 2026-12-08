<script>
// Botão fixo no canto da tela: acompanha a rolagem em toda a página.
import site from '@/dados/site.json'

export default {
  name: 'BotaoWhatsapp',
  data() {
    return {
      site,
      // Quantos alvos estão na tela agora (botões de WhatsApp e seção Contato)
      alvosVisiveis: 0,
      // Por cima de seção escura: fica off-white para não sumir no fundo
      claro: false,
      // Seções em que o botão verde sumiria no fundo
      secoesEscuras: ['sobre'],
    }
  },
  computed: {
    // Some enquanto houver outro botão de WhatsApp na tela
    oculto() {
      return this.alvosVisiveis > 0
    },
  },
  // Eventos da janela não podem ser ligados pelo template:
  // são registrados em mounted e removidos em beforeUnmount.
  mounted() {
    this.visiveis = new Set()
    window.addEventListener('scroll', this.aoRolar, { passive: true })
    window.addEventListener('resize', this.aoRolar, { passive: true })
    this.atualizarFundo()
    if (!('IntersectionObserver' in window)) return
    // Botões de WhatsApp das seções (Início, Atuação...): qualquer pedaço na tela
    this.observadorBotoes = new IntersectionObserver(this.aoCruzar)
    document
      .querySelectorAll(`main a[href="${site.whatsapp.link}"]`)
      .forEach((botao) => this.observadorBotoes.observe(botao))
    // Seção Contato: a partir de quando ocupa o último quarto da tela
    this.observadorContato = new IntersectionObserver(this.aoCruzar, { rootMargin: '0px 0px -25% 0px' })
    const contato = document.getElementById('contato')
    if (contato) this.observadorContato.observe(contato)
  },
  beforeUnmount() {
    window.removeEventListener('scroll', this.aoRolar)
    window.removeEventListener('resize', this.aoRolar)
    if (this.observadorBotoes) this.observadorBotoes.disconnect()
    if (this.observadorContato) this.observadorContato.disconnect()
  },
  methods: {
    // Conta quantos alvos entraram ou saíram da tela
    aoCruzar(entradas) {
      entradas.forEach((entrada) => {
        const antes = this.visiveis.has(entrada.target)
        if (entrada.isIntersecting && !antes) this.visiveis.add(entrada.target)
        if (!entrada.isIntersecting && antes) this.visiveis.delete(entrada.target)
      })
      this.alvosVisiveis = this.visiveis.size
    },
    aoRolar() {
      if (this.agendado) return
      this.agendado = true
      requestAnimationFrame(() => {
        this.atualizarFundo()
        this.agendado = false
      })
    },
    // Descobre a seção que está atrás do botão (na altura do centro dele)
    atualizarFundo() {
      const caixaBotao = this.$el.getBoundingClientRect()
      const meio = caixaBotao.top + caixaBotao.height / 2
      const secao = [...document.querySelectorAll('main section[id]')].find((item) => {
        const caixa = item.getBoundingClientRect()
        return caixa.top <= meio && caixa.bottom > meio
      })
      this.claro = Boolean(secao && this.secoesEscuras.includes(secao.id))
    },
  },
}
</script>

<template>
  <a
    class="botao-whatsapp"
    :class="{ 'botao-whatsapp--oculto': oculto, 'botao-whatsapp--claro': claro }"
    :aria-hidden="oculto"
    :tabindex="oculto ? -1 : 0"
    :href="site.whatsapp.link"
    target="_blank"
    rel="noopener noreferrer"
    :aria-label="site.whatsapp.rotulo"
  >
    <FontAwesomeIcon :icon="site.whatsapp.icone" class="botao-whatsapp__icone" aria-hidden="true" />
    <span class="botao-whatsapp__texto">{{ site.whatsapp.rotulo }}</span>
  </a>
</template>

<style lang="scss" scoped src="@/scss/componentes/botao-whatsapp.scss"></style>
