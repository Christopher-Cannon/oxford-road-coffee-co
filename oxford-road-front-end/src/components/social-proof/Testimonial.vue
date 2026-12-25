<script setup>
/**
 * Displays a client quote in a card with a 5-star rating.
 *
 * name, String, required:
 *      The name of the person where the quote came from.
 * jobTitle, String:
 *      The person's job title, if applicable.
 * rating, Number, default 5:
 *      How many stars to display. Doesn't support half-stars at this time.
 */

import BaseCard from "../surface/BaseCard.vue";

const props = defineProps({
    name: {
        type: String,
        required: true,
    },
    jobTitle: {
        type: String,
    },
    rating: {
        type: Number,
        default: 5,
    },
});
</script>

<template>
    <BaseCard class="testimonial">
        <div class="testimonial-content padded">
            <div class="star-container">
                <img
                    v-for="n in props.rating"
                    :key="n"
                    src="/icons/star-solid-full.svg"
                    alt=""
                    class="star"
                />
            </div>

            <blockquote class="testimonial-quote">
                &OpenCurlyDoubleQuote;<slot />&CloseCurlyDoubleQuote;
            </blockquote>

            <footer class="testimonial-footer">
                <span class="name"> &mdash; {{ props.name }} </span>
                <span
                    v-if="props.jobTitle"
                    class="job-title"
                >
                    {{ props.jobTitle }}
                </span>
            </footer>
        </div>
    </BaseCard>
</template>

<style scoped>
.star-container {
    display: flex;
    gap: 0.5rem;
}

.star {
    filter: brightness(0) saturate(100%) invert(81%) sepia(73%) saturate(1501%)
        hue-rotate(337deg) brightness(100%) contrast(98%);
    width: var(--size-icon-md);
}

.padded {
    padding: 1rem;
}

.testimonial-content {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 1rem;
    height: 100%;
}

.testimonial-quote {
    flex: 1;
}

.testimonial-footer {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    font-size: var(--text-caption);
}

.name {
    font-weight: var(--font-weight-bold);
}

.job-title {
    color: var(--color-text-muted);
}
</style>
