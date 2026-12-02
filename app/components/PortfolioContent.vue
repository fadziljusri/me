<script setup lang="ts">
import meImage from '~/assets/me.jpg'

const RESUME_URL = 'https://drive.google.com/file/d/0B74ktrbYaAtobExsWTljZEtZYmM/view'
const CAREER_START_YEAR = 2010

const years = new Date().getFullYear() - CAREER_START_YEAR + 1

const skills = [
  { label: 'JavaScript / ECMAScript', progress: 80 },
  { label: 'NodeJS / NestJS', progress: 60 },
  { label: 'Flask', progress: 70 },
  { label: 'Nuxt / Vue.js', progress: 70 },
  { label: 'Angular / AngularJS', progress: 70 },
  { label: 'Ionic Mobile Development', progress: 70 },
  { label: 'MongoDB', progress: 75 },
  { label: 'Firestore / Firebase', progress: 75 },
  { label: 'MySQL', progress: 60 },
  { label: 'Git', progress: 80 },
  { label: 'AWS', progress: 30 },
  { label: 'Tailwindcss', progress: 65 },
  { label: 'Bulma CSS', progress: 60 },
  { label: 'Bootstrap 3/4', progress: 55 },
]

const contacts = [
  { icon: 'location-dot', text: 'Kuala Lumpur, Malaysia' },
  { icon: 'phone', text: '+6010-6505576', href: 'tel:+6010-6505576' },
  { icon: 'envelope', text: 'fadziljusri@gmail.com', href: 'mailto:fadziljusri@gmail.com?Subject=Hi%20Fadzil' },
]

// Shared AOS attributes for the items inside the cards
const aosItem = {
  'data-aos': 'zoom-in-right',
  'data-aos-delay': '200',
  'data-aos-anchor-placement': 'top-bottom',
}
</script>

<template>
  <section id="about" class="section">
    <div class="section-heading">
      <h3 data-aos="zoom-in" data-aos-duration="600" data-aos-easing="linear" class="title is-2 has-text-white">
        About Me
      </h3>
      <p data-aos="zoom-in" data-aos-duration="600" data-aos-easing="linear" style="font-size: 1.1em">
        IT geek with more than
        <strong class="has-text-warning">{{ years }} years</strong>
        of experience with a degree in the field of
        <strong class="has-text-warning">Information Technology</strong>, extensive knowledge of modern Web
        techniques and love for <strong class="has-text-warning">JavaScript</strong>. Looking for an opportunity
        to work and upgrade.
      </p>
    </div>

    <div
      id="me-box"
      data-aos="flip-left"
      data-aos-duration="600"
      data-aos-easing="linear"
      class="columns is-tablet is-gapless"
    >
      <!-- Profile -->
      <div class="column">
        <div class="card profile">
          <div class="card-content">
            <h3 v-bind="aosItem" class="title is-4">Profile</h3>

            <div class="content">
              <table class="table-profile">
                <tbody>
                  <tr v-for="contact in contacts" :key="contact.icon">
                    <td v-bind="aosItem">
                      <Fa :icon="contact.icon" style="margin-right: 10px" />
                      <a v-if="contact.href" :href="contact.href">{{ contact.text }}</a>
                      <span v-else>{{ contact.text }}</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <figure v-bind="aosItem" class="image is-3by2">
              <img :src="meImage" alt="Fadzil Jusri">
            </figure>

            <UiSocial v-bind="aosItem" class="mt-5" />

            <div v-bind="aosItem" class="resume">
              <a :href="RESUME_URL" target="_blank" rel="noopener" class="button is-link is-medium is-shadowless">
                <span class="icon">
                  <Fa icon="file-lines" />
                </span>
                <span style="margin-right: 0.5em">resume.pdf</span>
                <Fa icon="up-right-from-square" class="external-icon" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <!-- Skills -->
      <div class="column">
        <div class="card skills">
          <div class="card-content skills-content">
            <h3 v-bind="aosItem" class="title is-4">Skills</h3>
            <div class="content skills">
              <article v-for="skill in skills" :key="skill.label" class="media">
                <div class="media-content">
                  <div class="content">
                    <p v-bind="aosItem">
                      <strong>{{ skill.label }}</strong>
                      <br>
                      <progress class="progress is-success" :value="skill.progress" max="100" />
                    </p>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
#me-box .column {
  display: flex;
}

#me-box .column > .card {
  width: 100%;
}

.card.profile {
  border-radius: 5px 5px 0 0;
}

.card.skills {
  border-radius: 0 0 5px 5px;
}

.resume {
  display: flex;
  justify-content: center;
  margin-top: 1.5em;
}

.resume a {
  position: relative;
  padding-left: 1.5em;
  padding-right: 1.5em;
}

.external-icon {
  font-size: 0.6rem;
  position: absolute;
  top: 5px;
  right: 5px;
}

@media only screen and (min-width: 769px) {
  .card.profile {
    border-radius: 5px 0 0 5px;
  }

  .card.skills {
    border-radius: 0 5px 5px 0;
  }
}

.image img {
  border-radius: 5px;
}

.table-profile td,
.table-profile th {
  border: none !important;
}

.table-profile td:first-of-type {
  font-weight: bold;
}

.skills-content .media {
  margin: 0 !important;
  padding: 4px !important;
  border: 0 !important;
}

.skills-content .progress {
  height: 4px !important;
}

.section-heading {
  text-align: center;
  margin-bottom: 3em;
}
</style>
