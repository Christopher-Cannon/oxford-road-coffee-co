<script setup>
/**
 * A standard hyperlink. Can optionally be set to open the href in a new tab.
 */
const props = defineProps({
    external: {
        type: Boolean,
    },
});
</script>

<template>
    <a class="text-link" :target="props.external ? `_blank` : `_self`">
        <slot />
    </a>
</template>

<style scoped>
.text-link {
    color: var(--color-text-link);
    font-weight: var(--font-weight-bold);
    text-decoration: none;
    transition: color var(--duration-fast) var(--ease-in-out);
}

.text-link:hover {
    color: var(--color-text-link-hover);
}
</style>
