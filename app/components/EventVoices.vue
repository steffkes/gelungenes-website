<script setup>
import { voices } from "~/data/voices";

const props = defineProps({ event: { type: String, required: true } });

const eventVoices = computed(() =>
  voices.filter((voice) => voice.event === props.event),
);
</script>

<template>
  <details v-if="eventVoices.length" class="event-voices voices press">
    <summary>
      {{ eventVoices.length }}
      {{ eventVoices.length === 1 ? "Stimme" : "Stimmen" }} zum Wettkampf
    </summary>
    <VoiceQuote
      v-for="voice in eventVoices"
      :key="voice.source"
      :voice="voice"
    />
  </details>
</template>
