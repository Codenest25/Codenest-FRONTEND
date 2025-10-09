import { Users, Target, Rocket } from 'lucide-react';

export default function About() {
  const features = [
    {
      icon: Users,
      title: 'Community First',
      description: 'A welcoming space for coders of all skill levels to learn, collaborate, and grow together.'
    },
    {
      icon: Target,
      title: 'Skill Development',
      description: 'Workshops, hackathons, and coding challenges designed to sharpen your technical abilities.'
    },
    {
      icon: Rocket,
      title: 'Innovation Hub',
      description: 'Transform your ideas into reality with mentorship, resources, and a supportive ecosystem.'
    }
  ];

  return (
    <section className="py-24 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl md:text-6xl font-black text-black mb-4 text-center">
          What We're About
        </h2>
        <div className="w-32 h-2 bg-black mx-auto mb-16 rounded-full"></div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white border-4 border-black rounded-3xl p-8 hover:scale-105 transition-all duration-300 hover:-rotate-2 hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-16 h-16 bg-black rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform duration-300 border-3 border-black">
                <feature.icon className="w-8 h-8 text-white" strokeWidth={2.5} />
              </div>
              <h3 className="text-2xl font-bold text-black mb-4">{feature.title}</h3>
              <p className="text-black leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
