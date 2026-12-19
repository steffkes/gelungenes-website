<script setup>
import { voices } from "~/data/voices";

const props = defineProps({ event: { type: String, required: true } });

const eventVoices = computed(() =>
  voices.filter((voice) => voice.event === props.event),
);
const first = computed(
  () => eventVoices.value.find((voice) => voice.lead) ?? eventVoices.value[0],
);
const more = computed(() =>
  eventVoices.value.filter((voice) => voice !== first.value),
);
</script>

<template>
  <div v-if="first" class="event-voices">
    <VoiceQuote :voice="first" />
    <details v-if="more.length">
      <summary>
        {{ more.length }} weitere {{ more.length === 1 ? "Stimme" : "Stimmen" }}
      </summary>
      <VoiceQuote v-for="voice in more" :key="voice.source" :voice="voice" />
    </details>
  </div>
</template>
