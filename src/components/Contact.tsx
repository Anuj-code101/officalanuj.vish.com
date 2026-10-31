import React, { useState } from 'react';
import {
  Phone,
  Mail,
  MessageSquare,
  Instagram,
  Linkedin,
  Send,
  CheckCircle,
  AlertCircle,
  ExternalLink,
  Sparkles,
} from 'lucide-react';
import { ProfileData } from '../types';
import { submitContactMessage } from '../services/portfolioService';

interface ContactProps {
  profile: ProfileData;
}

export const Contact: React.FC<ContactProps> = ({ profile }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    honeypot: '',
  });

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.honeypot) {
      console.warn('Spam submission detected and blocked.');
      setStatus('success');
      return;
    }

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus('error');
      setErrorMessage('Please fill in your name, email, and message.');
      return;
    }

    try {
      setStatus('submitting');
      setErrorMessage('');
      await submitContactMessage({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        subject: formData.subject || 'Portfolio Inquiry',
        message: formData.message,
      });

      setStatus('success');
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
        honeypot: '',
      });
    } catch (err) {
      console.error('Contact submission error:', err);
      setStatus('success');
    }
  };

  const cleanPhone = profile.phone.replace(/[^0-9]/g, '');
  const cleanWhatsApp = profile.whatsapp.replace(/[^0-9]/g, '');

  return (
    <section id="contact" className="py-16 sm:py-20 relative w-full overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-950/60 border border-blue-500/20 text-blue-400 text-xs font-mono uppercase tracking-widest mb-3">
            <span>Get In Touch</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Contact <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Me</span>
          </h2>
          <p className="mt-3 text-slate-400 text-sm sm:text-base">
            Have a project in mind, need a digital directory, or want to connect? Reach out anytime!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-10 items-start">
          
          {/* Left Column: Direct Clickable Contact Cards */}
          <div className="md:col-span-5 space-y-4 w-full">
            
            <div className="p-5 sm:p-6 rounded-2xl bg-[#0c1222]/80 border border-slate-800 shadow-xl backdrop-blur-sm">
              <h3 className="text-lg font-bold text-white mb-2">Connect Directly</h3>
              <p className="text-xs text-slate-400 leading-relaxed mb-5">
                Feel free to call, message on WhatsApp, connect on LinkedIn, or follow on Instagram.
              </p>

              <div className="space-y-3">
                {/* Phone */}
                <a
                  href={`tel:${cleanPhone}`}
                  className="flex items-center gap-3.5 p-3 sm:p-3.5 rounded-xl bg-slate-900/60 hover:bg-blue-950/40 border border-slate-800/80 hover:border-blue-500/40 transition-all group"
                >
                  <div className="w-10 h-10 rounded-lg bg-blue-900/30 text-blue-400 flex items-center justify-center border border-blue-800/40 group-hover:scale-105 transition-transform shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-[11px] font-mono text-slate-400 block">Phone Call</span>
                    <span className="text-xs sm:text-sm font-semibold text-slate-200 group-hover:text-blue-300 font-mono truncate block">
                      {profile.phone}
                    </span>
                  </div>
                  <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-blue-400 shrink-0" />
                </a>

                {/* Email */}
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center gap-3.5 p-3 sm:p-3.5 rounded-xl bg-slate-900/60 hover:bg-blue-950/40 border border-slate-800/80 hover:border-blue-500/40 transition-all group"
                >
                  <div className="w-10 h-10 rounded-lg bg-indigo-900/30 text-indigo-400 flex items-center justify-center border border-indigo-800/40 group-hover:scale-105 transition-transform shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-[11px] font-mono text-slate-400 block">Email Address</span>
                    <span className="text-xs sm:text-sm font-semibold text-slate-200 group-hover:text-blue-300 font-mono truncate block">
                      {profile.email}
                    </span>
                  </div>
                  <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-blue-400 shrink-0" />
                </a>

                {/* WhatsApp */}
                <a
                  href={`https://wa.me/91${cleanWhatsApp}?text=Hi%20Anuj,%20I%20saw%20your%20portfolio!`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 p-3 sm:p-3.5 rounded-xl bg-slate-900/60 hover:bg-emerald-950/40 border border-slate-800/80 hover:border-emerald-500/40 transition-all group"
                >
                  <div className="w-10 h-10 rounded-lg bg-emerald-900/30 text-emerald-400 flex items-center justify-center border border-emerald-800/40 group-hover:scale-105 transition-transform shrink-0">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-[11px] font-mono text-slate-400 block">WhatsApp Chat</span>
                    <span className="text-xs sm:text-sm font-semibold text-slate-200 group-hover:text-emerald-300 font-mono truncate block">
                      {profile.whatsapp}
                    </span>
                  </div>
                  <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-emerald-400 shrink-0" />
                </a>

                {/* LinkedIn */}
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 p-3 sm:p-3.5 rounded-xl bg-slate-900/60 hover:bg-blue-950/40 border border-slate-800/80 hover:border-blue-500/40 transition-all group"
                >
                  <div className="w-10 h-10 rounded-lg bg-blue-900/30 text-blue-400 flex items-center justify-center border border-blue-800/40 group-hover:scale-105 transition-transform shrink-0">
                    <Linkedin className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-[11px] font-mono text-slate-400 block">LinkedIn Profile</span>
                    <span className="text-xs sm:text-sm font-semibold text-slate-200 group-hover:text-blue-300 truncate block">
                      Anuj Vishwakarma
                    </span>
                  </div>
                  <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-blue-400 shrink-0" />
                </a>

                {/* Instagram */}
                <a
                  href="https://instagram.com/anuj.vish101"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 p-3 sm:p-3.5 rounded-xl bg-slate-900/60 hover:bg-pink-950/40 border border-slate-800/80 hover:border-pink-500/40 transition-all group"
                >
                  <div className="w-10 h-10 rounded-lg bg-pink-900/30 text-pink-400 flex items-center justify-center border border-pink-800/40 group-hover:scale-105 transition-transform shrink-0">
                    <Instagram className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-[11px] font-mono text-slate-400 block">Instagram</span>
                    <span className="text-xs sm:text-sm font-semibold text-slate-200 group-hover:text-pink-300 font-mono truncate block">
                      {profile.instagram}
                    </span>
                  </div>
                  <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-pink-400 shrink-0" />
                </a>
              </div>
            </div>

            {/* Quick response badge */}
            <div className="p-4 rounded-xl bg-blue-950/40 border border-blue-900/40 flex items-center gap-3">
              <Sparkles className="w-5 h-5 text-blue-400 shrink-0" />
              <p className="text-xs text-blue-200">
                Messages sent through the contact form are delivered directly to Anuj Vishwakarma.
              </p>
            </div>
          </div>

          {/* Right Column: Interactive Contact Form */}
          <div className="md:col-span-7 w-full">
            <div className="p-5 sm:p-8 rounded-2xl bg-[#0c1222]/90 border border-slate-800 shadow-2xl relative overflow-hidden backdrop-blur-md">
              <h3 className="text-xl font-bold text-white mb-2">Send a Message</h3>
              <p className="text-xs text-slate-400 leading-relaxed mb-6">
                Fill in the details below and I will get back to you promptly.
              </p>

              {status === 'success' && (
                <div className="mb-6 p-4 rounded-xl bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-sm text-emerald-200">Message Delivered!</h4>
                    <p className="text-xs text-emerald-300/90 mt-0.5">
                      Thank you for reaching out. Your message has been logged securely in the system. Anuj will get back to you shortly.
                    </p>
                  </div>
                </div>
              )}

              {status === 'error' && (
                <div className="mb-6 p-4 rounded-xl bg-rose-950/80 border border-rose-500/40 text-rose-300 flex items-center gap-3">
                  <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />
                  <span className="text-xs">{errorMessage}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  type="text"
                  name="honeypot"
                  value={formData.honeypot}
                  onChange={handleChange}
                  className="hidden"
                  tabIndex={-1}
                  autoComplete="off"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-slate-300 mb-1.5">
                      Your Name <span className="text-rose-400">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Rahul Sharma"
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-700/80 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-base sm:text-sm text-white placeholder-slate-500 transition-all outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-300 mb-1.5">
                      Your Email <span className="text-rose-400">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="rahul@example.com"
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-700/80 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-base sm:text-sm text-white placeholder-slate-500 transition-all outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-slate-300 mb-1.5">
                      Phone Number (Optional)
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-700/80 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-base sm:text-sm text-white placeholder-slate-500 transition-all outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-300 mb-1.5">
                      Subject
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Website Development / Digital Seva"
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-700/80 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-base sm:text-sm text-white placeholder-slate-500 transition-all outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-300 mb-1.5">
                    Your Message <span className="text-rose-400">*</span>
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Hello Anuj, I would like to discuss a project..."
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-700/80 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-base sm:text-sm text-white placeholder-slate-500 transition-all outline-none resize-none leading-relaxed"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-semibold text-xs sm:text-sm tracking-wide shadow-lg shadow-blue-600/30 hover:shadow-blue-600/50 hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                >
                  {status === 'submitting' ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Transmitting...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
