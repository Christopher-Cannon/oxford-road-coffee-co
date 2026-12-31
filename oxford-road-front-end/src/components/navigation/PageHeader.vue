<template>
    <header class="page-header">
        <Container class="page-header-contents">
            <div class="top-row">
                <h1 class="h4">
                    <RouterLink to="/#top"> OXFORD ROAD COFFEE CO </RouterLink>
                </h1>

                <div class="icon-container">
                    <!-- <DarkModeToggle class="hide-tablet hide-desktop" /> -->

                    <button
                        @click="navIsVisible = !navIsVisible"
                        :class="navIsVisible ? `mobile-nav-btn-active` : ``"
                        class="mobile-nav-btn"
                    >
                        <div class="bar"></div>
                        <div class="bar-overlap-container">
                            <div class="bar bar-one"></div>
                            <div class="bar bar-two"></div>
                        </div>
                        <div class="bar"></div>
                    </button>
                </div>
            </div>

            <nav
                class="navigation"
                :class="navIsVisible ? `` : `hide-mobile`"
            >
                <ul class="nav-list">
                    <li
                        v-for="link in navLinks"
                        :key="link.label"
                        class="nav-item"
                    >
                        <RouterLink
                            :to="link.path"
                            class="nav-link"
                        >
                            {{ link.label }}
                        </RouterLink>
                    </li>
                    <!-- <li class="icon-container">
                        <DarkModeToggle class="hide-mobile" />
                    </li> -->
                </ul>
            </nav>
        </Container>
    </header>
</template>

<script setup>
import { useTheme } from "../../composables/useTheme";
import { ref, watch } from "vue";
import Container from "../foundation/Container.vue";
import DarkModeToggle from "../DarkModeToggle.vue";
import navLinks from "../../data/navLinks.js";

const { theme } = useTheme();
const navIsVisible = ref(false);
const suffix = ref(theme.value === "dark" ? "-white" : "");

watch(
    theme,
    (newTheme) => (suffix.value = newTheme === "dark" ? "-white" : ""),
);
</script>

<style scoped>
.page-header {
    background-color: var(--color-background);
    position: relative;
    top: 0;
    left: 0;
    width: 100%;
    z-index: var(--z-sticky);
}

.page-header-contents,
.nav-list {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
}

.nav-list {
    list-style: none;
    padding: none;
}

.nav-link {
    font-size: var(--text-body-sm);
}

.icon-container {
    display: flex;
    align-items: center;
}

/* Mobile and Tablet */
@media (max-width: 47.99rem) {
    .top-row {
        display: flex;
        justify-content: space-between;
        padding-top: 0.5rem;
        padding-bottom: 0.5rem;
        width: 100%;
    }

    .icon-container {
        gap: 1rem;
    }

    .nav-list {
        gap: 0.25rem;
        margin-bottom: 0.25rem;
    }

    .navigation,
    .nav-item {
        text-align: center;
        width: 100%;
    }

    .nav-item {
        background-color: var(--color-primary-muted);
    }

    .nav-item:hover {
        background-color: var(--color-primary-hover);
    }

    .nav-link {
        display: block;
        padding: 0.25rem 0;
    }

    .mobile-nav-btn {
        display: flex;
        flex-direction: column;
        justify-content: space-around;
        gap: 6px;
        width: var(--size-icon-md);
    }

    .bar {
        background-color: var(--color-background-inverse);
        border-radius: var(--radius-full);
        height: 2px;
        width: 100%;
        transition: opacity var(--duration-normal) var(--ease-in-out);
    }

    .bar-one,
    .bar-two {
        transition: transform var(--duration-normal) var(--ease-in-out);
    }

    .bar-overlap-container {
        position: relative;
        height: 2px;
    }

    .bar-overlap-container .bar {
        position: absolute;
        top: 0;
        left: 0;
    }

    .mobile-nav-btn-active > .bar {
        opacity: 0;
    }

    .mobile-nav-btn-active .bar-one {
        transform: rotate(45deg);
    }

    .mobile-nav-btn-active .bar-two {
        transform: rotate(-45deg);
    }
}

/* Desktop */
@media (min-width: 48rem) {
    .page-header {
        padding-top: 1rem;
        padding-bottom: 1rem;
    }

    .page-header-contents {
        justify-content: space-between;
        gap: 1rem;
    }

    .nav-list {
        flex-direction: row;
        gap: 2rem;
    }

    .nav-link {
        border-bottom: 0px solid var(--color-background-inverse);
        display: inline-block;
        position: relative;
    }

    .nav-link::after {
        background-color: var(--color-background-inverse);
        content: "";
        position: absolute;
        bottom: 0;
        left: 0;
        height: 0;
        width: 0;
        transition:
            width var(--duration-slow) var(--ease-in-out),
            height var(--duration-slow) var(--ease-in-out);
    }

    .nav-link:hover::after {
        height: 2px;
        width: 100%;
    }
}
</style>
