<script setup>
defineProps({ voice: { type: Object, required: true } });
</script>

<template>
  <div class="media">
    <figure class="media-left">
      <p class="image is-48x48">
        <img
          :class="voice.logo ? 'logo' : 'is-rounded'"
          :src="voice.image"
          :alt="voice.alt"
          loading="lazy"
        />
      </p>
    </figure>
    <div class="media-content">
      <blockquote>
        <p v-html="voice.quote"></p>
      </blockquote>
      <p class="is-size-7 has-text-grey" v-html="voice.source"></p>
    </div>
  </div>
</template>
