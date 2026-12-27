<script setup>
import Container from "../foundation/Container.vue";
import Stack from "../layout/Stack.vue";
import TextCard from "../surface/TextCard.vue";

const props = defineProps({
    heading: {
        type: String,
    },
    src: {
        type: String,
        required: true,
    },
    alt: {
        type: String,
    },
});
</script>

<template>
    <Container class="feature-image-container">
        <TextCard
            class="feature-image-card"
            noShadow
        >
            <h2
                v-if="props.heading"
                class="h2 feature-image-heading"
            >
                {{ props.heading }}
            </h2>

            <Stack>
                <slot />
            </Stack>
        </TextCard>

        <img
            :src="props.src"
            :alt="props.alt ? props.alt : ``"
            class="feature-image"
        />
    </Container>
</template>

<style scoped>
.feature-image-heading {
    margin-bottom: 1rem;
}

.feature-image {
    border-radius: var(--radius-md);
    margin-top: 1rem;
    max-height: 500px;
}

@media (min-width: 56rem) {
    .feature-image-container {
        display: flex;
        justify-content: flex-end;
        position: relative;
    }

    .feature-image-heading {
        position: absolute;
        top: -4rem;
        left: 0;
        margin-bottom: unset;
    }

    .feature-image-card {
        position: absolute;
        left: 1rem;
        bottom: 6rem;
        width: 80%;
    }

    .feature-image {
        margin-top: 0;
        max-height: 800px;
        width: 55%;
    }
}
</style>
