"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import HeroSplitDoubleCarousel from '@/components/sections/hero/HeroSplitDoubleCarousel';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import TestimonialCardFifteen from '@/components/sections/testimonial/TestimonialCardFifteen';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="bounce-effect"
        defaultTextAnimation="entrance-slide"
        borderRadius="rounded"
        contentWidth="small"
        sizing="largeSmall"
        background="noiseDiagonalGradient"
        cardStyle="gradient-mesh"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Collections",
          id: "products",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Filling Good"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitDoubleCarousel
      background={{
        variant: "sparkles-gradient",
      }}
      title="Flowers that make life bloom"
      description="At Filling Good, we transform every moment into a vibrant bouquet of joy. Hand-crafted, seasonal, and fresh, just for you."
      leftCarouselItems={[
        {
          imageSrc: "https://pixabay.com/get/g477991f572afddd3d68971665a0ff51700a59826de27444ba2fdbc2137c6167efdaec3cfc8f0b3e7212211a6e87257f6bf746f26e83e558da81cacda1d5a14fb_1280.jpg?_wi=1",
        },
        {
          imageSrc: "https://pixabay.com/get/ge508a0ff0a09e3686194ff07ffa8ef21bd2632c6afe0ab7ae5704e8ec41d61e881061c4adedc5bfc9524034255d7219ed29a23beea335879b738bc024669440f_1280.jpg?_wi=1",
        },
        {
          imageSrc: "https://pixabay.com/get/g477991f572afddd3d68971665a0ff51700a59826de27444ba2fdbc2137c6167efdaec3cfc8f0b3e7212211a6e87257f6bf746f26e83e558da81cacda1d5a14fb_1280.jpg?_wi=2",
        },
      ]}
      rightCarouselItems={[
        {
          imageSrc: "https://pixabay.com/get/ge508a0ff0a09e3686194ff07ffa8ef21bd2632c6afe0ab7ae5704e8ec41d61e881061c4adedc5bfc9524034255d7219ed29a23beea335879b738bc024669440f_1280.jpg?_wi=2",
        },
        {
          imageSrc: "https://pixabay.com/get/g477991f572afddd3d68971665a0ff51700a59826de27444ba2fdbc2137c6167efdaec3cfc8f0b3e7212211a6e87257f6bf746f26e83e558da81cacda1d5a14fb_1280.jpg?_wi=3",
        },
        {
          imageSrc: "https://pixabay.com/get/ge508a0ff0a09e3686194ff07ffa8ef21bd2632c6afe0ab7ae5704e8ec41d61e881061c4adedc5bfc9524034255d7219ed29a23beea335879b738bc024669440f_1280.jpg?_wi=3",
        },
      ]}
      tag="Your Local Flower Studio"
    />
  </div>

  <div id="about" data-section="about">
      <MetricSplitMediaAbout
      useInvertedBackground={false}
      title="Crafted with passion"
      description="We believe flowers have the language of their own. From small gatherings to grand celebrations, we bring nature's beauty to your door with love."
      metrics={[
        {
          value: "500+",
          title: "Bouquets Handcrafted",
        },
        {
          value: "150+",
          title: "Happy Clients",
        },
        {
          value: "10",
          title: "Years Experience",
        },
      ]}
      imageSrc="https://pixabay.com/get/g865ef134c78912106d6a240ec49201e774e3030dc831ae12e856f792d2eee4037a2258bd5242aca4964317f1566ffb1daf895646c90ea109d2059191861bdf97_1280.jpg"
      mediaAnimation="slide-up"
      metricsAnimation="slide-up"
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardOne
      animationType="slide-up"
      textboxLayout="split-description"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "Classic Elegance",
          price: "$45",
          imageSrc: "https://pixabay.com/get/g4356610d22c24f9ee91b572a0c5d05a2a77b174d3a61eb48f4cab9fbd89ded01fe1bf4fd5c2e6ae7f1572db031159d48a8b371d13b2977a6cf8c90099d1f0053_1280.jpg",
        },
        {
          id: "p2",
          name: "Summer Sunshine",
          price: "$38",
          imageSrc: "https://pixabay.com/get/gf67f7461ee5805f2d49a0fdf0b454834c2e375cabe3c8777a1b09033ac75c90c9d15ebadebceefd5c76272234894e1e751c34f76f94f4905eef5917edf241303_1280.jpg",
        },
        {
          id: "p3",
          name: "Soft Whispers",
          price: "$52",
          imageSrc: "https://pixabay.com/get/gafd9d07156de565394794797fa7b5dec1277ed1876ac8605618e08c739c1da345946f604c20c4a1b75051275bbf91a98b1fcc5a82550c3d0f25fd3132f22e5f1_1280.jpg",
        },
      ]}
      title="Seasonal Collections"
      description="Discover our freshest arrivals, curated to brighten any space and occasion."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFifteen
      useInvertedBackground={false}
      testimonial="The flowers from Filling Good are truly breath-taking. They stayed fresh for days and brought so much light to my home!"
      rating={5}
      author="Sarah Miller"
      avatars={[
        {
          src: "https://pixabay.com/get/gd4f66a405cfe381cb32aacda5dd8bc17936fd0e086a3c797fc08e881eb4d5dfee8e808564b58cd499c73d15b2cbfc372c33c2cb16cd2159cc36cb413b44ed2b6_1280.jpg",
          alt: "Sarah",
        },
      ]}
      ratingAnimation="slide-up"
      avatarsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={false}
      background={{
        variant: "sparkles-gradient",
      }}
      text="Ready to bring some flowers into your day? Let's connect."
      buttons={[
        {
          text: "Contact Us",
          href: "mailto:hello@fillinggood.com",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoEmphasis
      columns={[
        {
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Collections",
              href: "#products",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
        {
          items: [
            {
              label: "Instagram",
              href: "#",
            },
            {
              label: "Facebook",
              href: "#",
            },
            {
              label: "Privacy Policy",
              href: "#",
            },
          ],
        },
      ]}
      logoText="Filling Good"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
