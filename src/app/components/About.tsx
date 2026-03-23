import { Heart, Users, Target, Award } from 'lucide-react';

export function About() {
  const values = [
    {
      icon: Heart,
      title: 'Compassion',
      description: 'We lead with empathy and understanding in all our initiatives',
    },
    {
      icon: Users,
      title: 'Community',
      description: 'Building stronger communities through collaborative action',
    },
    {
      icon: Target,
      title: 'Impact',
      description: 'Focused on creating measurable, lasting change',
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'Committed to the highest standards in everything we do',
    },
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-b from-emerald-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-emerald-900 mb-4">About VRIKSHASENA</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A dedicated NGO committed to uplifting communities and creating sustainable development through innovative programs and passionate volunteers
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {values.map((value, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow border-t-4 border-emerald-600"
            >
              <div className="w-16 h-16 bg-emerald-100 rounded-lg flex items-center justify-center mb-4">
                <value.icon size={32} className="text-emerald-600" />
              </div>
              <h3 className="text-xl font-bold text-emerald-900 mb-3">{value.title}</h3>
              <p className="text-gray-600">{value.description}</p>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-bold text-emerald-900 mb-4">Our Mission</h3>
              <p className="text-gray-600 mb-4">
                VRIKSHASENA is dedicated to creating sustainable change in underserved communities by addressing critical needs in education, healthcare, economic empowerment, and social development.
              </p>
              <p className="text-gray-600">
                Through strategic partnerships and community-driven initiatives, we empower individuals and families to break the cycle of poverty and build brighter futures.
              </p>
            </div>
            <div>
              <h3 className="text-3xl font-bold text-emerald-900 mb-4">Our Vision</h3>
              <p className="text-gray-600 mb-4">
                We envision a world where every individual has access to quality education, healthcare, and economic opportunities, regardless of their background or circumstances.
              </p>
              <p className="text-gray-600">
                Our goal is to create self-sustaining communities that thrive through collective effort, innovation, and unwavering commitment to social justice.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
