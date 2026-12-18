<script setup>
/**
 * A section heading that comes with a small horizontal divider below it.
 *
 * invert, Boolean:
 *      Invert the text colour for better display on dark backgrounds (or light if dark mode enabled).
 * centred, Boolean:
 *      Centre the heading and divider on the page.
 */

const props = defineProps({
    invert: {
        type: Boolean,
    },
    centred: {
        type: Boolean,
    },
});

let classList = props.centred ? `section-heading-centred` : `section-heading`;
classList += props.invert ? ` invert-fg` : ``;
</script>

<template>
    <h2
        class="h2"
        :class="classList"
    >
        <slot />
    </h2>
</template>

<style scoped>
.h2 {
    position: relative;
    margin-bottom: 3rem;
    padding-bottom: 1.5rem;
}

.h2::after {
    background-color: var(--color-primary);
    border-radius: var(--radius-full);
    content: "";
    position: absolute;
    bottom: 0;
    height: 5px;
    width: 10rem;
}

.section-heading::after {
    left: 0;
}

.section-heading-centred {
    text-align: center;
}

.section-heading-centred::after {
    left: calc(50% - 5rem);
}

.invert-fg {
    color: var(--color-text-inverse);
}
</style>
