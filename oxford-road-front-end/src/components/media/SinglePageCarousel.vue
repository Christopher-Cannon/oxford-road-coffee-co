<script setup>
/**
 * A carousel that shows one child at a time. Needs to be updated to allow for
 * touch support and a styled scrollbar or left/right arrows.
 */
</script>

<template>
    <div class="single-page-carousel">
        <slot />
    </div>
</template>

<style scoped>
.single-page-carousel {
    display: flex;
    gap: 4rem;
    overflow-x: scroll;
    padding-bottom: 2rem;
    scroll-snap-type: x mandatory;
    width: 100%;
}

/* I'm not sure about this. Could build the carousel internally by 
feeding the items in via a prop. I wonder if you can pass whole 
components as prop values? Maybe that would be overcomplicating things? */
.single-page-carousel > * {
    flex: 0 0 100%;
    scroll-snap-align: center;
    width: 100%;
}
</style>
