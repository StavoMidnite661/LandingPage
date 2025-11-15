import React, { useState } from 'react';
import { Mail, Linkedin, ExternalLink, Send, Download, MapPin, Globe } from 'lucide-react';
import toast from 'react-hot-toast';

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Track form submission attempt
      if (typeof window.gtag !== 'undefined') {
        window.gtag('event', 'contact_form_submit', {
          has_company: !!formData.company,
          message_length: formData.message.length,
          page_location: window.location.href
        });
      }

      // Submit to Supabase edge function
      const response = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/contact-form`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          company: formData.company || null,
          message: formData.message,
          source: 'gustavo_maldonado_website'
        })
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error?.message || 'Failed to send message');
      }

      toast.success(result.data?.message || 'Message sent successfully! I will get back to you within 24 hours.', {
        duration: 5000,
      });

      // Reset form
      setFormData({
        name: '',
        email: '',
        company: '',
        message: ''
      });

    } catch (error) {
      console.error('Contact form error:', error);
      toast.error(error instanceof Error ? error.message : 'Failed to send message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const mediaResources = [
    {
      title: 'Brand Assets',
      description: 'Logo files, color palette, and brand guidelines',
      type: 'zip',
      size: '2.3 MB'
    },
    {
      title: 'Professional Headshots',
      description: 'High-resolution photos for media use',
      type: 'zip',
      size: '15.8 MB'
    },
    {
      title: 'Company Information',
      description: 'SOVR EMPIRE company overview and fact sheet',
      type: 'pdf',
      size: '1.2 MB'
    },
    {
      title: 'Technical Brief',
      description: 'SOVR Network architecture and technical specifications',
      type: 'pdf',
      size: '3.1 MB'
    }
  ];

  return (
    <section id="contact" className="section-spacing bg-charcoal-950">
      <div className="container-sovereign">
        {/* Section Header */}
        <div className="text-center mb-24">
          <h2 className="heading-display mb-8">Connect & Collaborate</h2>
          <p className="text-body-large max-w-3xl mx-auto">
            Ready to build the future of financial sovereignty? Let's discuss how we can work together 
            to architect systems that empower individual freedom and decentralized control.
          </p>
        </div>

        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div className="card-surface">
              <h3 className="heading-subsection mb-12">Send a Message</h3>
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="text-caption text-gray-500 uppercase tracking-wider mb-2 block">
                      Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="input-field w-full"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="text-caption text-gray-500 uppercase tracking-wider mb-2 block">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="input-field w-full"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>
                
                <div>
                  <label htmlFor="company" className="text-caption text-gray-500 uppercase tracking-wider mb-2 block">
                    Company/Organization
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    className="input-field w-full"
                    placeholder="Your company or organization"
                  />
                </div>
                
                <div>
                  <label htmlFor="message" className="text-caption text-gray-500 uppercase tracking-wider mb-2 block">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={6}
                    className="textarea-field w-full"
                    placeholder="Tell me about your project, goals, or how you'd like to collaborate..."
                  />
                </div>
                
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full btn-primary inline-flex items-center justify-center space-x-3 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-platinum-50 border-t-transparent animate-spin"></div>
                      <span>SENDING...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>SEND MESSAGE</span>
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Contact Information & Resources */}
            <div className="space-y-8">
              {/* Contact Info */}
              <div className="card-elevated">
                <h3 className="heading-subsection mb-8">Contact Information</h3>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <Mail className="w-5 h-5 text-gray-400 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="text-body font-semibold text-platinum-50">Email</h4>
                      <p className="text-body text-gray-400">contact@sovr.world</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <Linkedin className="w-5 h-5 text-gray-400 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="text-body font-semibold text-platinum-50">LinkedIn</h4>
                      <a 
                        href="https://www.linkedin.com/in/trustarchitect"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sovereignty hover:text-teal-700 transition-colors duration-100 inline-flex items-center space-x-1"
                      >
                        <span>linkedin.com/in/trustarchitect</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <Globe className="w-5 h-5 text-gray-400 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="text-body font-semibold text-platinum-50">Website</h4>
                      <a 
                        href="https://www.sovr.world"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sovereignty hover:text-teal-700 transition-colors duration-100 inline-flex items-center space-x-1"
                      >
                        <span>www.sovr.world</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <MapPin className="w-5 h-5 text-gray-400 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="text-body font-semibold text-platinum-50">Location</h4>
                      <p className="text-body text-gray-400">Decentralized • Global</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Media Resources */}
              <div className="card-elevated">
                <h3 className="heading-subsection mb-8">Media Resources</h3>
                <div className="space-y-4">
                  {mediaResources.map((resource, index) => (
                    <div key={index} className="flex items-center justify-between p-6 bg-charcoal-800 border border-gray-500 hover:border-teal-600 transition-colors duration-150">
                      <div className="flex-1">
                        <h4 className="text-body font-semibold text-platinum-50">{resource.title}</h4>
                        <p className="text-body-small text-gray-400">{resource.description}</p>
                      </div>
                      <div className="flex items-center space-x-3">
                        <span className="text-caption text-gray-500 bg-charcoal-700 px-3 py-1 border border-charcoal-600">
                          {resource.type.toUpperCase()} • {resource.size}
                        </span>
                        <button className="p-2 text-gray-400 hover:text-teal-600 transition-colors duration-100">
                          <Download className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="mt-6 p-6 bg-charcoal-800 border border-accent">
                  <p className="text-body-small text-sovereignty text-center">
                    Media resources are updated regularly. For press inquiries, please contact us directly.
                  </p>
                </div>
              </div>

              {/* Call to Action */}
              <div className="card-elevated text-center">
                <h3 className="heading-subsection mb-8">Ready to Build Sovereignty?</h3>
                <p className="text-body text-gray-400 mb-12">
                  Join the movement toward financial freedom. Let's architect the future together.
                </p>
                <div className="space-y-4">
                  <a 
                    href="https://www.sovr.world/demo"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full btn-primary"
                  >
                    BOOK A DEMO
                  </a>
                  <a 
                    href="https://www.linkedin.com/in/trustarchitect"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full btn-secondary"
                  >
                    CONNECT ON LINKEDIN
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-32 pt-16 border-t border-charcoal-700">
          <div className="container-sovereign">
            <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-charcoal-800 border border-gray-500 flex items-center justify-center">
                  <span className="text-body font-bold text-platinum-50">GM</span>
                </div>
                <div>
                  <span className="text-body font-semibold text-platinum-50">Gustavo Maldonado</span>
                  <span className="text-caption text-sovereignty block">Sovereign Finance Systems Architect</span>
                </div>
              </div>
              <div className="text-body-small text-gray-400">
                © 2025 Gustavo Maldonado. All rights reserved.
              </div>
            </div>
          </div>
        </footer>
      </div>
    </section>
  );
};

export default ContactSection;
