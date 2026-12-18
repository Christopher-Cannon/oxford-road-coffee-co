<script setup>
/**
 * A fullscreen image with cards featuring a heading and a subtitle in a row near
 * the bottom. The image shown is associated with the currently selected card which
 * cycles every few seconds. Clicking a card changes the currently selected card.
 *
 * items, [Object], required:
 *      Each object describes a card, including: id, title, subtitle, src.
 */

import { ref, onMounted, onUnmounted } from "vue";
import Container from "../foundation/Container.vue";

const props = defineProps({
    items: {
        type: [Object],
        required: true,
    },
});

const waitTimeFSIG = 8000;
const intervalFSIG = ref(null);
const idxFSIG = ref(0);

const cycleGallery = () => {
    intervalFSIG.value = setInterval(() => {
        idxFSIG.value += 1;

        if (idxFSIG.value === props.items.length) {
            idxFSIG.value = 0;
        }
    }, waitTimeFSIG);
};

const clearCycle = () => {
    clearInterval(intervalFSIG.value);
};

const handleCardButtonClick = (itemId) => {
    clearCycle();

    idxFSIG.value = itemId;

    cycleGallery();
};

onMounted(() => {
    cycleGallery();
});

onUnmounted(() => {
    clearCycle();
});
</script>

<template>
    <section class="gallery-container">
        <div
            v-for="item in props.items"
            :key="item.id"
            class="bg"
            :class="idxFSIG == item.id ? `bg-selected` : ``"
            :style="`background-image: url(` + item.src + `)`"
        ></div>

        <div class="gallery-overlay">
            <Container class="gallery-content">
                <slot />

                <div class="button-group">
                    <div
                        v-for="item in props.items"
                        :key="item.id"
                        @click="handleCardButtonClick(item.id)"
                        :class="
                            idxFSIG == item.id ? `card-button-selected` : ``
                        "
                        class="card-button"
                    >
                        <h3 class="sans mb-[0.5rem]">
                            {{ item.title }}
                        </h3>

                        <p>{{ item.subtitle }}</p>
                    </div>
                </div>
            </Container>
        </div>
    </section>
</template>

<style scoped>
.gallery-container {
    min-height: 36rem;
    height: 100vh;
    position: relative;
}

.bg {
    background-position: center;
    background-size: cover;
    background-repeat: no-repeat;
    opacity: 0;
    transition: opacity var(--duration-slow) var(--ease-in-out);
}

.bg-selected {
    opacity: 1;
}

.bg,
.gallery-overlay {
    position: absolute;
    top: 0;
    left: 0;
    height: 100%;
    width: 100%;
}

.gallery-overlay {
    background-color: var(--color-surface-overlay);
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
}

.gallery-content {
    margin-bottom: 5rem;
}

.button-group {
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
}

.card-button {
    background-color: var(--color-surface-overlay);
    border: var(--width-thin) solid var(--color-secondary-dark);
    border-radius: var(--radius-lg);
    color: var(--color-text-inverse);
    cursor: pointer;
    backdrop-filter: blur(3px);
    flex: 1;
    padding: 1rem;
    transition:
        background-color var(--duration-normal) var(--ease-in-out),
        border var(--duration-normal) var(--ease-in-out);
}

.card-button:hover,
.card-button-selected {
    background-color: var(--color-primary-overlay);
    border: var(--width-thin) solid var(--color-primary-muted);
}

@media (max-width: 55.97rem) {
    .card-button {
        min-width: calc(50% - 1rem);
    }
}

@media (min-width: 40rem) {
    .gallery-content {
        margin-bottom: 8rem;
    }
}

@media (min-width: 56rem) {
    .button-group {
        flex-wrap: nowrap;
    }
}
</style>
