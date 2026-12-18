<script setup>
/**
 * A surface for grouping content. Can be lighter or darker.
 *
 * sunken, Boolean:
 *      Determines whether the surface should be darker or not (or vice-versa on dark mode).
 */

const props = defineProps({
    sunken: {
        type: Boolean,
    },
});
</script>

<template>
    <div
        class="surface"
        :class="props.sunken ? `sunken` : ``"
    >
        <slot />
    </div>
</template>

<style scoped>
.surface {
    background-color: var(--color-surface-muted);
    border: var(--width-thin) solid var(--color-surface-muted-border);
    border-radius: var(--radius-md);
    padding: 1rem;
}

.sunken {
    background-color: var(--color-surface);
    border: var(--width-thin) solid var(--color-surface-border);
}
</style>
