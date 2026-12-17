import { config, library } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import {
  faArrowRight,
  faCertificate,
  faCheck,
  faEnvelope,
  faGraduationCap,
  faLanguage,
  faLocationDot,
  faMoon,
  faSun,
  faUpRightFromSquare,
} from '@fortawesome/free-solid-svg-icons'
import { faCopy, faFaceMehBlank, faFileLines } from '@fortawesome/free-regular-svg-icons'
import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons'

// CSS is imported globally in nuxt.config.ts
config.autoAddCss = false

library.add(
  faArrowRight,
  faCertificate,
  faCheck,
  faEnvelope,
  faGraduationCap,
  faLanguage,
  faLocationDot,
  faMoon,
  faSun,
  faUpRightFromSquare,
  faCopy,
  faFaceMehBlank,
  faFileLines,
  faGithub,
  faLinkedin,
)

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.component('Fa', FontAwesomeIcon)
})
