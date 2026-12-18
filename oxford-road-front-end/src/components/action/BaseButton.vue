<script setup>
/**
 * A standard button with several customisation options.
 *
 * variant, String:
 *      Either primary, secondary, accent, light, success, warning or danger.
 * link, Object{href, external}:
 *      The button acts as a hyperlink.
 * ghost, Boolean:
 *      The button is displayed as transparent with a border.
 * big, Boolean:
 *      The button is displayed larger.
 * disable, Boolean:
 *      The button is disabled and cannot be interacted with.
 */

const props = defineProps({
    variant: {
        type: String,
    },
    link: {
        type: Object,
    },
    ghost: {
        type: Boolean,
    },
    big: {
        type: Boolean,
    },
    disabled: {
        type: Boolean,
    },
});

let classList = "button";
classList += [
    "secondary",
    "accent",
    "light",
    "success",
    "warning",
    "danger",
].includes(props.variant)
    ? ` ${props.variant}`
    : ` primary`;
classList += props.ghost ? ` ghost` : ``;
classList += props.big ? ` big` : ``;
</script>

<template>
    <a
        v-if="props.link"
        :href="props.link.href"
        :target="props.link.external ? `_blank` : `_self`"
        :class="classList"
    >
        <slot />
    </a>
    <button
        v-else
        :class="classList"
        :disabled="props.disabled"
    >
        <slot />
    </button>
</template>

<style scoped>
.button {
    border-radius: var(--radius-sm);
    border-style: solid;
    border-width: 0;
    padding: 0.5rem 1rem;
    width: max-content;
    transition:
        background-color var(--duration-fast) var(--ease-in-out),
        border-color var(--duration-fast) var(--ease-in-out);
}

.big {
    padding: 0.75rem 1.5rem;
    font-size: var(--text-body-lg);
}

.primary {
    background-color: var(--color-primary);
    border-color: var(--color-primary);
    color: var(--color-text);
}

.primary:hover {
    background-color: var(--color-primary-dark);
    border-color: var(--color-primary-dark);
    color: var(--color-text-inverse);
}

.primary:disabled {
    background-color: var(--color-primary-disabled);
    border-color: var(--color-primary-disabled);
    color: var(--color-text-disabled);
}

.secondary {
    background-color: var(--color-secondary);
    border-color: var(--color-secondary);
    color: var(--color-text-inverse);
}

.secondary:hover {
    background-color: var(--color-secondary-hover);
    border-color: var(--color-secondary-hover);
}

.secondary:disabled {
    background-color: var(--color-secondary-disabled);
    border-color: var(--color-secondary-disabled);
    color: var(--color-text-disabled);
}

.accent {
    background-color: var(--color-accent);
    border-color: var(--color-accent);
    color: var(--color-text);
}

.accent:hover {
    background-color: var(--color-accent-hover);
    border-color: var(--color-accent-hover);
}

.accent:disabled {
    background-color: var(--color-accent-disabled);
    border-color: var(--color-accent-disabled);
    color: var(--color-text-disabled);
}

.light {
    background-color: var(--color-background-muted);
    border-color: var(--color-primary-border);
    color: var(--color-text);
}

.light:hover {
    background-color: var(--color-primary-dark);
    border-color: var(--color-primary-dark);
    color: var(--color-text-inverse);
}

.light:disabled {
    background-color: var(--color-background-muted);
    border-color: var(--color-primary-disabled);
    color: var(--color-text-disabled);
}

.success {
    background-color: var(--color-success);
    border-color: var(--color-success);
    color: var(--color-text);
}

.success:hover {
    background-color: var(--color-success-hover);
    border-color: var(--color-success-hover);
}

.success:disabled {
    background-color: var(--color-success-disabled);
    border-color: var(--color-success-disabled);
    color: var(--color-text-disabled);
}

.warning {
    background-color: var(--color-warning);
    border-color: var(--color-warning);
    color: var(--color-text);
}

.warning:hover {
    background-color: var(--color-warning-hover);
    border-color: var(--color-warning-hover);
}

.warning:disabled {
    background-color: var(--color-warning-disabled);
    border-color: var(--color-warning-disabled);
    color: var(--color-text-disabled);
}

.danger {
    background-color: var(--color-danger);
    border-color: var(--color-danger);
    color: var(--color-text);
}

.danger:hover {
    background-color: var(--color-danger-hover);
    border-color: var(--color-danger-hover);
}

.danger:disabled {
    background-color: var(--color-danger-disabled);
    border-color: var(--color-danger-disabled);
    color: var(--color-text-disabled);
}

.ghost {
    background-color: transparent;
    border-width: var(--width-thick);
}
</style>
