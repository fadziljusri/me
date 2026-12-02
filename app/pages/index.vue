<template>
  <section class="hero is-link is-fullheight is-fullheight-with-navbar">
    <div class="hero-body">
      <div class="container has-text-left">
        <h1 data-aos="zoom-out-right" data-aos-duration="600" class="title is-1">
          <Fa :icon="['far', 'face-meh-blank']" style="margin-right: 0.5rem" />
          Fadzil Jusri
        </h1>
        <h2
          data-aos="zoom-out-right"
          data-aos-duration="600"
          data-aos-delay="100"
          class="subtitle is-3"
          style="margin-top: 1rem"
        >
          <b>Full-Stack Developer</b> from Malaysia
        </h2>

        <p data-aos="zoom-out-right" data-aos-duration="600" data-aos-delay="200">
          <NuxtLink to="/about" class="button is-medium is-dark">
            <span class="has-text-weight-bold">About</span>
            <Fa icon="angles-right" style="margin-left: 0.5em" />
          </NuxtLink>
        </p>
      </div>
    </div>
  </section>
</template>
