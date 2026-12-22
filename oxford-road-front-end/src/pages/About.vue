<script setup>
import BaseButton from "../components/action/BaseButton.vue";
import SplitLayout from "../components/marketing/SplitLayout.vue";
import SplitGrid from "../components/marketing/SplitGrid.vue";
import Stack from "../components/layout/Stack.vue";
import Center from "../components/layout/Center.vue";
import Section from "../components/foundation/Section.vue";
import Container from "../components/foundation/Container.vue";
import Row from "../components/layout/Row.vue";
</script>

<template>
    <Section invert>
        <Container>
            <h1 class="h1 text-center text-white">Our Story</h1>
        </Container>
    </Section>

    <Section class="bg-primary-subtle">
        <Container>
            <Stack>
                <h2 class="h2">Where It All Began...</h2>

                <p class="lead">
                    Oxford Road Coffee Co opened in 2022 with a relatively
                    simple idea: to create a welcoming independent coffee shop
                    where people could enjoy properly made coffee, freshly baked
                    goods and a little time away from the demands of everyday
                    life.
                </p>
            </Stack>
        </Container>
    </Section>

    <SplitGrid class="max-xs:mt-[4rem]">
        <SplitLayout
            src="/images/mountain.avif"
            alt="A mountain peak at dawn."
        >
            <Stack>
                <p class="lead">
                    Situated between the University of Manchester and Manchester
                    Metropolitan University, we figured we'd be popular with
                    students looking for somewhere to grab coffee and a snack
                    between lectures.
                </p>

                <p class="lead">
                    It turned out that our customers wanted something a little
                    different instead.
                </p>
            </Stack>
        </SplitLayout>

        <SplitLayout
            src="/images/mountain.avif"
            alt="A mountain peak at dawn."
            invert
        >
            <Stack>
                <p class="lead">
                    While students were a common sight in our first few months,
                    we began noticing more and more folk bringing novels,
                    swapping recommendations and spending entire afternoons
                    reading.
                </p>

                <p class="lead">
                    It turns out we were at the focal point of a number of book
                    stores and the university library.
                </p>
            </Stack>
        </SplitLayout>
        <SplitLayout
            src="/images/mountain.avif"
            alt="A mountain peak at dawn."
        >
            <Stack>
                <p class="lead">
                    It happened quite organically. Our comfortable seating,
                    quieter atmosphere, accessible location and small collection
                    of second-hand books made us an appealing alternative to the
                    university library.
                </p>

                <p class="lead">
                    People started treating the shop as their own little reading
                    room.
                </p>
            </Stack>
        </SplitLayout>

        <SplitLayout
            src="/images/mountain.avif"
            alt="A mountain peak at dawn."
            invert
        >
            <Stack>
                <p class="lead">
                    Leaning into this trend, we introduced more bookshelves,
                    expanded our collection of books, installed appropriate
                    reading lamps and a small book-exchange corner with
                    comfortable armchairs.
                </p>
            </Stack>
        </SplitLayout>
    </SplitGrid>

    <Section class="bg-primary-subtle">
        <Container>
            <Stack>
                <h2 class="h2">Why Not Pay Us A Visit?</h2>

                <p class="lead">
                    Oxford Road Coffee Co opened in 2022 with a relatively
                    simple idea: to create a welcoming independent coffee shop
                    where people could enjoy properly made coffee, freshly baked
                    goods and a little time away from the demands of everyday
                    life.
                </p>

                <Center>
                    <Row class="gap-[1rem]">
                        <BaseButton>Browse Menu</BaseButton>
                        <BaseButton>Find Us</BaseButton>
                    </Row>
                </Center>
            </Stack>
        </Container>
    </Section>
</template>
