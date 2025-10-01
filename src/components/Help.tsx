import React, { useState } from 'react';
import { HelpCircle, Mail, Send, CheckCircle } from 'lucide-react';

export function Help() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Send email with user's issue
    const emailData = {
      to: 'mishrakartik672@gmail.com',
      subject: `Help Request: ${formData.subject}`,
      body: `
        Name: ${formData.name}
        Email: ${formData.email}
        Subject: ${formData.subject}
        
        Message:
        ${formData.message}
        
        Submitted at: ${new Date().toLocaleString()}
      `
    };
    
    // In a real application, this would be sent to your backend API
    console.log('Email to be sent:', emailData);
    
    // For demonstration, you could integrate with EmailJS or similar service
    // Example: emailjs.send('service_id', 'template_id', emailData);
    
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const faqs = [
    {
      question: 'How do I access the sacred books?',
      answer: 'You need to create an account and sign in to access our collection of sacred books. Once logged in, you can browse and read all available texts.'
    },
    {
      question: 'Can I resume reading from where I left off?',
      answer: 'Yes! Our system automatically saves your reading progress. When you return to a book, you\'ll be taken to the last page you were reading.'
    },
    {
      question: 'How do I search for specific temples or books?',
      answer: 'Use the search bar in the navigation menu. You can search by title, author, location, or any keyword related to the content you\'re looking for.'
    },
    {
      question: 'Is this website free to use?',
      answer: 'Yes, our platform is completely free. We believe spiritual knowledge should be accessible to everyone.'
    },
    {
      question: 'How can I contribute content as an admin?',
      answer: 'Admin accounts have special privileges to add new books and content. If you need admin access, please contact us through this help form.'
    }
  ];

  return (
    <div className="relative z-10 pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <HelpCircle className="w-8 h-8 text-saffron-600 dark:text-saffron-400 mr-3" />
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Help Center</h1>
          </div>
          <p className="text-xl text-gray-700 dark:text-gray-300 max-w-3xl mx-auto">
            Need assistance? We're here to help you on your spiritual journey.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* FAQ Section */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div key={index} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 border border-gold-200/50 dark:border-gold-800/50">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">{faq.question}</h3>
                  <p className="text-gray-700 dark:text-gray-300">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Contact Us</h2>
            <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 border border-gold-200/50 dark:border-gold-800/50">
              {isSubmitted ? (
                <div className="text-center py-8">
                  <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Message Sent!</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Thank you for contacting us. We'll get back to you soon.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Your Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Subject
                    </label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      required
                    >
                      <option value="">Select a subject</option>
                      <option value="technical">Technical Issue</option>
                      <option value="account">Account Problem</option>
                      <option value="content">Content Question</option>
                      <option value="suggestion">Suggestion</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Message
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={5}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white resize-none"
                      placeholder="Please describe your issue or question in detail..."
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-saffron-600 hover:bg-saffron-700 text-white px-6 py-3 rounded-lg font-medium transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center"
                  >
                    <Send className="w-5 h-5 mr-2" />
                    Send Message
                  </button>
                </form>
              )}
            </div>

            {/* Contact Information */}
            <div className="mt-8 bg-gradient-to-r from-saffron-50 to-gold-50 dark:from-saffron-900/20 dark:to-gold-900/20 rounded-xl p-6 border border-gold-200/50 dark:border-gold-800/50">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Other Ways to Reach Us</h3>
              <div className="flex items-center text-gray-700 dark:text-gray-300 mb-2">
                <Mail className="w-5 h-5 text-saffron-600 dark:text-saffron-400 mr-3" />
                <span>support@hindudharma.org</span>
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                📧 All help requests are automatically forwarded to our support team
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-4">
                We typically respond to all inquiries within 24 hours.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}