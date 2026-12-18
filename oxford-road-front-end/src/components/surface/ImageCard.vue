<script setup>
/**
 * A card with image above and something else below. Image shrinks on hover.
 * Only the lower part gets padding.
 *
 * url, String, required:
 *      The path to the image.
 * alt, String:
 *      Alternative text description of the image.
 */

import BaseCard from "./BaseCard.vue";

const props = defineProps({
    url: {
        type: String,
        required: true,
    },
    alt: {
        type: String,
    },
});
</script>

<template>
    <BaseCard class="image-card">
        <div class="image-container">
            <img
                :src="props.url"
                :alt="props.alt ? props.alt : ``"
                class="image"
            />
        </div>

        <div class="padded">
            <slot />
        </div>
    </BaseCard>
</template>

<style scoped>
.image {
    border-radius: var(--radius-md);
    display: block;
    transition: border-radius var(--duration-normal) var(--ease-in-out);
}

.image-container {
    padding: 0;
    transition: padding var(--duration-slow) var(--ease-in-out);
}

/*
The image is reduced in height by 6.167px with 1rem of padding.
Not sure if different images will make a difference.
*/
.image-card:hover .image-container {
    padding: 1rem 1rem 6.167px 1rem;
}

.image-card:hover .image {
    border-radius: var(--radius-lg);
}

.padded {
    padding: 1rem;
}

@media (min-width: 48rem) {
    /* A value of 6.4px prevents weird button stretching on larger screens. */
    .image-card:hover .image-container {
        padding: 1rem 1rem 6.4px 1rem;
    }
}
</style>
