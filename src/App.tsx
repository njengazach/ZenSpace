import { motion } from "motion/react";
import { Leaf, Wind, Moon, Sun, Play, ArrowRight, CheckCircle2 } from "lucide-react";

export default function App() {
  return (
    <div className="min-h-screen font-sans">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 glass px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#4A5D4E] rounded-full flex items-center justify-center">
            <Leaf className="text-white w-5 h-5" />
          </div>
          <span className="font-display font-bold text-xl tracking-tight text-[#4A5D4E]">ZenSpace</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-[#4A5D4E]/80">
          <a href="#" className="hover:text-[#4A5D4E] transition-colors">Practices</a>
          <a href="#" className="hover:text-[#4A5D4E] transition-colors">Courses</a>
          <a href="#" className="hover:text-[#4A5D4E] transition-colors">Community</a>
          <a href="#" className="hover:text-[#4A5D4E] transition-colors">Pricing</a>
        </div>
        <button className="bg-[#4A5D4E] text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-[#3A4D3E] transition-all shadow-md">
          Get Started
        </button>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-20">
          <div className="absolute top-20 left-1/4 w-96 h-96 bg-[#8A9A8E] rounded-full blur-[120px]" />
          <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-[#C2D3C6] rounded-full blur-[120px]" />
        </div>

        <div className="max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#4A5D4E]/10 text-[#4A5D4E] text-xs font-bold uppercase tracking-widest mb-6">
              Find Your Inner Calm
            </span>
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl leading-[1.1] mb-8 text-[#2D2D2D]">
              Breathe in the <br />
              <span className="italic text-[#4A5D4E]">present moment.</span>
            </h1>
            <p className="max-w-2xl mx-auto text-lg md:text-xl text-[#2D2D2D]/70 mb-10 leading-relaxed">
              Experience guided meditations, breathwork, and soundscapes designed to help you navigate life with clarity and ease.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="w-full sm:w-auto bg-[#4A5D4E] text-white px-8 py-4 rounded-full font-medium text-lg flex items-center justify-center gap-2 hover:shadow-lg transition-all group">
                Start Free Trial <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="w-full sm:w-auto bg-white text-[#4A5D4E] border border-[#4A5D4E]/20 px-8 py-4 rounded-full font-medium text-lg flex items-center justify-center gap-2 hover:bg-[#FDFCFB] transition-all">
                <Play className="w-5 h-5 fill-current" /> Watch Demo
              </button>
            </div>
          </motion.div>

          {/* Hero Image / Mockup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="mt-20 relative mx-auto max-w-5xl"
          >
            <div className="aspect-[16/9] rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
              <img 
                src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=2000" 
                alt="Meditation" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end">
                <div className="glass p-4 rounded-2xl flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <Play className="text-white fill-white w-4 h-4" />
                  </div>
                  <div className="text-left">
                    <p className="text-white text-xs font-bold uppercase tracking-wider opacity-60">Now Playing</p>
                    <p className="text-white font-medium">Morning Clarity Session</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="w-1.5 h-1.5 rounded-full bg-white/50" />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl mb-4 text-[#2D2D2D]">Designed for your well-being.</h2>
            <p className="text-[#2D2D2D]/60 max-w-xl mx-auto">Tools and techniques rooted in science to help you build a sustainable mindfulness practice.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Wind className="w-6 h-6" />,
                title: "Breathwork",
                desc: "Guided breathing exercises to calm your nervous system in minutes."
              },
              {
                icon: <Moon className="w-6 h-6" />,
                title: "Sleep Stories",
                desc: "Drift off to sleep with soothing narratives and immersive soundscapes."
              },
              {
                icon: <Sun className="w-6 h-6" />,
                title: "Daily Focus",
                desc: "Short, impactful sessions to help you stay present throughout your workday."
              }
            ].map((feature, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -5 }}
                className="p-8 rounded-3xl bg-[#FDFCFB] border border-[#4A5D4E]/5 hover:border-[#4A5D4E]/20 transition-all"
              >
                <div className="w-12 h-12 bg-[#4A5D4E]/10 rounded-2xl flex items-center justify-center text-[#4A5D4E] mb-6">
                  {feature.icon}
                </div>
                <h3 className="font-display font-bold text-xl mb-3 text-[#2D2D2D]">{feature.title}</h3>
                <p className="text-[#2D2D2D]/60 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Split Content Section */}
      <section className="py-24 px-6 overflow-hidden">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-xl">
              <img 
                src="https://images.unsplash.com/photo-1545208393-216029546652?auto=format&fit=crop&q=80&w=1000" 
                alt="Wellness" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 glass p-6 rounded-3xl shadow-xl max-w-[240px] hidden md:block">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <p className="font-bold text-sm">Habit Tracked</p>
              </div>
              <p className="text-xs text-[#2D2D2D]/60 mb-4">You've completed 12 days of meditation in a row. Keep it up!</p>
              <div className="w-full bg-[#4A5D4E]/10 h-1.5 rounded-full overflow-hidden">
                <div className="w-[80%] h-full bg-[#4A5D4E]" />
              </div>
            </div>
          </div>

          <div>
            <span className="text-[#4A5D4E] font-bold text-xs uppercase tracking-widest mb-4 block">Science-Backed Approach</span>
            <h2 className="font-serif text-4xl md:text-5xl mb-6 text-[#2D2D2D] leading-tight">Your mind deserves <br /> a sanctuary.</h2>
            <p className="text-lg text-[#2D2D2D]/70 mb-8 leading-relaxed">
              We combine ancient wisdom with modern neuroscience to create a platform that actually works. Our sessions are designed by world-class teachers and psychologists.
            </p>
            <ul className="space-y-4 mb-10">
              {[
                "Personalized daily recommendations",
                "Progress tracking and mindfulness streaks",
                "Offline access for peace on the go",
                "Integration with Apple Health & Google Fit"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-[#2D2D2D]/80">
                  <div className="w-5 h-5 rounded-full bg-[#4A5D4E]/10 flex items-center justify-center text-[#4A5D4E]">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
            <button className="bg-[#4A5D4E] text-white px-8 py-4 rounded-full font-medium hover:shadow-lg transition-all">
              Explore the Science
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6 bg-[#4A5D4E] text-white">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-12 flex justify-center gap-1">
            {[1, 2, 3, 4, 5].map((i) => (
              <Sun key={i} className="w-5 h-5 fill-white text-white" />
            ))}
          </div>
          <h2 className="font-serif text-3xl md:text-5xl italic mb-10 leading-snug">
            "ZenSpace has completely transformed how I handle stress. The sleep stories are a game-changer for my nightly routine."
          </h2>
          <div className="flex items-center justify-center gap-4">
            <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-white/20">
              <img 
                src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100" 
                alt="User" 
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="text-left">
              <p className="font-bold">Sarah Jenkins</p>
              <p className="text-white/60 text-sm">Creative Director</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto bg-[#C2D3C6] rounded-[40px] p-12 md:p-20 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/20 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
          <h2 className="font-serif text-4xl md:text-6xl mb-8 text-[#2D2D2D]">Start your journey <br /> to peace today.</h2>
          <p className="text-lg text-[#2D2D2D]/70 mb-10 max-w-xl mx-auto">Join over 2 million people who have found their center with ZenSpace. Free for 14 days.</p>
          <button className="bg-[#4A5D4E] text-white px-10 py-5 rounded-full font-bold text-lg hover:scale-105 transition-transform shadow-xl">
            Get ZenSpace for Free
          </button>
          <p className="mt-6 text-sm text-[#2D2D2D]/50 font-medium">No credit card required. Cancel anytime.</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-6 border-t border-[#4A5D4E]/10">
        <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-[#4A5D4E] rounded-full flex items-center justify-center">
                <Leaf className="text-white w-5 h-5" />
              </div>
              <span className="font-display font-bold text-xl tracking-tight text-[#4A5D4E]">ZenSpace</span>
            </div>
            <p className="text-sm text-[#2D2D2D]/60 leading-relaxed">
              Making mindfulness accessible to everyone, everywhere. Your daily sanctuary for mental well-being.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest mb-6 text-[#2D2D2D]">Platform</h4>
            <ul className="space-y-4 text-sm text-[#2D2D2D]/60">
              <li><a href="#" className="hover:text-[#4A5D4E] transition-colors">Meditation</a></li>
              <li><a href="#" className="hover:text-[#4A5D4E] transition-colors">Sleep</a></li>
              <li><a href="#" className="hover:text-[#4A5D4E] transition-colors">Music</a></li>
              <li><a href="#" className="hover:text-[#4A5D4E] transition-colors">Breathwork</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest mb-6 text-[#2D2D2D]">Company</h4>
            <ul className="space-y-4 text-sm text-[#2D2D2D]/60">
              <li><a href="#" className="hover:text-[#4A5D4E] transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-[#4A5D4E] transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-[#4A5D4E] transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-[#4A5D4E] transition-colors">Press</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest mb-6 text-[#2D2D2D]">Support</h4>
            <ul className="space-y-4 text-sm text-[#2D2D2D]/60">
              <li><a href="#" className="hover:text-[#4A5D4E] transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-[#4A5D4E] transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-[#4A5D4E] transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-[#4A5D4E] transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-6xl mx-auto mt-20 pt-8 border-t border-[#4A5D4E]/5 flex flex-col md:row justify-between items-center gap-4">
          <p className="text-xs text-[#2D2D2D]/40">© 2024 ZenSpace Inc. All rights reserved.</p>
          <div className="flex gap-6">
            {/* Social Icons Placeholder */}
            <div className="w-5 h-5 bg-[#4A5D4E]/20 rounded-full" />
            <div className="w-5 h-5 bg-[#4A5D4E]/20 rounded-full" />
            <div className="w-5 h-5 bg-[#4A5D4E]/20 rounded-full" />
          </div>
        </div>
      </footer>
    </div>
  );
}
