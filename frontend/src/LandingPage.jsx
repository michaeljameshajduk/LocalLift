import React from 'react';
import { 
  MessageSquare, 
  Star, 
  Smartphone, 
  BarChart3, 
  CheckCircle2, 
  ArrowRight,
  Zap,
  Shield,
  Users
} from 'lucide-react';

const LandingPage = ({ onGetStarted }) => {
  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto border-b border-slate-100">
        <div className="flex items-center gap-2">
          <div className="bg-trust-blue p-2 rounded-lg">
            <Zap className="text-white w-6 h-6" />
          </div>
          <span className="text-2xl font-bold tracking-tight text-trust-blue">LocalLift</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
          <a href="#features" className="hover:text-trust-blue transition-colors">Features</a>
          <a href="#pricing" className="hover:text-trust-blue transition-colors">Pricing</a>
          <a href="#about" className="hover:text-trust-blue transition-colors">About</a>
        </div>
        <button 
          onClick={onGetStarted}
          className="bg-trust-blue text-white px-5 py-2.5 rounded-full font-semibold hover:bg-trust-blue-dark transition-all shadow-md hover:shadow-lg active:scale-95"
        >
          Sign In
        </button>
      </nav>

      {/* Hero Section */}
      <section className="relative px-6 pt-16 pb-24 max-w-7xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 bg-trust-blue/10 text-trust-blue px-4 py-2 rounded-full text-sm font-bold mb-8 animate-fade-in">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-trust-blue opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-trust-blue"></span>
          </span>
          New: AI-Powered Review Responses
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-trust-blue">
          Never miss a lead again.
        </h1>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed">
          LocalLift automatically texts back missed calls and helps you collect 5-star Google reviews in seconds. Capture more business while you stay focused on the job.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button 
            onClick={onGetStarted}
            className="w-full sm:w-auto bg-trust-blue text-white px-8 py-4 rounded-xl text-lg font-bold hover:bg-trust-blue-dark transition-all shadow-xl hover:shadow-2xl flex items-center justify-center gap-2 group"
          >
            Start Your Free Trial
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <p className="text-sm text-slate-500 font-medium italic">No credit card required • 14-day trial</p>
        </div>

        {/* Hero Image Mockup (Simplified) */}
        <div className="mt-20 relative mx-auto max-w-4xl">
          <div className="bg-slate-900 rounded-3xl p-4 shadow-2xl overflow-hidden border-8 border-slate-800">
            <div className="bg-white rounded-2xl overflow-hidden aspect-video flex flex-col">
              <div className="bg-slate-50 border-b p-4 flex items-center justify-between">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                </div>
                <div className="bg-white px-4 py-1 rounded-full border text-xs text-slate-400">locallift.app/dashboard</div>
                <div className="w-8"></div>
              </div>
              <div className="flex-1 p-8 grid grid-cols-3 gap-6">
                <div className="col-span-2 space-y-6">
                  <div className="h-32 bg-slate-50 rounded-2xl p-6 border border-slate-100 flex items-center gap-6">
                    <div className="bg-trust-blue/10 p-4 rounded-xl">
                      <MessageSquare className="text-trust-blue w-8 h-8" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-1">Missed Calls Captured</div>
                      <div className="text-4xl font-black text-slate-900">128</div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="h-32 bg-slate-50 rounded-2xl p-6 border border-slate-100">
                      <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">New Reviews</div>
                      <div className="text-3xl font-black text-slate-900">+42</div>
                    </div>
                    <div className="h-32 bg-slate-50 rounded-2xl p-6 border border-slate-100">
                      <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Avg Rating</div>
                      <div className="text-3xl font-black text-slate-900">4.9 ★</div>
                    </div>
                  </div>
                </div>
                <div className="bg-trust-blue rounded-2xl p-6 text-white flex flex-col justify-between">
                  <Smartphone className="w-10 h-10 opacity-50" />
                  <div>
                    <div className="text-xs font-bold opacity-75 uppercase mb-1">Text-back Active</div>
                    <div className="text-lg font-bold">Auto-replied to 5 calls today</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Floating Text Bubble */}
          <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-2xl border border-slate-100 max-w-xs animate-bounce-slow">
            <div className="flex items-start gap-3">
              <div className="bg-accent-green p-2 rounded-lg shrink-0">
                <MessageSquare className="text-white w-5 h-5" />
              </div>
              <p className="text-sm text-slate-600 leading-tight font-medium">
                "Hey! Sorry I missed your call. How can I help you today?"
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Everything you need to grow on autopilot</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">Focus on your craft. We'll handle the administrative heavy lifting and reputation management.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                icon: <Smartphone className="w-8 h-8 text-trust-blue" />,
                title: "Instant Text-Back",
                description: "When you miss a call, we instantly text the lead. Keep the conversation moving before they call a competitor."
              },
              {
                icon: <Star className="w-8 h-8 text-trust-blue" />,
                title: "QR Review System",
                description: "Hand out branded QR codes or stickers. Customers scan, rate, and post to Google in under 30 seconds."
              },
              {
                icon: <Shield className="w-8 h-8 text-trust-blue" />,
                title: "Negative Feedback Filter",
                description: "Disappointed customers are directed to a private form, giving you a chance to resolve issues before they hit Google."
              }
            ].map((feature, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                <div className="bg-slate-50 w-16 h-16 rounded-xl flex items-center justify-center mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-24 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="max-w-md">
            <h2 className="text-3xl font-bold mb-6 italic">"LocalLift changed my business. I was losing 3-4 jobs a week to missed calls. Now, they're booked via text before I even finish my current job."</h2>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-slate-200 rounded-full"></div>
              <div>
                <div className="font-bold">Dave Henderson</div>
                <div className="text-sm text-slate-500">Henderson Plumbing & HVAC</div>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-8">
            <div className="text-center">
              <div className="text-4xl font-black text-trust-blue mb-1">35%</div>
              <div className="text-sm text-slate-500 font-bold uppercase tracking-widest">More Leads</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-black text-trust-blue mb-1">2.5x</div>
              <div className="text-sm text-slate-500 font-bold uppercase tracking-widest">Review Growth</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-black text-trust-blue mb-1">100%</div>
              <div className="text-sm text-slate-500 font-bold uppercase tracking-widest">Auto-pilot</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-black text-trust-blue mb-1">0</div>
              <div className="text-sm text-slate-500 font-bold uppercase tracking-widest">Missed Opportunities</div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Simple, transparent pricing</h2>
            <p className="text-slate-600">Choose the plan that fits your business stage.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                name: "Starter",
                price: "99",
                features: ["Missed call text-back", "Google Autoresponder", "Email support", "1 Location"]
              },
              {
                name: "Growth",
                price: "199",
                popular: true,
                features: ["Full Review System", "QR Code Generator", "Private Feedback Filter", "SMS Marketing", "Priority Support"]
              },
              {
                name: "Scale",
                price: "299",
                features: ["Advanced Automations", "Multi-location Support", "Custom Integrations", "Dedicated Account Manager"]
              }
            ].map((plan, i) => (
              <div key={i} className={`relative p-8 rounded-3xl border ${plan.popular ? 'border-trust-blue shadow-xl' : 'border-slate-200'} flex flex-col`}>
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-trust-blue text-white text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-widest">
                    Most Popular
                  </div>
                )}
                <div className="mb-8">
                  <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-black">${plan.price}</span>
                    <span className="text-slate-500 font-medium">/mo</span>
                  </div>
                </div>
                <ul className="space-y-4 mb-8 flex-1">
                  {plan.features.map((feature, j) => (
                    <li key={j} className="flex items-center gap-3 text-sm font-medium text-slate-600">
                      <CheckCircle2 className="text-accent-green w-5 h-5 shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <button 
                  onClick={onGetStarted}
                  className={`w-full py-3 rounded-xl font-bold transition-all ${plan.popular ? 'bg-trust-blue text-white hover:bg-trust-blue-dark shadow-lg hover:shadow-xl' : 'bg-slate-100 text-slate-900 hover:bg-slate-200'}`}
                >
                  Choose {plan.name}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Footer */}
      <section className="py-24 bg-trust-blue text-white text-center">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold mb-8">Ready to lift your business?</h2>
          <button 
            onClick={onGetStarted}
            className="bg-white text-trust-blue px-10 py-5 rounded-2xl text-xl font-black hover:bg-slate-50 transition-all shadow-2xl hover:scale-105 active:scale-95"
          >
            Start Your 14-Day Free Trial
          </button>
          <p className="mt-6 font-medium opacity-75">Join 500+ local businesses scaling with LocalLift.</p>
        </div>
      </section>

      {/* Mini Footer */}
      <footer className="py-12 border-t border-slate-100 text-center text-slate-400 text-sm font-medium">
        <div className="flex items-center justify-center gap-2 mb-4 opacity-50 grayscale">
          <Zap className="w-5 h-5" />
          <span className="text-lg font-bold">LocalLift</span>
        </div>
        <p>© 2026 LocalLift SaaS. All rights reserved.</p>
        <div className="flex justify-center gap-6 mt-6">
          <a href="#" className="hover:text-slate-600">Privacy</a>
          <a href="#" className="hover:text-slate-600">Terms</a>
          <a href="#" className="hover:text-slate-600">Contact</a>
        </div>
      </footer>
      
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
        }
        .animate-bounce-slow {
          animation: bounce 3s infinite;
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(-5%); animation-timing-function: cubic-bezier(0.8, 0, 1, 1); }
          50% { transform: translateY(0); animation-timing-function: cubic-bezier(0, 0, 0.2, 1); }
        }
      `}</style>
    </div>
  );
};

export default LandingPage;
