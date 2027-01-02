<script setup>
import HeroImage from "../components/marketing/HeroImage.vue";
import Container from "../components/foundation/Container.vue";
import Section from "../components/foundation/Section.vue";
import Stack from "../components/layout/Stack.vue";
import TextLink from "../components/action/TextLink.vue";
import BaseButton from "../components/action/BaseButton.vue";
import BaseForm from "../components/action/BaseForm.vue";
import SplitLayout from "../components/marketing/SplitLayout.vue";
import SplitGrid from "../components/marketing/SplitGrid.vue";
import BaseCard from "../components/surface/BaseCard.vue";
import TextCard from "../components/surface/TextCard.vue";
import ImageCard from "../components/surface/ImageCard.vue";
import Row from "../components/layout/Row.vue";
import Center from "../components/layout/Center.vue";
import CardGrid from "../components/marketing/CardGrid.vue";
import SectionHeading from "../components/content/SectionHeading.vue";
import Testimonial from "../components/social-proof/Testimonial.vue";
import OverUnder from "../components/marketing/OverUnder.vue";
import FullScreenImageGallery from "../components/media/FullScreenImageGallery.vue";
import TextOverImage from "../components/marketing/TextOverImage.vue";

const galleryImages = [
    {
        id: 0,
        src: "/images/coffee-beans.jpg",
        title: "Good Coffee",
        subtitle:
            "Carefully sourced beans, properly prepared and consistently served.",
    },
    {
        id: 1,
        src: "/images/cakes-wide.jpg",
        title: "Fresh Baking",
        subtitle: "A rotating selection of pastries, cakes and sweet treats.",
    },
    {
        id: 2,
        src: "/images/passing-book.jpg",
        title: "Warm Atmosphere",
        subtitle: "Somewhere comfortable, for visits short and long.",
    },
    {
        id: 3,
        src: "/images/packed-bookshelves.jpg",
        title: "Creative Space",
        subtitle: "Supporting local creatives and inspiring would-be writers.",
    },
];
</script>

<template>
    <HeroImage src="/images/coffee-shop-window-row.jpg">
        <Stack>
            <h1 class="h1">A Haven For Bookworms</h1>

            <p class="lead">
                Independent coffee shop and unofficial reading room. Serving
                speciality coffee, fresh bakes and good reasons to stay a little
                longer.
            </p>

            <Center>
                <Row class="gap-[1rem] items-center">
                    <BaseButton
                        :link="{ href: `/Contact` }"
                        big
                        >Find Out More</BaseButton
                    >
                    <BaseButton
                        :link="{ href: `/Menu` }"
                        big
                        >Read The Menu</BaseButton
                    >
                </Row>
            </Center>
        </Stack>
    </HeroImage>

    <Section class="bg-primary-subtle">
        <TextOverImage
            src="/images/coffee-book-table-overhead.jpg"
            alt="A book and a coffee cup on a table."
        >
            <p class="lead">
                Oxford Road Coffee Co was founded in 2022 with the goal of
                bringing people together under a warm roof.
            </p>

            <p class="lead">
                We have since become a popular spot for reading, book sharing
                and all kinds of literary events, inspiring creatives within the
                city and beyond.
            </p>

            <p class="lead">
                So, pull up a seat and make yourself comfortable. There's
                something for everyone here.
            </p>

            <Center>
                <BaseButton
                    :link="{ href: `/About` }"
                    big
                >
                    Read Our Story
                </BaseButton>
            </Center>
        </TextOverImage>
    </Section>

    <FullScreenImageGallery :items="galleryImages">
        <div class="text-shadow">
            <h2 class="h2 text-white mb-[1rem]">
                Not Your Average Coffee Shop
            </h2>

            <p class="lead text-white mb-[2rem]">
                a good coffee shop should offer more than a good cup of coffee.
                It should be somewhere you can meet a friend, finish an
                assignment, discover a new author, enjoy a pastry or simply sit
                quietly without feeling rushed.
            </p>
        </div>
    </FullScreenImageGallery>

    <Section invert>
        <Container>
            <Stack>
                <h2 class="h2 text-center text-invert">
                    Something Good Is Brewing
                </h2>

                <p class="text-center text-invert">
                    From our carefully prepared coffees to the freshly baked
                    treats behind the counter, there's always something worth
                    stopping for.
                </p>
            </Stack>

            <Row class="gap-[1rem] my-[2rem]">
                <BaseCard
                    style="border-width: 0"
                    noShadow
                >
                    <img
                        src="/images/coffee-cup-print.jpg"
                        alt="A takeaway coffee cup."
                        class="product-card-image"
                    />

                    <Row class="px-[1rem] py-[0.5rem] text-center">
                        <span class="product-card-title">Flat White</span>

                        <span>£3.49</span>
                    </Row>
                </BaseCard>
                <BaseCard
                    style="border-width: 0"
                    noShadow
                >
                    <img
                        src="/images/coffee-cup-print.jpg"
                        alt="A takeaway coffee cup."
                        class="product-card-image"
                    />

                    <Row class="px-[1rem] py-[0.5rem] text-center">
                        <span class="product-card-title">Matcha Latte</span>

                        <span>£3.99</span>
                    </Row>
                </BaseCard>
                <BaseCard
                    style="border-width: 0"
                    noShadow
                >
                    <img
                        src="/images/coffee-cup-print.jpg"
                        alt="A takeaway coffee cup."
                        class="product-card-image"
                    />

                    <Row class="px-[1rem] py-[0.5rem] text-center">
                        <span class="product-card-title"
                            >Chocolate Fudge Cake
                        </span>

                        <span>£3.65</span>
                    </Row>
                </BaseCard>
            </Row>

            <Center>
                <BaseButton href="#">See Full Menu</BaseButton>
            </Center>
        </Container>
    </Section>

    <Section>
        <Container>
            <Row class="gap-[2rem]">
                <Stack class="flex-1">
                    <h2 class="h2">Community</h2>

                    <p>
                        There's always something happening. From monthly book
                        clubs to creative workshops and poetry evenings, we're
                        proud to be a place where people can come together.
                    </p>

                    <p>
                        Whether you're a regular or visiting for the first time,
                        you're always welcome.
                    </p>

                    <Center mobileOnly>
                        <BaseButton>See What's On</BaseButton>
                    </Center>
                </Stack>

                <CardGrid class="mt-[4rem] md:my-0 flex-1">
                    <TextCard>
                        <p class="lead">Book club</p>
                    </TextCard>
                    <TextCard>
                        <p class="lead">Creative workshops</p>
                    </TextCard>
                    <TextCard>
                        <p class="lead">Poetry evenings</p>
                    </TextCard>
                    <TextCard>
                        <p class="lead">Live music</p>
                    </TextCard>
                </CardGrid>
            </Row>
        </Container>
    </Section>

    <Section class="bg-primary">
        <Container>
            <h2 class="h2 mb-[2rem]">There's Always Something Happening</h2>

            <Stack>
                <p>
                    There's always something happening. From monthly book clubs
                    to creative workshops and poetry evenings, we're proud to be
                    a place where people can come together.
                </p>

                <p>
                    Whether you're a regular or visiting for the first time,
                    you're always welcome.
                </p>
            </Stack>

            <Row class="gap-[1rem] my-[2rem]">
                <ImageCard
                    style="border: 0"
                    url="/images/mountain-card.avif"
                >
                    <Stack>
                        <h3 class="h3">Event A</h3>

                        <p class="flex-1">
                            Lorem ipsum, dolor sit amet consectetur adipisicing
                            elit. Culpa quidem minus, assumenda tenetur dolor
                            recusandae.
                        </p>

                        <Center>
                            <BaseButton>Read More</BaseButton>
                        </Center>
                    </Stack>
                </ImageCard>
                <ImageCard
                    style="border: 0"
                    url="/images/mountain-card.avif"
                >
                    <Stack>
                        <h3 class="h3">Event B</h3>

                        <p class="flex-1">
                            Lorem ipsum, dolor sit amet consectetur adipisicing
                            elit. Culpa quidem minus, assumenda tenetur dolor
                            recusandae.
                        </p>

                        <Center>
                            <BaseButton>Read More</BaseButton>
                        </Center>
                    </Stack>
                </ImageCard>
                <ImageCard
                    style="border: 0"
                    url="/images/mountain-card.avif"
                >
                    <Stack>
                        <h3 class="h3">Event C</h3>

                        <p class="flex-1">
                            Lorem ipsum dolor sit amet, consectetur adipisicing
                            elit. Aliquid sed quia ad deserunt provident qui
                            illo quas sapiente.
                        </p>

                        <Center>
                            <BaseButton>Read More</BaseButton>
                        </Center>
                    </Stack>
                </ImageCard>
            </Row>

            <Center>
                <BaseButton
                    variant="light"
                    big
                    >See All Events</BaseButton
                >
            </Center>
        </Container>
    </Section>

    <Section>
        <Container>
            <SectionHeading>Take It From Our Customers</SectionHeading>

            <Row class="gap-[1rem]">
                <Testimonial name="John Smith">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Error maiores consequuntur aut numquam!
                </Testimonial>
                <Testimonial name="Jane Doe">
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                    Expedita a aut dolores voluptatibus eveniet qui et autem.
                </Testimonial>
                <Testimonial name="Abel Taylor">
                    Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                    Quo maxime optio ipsam omnis nulla.
                </Testimonial>
            </Row>
        </Container>
    </Section>

    <Section class="bg-primary-subtle">
        <Container>
            <SectionHeading>Over Under Layout</SectionHeading>

            <Row class="gap-[1rem] max-md:gap-[2rem]">
                <OverUnder
                    src="/images/mountain-card.avif"
                    alt="A mountain at dawn."
                >
                    Here is a nice image of a mountain.
                </OverUnder>
                <OverUnder
                    src="/images/mountain-card.avif"
                    alt="A mountain at dawn."
                    reverse="true"
                >
                    This one is the other way around.
                </OverUnder>
            </Row>
        </Container>
    </Section>

    <Section class="bg-primary-dark">
        <Container>
            <Stack>
                <h2 class="h2 text-invert text-center">
                    Why Not Pay Us A Visit?
                </h2>

                <p class="lead text-invert text-center">
                    We're open all week from early morning to evening, so join
                    us for good coffee, something sweet and a little time to
                    yourself. What are you waiting for?
                </p>

                <Center>
                    <Row class="gap-[1rem]">
                        <BaseButton :link="{ href: `/contact` }">
                            Find Us
                        </BaseButton>
                    </Row>
                </Center>
            </Stack>
        </Container>
    </Section>
</template>

<style scoped>
.product-card-image {
    border-top-left-radius: var(--radius-md);
    border-top-right-radius: var(--radius-md);
    height: 250px;
}

.product-card-title {
    font-weight: var(--font-weight-bold);
}
</style>
