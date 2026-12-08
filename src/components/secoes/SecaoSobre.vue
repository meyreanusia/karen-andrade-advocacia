<script>
import ImagemProvisoria from '@/components/elementos/ImagemProvisoria.vue'
import sobre from '@/dados/sobre.json'

export default {
  name: 'SecaoSobre',
  components: { ImagemProvisoria },
  data() {
    return {
      sobre,
    }
  },
}
</script>

<template>
  <section id="sobre" class="sobre" aria-labelledby="sobre-titulo">
    <div class="conteiner sobre__grade">
      <div class="sobre__fotos">
        <figure
          v-for="(foto, indice) in sobre.fotos"
          :key="foto.caminho || indice"
          v-revelar.foto="indice + 1"
          class="sobre__foto"
          :class="`sobre__foto--${indice + 1}`"
        >
          <img
            v-if="foto.caminho"
            :src="foto.caminho"
            :alt="foto.textoAlternativo"
            :style="{ objectPosition: foto.enquadramento }"
            class="sobre__imagem"
            loading="lazy"
          />
          <ImagemProvisoria v-else :titulo="foto.provisoria.titulo" :descricao="foto.provisoria.descricao" />
        </figure>
      </div>
      <div class="sobre__texto">
        <p v-revelar class="rotulo sobre__rotulo">{{ sobre.rotulo }}</p>
        <h2 id="sobre-titulo" v-revelar class="sobre__titulo">{{ sobre.titulo }}</h2>
        <p v-for="paragrafo in sobre.paragrafos" :key="paragrafo" v-revelar="2" class="sobre__paragrafo">{{ paragrafo }}</p>
        <dl v-revelar="3" class="sobre__dados">
          <div v-for="item in sobre.dados" :key="item.rotulo" class="sobre__dado">
            <dt>{{ item.rotulo }}</dt>
            <dd>
              <span v-for="valor in item.valores" :key="valor" class="sobre__valor">{{ valor }}</span>
            </dd>
          </div>
        </dl>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped src="@/scss/secoes/secao-sobre.scss"></style>
