import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Accordion } from '@/components/Accordion'

export function PublicHome() {
  const navigate = useNavigate()
  const [showMoreQuestions, setShowMoreQuestions] = useState(false)

  const primaryQuestions = [
    {
      question: 'How do I book a lab test appointment?',
      answer: 'Booking is simple! Click "Get Started Free" to create your account, then navigate to "Book Appointment" from your dashboard. Select your preferred test category, choose a date and time that works for you, and submit your request. You\'ll receive confirmation once your appointment is scheduled.'
    },
    {
      question: 'What types of tests are available?',
      answer: 'We offer a wide range of laboratory tests including Blood Tests (CBC, Lipid Profile, Blood Glucose), Imaging & Radiology (X-rays, MRI, CT scans), Liver Function Tests, Cardiac Tests (ECG, stress tests), and Hormone Tests. Browse our categories to see all available options.'
    },
    {
      question: 'Do I need to fast before my appointment?',
      answer: 'Fasting requirements depend on the type of test. For most blood tests, you should fast for 8-12 hours before your appointment unless instructed otherwise. Our system will notify you of any special preparation requirements when you book your appointment.'
    },
    {
      question: 'How long does it take to get test results?',
      answer: 'Results typically become available within 24-48 hours for most routine tests. You can access your results directly from your dashboard once they\'re ready. For specialized tests, results may take longer. You\'ll be notified when your results are available.'
    }
  ]

  const additionalQuestions = [
    {
      question: 'Can I reschedule or cancel my appointment?',
      answer: 'Yes! You can reschedule or cancel your appointment through your dashboard. We recommend making changes at least 24 hours in advance. Simply go to "My Appointments" and select the appointment you want to modify.'
    },
    {
      question: 'What should I bring to my appointment?',
      answer: 'Please bring a valid government-issued ID, your insurance card (if applicable), and any referral forms from your doctor. Arrive 15 minutes early to complete any necessary paperwork. For certain tests, you may need to bring specific forms or previous test results.'
    },
    {
      question: 'Is my medical information secure?',
      answer: 'Absolutely! We use industry-leading encryption and security measures to protect your personal and medical information. All data is stored securely and complies with healthcare privacy regulations. Your information is never shared with third parties without your consent.'
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards, debit cards, and most insurance plans. Payment is typically processed at the time of service. You can also check with your insurance provider to see if our services are covered under your plan.'
    },
    {
      question: 'Can I view my appointment history?',
      answer: 'Yes! All your past and upcoming appointments are stored in your account. Simply navigate to "My Appointments" from your dashboard to view your complete history, test results, and appointment details at any time.'
    },
    {
      question: 'Do you offer same-day appointments?',
      answer: 'Same-day appointments may be available depending on test type and laboratory capacity. Check our booking system for real-time availability. For urgent tests, we recommend calling our support team to check same-day options.'
    },
    {
      question: 'What if I have questions about my test results?',
      answer: 'Our medical professionals are available to help you understand your test results. You can contact our support team through your dashboard, and we\'ll connect you with qualified healthcare professionals who can explain your results and answer any questions you may have.'
    },
    {
      question: 'Are walk-in appointments accepted?',
      answer: 'While we prefer scheduled appointments to ensure timely service, we do accommodate walk-ins when possible. However, scheduled appointments take priority, so we recommend booking in advance to guarantee your preferred time slot and avoid wait times.'
    }
  ]

  const allQuestions = showMoreQuestions 
    ? [...primaryQuestions, ...additionalQuestions]
    : primaryQuestions

  return (
    <div className="fade-in" style={{ minHeight: '80vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      {/* Hero Section */}
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <div style={{ marginBottom: '1.5rem' }}>
          <span style={{ fontSize: '4rem', marginBottom: '1rem', display: 'block' }}>🔬</span>
        </div>
        <h1 className="heading-1">Lab Test Appointment System</h1>
        <p className="text-large" style={{ maxWidth: '600px', margin: '0 auto 2.5rem', fontSize: '1.15rem' }}>
          Professional laboratory management platform. Book appointments, manage your tests, and track results all in one place.
        </p>
        
        <div className="row" style={{ justifyContent: 'center', gap: '1rem', marginTop: '2rem' }}>
          <button 
            className="button" 
            onClick={() => navigate('/register')}
            style={{ padding: '1rem 2rem', fontSize: '1rem' }}
          >
            Get Started Free
          </button>
          <button 
            className="button button-secondary" 
            onClick={() => navigate('/login')}
            style={{ padding: '1rem 2rem', fontSize: '1rem' }}
          >
            Sign In
          </button>
        </div>
      </div>

      {/* Features Section */}
      <div style={{ marginTop: '4rem' }}>
        <h2 className="heading-2" style={{ textAlign: 'center', marginBottom: '3rem' }}>
          Why Choose Our Platform
        </h2>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
          gap: '2rem',
          marginBottom: '3rem'
        }}>
          <div className="feature-card">
            <div className="feature-icon">📅</div>
            <h3 className="heading-3" style={{ fontSize: '1.25rem' }}>Easy Scheduling</h3>
            <p className="muted" style={{ marginTop: '0.5rem' }}>
              Book your lab tests in seconds with our intuitive appointment system. Choose your preferred date and time.
            </p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">🔒</div>
            <h3 className="heading-3" style={{ fontSize: '1.25rem' }}>Secure & Private</h3>
            <p className="muted" style={{ marginTop: '0.5rem' }}>
              Your medical information is protected with industry-leading security and privacy measures.
            </p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <h3 className="heading-3" style={{ fontSize: '1.25rem' }}>Track Results</h3>
            <p className="muted" style={{ marginTop: '0.5rem' }}>
              Access your test results and appointment history anytime, anywhere from your dashboard.
            </p>
          </div>
        </div>
      </div>

      {/* Interactive FAQ Section */}
      <div style={{ marginTop: '4rem' }}>
        <h2 className="heading-2" style={{ textAlign: 'center', marginBottom: '1rem' }}>
          Frequently Asked Questions
        </h2>
        <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginBottom: '2.5rem', fontSize: '1rem' }}>
          Have questions? We have answers. Click on any question below to learn more.
        </p>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <Accordion items={allQuestions} />
        </div>
        <div style={{ textAlign: 'center', marginTop: '2rem' }}>
          <button
            className="button button-secondary"
            onClick={() => setShowMoreQuestions(!showMoreQuestions)}
            style={{ padding: '0.75rem 1.5rem' }}
          >
            {showMoreQuestions ? 'Show Less Questions' : 'Show More Questions'}
          </button>
        </div>
      </div>

      {/* Services Section */}
      <div style={{ marginTop: '4rem', padding: '2rem', background: 'rgba(37, 99, 235, 0.05)', borderRadius: '20px', border: '1px solid var(--border)' }}>
        <h2 className="heading-2" style={{ textAlign: 'center', marginBottom: '2rem' }}>
          Available Services
        </h2>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
          gap: '1.5rem'
        }}>
          <div style={{ textAlign: 'center', padding: '1.5rem' }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>🩸</div>
            <h4 style={{ marginBottom: '0.5rem', color: 'var(--text-primary)' }}>Blood Tests</h4>
            <p className="muted" style={{ fontSize: '0.9rem' }}>Complete Blood Count, Lipid Profile, and more</p>
          </div>
          <div style={{ textAlign: 'center', padding: '1.5rem' }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>💉</div>
            <h4 style={{ marginBottom: '0.5rem', color: 'var(--text-primary)' }}>Lab Analysis</h4>
            <p className="muted" style={{ fontSize: '0.9rem' }}>Comprehensive laboratory analysis services</p>
          </div>
          <div style={{ textAlign: 'center', padding: '1.5rem' }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>🧪</div>
            <h4 style={{ marginBottom: '0.5rem', color: 'var(--text-primary)' }}>Specialized Tests</h4>
            <p className="muted" style={{ fontSize: '0.9rem' }}>Advanced diagnostic testing available</p>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div style={{ 
        marginTop: '4rem', 
        textAlign: 'center', 
        padding: '3rem 2rem',
        background: 'var(--gradient-primary)',
        borderRadius: '20px',
        boxShadow: 'var(--shadow-xl)'
      }}>
        <h2 className="heading-2" style={{ color: 'white', marginBottom: '1rem' }}>
          Ready to Get Started?
        </h2>
        <p style={{ color: 'rgba(255, 255, 255, 0.9)', marginBottom: '2rem', fontSize: '1.1rem' }}>
          Join thousands of satisfied clients managing their health with our platform
        </p>
        <button 
          className="button" 
          onClick={() => navigate('/register')}
          style={{ 
            padding: '1rem 2.5rem', 
            fontSize: '1.1rem',
            background: 'white',
            color: 'var(--primary)'
          }}
        >
          Create Your Account
        </button>
      </div>
    </div>
  )
}
