import React from 'react';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { Hero } from '../components/hero/Hero';
import { WhyNotChatGPT } from '../components/sections/WhyNotChatGPT';
import { Problem } from '../components/sections/Problem';
import { Solution } from '../components/sections/Solution';
import { HowItWorks } from '../components/sections/HowItWorks';
import { Vision } from '../components/sections/Vision';
import { CTA } from '../components/sections/CTA';

export const Home: React.FC = () => {
    return (
        <div className="min-h-screen">
            <Navbar />
            <main>
                <Hero />
                <WhyNotChatGPT />
                <Problem />
                <Solution />
                <HowItWorks />
                <Vision />
                <CTA />
            </main>
            <Footer />
        </div>
    );
};
