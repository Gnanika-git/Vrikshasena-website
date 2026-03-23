import { Facebook, Twitter, Instagram, Linkedin, Heart } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-emerald-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-emerald-700 rounded-lg flex items-center justify-center">
                <span className="font-bold">VS</span>
              </div>
              <h3 className="text-xl font-bold">VRIKSHASENA</h3>
            </div>
            <p className="text-emerald-200">
              Empowering communities and transforming lives through sustainable development and compassionate action.
            </p>
          </div>

          <div>
            <h4 className="mb-4 font-bold">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="text-emerald-200 hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="text-emerald-200 hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#programs" className="text-emerald-200 hover:text-white transition-colors">
                  Programs
                </a>
              </li>
              <li>
                <a href="#impact" className="text-emerald-200 hover:text-white transition-colors">
                  Impact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-bold">Get Involved</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-emerald-200 hover:text-white transition-colors">
                  Volunteer
                </a>
              </li>
              <li>
                <a href="#" className="text-emerald-200 hover:text-white transition-colors">
                  Donate
                </a>
              </li>
              <li>
                <a href="#" className="text-emerald-200 hover:text-white transition-colors">
                  Partner With Us
                </a>
              </li>
              <li>
                <a href="#contact" className="text-emerald-200 hover:text-white transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-bold">Follow Us</h4>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 bg-emerald-700 rounded-lg flex items-center justify-center hover:bg-emerald-600 transition-colors"
              >
                <Facebook size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-emerald-700 rounded-lg flex items-center justify-center hover:bg-emerald-600 transition-colors"
              >
                <Twitter size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-emerald-700 rounded-lg flex items-center justify-center hover:bg-emerald-600 transition-colors"
              >
                <Instagram size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-emerald-700 rounded-lg flex items-center justify-center hover:bg-emerald-600 transition-colors"
              >
                <Linkedin size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-emerald-700 pt-8 text-center">
          <p className="text-emerald-200 flex items-center justify-center gap-2">
            Made with <Heart size={16} className="text-red-400" /> by VRIKSHASENA Team © {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </footer>
  );
}
