<script setup>
const props = defineProps({
  voices: { type: Array, required: true },
  perSlide: { type: Number, default: 6 },
});

const slides = computed(() =>
  Array.from(
    { length: Math.ceil(props.voices.length / props.perSlide) },
    (_, i) => props.voices.slice(i * props.perSlide, (i + 1) * props.perSlide),
  ),
);

const track = ref(null);
const current = ref(0);

function onScroll() {
  current.value = Math.round(track.value.scrollLeft / track.value.clientWidth);
}

function goTo(index) {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  track.value.scrollTo({
    left: index * track.value.clientWidth,
    behavior: reduced ? "instant" : "smooth",
  });
}
</script>

<template>
  <div class="voice-slider">
    <div ref="track" class="track" @scroll.passive="onScroll">
      <div v-for="(slide, i) in slides" :key="i" class="slide">
        <VoiceQuote
          v-for="voice in slide"
          :key="voice.source"
          :voice="voice"
          link-event
        />
      </div>
    </div>

    <nav v-if="slides.length > 1" class="controls" aria-label="Weitere Stimmen">
      <button
        type="button"
        class="button is-small"
        aria-label="Vorherige Stimmen"
        :disabled="current === 0"
        @click="goTo(current - 1)"
      >
        ←
      </button>
      <button
        v-for="(slide, i) in slides"
        :key="i"
        type="button"
        class="dot"
        :aria-label="`Seite ${i + 1} von ${slides.length}`"
        :aria-current="i === current ? 'true' : undefined"
        @click="goTo(i)"
      ></button>
      <button
        type="button"
        class="button is-small"
        aria-label="Nächste Stimmen"
        :disabled="current === slides.length - 1"
        @click="goTo(current + 1)"
      >
        →
      </button>
    </nav>
  </div>
</template>

<style scoped>
.voice-slider {
  margin-bottom: 3rem;
}

/* etwas Luft an den Seiten, sonst wird der Textmarker abgeschnitten */
.track {
  display: flex;
  margin: 0 -0.5rem;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
}

.track::-webkit-scrollbar {
  display: none;
}

.slide {
  flex: 0 0 100%;
  min-width: 0;
  padding: 0 0.5rem;
  scroll-snap-align: start;
  scroll-snap-stop: always;
  display: grid;
  gap: 2rem;
  align-content: start;
}

@media screen and (min-width: 769px) {
  .slide {
    grid-template-columns: 1fr 1fr;
    gap: 3rem 4rem;
  }
}

/* Trennlinien und Abstände kommen hier aus dem Raster */
.slide > :deep(.media) {
  border-top: 0;
  margin-top: 0;
  padding-top: 0;
}

.controls {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  margin-top: 2rem;
}

.dot {
  width: 1.5rem;
  height: 1.5rem;
  padding: 0;
  border: 0;
  background: radial-gradient(circle, #b5b5b5 0.3rem, transparent 0.35rem);
  cursor: pointer;
}

.dot[aria-current] {
  background-image: radial-gradient(
    circle,
    #ffb70f 0.35rem,
    transparent 0.4rem
  );
}
</style>
