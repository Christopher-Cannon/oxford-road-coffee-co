<script setup>
/**
 * Basic card with primary and secondary styling options plus hover effect.
 *
 * variant, String:
 *      Display with primary (default) or secondary styling.
 */

const props = defineProps({
    variant: {
        type: String,
    },
});
</script>

<template>
    <div
        class="base-card"
        :class="props.variant == `secondary` ? `secondary` : `primary`"
    >
        <slot />
    </div>
</template>

<style scoped>
.base-card {
    border-radius: var(--radius-md);
    box-shadow: 0 0 0 transparent;
    flex: 1;
    transition: box-shadow var(--duration-slow) var(--ease-in-out);
}

.primary {
    background-color: var(--color-primary);
}

.primary:hover {
    box-shadow: var(--shadow-primary-lg);
}

.secondary {
    background-color: var(--color-background-muted);
    border: var(--width-thin) solid var(--color-primary-border);
}

.secondary:hover {
    box-shadow: var(--shadow-secondary-lg);
}
</style>
