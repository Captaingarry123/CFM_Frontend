import React from "react";
import { Link } from "react-router-dom";

const HeroCarousel = () => {
    const backgroundImage = "/images/home.png";

    return (
        <section className="w-full h-[85vh] relative bg-slate-900 overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0">
                <img
                    src={backgroundImage}
                    alt="Crew Management"
                    className="w-full h-full object-cover"
                />
                {/* Stronger overlay for maximum text clarity */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/40 to-transparent"></div>
            </div>

            {/* Content Overlay */}
            <div className="absolute inset-0 flex items-center">
                <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8 w-full">
                    <div className="max-w-2xl transform transition-all duration-1000 translate-x-0 opacity-100">
                        <span className="inline-block px-4 py-1.5 rounded-full bg-primary/20 backdrop-blur-md border border-white/30 text-white text-xs font-bold uppercase tracking-widest mb-6 shadow-lg">
                            Maritime Excellence
                        </span>
                        <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white mb-6 leading-[1.1] font-display [text-shadow:_0_1px_20px_rgb(0_0_0_/_40%)]">
                            Specialized <br />
                            <span className="text-white/90">Crew Management</span> <br />
                            Solutions
                        </h1>
                        <div className="flex flex-wrap gap-5 mt-10">
                            <Link to="/advisory" className="bg-white text-slate-900 px-10 py-4.5 rounded-xl font-black hover:bg-primary hover:text-white transition-all flex items-center gap-2 text-lg shadow-[0_20px_40px_-15px_rgba(255,255,255,0.3)]">
                                Our Services <span className="material-symbols-outlined">arrow_forward</span>
                            </Link>
                            <Link to="/pricing" className="bg-white/5 backdrop-blur-xl border-2 border-white/20 text-white px-10 py-4.5 rounded-xl font-bold hover:bg-white/20 transition-all text-lg shadow-2xl">
                                Pricing
                            </Link>
                            <Link to="/contact" className="bg-white/5 backdrop-blur-xl border-2 border-white/20 text-white px-10 py-4.5 rounded-xl font-bold hover:bg-white/20 transition-all text-lg shadow-2xl">
                                Contact Us
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40 animate-bounce">
                <span className="text-[10px] font-bold uppercase tracking-[0.3em]">Scroll</span>
                <span className="material-symbols-outlined">keyboard_double_arrow_down</span>
            </div>
        </section>
    );
};

export default HeroCarousel;

