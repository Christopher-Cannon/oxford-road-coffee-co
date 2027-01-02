<script setup>
import Stack from "../components/layout/Stack.vue";
import Center from "../components/layout/Center.vue";
import Section from "../components/foundation/Section.vue";
import Container from "../components/foundation/Container.vue";
import Row from "../components/layout/Row.vue";
import Accordion from "../components/marketing/Accordion.vue";
import BaseButton from "../components/action/BaseButton.vue";
import BaseForm from "../components/action/BaseForm.vue";
import SectionHeading from "../components/content/SectionHeading.vue";
import faqData from "../data/faqData.js";
</script>

<template>
    <Section class="map-bg relative">
        <div class="overlay"></div>

        <Container class="map-bg-content">
            <Stack>
                <h2 class="h2">Find Your Corner Of Manchester</h2>

                <p class="lead">
                    We're tucked away on Oxford Road, conveniently positioned
                    between the University of Manchester and Manchester
                    Metropolitan University.
                </p>

                <p class="lead">
                    Whether you're popping in between lectures, meeting friends
                    or looking for somewhere to spend a quiet afternoon, we'd
                    love to see you.
                </p>
            </Stack>
        </Container>
    </Section>

    <Section class="bg-primary-subtle">
        <Container>
            <Row class="gap-[1rem]">
                <Stack class="flex-1">
                    <Stack>
                        <h3 class="h3">Our Address</h3>

                        <p>
                            Oxford Road Coffee Co<br />
                            Oxford Road<br />
                            Manchester<br />
                            M0 0AB<br />
                            United Kingdom
                        </p>
                    </Stack>

                    <Stack>
                        <h3 class="h3">Opening Hours</h3>

                        <table>
                            <tbody>
                                <tr>
                                    <td><b>Monday - Friday</b></td>
                                    <td>07:30 - 18:00</td>
                                </tr>
                            </tbody>
                            <tbody>
                                <tr>
                                    <td><b>Saturday</b></td>
                                    <td>09:00 - 18:00</td>
                                </tr>
                            </tbody>
                            <tbody>
                                <tr>
                                    <td><b>Sunday</b></td>
                                    <td>10:00 - 16:00</td>
                                </tr>
                            </tbody>
                        </table>
                    </Stack>

                    <Stack>
                        <h3 class="h3">Get In Touch</h3>

                        <ul>
                            <li><b>Email: </b>hello@oxfordroadcoffee.co.uk</li>
                            <li><b>Phone: </b>0161 XXX XXXX</li>
                            <li><b>Instagram: </b>@oxfordroadcoffeeco</li>
                        </ul>
                    </Stack>
                </Stack>

                <Stack class="flex-1">
                    <h3 class="h3">Questions?</h3>
                    <p>
                        Let us know with the form below and we'll get back to
                        you as soon as we can.
                    </p>

                    <form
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
                    </form>
                </Stack>
            </Row>
        </Container>
    </Section>

    <Section>
        <Container>
            <h2 class="h2 text-center mb-[4rem]">To Know Before Visiting</h2>

            <Accordion :data="faqData" />
        </Container>
    </Section>
</template>

<style scoped>
.map-bg {
    background-image: url(/images/map.avif);
    background-position: center;
    background-size: cover;
    background-attachment: fixed;
}

.map-bg-content {
    position: relative;
    z-index: var(--z-raised);
}

.overlay {
    background-color: var(--color-overlay-inverse);
    position: absolute;
    top: 0;
    left: 0;
    height: 100%;
    width: 100%;
}
</style>
