<script setup>
import items from "../data/items";
</script>

<template>
    <div class="centred-wrapper">
        Events

        <hr />

        <ul>
            <li
                v-for="item in items"
                :key="item.id"
            >
                <RouterLink
                    :to="`/item-browser/${item.id}`"
                    class="link"
                >
                    {{ item.title }}
                </RouterLink>
            </li>
        </ul>
    </div>
</template>

<style scoped></style>
