import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../ui/Button';
import { routes } from '../../config/routes';

export const CTA: React.FC = () => {
  return (
    <section className="section-container bg-transparent py-20 md:py-24 px-4 text-center">
      <div className="max-w-7xl mx-auto space-y-8 md:space-y-12">

        {/* Headline */}
        <h2 className="text-3xl sm:text-4xl md:text-6xl lg:text-[85px] font-extrabold text-white tracking-tighter leading-[1.1] md:leading-[0.9] max-w-5xl mx-auto px-2">
          Fix Legal Risks Before They Become Business Problems
        </h2>

        {/* Subheadline */}
        <p className="text-lg md:text-xl lg:text-2xl font-bold text-gray-400 max-w-3xl mx-auto leading-relaxed px-4">
          Join 100+ Indian founders who sleep better at night with StartupKavach.
        </p>

        {/* Big Action Button */}
        <div className="pt-4 md:pt-6">
          <Link to={routes.lexai}>
            <Button variant="primary" size="lg" className="w-full sm:w-auto bg-[#fb5323] hover:bg-orange-600 text-white rounded-[20px] md:rounded-[24px] px-8 md:px-24 py-5 md:py-8 text-lg md:text-2xl font-black shadow-2xl shadow-black/50 transition-all active:scale-[0.98]">
              Upload a Contract — See the Risk in 90 Seconds
            </Button>
          </Link>
        </div>

        {/* Bottom Trust Text */}
        <p className="text-[9px] md:text-xs font-black tracking-[2px] md:tracking-[4px] uppercase text-gray-400 px-4">
          NO CREDIT CARD REQUIRED • TRUSTED BY 200+ INDIAN STARTUPS
        </p>
      </div>
    </section>
  );
};
