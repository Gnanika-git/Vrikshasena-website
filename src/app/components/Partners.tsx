import { Handshake } from 'lucide-react';

export function Partners() {
  const partners = [
    { name: 'Global Foundation', type: 'International NGO' },
    { name: 'Tech For Good', type: 'Technology Partner' },
    { name: 'Health Alliance', type: 'Healthcare Partner' },
    { name: 'Education First', type: 'Education Partner' },
    { name: 'Green Energy Corp', type: 'Sustainability Partner' },
    { name: 'Community Bank', type: 'Financial Partner' },
    { name: 'United Volunteers', type: 'Volunteer Network' },
    { name: 'Innovation Hub', type: 'Skill Development' },
  ];

  return (
    <section id="partners" className="py-20 bg-gradient-to-b from-white to-emerald-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-emerald-900 mb-4">Our Partners</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Collaborating with organizations that share our vision for positive change
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {partners.map((partner, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-6 text-center border-2 border-emerald-100 hover:border-emerald-300"
            >
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Handshake size={32} className="text-emerald-600" />
              </div>
              <h3 className="font-bold text-emerald-900 mb-2">{partner.name}</h3>
              <p className="text-sm text-gray-600">{partner.type}</p>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-emerald-700 to-emerald-600 rounded-2xl p-12 text-center text-white">
          <h3 className="text-3xl font-bold mb-4">Become a Partner</h3>
          <p className="text-xl text-emerald-100 mb-6 max-w-2xl mx-auto">
            Join us in creating sustainable impact. Partner with VRIKSHASENA to amplify your social responsibility initiatives
          </p>
          <button className="bg-amber-500 text-white px-8 py-4 rounded-lg hover:bg-amber-600 transition-colors">
            Partner With Us
          </button>
        </div>
      </div>
    </section>
  );
}
