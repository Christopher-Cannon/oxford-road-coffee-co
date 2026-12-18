<script setup>
import { computed } from "vue";
import items from "../data/items";

const { id } = defineProps({ id: String });
const item = computed(() => items.find((item) => item.id === id));
</script>

<template>
    <div class="centred-wrapper">
        Event

        <hr />

        <RouterLink
            to="/item-browser"
            class="link"
        >
            Back to events...
        </RouterLink>

        <hr />

        <div v-if="item">
            <p>ID: {{ item.id }}</p>
            <p>{{ item.title }}</p>
        </div>

        <div v-else>
            <p>Couldn't find that event.</p>
        </div>
    </div>
</template>

<style></style>
