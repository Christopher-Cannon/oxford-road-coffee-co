<template>
    <header class="page-header">
        <Container>
            <div class="header-bar">
                <span class="h4">
                    <router-link to="/#top"> TITLE </router-link>
                </span>

                <button
                    class="mobile-nav-btn hide-desktop hide-tablet"
                    @click="toggleMobileNav"
                >
                    <img src="/icons/bars-solid-full.svg" alt="" />
                </button>

                <nav :class="navIsVisible ? `` : `hide-mobile`">
                    <ul class="nav-list">
                        <li v-for="link in navLinks" :key="link.label">
                            <router-link :to="link.path" class="nav-link">{{
                                link.label
                            }}</router-link>
                        </li>
                    </ul>
                </nav>
            </div>
        </Container>

        <nav
            class="mobile-nav hide-desktop hide-tablet"
            :class="mobileNavVisible ? `` : `hide-mobile`"
        >
            <div class="mobile-top-bar">
                <span class="h4 mobile-page-title">
                    <router-link to="/#top" @click="mobileNavVisible = false">
                        TITLE
                    </router-link>
                </span>

                <button class="mobile-nav-close-btn" @click="toggleMobileNav">
                    <img src="/icons/xmark-solid-full.svg" alt="" />
                </button>
            </div>

            <ul class="mobile-nav-list">
                <li v-for="link in navLinks" :key="link.label">
                    <router-link
                        :to="link.path"
                        class="h4 mobile-nav-link"
                        @click="mobileNavVisible = false"
                        >{{ link.label }}</router-link
                    >
                </li>
            </ul>
        </nav>
    </header>
</template>

<script setup>
import { ref } from "vue";
import Container from "../foundation/Container.vue";
import navLinks from "../../data/navLinks.js";

const mobileNavVisible = ref(false);

const toggleMobileNav = () => {
    mobileNavVisible.value = !mobileNavVisible.value;

    if (mobileNavVisible.value) {
        document.body.classList.add("no-scroll");
    } else {
        document.body.classList.remove("no-scroll");
    }
};
</script>

<style scoped>
.page-header {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    z-index: var(--z-raised);
}

.header-bar {
    background-color: var(--color-background);
    border-radius: var(--radius-full);
    box-shadow: var(--shadow-secondary-sm);
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 1rem;
    padding-left: 1rem;
    padding-right: 1rem;
}

.mobile-nav-btn,
.mobile-nav-close-btn {
    width: var(--size-icon-lg);
}

.nav-list {
    display: flex;
    gap: 1.5rem;
}

.mobile-nav {
    background-color: var(--color-primary);
    position: absolute;
    top: 0;
    left: 0;
    padding: 1rem;
    height: 100vh;
    width: 100%;
}

.mobile-top-bar {
    border-bottom: 2px solid var(--color-background-inverse);
    display: flex;
    justify-content: space-between;
    margin-bottom: 2rem;
}

.mobile-nav-list {
    display: flex;
    flex-direction: column;
    gap: 1rem;
}

@media (min-width: 48rem) {
    .header-bar {
        padding-left: 1.5rem;
        padding-right: 1.5rem;
    }

    .nav-link {
        position: relative;
    }

    .nav-link::after {
        background-color: var(--color-text-primary);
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
