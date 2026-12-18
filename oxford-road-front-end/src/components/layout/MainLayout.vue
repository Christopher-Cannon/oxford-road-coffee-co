<script setup>
/**
 * The standard layout for most pages.
 */

import FloatingHeader from "../navigation/FloatingHeader.vue";
import PageFooter from "../navigation/PageFooter.vue";
import PageHeader from "../navigation/PageHeader.vue";
</script>

<template>
    <div
        class="page-wrapper"
        id="top"
    >
        <PageHeader />
        <!-- <FloatingHeader /> -->
        <main class="flex-1">
            <RouterView />
        </main>
        <PageFooter />
    </div>
</template>

<style scoped>
.page-wrapper {
    background-color: var(--color-background);
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    min-height: 100dvh;
}
</style>
