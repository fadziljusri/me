import { config, library } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import {
  faArrowRight,
  faBars,
  faCertificate,
  faCreditCard,
  faEnvelope,
  faGraduationCap,
  faLanguage,
  faLayerGroup,
  faLocationDot,
  faMoon,
  faRobot,
  faSitemap,
  faSun,
  faUpRightFromSquare,
  faXmark,
} from '@fortawesome/free-solid-svg-icons'
import { faFaceMehBlank } from '@fortawesome/free-regular-svg-icons'
import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons'

// CSS is imported globally in nuxt.config.ts
config.autoAddCss = false

library.add(
  faArrowRight,
  faBars,
  faCertificate,
  faCreditCard,
  faEnvelope,
  faGraduationCap,
  faLanguage,
  faLayerGroup,
  faLocationDot,
  faMoon,
  faRobot,
  faSitemap,
  faSun,
  faUpRightFromSquare,
  faXmark,
  faFaceMehBlank,
  faGithub,
  faLinkedin,
)

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.component('Fa', FontAwesomeIcon)
})
