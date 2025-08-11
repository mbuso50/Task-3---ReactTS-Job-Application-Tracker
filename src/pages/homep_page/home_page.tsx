
import Navbar from "../../components/navbar/navbar";
import HeroSection from "../../components/heroection/herosection";
import BenefitSection from "../../components/benefitsection/benefit_section";

import SubscriptionSection from "../../components/SubscriptionSection/SubscriptionSection";
import TimelineSection from "../../components/timeline_section/timeline_section";
import TestimonialSection from "../../components/testimonial_section/Testimonial_Section";
import TrandingSection from "../../components/tranding_section/tranding_section";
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
