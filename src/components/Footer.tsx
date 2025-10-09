import { Github, Linkedin, Mail, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black text-white py-16 px-6 border-t-4 border-black">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <h3 className="text-3xl font-black mb-4">CodeNEST</h3>
            <p className="text-gray-300 leading-relaxed">
              NSHM Knowledge Campus's premier coding community, fostering innovation and collaboration.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-300">
              <li className="hover:text-white transition-colors cursor-pointer">About Us</li>
              <li className="hover:text-white transition-colors cursor-pointer">Events</li>
              <li className="hover:text-white transition-colors cursor-pointer">Projects</li>
              <li className="hover:text-white transition-colors cursor-pointer">Join Us</li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-4">Connect With Us</h4>
            <div className="flex gap-4">
              <a href="#" className="w-12 h-12 bg-white rounded-full flex items-center justify-center hover:scale-110 transition-all duration-300 hover:rotate-12 border-3 border-gray-300">
                <Github className="w-6 h-6 text-black" />
              </a>
              <a href="#" className="w-12 h-12 bg-white rounded-full flex items-center justify-center hover:scale-110 transition-all duration-300 hover:rotate-12 border-3 border-gray-300">
                <Linkedin className="w-6 h-6 text-black" />
              </a>
              <a href="#" className="w-12 h-12 bg-white rounded-full flex items-center justify-center hover:scale-110 transition-all duration-300 hover:rotate-12 border-3 border-gray-300">
                <Twitter className="w-6 h-6 text-black" />
              </a>
              <a href="#" className="w-12 h-12 bg-white rounded-full flex items-center justify-center hover:scale-110 transition-all duration-300 hover:rotate-12 border-3 border-gray-300">
                <Mail className="w-6 h-6 text-black" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t-2 border-gray-600 pt-8 text-center text-gray-300">
          <p>© 2025 CodeNEST - NSHM Knowledge Campus. All rights reserved.</p>
          <p className="mt-2 text-sm">Built with ❤️ by the CodeNEST Team</p>
        </div>
      </div>
    </footer>
  );
}
