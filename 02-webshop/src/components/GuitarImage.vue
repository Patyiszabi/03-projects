<script setup>
defineProps({
    title: {
        type: String,
        required: true
    }
})

const baseUrl = import.meta.env.BASE_URL
</script>

<template>
    <img :src="`${baseUrl}guitars/${encodeURIComponent(title)}.jpg`" :alt="title" class="guitar-image" />
</template>


<style scoped>
.guitar-image {
    width: 100%;
    display: block;
    height: 254px;
    object-fit: contain;
    object-position: center top;
}

@media (max-width: 600px) {
    .guitar-image {
        height: 180px;
    }
}
</style>

