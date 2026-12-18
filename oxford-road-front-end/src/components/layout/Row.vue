<script setup>
/**
 * Arranges its children into a flexed row
 */
</script>

<template>
    <div class="row">
        <slot />
    </div>
</template>

<style scoped>
.row {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
}

@media (min-width: 56rem) {
    .row {
        flex-direction: row;
    }
}
</style>
