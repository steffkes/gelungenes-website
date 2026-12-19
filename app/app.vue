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

/* Textabschnitte direkt unter einem Balken: Text auf gleicher Höhe wie in den Zeilen */
@media screen and (min-width: 1024px) {
  .hero + .section.py-6 {
    padding-top: 3.75rem !important;
  }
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

/* Textmarker aus drei handgezogenen Strichen: streckt sich mit und bricht um */
mark {
  color: #0a0a0a; /* auch im Dark Mode dunkel, die Markierung ist immer hell */
  background: url(/highlight_yellow.svg) 0 60% / 100% 1.1em no-repeat;
  padding: 0 0.2em;
  margin: 0 -0.15em;
  -webkit-box-decoration-break: clone;
  box-decoration-break: clone;
}

mark.special {
  background-image: url(/highlight_green.svg);
}

/* Stimmen: dezenterer Textmarker */
.voice mark {
  background-image: url(/highlight_grey.svg);
}

.voice mark.special {
  background-image: url(/highlight_grey_dark.svg);
}

.title a {
  color: inherit;
  display: block;
}

html {
  scroll-behavior: smooth;
}

.voice blockquote {
  font-size: 1.1rem;
  font-style: italic;
  margin-bottom: 0.5rem;
}

.press > .column {
  padding-bottom: 2rem;
}

.voice .media-right img {
  object-fit: cover;
}

.voice .media-right img.logo {
  object-fit: contain;
  border-radius: 4px;
}

.direct-voice {
  margin-bottom: 1.5rem;
}

.event-voices {
  margin-bottom: 1.5rem;
}

.event-voices details {
  margin-top: 0.75rem;
}

.event-voices summary {
  cursor: pointer;
  font-size: 0.875em;
}

.event-voices .media {
  margin-top: 1rem;
}

.thanks .flags {
  display: block;
  margin-top: 0.4rem;
}

.thanks .flags img {
  height: 1.2em;
  width: auto;
  margin: 0 0.35em 0.25em 0;
  vertical-align: -0.1em;
  border-radius: 2px;
  box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.08);
}

.series-link {
  margin-top: 1rem;
}

.title + .years {
  margin-top: -1rem;
  margin-bottom: 1.5rem;
}

/* Kontakt im Format des Kontakt-Footers aus dem competitions-layer */
.kontakt {
  display: inline-flex;
  gap: 0.4em;
}

.nowrap {
  white-space: nowrap;
}

.row.past .column.image {
  filter: grayscale(70%);
  transition: filter 0.4s;
}

.row.past:hover .column.image {
  filter: grayscale(0);
}
</style>
