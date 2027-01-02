<script setup>
/**
 * Places text and an image next to each other with both taking up 50%
 * of screen space. Arranged in a column on small screens.
 */

const props = defineProps({
    src: {
        type: String,
        required: true,
    },
    alt: {
        type: String,
    },
    invert: {
        type: Boolean,
    },
});
</script>

<template>
    <div class="split-layout">
        <div class="text">
            <slot />
        </div>
        <div
            class="image"
            :class="props.invert ? `move-first` : ``"
        >
            <img
                :src="props.src"
                :alt="props.alt ? props.alt : ``"
            />
        </div>
    </div>
</template>

<style scoped>
.split-layout {
    background-color: var(--color-background);
    display: flex;
    flex-direction: column;
    gap: 4rem;
}

.text {
    padding-left: 1rem;
    padding-right: 1rem;
}

.image {
    overflow: hidden;
}

@media (max-width: 39.97rem) {
    .image img {
        height: 30rem;
    }
}

@media (min-width: 40rem) {
    .split-layout {
        flex-direction: row;
        justify-content: space-between;
        align-items: center;
        gap: 0;
    }
    .text,
    .image {
        width: 50%;
    }

    /* .image {
        border-top-left-radius: var(--radius-xl);
        border-bottom-left-radius: var(--radius-xl);
    } */

    .image img {
        height: 100cqh;
    }

    .move-first {
        border-top-left-radius: 0;
        border-bottom-left-radius: 0;
        /* border-top-right-radius: var(--radius-xl);
        border-bottom-right-radius: var(--radius-xl); */
        order: -1;
    }
}

@media (min-width: 40rem) and (max-width: 63.97rem) {
    .text {
        padding-left: 1rem;
        padding-right: 1rem;
    }

    .image {
        align-self: stretch;
    }
}

@media (min-width: 64rem) {
    .text {
        padding: 5%;
    }
}
</style>
