import { UserPlus, DollarSign, Handshake, Calendar } from 'lucide-react';

export function GetInvolved() {
  const ways = [
    {
      icon: UserPlus,
      title: 'Volunteer',
      description: 'Join our team of dedicated volunteers and make a direct impact in communities',
      action: 'Sign Up to Volunteer',
      color: 'bg-blue-500',
    },
    {
      icon: DollarSign,
      title: 'Donate',
      description: 'Support our programs with a one-time or recurring donation',
      action: 'Make a Donation',
      color: 'bg-amber-500',
    },
    {
      icon: Handshake,
      title: 'Partner',
      description: 'Collaborate with us as a corporate or organizational partner',
      action: 'Become a Partner',
      color: 'bg-emerald-500',
    },
    {
      icon: Calendar,
      title: 'Attend Events',
      description: 'Participate in our fundraising events and awareness campaigns',
      action: 'View Events',
      color: 'bg-purple-500',
    },
  ];

  return (
    <section id="get-involved" className="py-20 bg-gradient-to-b from-white to-emerald-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-emerald-900 mb-4">Get Involved</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            There are many ways you can support our mission and make a difference in the lives of those we serve
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {ways.map((way, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group"
            >
              <div className="p-8">
                <div className={`w-16 h-16 ${way.color} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <way.icon size={32} className="text-white" />
                </div>
                <h3 className="text-2xl font-bold text-emerald-900 mb-3">{way.title}</h3>
                <p className="text-gray-600 mb-6">{way.description}</p>
                <button className="w-full bg-emerald-600 text-white px-6 py-3 rounded-lg hover:bg-emerald-700 transition-colors">
                  {way.action}
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-emerald-700 to-emerald-600 rounded-2xl p-12 text-center text-white">
          <h3 className="text-3xl font-bold mb-4">Every Action Counts</h3>
          <p className="text-xl text-emerald-100 mb-6 max-w-2xl mx-auto">
            Whether you volunteer your time, make a donation, or spread awareness, every contribution helps us create lasting change
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-amber-500 text-white px-8 py-4 rounded-lg hover:bg-amber-600 transition-colors">
              Start Making a Difference
            </button>
            <button className="bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-lg hover:bg-white/20 transition-colors border border-white/30">
              Learn More About Our Work
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
