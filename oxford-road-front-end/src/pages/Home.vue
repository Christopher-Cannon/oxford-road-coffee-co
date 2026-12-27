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
import AutoGrid from "../components/layout/AutoGrid.vue";
import SinglePageCarousel from "../components/media/SinglePageCarousel.vue";
import Surface from "../components/surface/Surface.vue";

const galleryImages = [
    {
        id: 0,
        src: "/images/forest-1.avif",
        title: "A Forest",
        subtitle: "A place with a lot of trees.",
    },
    {
        id: 1,
        src: "/images/forest-2.avif",
        title: "A Mountain",
        subtitle: "I'm sure it's very cold up there.",
    },
    {
        id: 2,
        src: "/images/forest-3.avif",
        title: "A River",
        subtitle: "Flows from the mountains to the sea.",
    },
    {
        id: 3,
        src: "/images/forest-4.avif",
        title: "A Plain",
        subtitle: "Allows you to see for miles.",
    },
];
</script>

<template>
    <HeroImage src="/images/coffee-shop-window-row.jpg">
        <Stack class="mt-[10rem]">
            <h1 class="h1">A Haven For Bookworms</h1>

            <p class="lead">
                Independent coffee shop and unofficial reading room. Serving
                speciality coffee, fresh bakes and good reasons to stay a little
                longer.
            </p>

            <Center>
                <Row class="gap-[1rem] items-center">
                    <BaseButton big>Find Out More</BaseButton>
                    <BaseButton big>Read The Menu</BaseButton>
                </Row>
            </Center>
        </Stack>
    </HeroImage>

    <Section class="bg-primary-subtle">
        <Container class="feature-image-container">
            <TextCard
                class="feature-image-card"
                noShadow
            >
                <h2 class="h2 feature-image-heading">Our Philosophy</h2>

                <Stack>
                    <p class="lead">
                        We believe that a good coffee shop should offer more
                        than a good cup of coffee.
                    </p>

                    <p class="lead">
                        It should be somewhere you can meet a friend, finish an
                        assignment, discover a new author, enjoy a pastry or
                        simply sit quietly without feeling rushed.
                    </p>
                </Stack>
            </TextCard>

            <img
                src="/images/coffee-book-table-overhead.jpg"
                alt="A book and coffee cup on a table."
                class="feature-image"
            />
        </Container>
    </Section>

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

                    <Row class="p-[1rem] max-md:text-center">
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

                    <Row class="p-[1rem] max-md:text-center">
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

                    <Row class="p-[1rem] max-md:text-center">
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
                    <h2 class="h2">What About This?</h2>

                    <p>
                        Lorem, ipsum dolor sit amet consectetur adipisicing
                        elit. Tempora at ipsam perspiciatis?
                    </p>

                    <p>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    </p>

                    <Center mobileOnly>
                        <BaseButton>Find Out More</BaseButton>
                    </Center>
                </Stack>

                <CardGrid class="mt-[4rem] md:my-0 flex-1">
                    <TextCard>
                        <p class="lead">
                            Lorem ipsum dolor, sit amet consectetur adipisicing
                            elit. Laboriosam ipsa beatae.
                        </p>
                    </TextCard>
                    <TextCard>
                        <p class="lead">
                            Lorem ipsum dolor sit amet consectetur adipisicing
                            elit. Perferendis.
                        </p>
                    </TextCard>
                    <TextCard>
                        <p class="lead">
                            Lorem ipsum dolor sit, amet elit. Eveniet quo minima
                            incidunt.
                        </p>
                    </TextCard>
                    <TextCard>
                        <p class="lead">
                            Lorem ipsum dolor sit amet consectetur adipisicing
                            elit.
                        </p>
                    </TextCard>
                </CardGrid>
            </Row>
        </Container>
    </Section>

    <Section invert>
        <Container>
            <SectionHeading invert>Single Page Carousel</SectionHeading>

            <SinglePageCarousel>
                <Surface sunken>
                    <Stack>
                        <h3 class="h3">Item 1</h3>

                        <p>
                            Lorem ipsum dolor sit amet consectetur adipisicing
                            elit. Amet omnis tenetur, blanditiis, eum dolorem
                            ipsa, repudiandae dolore voluptatum laudantium quod
                            rem.
                        </p>
                    </Stack>
                </Surface>

                <Surface>
                    <Stack>
                        <h3 class="h3">Item 2</h3>

                        <p>
                            Lorem ipsum dolor sit amet consectetur adipisicing
                            elit. Amet omnis tenetur, blanditiis, eum dolorem
                            ipsa, repudiandae dolore voluptatum laudantium quod
                            rem.
                        </p>
                    </Stack>
                </Surface>

                <Surface sunken>
                    <Stack>
                        <h3 class="h3">Item 3</h3>

                        <p>
                            Lorem ipsum dolor sit amet consectetur adipisicing
                            elit. Amet omnis tenetur, blanditiis, eum dolorem
                            ipsa, repudiandae dolore voluptatum laudantium quod
                            rem.
                        </p>
                    </Stack>
                </Surface>

                <Surface>
                    <Stack>
                        <h3 class="h3">Item 4</h3>

                        <p>
                            Lorem ipsum dolor sit amet consectetur adipisicing
                            elit. Amet omnis tenetur, blanditiis, eum dolorem
                            ipsa, repudiandae dolore voluptatum laudantium quod
                            rem.
                        </p>
                    </Stack>
                </Surface>
            </SinglePageCarousel>
        </Container>
    </Section>

    <Section>
        <Container>
            <SectionHeading>Auto Grid</SectionHeading>

            <AutoGrid minWidth="15">
                <TextCard>
                    <p>
                        Lorem ipsum dolor, sit amet consectetur adipisicing
                        elit. Laboriosam ipsa beatae.
                    </p>
                </TextCard>
                <TextCard>
                    <p>
                        Lorem ipsum dolor, sit amet consectetur adipisicing
                        elit. Laboriosam ipsa beatae.
                    </p>
                </TextCard>
                <TextCard>
                    <p>
                        Lorem ipsum dolor, sit amet consectetur adipisicing
                        elit. Laboriosam ipsa beatae.
                    </p>
                </TextCard>
                <TextCard>
                    <p>
                        Lorem ipsum dolor, sit amet consectetur adipisicing
                        elit. Laboriosam ipsa beatae.
                    </p>
                </TextCard>
                <TextCard>
                    <p>
                        Lorem ipsum dolor, sit amet consectetur adipisicing
                        elit. Laboriosam ipsa beatae.
                    </p>
                </TextCard>
                <TextCard>
                    <p>
                        Lorem ipsum dolor, sit amet consectetur adipisicing
                        elit. Laboriosam ipsa beatae.
                    </p>
                </TextCard>
                <TextCard>
                    <p>
                        Lorem ipsum dolor, sit amet consectetur adipisicing
                        elit. Laboriosam ipsa beatae.
                    </p>
                </TextCard>
                <TextCard>
                    <p>
                        Lorem ipsum dolor, sit amet consectetur adipisicing
                        elit. Laboriosam ipsa beatae.
                    </p>
                </TextCard>
                <TextCard>
                    <p>
                        Lorem ipsum dolor, sit amet consectetur adipisicing
                        elit. Laboriosam ipsa beatae.
                    </p>
                </TextCard>
                <TextCard>
                    <p>
                        Lorem ipsum dolor, sit amet consectetur adipisicing
                        elit. Laboriosam ipsa beatae.
                    </p>
                </TextCard>
            </AutoGrid>
        </Container>
    </Section>

    <Section>
        <Container>
            <SectionHeading>Here's Something New</SectionHeading>

            <Row class="gap-[1rem]">
                <ImageCard url="/images/mountain-card.avif">
                    <Stack>
                        <h3 class="h3">Start Here</h3>

                        <p class="flex-1">
                            Lorem ipsum, dolor sit amet consectetur adipisicing
                            elit. Culpa quidem minus, assumenda tenetur dolor
                            recusandae.
                        </p>

                        <Center>
                            <BaseButton> See More </BaseButton>
                        </Center>
                    </Stack>
                </ImageCard>
                <ImageCard url="/images/mountain-card.avif">
                    <Stack>
                        <h3 class="h3">Now Go Here</h3>

                        <p class="flex-1">
                            Lorem ipsum dolor sit amet, consectetur adipisicing
                            elit. Aliquid sed quia ad deserunt provident qui
                            illo quas sapiente.
                        </p>

                        <Center>
                            <BaseButton> See More </BaseButton>
                        </Center>
                    </Stack>
                </ImageCard>
            </Row>
        </Container>
    </Section>

    <SplitGrid>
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

    <Section>
        <Container>
            <SectionHeading>Take It From Our Clients</SectionHeading>

            <Row class="gap-[1rem]">
                <Testimonial
                    name="John Smith"
                    jobTitle="XYZ inc. CEO"
                >
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Error maiores consequuntur aut numquam!
                </Testimonial>
                <Testimonial
                    name="Jane Doe"
                    jobTitle="Company ABC Founder"
                >
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                    Expedita a aut dolores voluptatibus eveniet qui et autem.
                </Testimonial>
                <Testimonial
                    name="Abel Taylor"
                    jobTitle="Freelancer"
                >
                    Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                    Quo maxime optio ipsam omnis nulla.
                </Testimonial>
            </Row>
        </Container>
    </Section>

    <FullScreenImageGallery :items="galleryImages">
        <div class="text-shadow">
            <h2 class="h2 text-white mb-[1rem]">Full Screen Image Gallery</h2>

            <p class="lead text-white mb-[2rem]">Some kind of subtitle.</p>
        </div>
    </FullScreenImageGallery>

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

    <Section>
        <Container>
            <SectionHeading centred>Get In Touch</SectionHeading>

            <BaseForm
                name="contact-form"
                action="http://localhost:5173"
            >
                <label for="fullname">Full Name</label>
                <input
                    type="text"
                    name="fullname"
                    class="form-input"
                />

                <label for="email">Email Address</label>
                <input
                    type="email"
                    name="email"
                    class="form-input"
                />

                <label for="message">Message</label>
                <textarea
                    name="message"
                    class="textarea"
                ></textarea>

                <BaseButton>Submit</BaseButton>
            </BaseForm>
        </Container>
    </Section>
</template>

<style scoped>
.feature-image-heading {
    margin-bottom: 1rem;
}

.feature-image {
    border-radius: var(--radius-md);
    margin-top: 1rem;
    max-height: 500px;
}

@media (min-width: 56rem) {
    .feature-image-container {
        display: flex;
        justify-content: flex-end;
        position: relative;
    }

    .feature-image-heading {
        position: absolute;
        top: -4rem;
        left: 0;
        margin-bottom: unset;
    }

    .feature-image-card {
        position: absolute;
        left: 1rem;
        bottom: 6rem;
        width: 80%;
    }

    .feature-image {
        margin-top: 0;
        max-height: 800px;
        width: 55%;
    }
}

.product-card-image {
    border-top-left-radius: var(--radius-md);
    border-top-right-radius: var(--radius-md);
    height: 250px;
}

.product-card-title {
    font-weight: var(--font-weight-bold);
}
</style>
