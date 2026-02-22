
'use client';

import React from 'react';
import HeroSection from '@/components/HeroSection';
import CategoriesSection from '@/components/CategoriesSection';
import WhyChooseUsSection from '@/components/WhyChooseUsSection';

export default function DebugPage() {
    return (
        <div>
            <h1>Debug Page</h1>
            <div className="border p-4 my-4">
                <h2>Hero Section</h2>
                <HeroSection />
            </div>
            <div className="border p-4 my-4">
                <h2>Categories Section</h2>
                <CategoriesSection />
            </div>
            <div className="border p-4 my-4">
                <h2>Why Choose Us Section</h2>
                <WhyChooseUsSection />
            </div>
        </div>
    );
}
