<script setup>
import { eventNames } from "~/data/voices";

const props = defineProps({
  voice: { type: Object, required: true },
  // Wettkampfname springt zum Abschnitt weiter unten
  linkEvent: { type: Boolean, default: false },
});

const source = computed(() => {
  const { event, source } = props.voice;
  const name = props.linkEvent && eventNames[event];
  return name
    ? source.replace(name, `<a href="#${event}">${name}</a>`)
    : source;
});
</script>

<template>
  <div class="media voice">
    <div class="media-content">
      <blockquote>
        <p v-html="voice.quote"></p>
      </blockquote>
      <p class="is-size-7 has-text-grey" v-html="source"></p>
    </div>
    <figure v-if="voice.image" class="media-right">
      <p class="image is-48x48">
        <img
          :class="voice.logo ? 'logo' : 'is-rounded'"
          :src="voice.image"
          :alt="voice.alt"
          loading="lazy"
        />
      </p>
    </figure>
  </div>
</template>
