<script setup>
import page from '~/assets/mirror.json'

useHead({ bodyAttrs: { class: "home wp-singular page-template-default page page-id-126 wp-theme-horizbox-lab elementor-default elementor-kit-131" } })
</script>

<template>
  <!-- eslint-disable-next-line vue/no-v-html -->
  <div class="mirror-page" v-html="page.body" />
</template>

<style>
/* the mirrored stylesheet owns the layout; this only prevents Nuxt defaults from shifting it */
.mirror-page { display: block; }
</style>
