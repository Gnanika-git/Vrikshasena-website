import { ArrowRight } from 'lucide-react';

interface HeroProps {
  imageUrl: string;
}

export function Hero({ imageUrl }: HeroProps) {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center mt-20">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${imageUrl})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-900/90 to-emerald-800/70"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 text-center text-white">
        <h1 className="text-5xl md:text-7xl font-bold mb-6">
          Empowering Communities,
          <br />
          Transforming Lives
        </h1>
        <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto text-emerald-50">
          Join VRIKSHASENA in creating sustainable change through education, healthcare, and community development
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-amber-500 text-white px-8 py-4 rounded-lg hover:bg-amber-600 transition-colors flex items-center justify-center gap-2">
            Get Involved <ArrowRight size={20} />
          </button>
          <button className="bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-lg hover:bg-white/20 transition-colors border border-white/30">
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
}
