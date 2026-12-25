<script setup>
/**
 * Basic card with primary and secondary styling options plus hover effect.
 *
 * variant, String:
 *      Display with blank (default), primary or secondary styling.
 */

const props = defineProps({
    variant: {
        type: String,
    },
    noShadow: {
        type: Boolean,
    },
});
</script>

<template>
    <div
        class="base-card"
        :class="
            props.variant === `primary`
                ? `primary`
                : props.variant === `secondary`
                  ? `secondary`
                  : ``
        "
        :style="props.noShadow ? `box-shadow: none;` : ``"
    >
        <slot />
    </div>
</template>

<style scoped>
.base-card {
    background-color: var(--color-background);
    border: 1px solid var(--color-background-muted);
    border-radius: var(--radius-md);
    box-shadow: 0 0 0 transparent;
    flex: 1;
    transition: box-shadow var(--duration-slow) var(--ease-in-out);
}

.base-card:hover {
    box-shadow: var(--shadow-secondary-lg);
}

.primary {
    background-color: var(--color-primary);
}

.primary:hover {
    box-shadow: var(--shadow-primary-lg);
}

.secondary {
    background-color: var(--color-secondary);
    border: var(--width-thin) solid var(--color-secondary-border);
}

.secondary:hover {
    box-shadow: var(--shadow-primary-lg);
}
</style>
