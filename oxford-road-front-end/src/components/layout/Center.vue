<script setup>
/**
 * A container that centres its contents. Can be set to mobile-only.
 *
 * mobileOnly, Boolean:
 *      Only centre on mobile.
 */

const props = defineProps({
    mobileOnly: {
        type: Boolean,
    },
});
</script>

<template>
    <div :class="props.mobileOnly ? `center-mobile` : `centred-box`">
        <slot />
    </div>
</template>

<style scoped>
.centred-box {
    display: flex;
    justify-content: center;
}

@media (max-width: 55.97rem) {
    .center-mobile {
        display: flex;
        justify-content: center;
    }
}
</style>
