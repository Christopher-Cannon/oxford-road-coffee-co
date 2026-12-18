<script setup>
/**
 * Arranges its children into a one or two-column layout depending on
 * the available screen space.
 */
</script>

<template>
    <div class="card-grid">
        <slot />
    </div>
</template>

<style scoped>
.card-grid {
    display: flex;
    flex-direction: column;
    gap: 1rem;
}

@media (min-width: 56rem) {
    .card-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
    }
}
</style>
