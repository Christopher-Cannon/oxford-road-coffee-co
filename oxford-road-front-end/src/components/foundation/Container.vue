<script setup>
/**
 * Responsive container that maintains a maximum size on desktop platforms positioned
 * in the centre. Padding prevents content from touched the screen edges on mobile.
 */
</script>

<template>
    <div class="container">
        <slot />
    </div>
</template>

<style scoped>
.container {
    margin: 0 auto;
    max-width: var(--container-lg);
    padding-left: 1rem;
    padding-right: 1rem;
}
</style>
