<script setup>
/**
 * A standard hero with image background and content placed in the centre.
 */

import Container from "../foundation/Container.vue";

const props = defineProps({
    src: {
        type: String,
        required: true,
    },
    alt: {
        type: String,
    },
});
</script>

<template>
    <div
        class="hero-container"
        :style="`background-image: url(` + props.src + `)`"
    >
        <div class="overlay"></div>

        <Container class="content">
            <slot />
        </Container>
    </div>
</template>

<style scoped>
.hero-container {
    background-position: center;
    background-size: cover;
    background-attachment: fixed;
    display: flex;
    align-items: center;
    max-height: 100vh;
    min-height: 100vh;
    position: relative;
    width: 100%;
}

.overlay {
    background-color: var(--color-overlay);
    position: absolute;
    top: 0;
    left: 0;
    height: 100%;
    width: 100%;
}

.content {
    color: var(--color-background);
    padding-bottom: 2rem;
    position: relative;
    text-align: center;
    z-index: var(--z-index-raised);
}
</style>
