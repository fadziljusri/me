import { config, library } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import {
  faAnglesRight,
  faCode,
  faEnvelope,
  faFileLines,
  faLocationDot,
  faPhone,
  faUpRightFromSquare,
} from '@fortawesome/free-solid-svg-icons'
import { faFaceMehBlank } from '@fortawesome/free-regular-svg-icons'
import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons'

// CSS is imported globally in nuxt.config.ts
config.autoAddCss = false

library.add(
  faAnglesRight,
  faCode,
  faEnvelope,
  faFileLines,
  faLocationDot,
  faPhone,
  faUpRightFromSquare,
  faFaceMehBlank,
  faGithub,
  faLinkedin,
)

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.component('Fa', FontAwesomeIcon)
})
