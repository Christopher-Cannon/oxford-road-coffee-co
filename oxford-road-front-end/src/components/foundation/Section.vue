<script setup>
/**
 * A distinct section of a page that should contain a heading. Can be inverted or given
 * any background with a class.
 *
 * invert, Boolean:
 *      Make the background the inverse primary colour.
 */

const props = defineProps({
    invert: {
        type: Boolean,
    },
});
</script>

<template>
    <section class="section" :class="props.invert ? `invert-bg` : ``">
        <slot />
    </section>
</template>

<style scoped>
.section {
    padding-top: var(--section-padding);
    padding-bottom: var(--section-padding);
}

.invert-bg {
    background-color: var(--color-primary-dark);
}
</style>
