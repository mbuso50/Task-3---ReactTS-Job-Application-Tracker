import Navbar from "../../sections/navbar/navbar";
import HeroSection from "../../sections/heroection/herosection";
import BenefitSection from "../../sections/benefitsection/benefit_section";
import SubscriptionSection from "../../sections/SubscriptionSection/SubscriptionSection";
import TimelineSection from "../../sections/timeline_section/timeline_section";
import TestimonialSection from "../../sections/testimonial_section/Testimonial_Section";
import TrandingSection from "../../sections/tranding_section/tranding_section";
import Footer from "../../components/footer/footer";

export default function HomePage() {
    return (
        <>
            <Navbar />
            <HeroSection />
            <BenefitSection />
            <SubscriptionSection />
            <TimelineSection />
            <TestimonialSection />
            <TrandingSection />
            <Footer />
        </>
    );
}