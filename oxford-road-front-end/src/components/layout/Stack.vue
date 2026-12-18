<script setup>
/**
 * Arranges its children into a flexed column. Ideal for text content.
 */
</script>

<template>
    <div class="stack">
        <slot />
    </div>
</template>

<style scoped>
.stack {
    display: flex;
    flex-direction: column;
    gap: var(--text-gap);
    height: 100%;
}
</style>
