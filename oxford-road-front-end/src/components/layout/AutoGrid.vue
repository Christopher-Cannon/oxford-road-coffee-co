<script setup>
/**
 * Automatically arranges its children into a grid with columns of a given size.
 *
 * minWidth, Number:
 *      The minimum width of each column.
 */

const props = defineProps({
    minWidth: {
        type: Number,
    },
});
</script>

<template>
    <div
        class="auto-grid"
        :style="`grid-template-columns: repeat(auto-fit, minmax(${props.minWidth ? props.minWidth : 12}rem, 1fr))`"
    >
        <slot />
    </div>
</template>

<style scoped>
.auto-grid {
    display: grid;
    gap: 1rem;
}
</style>
