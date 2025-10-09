import { Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center relative px-6">
      <div className="max-w-5xl mx-auto text-center">
        <div className="inline-block mb-6">
          <img src="/codeNEST_logo.png" alt="CodeNEST Logo" className="w-32 h-32" />
        </div>

        <h1 className="text-7xl md:text-8xl font-black mb-6 text-black tracking-tight">
          <span className="inline-block hover:scale-110 transition-transform duration-300 cursor-pointer">C</span>
          <span className="inline-block hover:scale-110 transition-transform duration-300 cursor-pointer">o</span>
          <span className="inline-block hover:scale-110 transition-transform duration-300 cursor-pointer">d</span>
          <span className="inline-block hover:scale-110 transition-transform duration-300 cursor-pointer">e</span>
          <span className="text-gray-600 inline-block hover:scale-110 transition-transform duration-300 cursor-pointer">N</span>
          <span className="text-gray-600 inline-block hover:scale-110 transition-transform duration-300 cursor-pointer">E</span>
          <span className="text-gray-600 inline-block hover:scale-110 transition-transform duration-300 cursor-pointer">S</span>
          <span className="text-gray-600 inline-block hover:scale-110 transition-transform duration-300 cursor-pointer">T</span>
        </h1>

        <div className="flex items-center justify-center gap-2 mb-8">
          <Sparkles className="w-6 h-6 text-gray-600" />
          <p className="text-2xl md:text-3xl font-bold text-black">
            Where Ideas Take Flight
          </p>
          <Sparkles className="w-6 h-6 text-gray-600" />
        </div>

        <p className="text-lg md:text-xl text-black max-w-2xl mx-auto mb-12 leading-relaxed">
          A vibrant community of coders, creators, and innovators at NSHM Knowledge Campus,
          building the future one line of code at a time.
        </p>

        <div className="flex flex-wrap gap-4 justify-center">
          <button className="px-8 py-4 bg-black text-white rounded-full font-bold text-lg hover:scale-110 transition-all duration-300 hover:rotate-2 hover:shadow-2xl border-4 border-black">
            Join the Nest
          </button>
          <Link to="/events">
            <button className="px-8 py-4 bg-white text-black rounded-full font-bold text-lg hover:scale-110 transition-all duration-300 hover:-rotate-2 hover:shadow-2xl border-4 border-black">
              Explore Events
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}
