<script setup>
const props = defineProps({
    data: {
        type: [Object],
        required: true,
    },
});

const expand = (id) => {
    document.querySelector(`#item-${id}`).classList.toggle("active");
};
</script>

<template>
    <div class="column">
        <div
            v-for="(item, index) in props.data"
            :key="index"
            class="expandable"
            :id="`item-${index}`"
            @click="expand(index)"
        >
            <div class="question">
                <h3 class="h4">{{ item.question }}</h3>

                <img
                    src="/icons/plus-solid-full.svg"
                    alt=""
                    class="icon plus"
                />
                <img
                    src="/icons/minus-solid-full.svg"
                    alt=""
                    class="icon minus"
                />
            </div>

            <div class="answer">
                <p class="lead">{{ item.answer }}</p>
            </div>
        </div>
    </div>
</template>

<style scoped>
.column {
    display: flex;
    flex-direction: column;
    gap: 2rem;
}

.expandable {
    background-color: var(--color-background);
    border: 1px solid var(--color-primary);
    border-radius: 29px;
}

.question {
    background-color: var(--color-primary);
    border: 1px solid var(--color-primary);
    border-radius: 29px;
    cursor: pointer;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0.5rem 1rem 0.5rem 1.25rem;
}

.icon {
    width: 40px;
}

.answer {
    color: var(--color-text);
    display: grid;
    grid-template-rows: 0fr;
    padding: 0 1.5rem;
    transition:
        grid-template-rows var(--duration-normal) ease-in-out,
        padding var(--duration-normal) ease-in-out;
}

.answer > p {
    overflow: hidden;
}

.active > .answer {
    grid-template-rows: 1fr;
    padding: 1.5rem 1.25rem;
}

.minus,
.active .plus {
    display: none;
}

.active .minus {
    display: block;
}
</style>
