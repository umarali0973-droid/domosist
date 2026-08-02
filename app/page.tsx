import Navbar from "@/sections/Navbar";
import Hero from "@/sections/Hero";
import TrustedBy from "@/sections/TrustedBy";
import SmartDevices from "@/sections/SmartDevices";
import InteractiveDashboard from "@/sections/InteractiveDashboard";
import Automation from "@/sections/Automation";
import Stats from "@/sections/Stats";
import WhyChooseUs from "@/sections/WhyChooseUs";
import Testimonials from "@/sections/Testimonials";
import FAQ from "@/sections/FAQ";
import CTA from "@/sections/CTA";
import Footer from "@/sections/Footer";

export default function Home() {
    return (
        <>
            <Navbar />
            <Hero />
            <TrustedBy />
            <SmartDevices />
            <InteractiveDashboard />
            <Automation />
            <Stats />
            <WhyChooseUs />
            <Testimonials />
            <FAQ />
            <CTA />
            <Footer />
        </>
    );
}
