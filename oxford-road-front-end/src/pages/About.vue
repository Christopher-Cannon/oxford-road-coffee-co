<script setup>
import BaseButton from "../components/action/BaseButton.vue";
import SplitLayout from "../components/marketing/SplitLayout.vue";
import SplitGrid from "../components/marketing/SplitGrid.vue";
import Stack from "../components/layout/Stack.vue";
import Center from "../components/layout/Center.vue";
import Section from "../components/foundation/Section.vue";
import Container from "../components/foundation/Container.vue";
</script>

<template>
    <Section invert>
        <Container>
            <h1 class="h1 text-center text-white">Our Story</h1>
        </Container>
    </Section>

    <SplitGrid class="max-xs:mt-[4rem]">
        <SplitLayout
            src="/images/mountain.avif"
            alt="A mountain peak at dawn."
        >
            <Stack>
                <h2 class="h2">A New Kind Of Agency</h2>

                <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Aut
                    maxime incidunt delectus accusamus. Dolor quo fuga eius ea.
                </p>
                <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Omnis ipsam sed molestiae, praesentium veritatis officia.
                </p>
                <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Quisquam.
                </p>

                <Center>
                    <BaseButton> See More </BaseButton>
                </Center>
            </Stack>
        </SplitLayout>

        <SplitLayout
            src="/images/mountain.avif"
            alt="A mountain peak at dawn."
            invert
        >
            <Stack>
                <h2 class="h2">A New Kind Of Agency</h2>

                <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Aut
                    maxime. Dolor sit, ad dolor.
                </p>
                <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Quis architecto reprehenderit consequatur nihil consequuntur
                    quaerat sapiente? Voluptates?
                </p>
                <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit.</p>

                <Center>
                    <BaseButton> See More </BaseButton>
                </Center>
            </Stack>
        </SplitLayout>
        <SplitLayout
            src="/images/mountain.avif"
            alt="A mountain peak at dawn."
        >
            <Stack>
                <h2 class="h2">A New Kind Of Agency</h2>

                <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Aut
                    maxime incidunt delectus accusamus. Dolor quo fuga eius ea.
                </p>
                <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Omnis ipsam sed molestiae, praesentium veritatis officia.
                </p>
                <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Quisquam.
                </p>

                <Center>
                    <BaseButton> See More </BaseButton>
                </Center>
            </Stack>
        </SplitLayout>

        <SplitLayout
            src="/images/mountain.avif"
            alt="A mountain peak at dawn."
            invert
        >
            <Stack>
                <h2 class="h2">A New Kind Of Agency</h2>

                <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Aut
                    maxime. Dolor sit, ad dolor.
                </p>
                <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Quis architecto reprehenderit consequatur nihil consequuntur
                    quaerat sapiente? Voluptates?
                </p>
                <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit.</p>

                <Center>
                    <BaseButton> See More </BaseButton>
                </Center>
            </Stack>
        </SplitLayout>
    </SplitGrid>
</template>
