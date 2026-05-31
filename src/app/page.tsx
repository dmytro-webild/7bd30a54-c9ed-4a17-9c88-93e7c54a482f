"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureBorderGlow from '@/components/sections/feature/featureBorderGlow/FeatureBorderGlow';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import HeroBillboardRotatedCarousel from '@/components/sections/hero/HeroBillboardRotatedCarousel';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardFifteen from '@/components/sections/testimonial/TestimonialCardFifteen';
import TextAbout from '@/components/sections/about/TextAbout';
import { Bookmark, Building2, Utensils, Wheat } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="icon-arrow"
        defaultTextAnimation="entrance-slide"
        borderRadius="pill"
        contentWidth="small"
        sizing="largeSizeMediumTitles"
        background="aurora"
        cardStyle="outline"
        primaryButtonStyle="double-inset"
        secondaryButtonStyle="glass"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Home",
          id: "#home",
        },
        {
          name: "Our Story",
          id: "#about",
        },
        {
          name: "Menu",
          id: "#products",
        },
        {
          name: "Testimonials",
          id: "#testimonials",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="MTR"
      button={{
        text: "Book A Table",
        href: "#contact",
      }}
      animateOnLoad={true}
    />
  </div>

  <div id="home" data-section="home">
      <HeroBillboardRotatedCarousel
      background={{
        variant: "plain",
      }}
      title="Legendary South Indian Cuisine Since 1924"
      description="Experience a century of culinary tradition at Mavalli Tiffin Rooms. From humble beginnings to iconic delicacies, we serve taste and heritage on every plate."
      buttons={[
        {
          text: "Explore Our Menu",
          href: "#products",
        },
        {
          text: "Our Journey",
          href: "#about",
        },
      ]}
      carouselItems={[
        {
          id: "item-1",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-fresh-vegetable-salad-with-different-seasonings-black_140725-104180.jpg",
          imageAlt: "Authentic South Indian Food Spread",
        },
        {
          id: "item-2",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-people-celebrating-tamil-new-year_23-2151210765.jpg",
          imageAlt: "Traditional South Indian Festive Meal",
        },
        {
          id: "item-3",
          imageSrc: "http://img.b2bpic.net/free-photo/table-set-dinning-table_1339-3428.jpg",
          imageAlt: "Mavalli Tiffin Rooms Vintage Interior",
        },
        {
          id: "item-4",
          imageSrc: "http://img.b2bpic.net/free-photo/chef-preparing-delicious-meal-kitchen-side-view_176474-3754.jpg",
          imageAlt: "Indian Chef Preparing Traditional Food",
        },
        {
          id: "item-5",
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-delicious-pakistan-meal-assortment-basket_23-2148821573.jpg",
          imageAlt: "Piping Hot Idli and Dosa",
        },
        {
          id: "item-6",
          imageSrc: "http://img.b2bpic.net/free-photo/udaipur-city-view-from-hotel-balcony-rajasthan-india_53876-65506.jpg",
          imageAlt: "Historic Brahmins' Coffee Club",
        },
      ]}
      autoPlay={true}
      autoPlayInterval={4000}
    />
  </div>

  <div id="about" data-section="about">
      <TextAbout
      useInvertedBackground={false}
      tag="Our Legacy"
      title="A Culinary Journey Through the Years: Since 1924"
      buttons={[
        {
          text: "Read The MTR Story",
          href: "#",
        },
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureBorderGlow
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      features={[
        {
          icon: Wheat,
          title: "Quality Ingredients",
          description: "We meticulously source the freshest local produce and finest spices, ensuring every dish reflects our commitment to taste and health.",
        },
        {
          icon: Bookmark,
          title: "Authentic Recipes",
          description: "Our culinary traditions are preserved through generations-old recipes, perfected over a century to bring you true South Indian flavors.",
        },
        {
          icon: Building2,
          title: "A Century of Tradition",
          description: "With a heritage dating back to 1924, MTR stands as a testament to timeless taste, quality, and an unmatched dining experience.",
        },
        {
          icon: Utensils,
          title: "Skilled Artisans",
          description: "Our dedicated chefs are masters of their craft, continuing the legacy of traditional cooking with passion and precision.",
        },
      ]}
      title="The Pillars of MTR: Our Commitment to Excellence"
      description="For almost a hundred years, Mavalli Tiffin Rooms has been built on foundational principles that ensure an authentic and memorable dining experience for every patron."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      products={[
        {
          id: "rave-idli",
          name: "Rave Idli",
          price: "₹120",
          imageSrc: "http://img.b2bpic.net/free-photo/sour-shor-shor-gogals-platter-adorned-with-chopped-parsley-leaves-towel-marble-surface_114579-75287.jpg",
          imageAlt: "Rave Idli with chutney",
        },
        {
          id: "masala-dosa",
          name: "Masala Dose",
          price: "₹160",
          imageSrc: "http://img.b2bpic.net/free-photo/nutritious-indian-dosa-assortment_23-2149086072.jpg",
          imageAlt: "Crispy Masala Dosa",
        },
        {
          id: "chandrahara",
          name: "Chandrahara",
          price: "₹90",
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-dessert-sweet-peaches-with-nuts_141793-3870.jpg",
          imageAlt: "Chandrahara sweet pastry",
        },
        {
          id: "fruit-salad",
          name: "Fruit Salad",
          price: "₹110",
          imageSrc: "http://img.b2bpic.net/free-photo/fruit-salad-glasses_23-2148494783.jpg",
          imageAlt: "Fresh Fruit Salad with ice cream",
        },
        {
          id: "filter-coffee",
          name: "Filter Coffee",
          price: "₹70",
          imageSrc: "http://img.b2bpic.net/free-photo/cup-coffee-coffee-beans-dark-plate-high-quality-photo_114579-67839.jpg",
          imageAlt: "South Indian Filter Coffee",
        },
        {
          id: "vada-sambar",
          name: "Vada Sambar",
          price: "₹100",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-salad-with-herbs-dark-grey-background_140725-80577.jpg",
          imageAlt: "Vada with Sambar",
        },
      ]}
      title="Signature Delicacies: A Taste of Tradition"
      description="Discover our most celebrated dishes, crafted with expertise and love. Each bite tells a story of our rich culinary heritage."
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={true}
      names={[
        "Culinary Review Daily",
        "Food & Travel Magazine",
        "Bangalore Eats",
        "Heritage Food Awards",
        "Restaurant Critics Guild",
        "Local Favorite Awards",
        "Global Gastronomy Society",
      ]}
      title="Trusted by Critics, Cherished by Generations"
      description="Our legacy of quality and authentic taste has earned us accolades and the enduring loyalty of our patrons."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFifteen
      useInvertedBackground={false}
      testimonial="“Coming to MTR is like stepping back in time. The food is consistently exquisite, bringing back childhood memories with every bite. The Masala Dose is simply unparalleled!”"
      rating={5}
      author="Priya Sharma, Long-time Patron"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/beard-indian-guy-with-mobile-phone-pose-trade-center-against-escalator_627829-12279.jpg",
          alt: "Priya Sharma",
        },
        {
          src: "http://img.b2bpic.net/free-photo/real-professional-smiling-businesswoman-looking-confident-determined-face-expression-standing-suit-white-background_1258-122910.jpg",
          alt: "Karthik Reddy",
        },
        {
          src: "http://img.b2bpic.net/free-photo/person-enjoying-berry-snack-outdoors_52683-107514.jpg",
          alt: "Anjali Rao",
        },
        {
          src: "http://img.b2bpic.net/free-photo/pretty-indian-girl-black-saree-dress-posed-restaurant-with-mobile-phone-hand_627829-1979.jpg",
          alt: "Suresh Kumar",
        },
        {
          src: "http://img.b2bpic.net/free-photo/close-up-smiley-young-girls-with-champagne-glasses_23-2148270871.jpg",
          alt: "The Iyer Family",
        },
      ]}
      ratingAnimation="blur-reveal"
      avatarsAnimation="slide-up"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="default"
      useInvertedBackground={true}
      faqs={[
        {
          id: "q1",
          title: "What are your operating hours?",
          content: "Mavalli Tiffin Rooms is open from 6:30 AM to 1:00 PM and 3:30 PM to 8:30 PM, Tuesday to Sunday. We are closed on Mondays.",
        },
        {
          id: "q2",
          title: "Do you accept reservations?",
          content: "We operate on a first-come, first-served basis to maintain our traditional dining experience. We do not accept prior reservations.",
        },
        {
          id: "q3",
          title: "Are there vegetarian-only options?",
          content: "Yes, MTR is renowned for its authentic South Indian vegetarian cuisine. All our dishes are 100% vegetarian.",
        },
        {
          id: "q4",
          title: "Do you offer catering services?",
          content: "Currently, we do not offer external catering services. Our focus remains on providing the best in-house dining experience.",
        },
        {
          id: "q5",
          title: "Where can I purchase 'The MTR Story' book?",
          content: "Our book, 'The MTR Story — A Labour of Love', is available for purchase at our restaurant premises. Please ask our staff for details.",
        },
        {
          id: "q6",
          title: "Is parking available?",
          content: "Limited parking is available on-site. We recommend using public transport or ride-sharing services during peak hours.",
        },
      ]}
      title="Your Questions, Our Answers"
      description="Find quick answers to the most common questions about Mavalli Tiffin Rooms."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={false}
      background={{
        variant: "rotated-rays-static",
      }}
      text="Visit Us Today and Experience the Timeless Taste of MTR. We look forward to welcoming you to our legendary dining halls."
      buttons={[
        {
          text: "Get Directions",
          href: "https://www.google.com/maps/search/Mavalli+Tiffin+Rooms",
        },
        {
          text: "Contact Us",
          href: "mailto:info@mavallitiffinrooms.com",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseCard
      logoText="MTR"
      columns={[
        {
          title: "Company",
          items: [
            {
              label: "Home",
              href: "#home",
            },
            {
              label: "Locations",
              href: "#contact",
            },
            {
              label: "Our Story",
              href: "#about",
            },
          ],
        },
        {
          title: "Resources",
          items: [
            {
              label: "Press",
              href: "#",
            },
            {
              label: "Our Book",
              href: "#",
            },
            {
              label: "FAQ",
              href: "#faq",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Service",
              href: "#",
            },
          ],
        },
      ]}
      copyrightText="© 2026 Mavalli Tiffin Rooms. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
