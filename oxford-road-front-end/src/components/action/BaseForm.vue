<script setup>
/**
 * Standard form for general use.
 */
</script>

<template>
    <form class="base-form">
        <slot />
    </form>
</template>

<style scoped>
.base-form {
    margin: 0 auto;
    width: 100%;
}

@media (min-width: 48rem) and (max-width: 63.99rem) {
    .base-form {
        width: 80%;
    }
}

@media (min-width: 64rem) {
    .base-form {
        width: 50%;
    }
}
</style>
