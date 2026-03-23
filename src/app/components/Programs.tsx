import { BookOpen, Heart, Briefcase, Home, Droplet, Users } from 'lucide-react';

export function Programs() {
  const programs = [
    {
      icon: BookOpen,
      title: 'Education',
      description: 'Providing quality education and learning resources to children in underserved communities',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: Heart,
      title: 'Healthcare',
      description: 'Ensuring access to medical care, health awareness, and wellness programs',
      color: 'from-red-500 to-red-600',
    },
    {
      icon: Briefcase,
      title: 'Skill Development',
      description: 'Empowering youth and adults with vocational training and employment opportunities',
      color: 'from-purple-500 to-purple-600',
    },
    {
      icon: Home,
      title: 'Housing',
      description: 'Building safe and sustainable homes for families in need',
      color: 'from-orange-500 to-orange-600',
    },
    {
      icon: Droplet,
      title: 'Clean Water',
      description: 'Installing water systems and promoting sanitation in rural areas',
      color: 'from-cyan-500 to-cyan-600',
    },
    {
      icon: Users,
      title: 'Women Empowerment',
      description: 'Supporting women through education, entrepreneurship, and leadership programs',
      color: 'from-pink-500 to-pink-600',
    },
  ];

  return (
    <section id="programs" className="py-20 bg-gradient-to-b from-white to-emerald-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-emerald-900 mb-4">Our Programs</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive initiatives designed to address critical needs and create lasting impact
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group"
            >
              <div className={`bg-gradient-to-r ${program.color} p-8 text-white`}>
                <program.icon size={48} className="mb-4" />
                <h3 className="text-2xl font-bold">{program.title}</h3>
              </div>
              <div className="p-6">
                <p className="text-gray-600">{program.description}</p>
                <button className="mt-4 text-emerald-600 font-semibold hover:text-emerald-700 transition-colors">
                  Learn More →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
