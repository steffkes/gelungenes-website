<script setup>
useHead({
  titleTemplate: (pageTitle) =>
    [pageTitle, "Gelungenes"].filter(Boolean).join(" | "),
  viewport: "width=device-width, initial-scale=1, maximum-scale=1",
  charset: "utf-8",
});
</script>

<template>
  <NuxtPage />

  <footer class="footer px-0">
    <div class="columns">
      <div class="column is-10 is-offset-1">
        <p>
          Gelungenes c/o Stefan Matheis ·
          <NuxtLink to="/impressum">Impressum</NuxtLink>
        </p>
      </div>
    </div>
  </footer>
</template>

<style>
@import url("bulma");

@media screen and (min-width: 1024px) {
  .section {
    padding: 0;
  }
}

.row .column.image {
  background-size: cover;
  background-position: 50% 50%;
  min-height: 50vh;
}

/* einheitlicher Abstand zwischen Balken und Einträgen */
.columns.row {
  margin-top: 0;
  margin-bottom: 0;
}

.hero + .row,
.row + .row,
.row + .hero {
  margin-top: 3rem;
}

@media screen and (max-width: 1023px) {
  .row .column.is-4,
  .row .column.is-4 .section {
    padding-bottom: 0;
  }
}

.row.reversed {
  flex-direction: row-reverse;
}

mark {
  background-color: transparent;
  background-image: url(/yellow_highlight_bold_05.svg);
  background-position: 50% 50%;
  background-repeat: no-repeat;
  background-size: cover;
  white-space: nowrap;
}

mark.special {
  background-image: url(/green_highlight_bold_05.svg);
}

.title a {
  color: inherit;
  display: block;
}

html {
  scroll-behavior: smooth;
}

.series-link {
  margin-top: 1rem;
}

.title + .years {
  margin-top: -1rem;
  margin-bottom: 1.5rem;
}

@media screen and (max-width: 1023px) {
  .row.about .column.image {
    min-height: 40vh;
  }
}

.row.past .column.image {
  filter: grayscale(70%);
  transition: filter 0.4s;
}

.row.past:hover .column.image {
  filter: grayscale(0);
}
</style>
