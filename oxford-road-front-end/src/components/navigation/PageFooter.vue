<template>
    <footer class="page-footer">
        <Container>
            <div class="logo">
                <p class="logo-text">TITLE</p>
            </div>

            <div class="links">
                <div class="link-block">
                    <p class="block-title h5 uppercase">Company</p>

                    <ul class="link-list">
                        <li><a href="#" class="footer-link">About</a></li>
                        <li><a href="#" class="footer-link">Contact</a></li>
                    </ul>
                </div>
                <div class="link-block">
                    <p class="block-title h5 uppercase">Resources</p>

                    <ul class="link-list">
                        <li><a href="#" class="footer-link">Blog</a></li>
                        <li><a href="#" class="footer-link">Events</a></li>
                    </ul>
                </div>
                <div class="link-block">
                    <p class="block-title h5 uppercase">Legal</p>

                    <ul class="link-list">
                        <li>
                            <a href="#" class="footer-link">
                                Terms &amp; Conditions
                            </a>
                        </li>
                        <li>
                            <a href="#" class="footer-link">Privacy Policy</a>
                        </li>
                        <li>
                            <a href="#" class="footer-link">Cookie Settings</a>
                        </li>
                    </ul>
                </div>
            </div>

            <div class="copyright">
                <p>TITLE &copy;2026</p>
            </div>
        </Container>
    </footer>
</template>

<script setup>
import Container from "../foundation/Container.vue";
</script>

<style scoped>
.page-footer {
    background-color: var(--color-primary);
}

.logo-text {
    font-family: var(--font-family-serif);
    font-size: var(--text-display);
    font-weight: var(--font-weight-black);
}

.links {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 2rem;
    margin: 1rem 0 2rem;
}

.link-block {
    width: 100%;
}

.block-title {
    border-bottom: var(--width-thin) solid var(--color-background-inverse);
    margin-bottom: 0.5rem;
    padding-bottom: 0.5rem;
}

.link-list {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
}

.footer-link {
    display: inline-block;
    position: relative;
}

.footer-link::after {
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

.footer-link:hover::after {
    height: 2px;
    width: 100%;
}

.copyright {
    border-top: var(--width-normal) solid var(--color-background-inverse);
    padding: 0.5rem 0;
    text-align: center;
}

@media (min-width: 40rem) {
    .links {
        flex-direction: row;
    }
}

@media (min-width: 40rem) and (max-width: 47.97rem) {
    .links {
        gap: 1rem;
    }
}
</style>
