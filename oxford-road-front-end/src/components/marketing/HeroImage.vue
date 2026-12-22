<script setup>
/**
 * A standard hero with image background and content placed in the centre.
 */

import BaseButton from "../action/BaseButton.vue";
import Container from "../foundation/Container.vue";
</script>

<template>
    <div class="hero-container">
        <div class="overlay"></div>

        <Container class="content">
            <slot />
        </Container>
    </div>
</template>

<style scoped>
.hero-container {
    background-image: url(/images/sea.avif);
    background-position: center;
    background-size: cover;
    display: flex;
    align-items: center;
    max-height: 100vh;
    min-height: 100vh;
    position: relative;
    width: 100%;
}

.overlay {
    background-color: var(--color-surface-overlay);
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
