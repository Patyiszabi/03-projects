<script setup>
defineProps({
  title: String,
})
</script>

<template>
  <img :src="`/guitars/${title}.jpg`" :alt="title" class="guitar-image" />
</template>

<style scoped>
.guitar-image {
  display: block;
  width: 100%;
  height: 254px;
  object-fit: contain;
  object-position: top;
}

@media (max-width: 600px) {
  .guitar-image {
    height: 180px;
  }
}
</style>
