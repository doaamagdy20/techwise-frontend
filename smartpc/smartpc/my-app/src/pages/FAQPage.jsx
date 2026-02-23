import React, { useState } from 'react';
import { HelpCircle, MessageSquare, Search } from 'lucide-react';

const FAQPage = ({ setCurrentPage }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      category: 'Getting Started',
      questions: [
        { q: 'How do I create an account?', a: 'Click the "Sign Up" button in the top right corner, fill in your details, and verify your email address. It only takes a minute!' },
        { q: 'Is TechWise free to use?', a: 'Yes! TechWise offers a free tier with access to basic features. We also have premium plans with advanced analytics and personalized recommendations.' },
        { q: 'What devices can I compare?', a: 'You can compare laptops, desktops, tablets, and smartphones from all major brands including HP, Dell, Apple, Lenovo, ASUS, and more.' }
      ]
    },
    {
      category: 'Features & Tools',
      questions: [
        { q: 'How accurate are your recommendations?', a: 'Our AI analyzes thousands of data points including specifications, reviews, benchmarks, and real-world performance to provide 95%+ accurate recommendations.' },
        { q: 'Can I save devices for later comparison?', a: 'Yes! You can save devices to your favorites list and compare them side-by-side whenever you\'re ready.' },
        { q: 'Do you provide price alerts?', a: 'Absolutely! Enable notifications in your settings to receive alerts when devices you\'re interested in drop in price.' }
      ]
    },
    {
      category: 'Privacy & Security',
      questions: [
        { q: 'How is my data protected?', a: 'We use industry-standard encryption (AES-256) for all data. Your information is never sold to third parties and is only used to improve your experience.' },
        { q: 'Can I delete my account?', a: 'Yes, you can delete your account anytime from your profile settings. All your data will be permanently removed within 30 days.' },
        { q: 'Do you track my browsing activity?', a: 'We only track anonymous usage data to improve our service. We never track personal browsing outside TechWise.' }
      ]
    },
    {
      category: 'Billing & Payments',
      questions: [
        { q: 'What payment methods do you accept?', a: 'We accept all major credit cards (Visa, Mastercard, Amex), PayPal, and Apple Pay.' },
        { q: 'Can I cancel my subscription anytime?', a: 'Yes! You can cancel your premium subscription at any time. You\'ll continue to have access until the end of your billing period.' },
        { q: 'Do you offer refunds?', a: 'We offer a 30-day money-back guarantee. If you\'re not satisfied, contact support for a full refund.' }
      ]
    },
    {
      category: 'Technical Support',
      questions: [
        { q: 'How do I contact support?', a: 'You can reach us through live chat, email (support@techwise.com), or by submitting a ticket through your dashboard.' },
        { q: 'What are your support hours?', a: 'Live chat is available 24/7. Email support operates Monday-Friday, 8 AM - 5 PM PST with a typical response time of 2-4 hours.' },
        { q: 'My comparison isn\'t loading. What should I do?', a: 'Try refreshing the page or clearing your browser cache. If the issue persists, contact our support team.' }
      ]
    }
  ];

  const filteredFaqs = faqs.map(category => ({
    ...category,
    questions: category.questions.filter(faq =>
      faq.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.a.toLowerCase().includes(searchQuery.toLowerCase())
    )
  })).filter(category => category.questions.length > 0);

  const toggleQuestion = (categoryIdx, questionIdx) => {
    const key = `${categoryIdx}-${questionIdx}`;
    setOpenIndex(openIndex === key ? null : key);
  };

  return (
    <div className="bg-light min-vh-100">
      {/* Hero */}
      <section className="bg-primary text-white text-center py-5">
        <div className="container">
          <HelpCircle size={64} className="mb-3 text-white-50" />
          <h1 className="display-4 fw-bold mb-2">Frequently Asked Questions</h1>
          <p className="lead mb-4">Find answers to common questions about TechWise</p>
          <div className="mx-auto" style={{maxWidth: '500px', position: 'relative'}}>
            <Search className="position-absolute top-50 start-0 translate-middle-y ms-3 text-muted" size={20} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for answers..."
              className="form-control ps-5 py-3"
            />
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="py-5">
        <div className="container">
          {filteredFaqs.length === 0 ? (
            <div className="alert alert-light text-center shadow-sm">
              No results found for "{searchQuery}". Try different keywords or{' '}
              <button
                className="btn btn-link p-0"
                onClick={() => setCurrentPage('contact')}
              >
                contact support
              </button>.
            </div>
          ) : (
            filteredFaqs.map((category, catIdx) => (
              <div key={catIdx} className="mb-4 card shadow-sm">
                <div className="card-body">
                  <h3 className="card-title border-bottom pb-2 mb-3">{category.category}</h3>
                  <div className="accordion" id={`accordion-${catIdx}`}>
                    {category.questions.map((faq, qIdx) => {
                      const isOpen = openIndex === `${catIdx}-${qIdx}`;
                      return (
                        <div key={qIdx} className="accordion-item">
                          <h2 className="accordion-header" id={`heading-${catIdx}-${qIdx}`}>
                            <button
                              className={`accordion-button ${!isOpen ? 'collapsed' : ''}`}
                              type="button"
                              onClick={() => toggleQuestion(catIdx, qIdx)}
                            >
                              {faq.q}
                            </button>
                          </h2>
                          <div
                            className={`accordion-collapse collapse ${isOpen ? 'show' : ''}`}
                          >
                            <div className="accordion-body">{faq.a}</div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      {/* Still Have Questions */}
      <section className="py-5 bg-white">
        <div className="container">
          <div className="bg-primary text-white text-center rounded-3 p-5">
            <MessageSquare size={64} className="mb-3 text-white-50" />
            <h2 className="fw-bold mb-3">Still have questions?</h2>
            <p className="mb-4">Our support team is here to help you</p>
            <div className="d-flex flex-column flex-sm-row justify-content-center gap-3">
              <button
                onClick={() => setCurrentPage('contact')}
                className="btn btn-light text-primary px-4"
              >
                Contact Support
              </button>
              <button
                onClick={() => setCurrentPage('chatbot')}
                className="btn btn-outline-light px-4"
              >
                Start Live Chat
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Topics */}
      <section className="py-5">
        <div className="container">
          <h2 className="text-center fw-bold mb-4">Popular Topics</h2>
          <div className="row g-3">
            {[
              { title: 'Account Setup', icon: '👤', count: '12 articles' },
              { title: 'Device Comparison', icon: '⚖️', count: '18 articles' },
              { title: 'Pricing & Plans', icon: '💳', count: '8 articles' },
              { title: 'Privacy & Security', icon: '🔒', count: '10 articles' },
              { title: 'AI Recommendations', icon: '🤖', count: '15 articles' },
              { title: 'Technical Issues', icon: '🔧', count: '20 articles' }
            ].map((topic, idx) => (
              <div key={idx} className="col-md-4">
                <div className="card text-center shadow-sm h-100">
                  <div className="card-body">
                    <div className="fs-1 mb-2">{topic.icon}</div>
                    <h5 className="fw-bold">{topic.title}</h5>
                    <p className="text-muted">{topic.count}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default FAQPage;
