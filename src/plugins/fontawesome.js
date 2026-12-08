import { library } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'

// Importe SOMENTE os ícones usados (tree-shaking mantém o bundle leve).
// Para usar um ícone novo: importe aqui, adicione no library.add
// e use no template como <FontAwesomeIcon icon="fa-solid fa-arrow-right" />.
import {
  faArrowLeft,
  faArrowRight,
  faBriefcase,
  faHandHoldingHeart,
  faHouse,
  faLocationDot,
  faPeopleRoof,
  faQuoteRight,
  faScaleBalanced,
  faStar,
  faStethoscope,
} from '@fortawesome/free-solid-svg-icons'
import { faCamera, faClock } from '@fortawesome/free-regular-svg-icons'
import { faFacebookF, faGoogle, faInstagram, faWhatsapp } from '@fortawesome/free-brands-svg-icons'

library.add(
  faArrowLeft,
  faArrowRight,
  faBriefcase,
  faHandHoldingHeart,
  faHouse,
  faLocationDot,
  faPeopleRoof,
  faQuoteRight,
  faScaleBalanced,
  faStar,
  faStethoscope,
  faCamera,
  faClock,
  faFacebookF,
  faGoogle,
  faInstagram,
  faWhatsapp,
)

export default {
  install(app) {
    app.component('FontAwesomeIcon', FontAwesomeIcon)
  },
}
