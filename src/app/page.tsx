"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardTwentyFive from '@/components/sections/feature/FeatureCardTwentyFive';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroBillboardTestimonial from '@/components/sections/hero/HeroBillboardTestimonial';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';
import { Calendar, Code, Mic } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-stagger"
        defaultTextAnimation="entrance-slide"
        borderRadius="soft"
        contentWidth="mediumLarge"
        sizing="largeSizeMediumTitles"
        background="none"
        cardStyle="layered-gradient"
        primaryButtonStyle="flat"
        secondaryButtonStyle="layered"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "About",
          id: "#about",
        },
        {
          name: "Services",
          id: "#services",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="Hux Development"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardTestimonial
      background={{
        variant: "radial-gradient",
      }}
      title="The Future of AI Automation & Web Development"
      description="Hux Development builds intelligent solutions including custom web platforms, AI receptionists, and automated appointment setters for your growing business."
      testimonials={[
        {
          name: "Alice M.",
          handle: "@hux",
          testimonial: "Transformed our workflow completely.",
          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3D2aalp56LQAfbkSPE9Lx3LIx0l/a-futuristic-ai-powered-interface-showin-1777482995825-b778358c.png?_wi=1",
          imageAlt: "A futuristic AI-powered interface showing complex data networks with deep blue and black backgrounds",
        },
        {
          name: "Bob S.",
          handle: "@hux",
          testimonial: "AI receptionist is a game changer.",
          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3D2aalp56LQAfbkSPE9Lx3LIx0l/professional-ai-development-team-in-a-mo-1777483004514-9c9dfdf2.png?_wi=1",
          imageAlt: "A futuristic AI-powered interface showing complex data networks with deep blue and black backgrounds",
        },
        {
          name: "Charlie D.",
          handle: "@hux",
          testimonial: "Professional and fast development.",
          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3D2aalp56LQAfbkSPE9Lx3LIx0l/web-development-interface-clean-code-blo-1777483014734-776ba19c.png?_wi=1",
          imageAlt: "A futuristic AI-powered interface showing complex data networks with deep blue and black backgrounds",
        },
        {
          name: "David K.",
          handle: "@hux",
          testimonial: "Highly recommended for AI automation.",
          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3D2aalp56LQAfbkSPE9Lx3LIx0l/ai-virtual-assistant-conceptual-design-r-1777483044796-b0ab6d9e.png?_wi=1",
          imageAlt: "A futuristic AI-powered interface showing complex data networks with deep blue and black backgrounds",
        },
        {
          name: "Eva P.",
          handle: "@hux",
          testimonial: "Reliable and smart solutions.",
          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3D2aalp56LQAfbkSPE9Lx3LIx0l/automation-dashboard-with-gear-icons-and-1777483052398-010695db.png?_wi=1",
          imageAlt: "A futuristic AI-powered interface showing complex data networks with deep blue and black backgrounds",
        },
      ]}
      buttons={[
        {
          text: "Get Started",
          href: "#contact",
        },
      ]}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3D2aalp56LQAfbkSPE9Lx3LIx0l/a-futuristic-ai-powered-interface-showin-1777482995825-b778358c.png?_wi=2"
      mediaAnimation="blur-reveal"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/african-american-male-professional-works-desk-corporation_482257-122689.jpg",
          alt: "Team member 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-middle-aged-businessman-posing-looking-camera_1163-4800.jpg",
          alt: "Team member 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/smiling-mid-adult-businessman-reading-email-while-working-computer_637285-3774.jpg",
          alt: "Team member 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-fashion-smiling-hipster-man-drinking-coffee-city-cafe-lunch-time-with-notebook-suit_158538-8004.jpg",
          alt: "Team member 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-young-female-dentist-dentistry-concept-dental-treatment_169016-67131.jpg",
          alt: "Team member 5",
        },
      ]}
      marqueeItems={[
        {
          type: "text",
          text: "AI Automation",
        },
        {
          type: "text",
          text: "Web Development",
        },
        {
          type: "text",
          text: "Cloud Solutions",
        },
        {
          type: "text",
          text: "Intelligent Scheduling",
        },
        {
          type: "text",
          text: "Machine Learning",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <MetricSplitMediaAbout
      useInvertedBackground={false}
      title="About Hux Development"
      description="We bridge the gap between complex AI technology and everyday business efficiency. Our mission is to scale your operations through custom code and intelligent automation."
      metrics={[
        {
          value: "100+",
          title: "Projects Delivered",
        },
        {
          value: "50+",
          title: "AI Solutions Deployed",
        },
        {
          value: "24/7",
          title: "Service Availability",
        },
      ]}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3D2aalp56LQAfbkSPE9Lx3LIx0l/professional-ai-development-team-in-a-mo-1777483004514-9c9dfdf2.png?_wi=2"
      mediaAnimation="slide-up"
      metricsAnimation="slide-up"
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardTwentyFive
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          title: "Web Building",
          description: "High-performance, responsive websites tailored to convert visitors into loyal clients.",
          icon: Code,
          mediaItems: [
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3D2aalp56LQAfbkSPE9Lx3LIx0l/web-development-interface-clean-code-blo-1777483014734-776ba19c.png?_wi=2",
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3D2aalp56LQAfbkSPE9Lx3LIx0l/web-development-interface-clean-code-blo-1777483077324-6cac9099.png",
            },
          ],
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3D2aalp56LQAfbkSPE9Lx3LIx0l/a-futuristic-ai-powered-interface-showin-1777482995825-b778358c.png?_wi=3",
          imageAlt: "Web development interface, clean code blocks, responsive layouts with glowing blue UI highlights. Pr",
        },
        {
          title: "AI Receptionist",
          description: "Friendly, smart AI voice or text assistants available round-the-clock for your customers.",
          icon: Mic,
          mediaItems: [
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3D2aalp56LQAfbkSPE9Lx3LIx0l/ai-virtual-assistant-conceptual-design-r-1777483044796-b0ab6d9e.png?_wi=2",
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3D2aalp56LQAfbkSPE9Lx3LIx0l/ai-virtual-assistant-conceptual-design-r-1777483086810-04d6cf7c.png",
            },
          ],
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3D2aalp56LQAfbkSPE9Lx3LIx0l/professional-ai-development-team-in-a-mo-1777483004514-9c9dfdf2.png?_wi=3",
          imageAlt: "Web development interface, clean code blocks, responsive layouts with glowing blue UI highlights. Pr",
        },
        {
          title: "Appointment Setter",
          description: "Automated, intelligent appointment booking software to handle your calendar effortlessly.",
          icon: Calendar,
          mediaItems: [
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3D2aalp56LQAfbkSPE9Lx3LIx0l/automation-dashboard-with-gear-icons-and-1777483052398-010695db.png?_wi=2",
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3D2aalp56LQAfbkSPE9Lx3LIx0l/automation-dashboard-with-gear-icons-and-1777483097219-0b3ab598.png",
            },
          ],
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3D2aalp56LQAfbkSPE9Lx3LIx0l/futuristic-contact-interface-with-neural-1777483060460-75337377.png?_wi=1",
          imageAlt: "Web development interface, clean code blocks, responsive layouts with glowing blue UI highlights. Pr",
        },
      ]}
      title="Our Core Services"
      description="Innovative technical solutions designed to streamline your operations and elevate your digital presence."
    />
  </div>

  <div id="socialProof" data-section="socialProof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "TechNode",
        "Innov8",
        "FutureStream",
        "DataStream",
        "AIWorks",
        "SkylineOps",
        "NexusGlobal",
      ]}
      title="Trusted by Growing Businesses"
      description="We are proud to partner with forward-thinking enterprises."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardThirteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Sarah Miller",
          handle: "@sarah",
          testimonial: "Excellent service and deep expertise.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-happy-businessman-with-tablet-pc_1262-1044.jpg",
        },
        {
          id: "2",
          name: "James Lee",
          handle: "@james",
          testimonial: "Increased efficiency by 40% immediately.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-stylish-woman-posing-fashionable-outfit_23-2149021814.jpg",
        },
        {
          id: "3",
          name: "Elena Ross",
          handle: "@elena",
          testimonial: "Their AI receptionist is extremely professional.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/happy-executive-looking-information_1098-2091.jpg",
        },
        {
          id: "4",
          name: "Mark Owen",
          handle: "@mark",
          testimonial: "Highly reliable and innovative dev team.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/video-editor-worker-standing-front-camera-smiling-working-creative-agency-office-holding-la_482257-3426.jpg",
        },
        {
          id: "5",
          name: "Linda Wu",
          handle: "@linda",
          testimonial: "Best tech partner I've worked with.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-handsome-middle-aged-business-leader_1262-4822.jpg",
        },
      ]}
      showRating={true}
      title="Client Success"
      description="Real results from our happy partners."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="split"
      useInvertedBackground={false}
      faqs={[
        {
          id: "1",
          title: "How fast can you build?",
          content: "Most projects are completed within 4-8 weeks.",
        },
        {
          id: "2",
          title: "Is the AI reliable?",
          content: "Yes, our systems are rigorously tested for 99.9% uptime.",
        },
        {
          id: "3",
          title: "Do you provide support?",
          content: "We provide dedicated maintenance packages for all clients.",
        },
      ]}
      title="Frequently Asked Questions"
      description="Quick answers to common questions about our services."
      faqsAnimation="slide-up"
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3D2aalp56LQAfbkSPE9Lx3LIx0l/professional-ai-development-team-in-a-mo-1777483004514-9c9dfdf2.png?_wi=4"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={false}
      title="Contact Hux Development"
      description="Ready to scale? Email us at huxdevelopment@gmail.com or call us at 70201-7447."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Your Name",
        },
        {
          name: "email",
          type: "email",
          placeholder: "Your Email",
        },
      ]}
      textarea={{
        name: "message",
        placeholder: "Tell us about your project",
      }}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3D2aalp56LQAfbkSPE9Lx3LIx0l/futuristic-contact-interface-with-neural-1777483060460-75337377.png?_wi=2"
      buttonText="Submit Inquiry"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="Hux Development"
      leftLink={{
        text: "Privacy Policy",
        href: "#",
      }}
      rightLink={{
        text: "Terms of Service",
        href: "#",
      }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
