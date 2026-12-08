<script>
import BotaoPadrao from '@/components/elementos/BotaoPadrao.vue'
import contato from '@/dados/contato.json'
import site from '@/dados/site.json'

export default {
  name: 'SecaoContato',
  components: { BotaoPadrao },
  data() {
    return {
      contato,
      site,
      ano: new Date().getFullYear(),
    }
  },
  computed: {
    // Telefone para ligar: só os números, com +
    telefoneLink() {
      return `tel:+${this.site.whatsapp.numero}`
    },
    // Só as redes que já têm link
    redes() {
      return this.site.redes.filter((rede) => rede.link)
    },
  },
}
</script>

<template>
  <section id="contato" class="contato" aria-labelledby="contato-titulo">
    <div class="conteiner contato__conteudo">
      <p v-revelar class="rotulo contato__rotulo">{{ contato.rotulo }}</p>
      <h2 id="contato-titulo" v-revelar="2" class="contato__titulo">{{ contato.titulo }}</h2>
      <p v-revelar="2" class="contato__apoio">{{ contato.apoio }}</p>
      <BotaoPadrao
        v-revelar="3"
        :href="site.whatsapp.link"
        :icone="site.whatsapp.icone"
        posicao-icone="inicio"
        variante="claro"
        seta
        externo
        class="contato__botao"
      >
        {{ contato.botao }}
      </BotaoPadrao>
      <dl v-revelar="3" class="contato__canais">
        <div class="contato__canal contato__canal--telefone">
          <dt>{{ contato.canais.telefone }}</dt>
          <dd><a :href="telefoneLink">{{ site.whatsapp.exibicao }}</a></dd>
        </div>
        <div v-if="site.email" class="contato__canal contato__canal--email">
          <dt>{{ contato.canais.email }}</dt>
          <dd><a :href="`mailto:${site.email}`" class="contato__email">{{ site.email }}</a></dd>
        </div>
        <div class="contato__canal contato__canal--horario">
          <dt>{{ contato.canais.horario }}</dt>
          <dd>{{ site.horario }}</dd>
        </div>
      </dl>
    </div>
    <div class="conteiner">
      <div class="contato__legal">
        <div class="contato__marca">
          <div v-if="redes.length" class="contato__redes">
            <a
              v-for="rede in redes"
              :key="rede.nome"
              :href="rede.link"
              target="_blank"
              rel="noopener noreferrer"
              :aria-label="`${rede.nome} de ${site.nome}`"
              class="contato__rede"
            >
              <FontAwesomeIcon :icon="rede.icone" aria-hidden="true" />
            </a>
          </div>
          <span class="contato__copyright">
            © {{ ano }} {{ site.nome }}
            <span class="contato__oab">{{ site.oab.join(' · ') }}</span>
            <template v-if="contato.legal.privacidade.link">
              · <a :href="contato.legal.privacidade.link">{{ contato.legal.privacidade.rotulo }}</a>
            </template>
          </span>
        </div>
        <span v-if="contato.legal.desenvolvedor.nome" class="contato__credito">
          <span class="contato__credito-parte">Desenvolvido por</span>
          {{ ' ' }}
          <a
            v-if="contato.legal.desenvolvedor.link"
            :href="contato.legal.desenvolvedor.link"
            target="_blank"
            rel="noopener noreferrer"
            class="contato__credito-parte"
          >{{ contato.legal.desenvolvedor.nome }}</a>
          <span v-else class="contato__credito-parte">{{ contato.legal.desenvolvedor.nome }}</span>
        </span>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped src="@/scss/secoes/secao-contato.scss"></style>
