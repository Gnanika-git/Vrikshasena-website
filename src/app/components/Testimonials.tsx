import { Quote } from 'lucide-react';

export function Testimonials() {
  const testimonials = [
    {
      name: 'Sunita Devi',
      role: 'Beneficiary - Education Program',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop',
      story: 'VRIKSHASENA gave my daughter the opportunity to study when we had no means. Today, she is a teacher helping other children. This organization changed our entire family\'s future.',
    },
    {
      name: 'Ramesh Yadav',
      role: 'Beneficiary - Skill Development',
      image: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=200&h=200&fit=crop',
      story: 'The vocational training I received helped me start my own tailoring business. I can now support my family and employ three others from my community. VRIKSHASENA believed in me.',
    },
    {
      name: 'Kavita Nair',
      role: 'Volunteer',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop',
      story: 'Volunteering with VRIKSHASENA has been the most rewarding experience of my life. Seeing the smiles on children\'s faces when they receive books and supplies is priceless.',
    },
    {
      name: 'Mohammad Ali',
      role: 'Beneficiary - Healthcare',
      image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&h=200&fit=crop',
      story: 'The free medical camp organized by VRIKSHASENA detected my father\'s illness early. The team helped us get treatment. They literally saved his life.',
    },
    {
      name: 'Lakshmi Reddy',
      role: 'Beneficiary - Women Empowerment',
      image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=200&h=200&fit=crop',
      story: 'Through VRIKSHASENA\'s women empowerment program, I learned to make handicrafts and sell them online. I am now financially independent and proud of it.',
    },
    {
      name: 'Amit Verma',
      role: 'Corporate Partner',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop',
      story: 'Partnering with VRIKSHASENA for our CSR initiatives has been incredible. Their transparency, dedication, and measurable impact make them an ideal partner for social change.',
    },
  ];

  return (
    <section id="testimonials" className="py-20 bg-gradient-to-b from-white to-emerald-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-emerald-900 mb-4">Success Stories</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Hear from the people whose lives have been transformed through our programs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8 relative"
            >
              <Quote size={40} className="text-emerald-200 absolute top-4 right-4" />
              <div className="flex items-center gap-4 mb-6">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover border-4 border-emerald-100"
                />
                <div>
                  <h3 className="font-bold text-emerald-900">{testimonial.name}</h3>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                </div>
              </div>
              <p className="text-gray-600 italic leading-relaxed">{testimonial.story}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
