import { Users, GraduationCap, Heart, Home } from 'lucide-react';

export function Impact() {
  const stats = [
    {
      icon: Users,
      number: '50,000+',
      label: 'Lives Impacted',
      color: 'bg-emerald-500',
    },
    {
      icon: GraduationCap,
      number: '15,000+',
      label: 'Children Educated',
      color: 'bg-blue-500',
    },
    {
      icon: Heart,
      number: '25,000+',
      label: 'Medical Checkups',
      color: 'bg-red-500',
    },
    {
      icon: Home,
      number: '2,500+',
      label: 'Homes Built',
      color: 'bg-orange-500',
    },
  ];

  return (
    <section id="impact" className="py-20 bg-gradient-to-r from-emerald-800 to-emerald-700 text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Impact</h2>
          <p className="text-xl text-emerald-100 max-w-3xl mx-auto">
            Real numbers, real change. See how we're making a difference in communities across the region
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-8 text-center hover:bg-white/20 transition-all duration-300 border border-white/20"
            >
              <div className={`w-16 h-16 ${stat.color} rounded-lg flex items-center justify-center mx-auto mb-4`}>
                <stat.icon size={32} className="text-white" />
              </div>
              <div className="text-4xl font-bold mb-2">{stat.number}</div>
              <div className="text-emerald-100">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-xl text-emerald-100 mb-6">
            Together, we're building a better tomorrow
          </p>
          <button className="bg-amber-500 text-white px-8 py-4 rounded-lg hover:bg-amber-600 transition-colors">
            Join Our Mission
          </button>
        </div>
      </div>
    </section>
  );
}
