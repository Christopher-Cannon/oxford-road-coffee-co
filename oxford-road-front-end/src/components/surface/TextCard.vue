<script setup>
/**
 * A BaseCard with padding pre-added. Can be used for anything, not just text.
 */

import BaseCard from "./BaseCard.vue";
</script>

<template>
    <BaseCard class="text-card">
        <slot />
    </BaseCard>
</template>

<style scoped>
.text-card {
    padding: 1rem;
}
</style>
