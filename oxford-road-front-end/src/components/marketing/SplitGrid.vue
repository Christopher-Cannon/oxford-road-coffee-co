<script setup>
/**
 * Allows for multiple SplitLayout components to be placed next to each other
 * with appropriate spacing on mobile.
 */
</script>

<template>
    <div class="split-grid">
        <slot />
    </div>
</template>

<style scoped>
@media (max-width: 39.97rem) {
    .split-grid {
        display: flex;
        flex-direction: column;
        gap: 4rem;
    }
}
</style>
