<script setup>
import Stack from "../components/layout/Stack.vue";
import Center from "../components/layout/Center.vue";
import Section from "../components/foundation/Section.vue";
import Container from "../components/foundation/Container.vue";
import Row from "../components/layout/Row.vue";
import Accordion from "../components/marketing/Accordion.vue";
import faqData from "../data/faqData.js";
</script>

<template>
    <Section invert>
        <Container>
            <h1 class="h1 text-center text-white">Find Us</h1>
        </Container>
    </Section>

    <Section>
        <Container>
            <Accordion :data="faqData" />
        </Container>
    </Section>
</template>

<style scoped></style>
