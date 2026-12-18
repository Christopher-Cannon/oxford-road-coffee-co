<script setup>
/**
 * Arranges a TextCard and image above and below each other. Can be swapped around.
 *
 * src, String, required:
 *      The image to be displayed.
 * alt, String:
 *      Alternative text description of the image.
 * reverse, Boolean:
 *      Place the TextCard after the image.
 */

import TextCard from "../surface/TextCard.vue";

const props = defineProps({
    src: {
        type: String,
        required: true,
    },
    alt: {
        type: String,
    },
    reverse: {
        type: Boolean,
    },
});
</script>

<template>
    <div class="over-under">
        <TextCard :class="props.reverse ? `reverse` : ``">
            <slot />
        </TextCard>

        <img
            :src="props.src"
            :alt="props.alt ? props.alt : ``"
            class="rounded"
        />
    </div>
</template>

<style scoped>
.over-under {
    display: flex;
    flex-direction: column;
    gap: 1rem;
}

.rounded {
    border-radius: var(--radius-md);
}

@media (min-width: 56rem) {
    .reverse {
        order: 1;
    }
}
</style>
