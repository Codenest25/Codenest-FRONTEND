import { Calendar } from 'lucide-react';

export default function EventsPage() {
  return (
    <section className="py-32 px-6 relative min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-6xl md:text-7xl font-black text-black mb-4">
            Our Events
          </h1>
          <div className="w-32 h-2 bg-black mx-auto rounded-full"></div>
        </div>

        <div className="grid gap-12 max-w-4xl mx-auto">
          <div className="bg-white border-4 border-black rounded-3xl overflow-hidden hover:scale-105 transition-all duration-300 hover:shadow-[16px_16px_0px_0px_rgba(0,0,0,1)]">
            <div className="relative overflow-hidden">
              <img
                src="/hackathon.png"
                alt="Code for Change 2025 Hackathon"
                className="w-full h-80 object-cover object-center transition-transform duration-300 hover:scale-105"
                loading="lazy"
              />
            </div>
            <div className="p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-black rounded-xl flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-white" strokeWidth={2.5} />
                </div>
                <div>
                  <h2 className="text-3xl font-black text-black">Code for Change 2025</h2>
                  <p className="text-gray-600 font-bold">Hackathon</p>
                </div>
              </div>
              <p className="text-lg text-black leading-relaxed mb-4">
                Code for Change 2025 is a thrilling hackathon organized by NSHM Knowledge Campus, Durgapur and the Open Source Student Development Club. This competition challenges participants to create innovative solutions to real-world problems using technology.
              </p>
              <div className="flex items-center gap-2 text-black font-bold">
                <Calendar className="w-5 h-5" />
                <span>Registration: Jan 18 - Feb 15, 2025</span>
              </div>
            </div>
          </div>

          <div className="bg-white border-4 border-black rounded-3xl overflow-hidden hover:scale-105 transition-all duration-300 hover:shadow-[16px_16px_0px_0px_rgba(0,0,0,1)]">
            <div className="relative overflow-hidden">
              <img
                src="/workshop.png"
                alt="Building Full Stack Apps Workshop"
                className="w-full h-80 object-cover object-center transition-transform duration-300 hover:scale-105"
                loading="lazy"
              />
            </div>
            <div className="p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-black rounded-xl flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-white" strokeWidth={2.5} />
                </div>
                <div>
                  <h2 className="text-3xl font-black text-black">Building & Securing Full Stack Apps</h2>
                  <p className="text-gray-600 font-bold">Workshop</p>
                </div>
              </div>
              <p className="text-lg text-black leading-relaxed mb-6">
                An interactive session on Building & Securing Full Stack Apps with Firebase & React, organized by CodeNest, the Coding Club of C.S.E. Department.
              </p>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-black font-bold">
                  <Calendar className="w-5 h-5" />
                  <span>Date: 28.02.2025 at 10:00 AM</span>
                </div>
                <div className="flex items-center gap-2 text-black font-bold">
                  <span className="text-xl">📍</span>
                  <span>Venue: E308, New B.Tech Building</span>
                </div>
                <div className="mt-4 p-4 bg-gray-50 rounded-2xl border-2 border-black">
                  <p className="font-bold text-black mb-2">Keynote Speaker:</p>
                  <p className="text-lg font-black text-black">Debajit Mallick</p>
                  <p className="text-gray-600">Software Engineer at P360</p>
                  <p className="text-gray-600">Organizer at Google Developer Group Siliguri</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white border-4 border-black rounded-3xl overflow-hidden hover:scale-105 transition-all duration-300 hover:shadow-[16px_16px_0px_0px_rgba(0,0,0,1)]">
            <div className="relative overflow-hidden">
              <img
                src="/engineer's day.png"
                alt="Engineer's Day 2025"
                className="w-full h-80 object-cover object-center transition-transform duration-300 hover:scale-105"
                loading="lazy"
              />
            </div>
            <div className="p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-black rounded-xl flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-white" strokeWidth={2.5} />
                </div>
                <div>
                  <h2 className="text-3xl font-black text-black">Engineer's Day 2025</h2>
                  <p className="text-gray-600 font-bold">Celebration</p>
                </div>
              </div>
              <div className="text-lg text-black leading-relaxed mb-6">
                <p className="mb-4 font-bold">Dear Budding Engineers,</p>
                <p className="mb-4">
                  On the occasion of Engineers' Day, commemorating the birth anniversary of Bharat Ratna Sir M. Visvesvaraya, the Department of Computer Science & Engineering, NIET, in collaboration with CodeNEST – our Coding Club, is delighted to announce a day-long celebration filled with technical, innovative, and interactive events.
                </p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-black font-bold">
                  <Calendar className="w-5 h-5" />
                  <span>Date: 15.09.2025</span>
                </div>
                <div className="flex items-center gap-2 text-black font-bold">
                  <span className="text-xl">📍</span>
                  <span>Venue: E208</span>
                </div>
              </div>
              <div className="mt-4 p-4 bg-blue-50 rounded-2xl border-2 border-black">
                <p className="font-black text-black text-lg">Honoring the Legacy of Sir M. Visvesvaraya</p>
              </div>
            </div>
          </div>

          <div className="bg-white border-4 border-black rounded-3xl p-8 hover:scale-105 transition-all duration-300 hover:shadow-[16px_16px_0px_0px_rgba(0,0,0,1)]">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-black rounded-xl flex items-center justify-center">
                <Calendar className="w-6 h-6 text-white" strokeWidth={2.5} />
              </div>
              <div>
                <h2 className="text-3xl font-black text-black">CodeNEST Launch Event</h2>
                <p className="text-gray-600 font-bold">Official Launch</p>
              </div>
            </div>
            <p className="text-lg text-black leading-relaxed">
              Join us for the official launch of CodeNEST, the premier coding club of NSHM Knowledge Campus. Experience inspiring talks, networking opportunities, and get a glimpse of exciting events lined up for the year.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
