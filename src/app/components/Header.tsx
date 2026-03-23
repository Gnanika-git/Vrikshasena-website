import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 bg-emerald-800 text-white shadow-lg z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-emerald-600 rounded-lg flex items-center justify-center">
              <span className="font-bold text-xl">VS</span>
            </div>
            <h1 className="text-2xl font-bold">VRIKSHASENA</h1>
          </div>

          <nav className="hidden lg:flex items-center gap-6">
            <a href="#home" className="hover:text-emerald-200 transition-colors">Home</a>
            <a href="#about" className="hover:text-emerald-200 transition-colors">About</a>
            <a href="#programs" className="hover:text-emerald-200 transition-colors">Programs</a>
            <a href="#impact" className="hover:text-emerald-200 transition-colors">Impact</a>
            <a href="#team" className="hover:text-emerald-200 transition-colors">Team</a>
            <a href="#testimonials" className="hover:text-emerald-200 transition-colors">Stories</a>
            <a href="#gallery" className="hover:text-emerald-200 transition-colors">Gallery</a>
            <a href="#get-involved" className="hover:text-emerald-200 transition-colors">Get Involved</a>
            <a href="#contact" className="hover:text-emerald-200 transition-colors">Contact</a>
            <button className="bg-amber-500 text-white px-6 py-2 rounded-lg hover:bg-amber-600 transition-colors">
              Donate Now
            </button>
          </nav>

          <button
            className="lg:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isMenuOpen && (
          <nav className="lg:hidden pb-4 flex flex-col gap-4">
            <a href="#home" className="hover:text-emerald-200 transition-colors">Home</a>
            <a href="#about" className="hover:text-emerald-200 transition-colors">About</a>
            <a href="#programs" className="hover:text-emerald-200 transition-colors">Programs</a>
            <a href="#impact" className="hover:text-emerald-200 transition-colors">Impact</a>
            <a href="#team" className="hover:text-emerald-200 transition-colors">Team</a>
            <a href="#testimonials" className="hover:text-emerald-200 transition-colors">Stories</a>
            <a href="#gallery" className="hover:text-emerald-200 transition-colors">Gallery</a>
            <a href="#get-involved" className="hover:text-emerald-200 transition-colors">Get Involved</a>
            <a href="#contact" className="hover:text-emerald-200 transition-colors">Contact</a>
            <button className="bg-amber-500 text-white px-6 py-2 rounded-lg hover:bg-amber-600 transition-colors">
              Donate Now
            </button>
          </nav>
        )}
      </div>
    </header>
  );
}
