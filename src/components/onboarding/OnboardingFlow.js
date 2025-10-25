// components/Onboarding/OnboardingFlow.js
import React, { useState } from 'react';
import OnboardingHeader from './OnboardingHeader';
import OnboardingFooter from './OnboardingFooter';
import './OnboardingFlow.css';

function OnboardingFlow() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    role: '',
    name: '',
    helpNeeded: [],
    customHelp: '',
    email: '',
    phone: '',
    address: '',
    country: 'India-IN',
    street: '',
    flat: '',
    city: '',
    state: '',
    pincode: ''
  });

  const totalSteps = 5;

  // Handle next step
  const handleNext = () => {
    if (currentStep < 6) {
      setCurrentStep(currentStep + 1);
    }
  };

  // Handle previous step
  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  // Handle form data changes
  const handleChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  // Handle multiple selection for help needed
  const toggleHelpOption = (option) => {
    const helpNeeded = [...formData.helpNeeded];
    const index = helpNeeded.indexOf(option);
    
    if (index > -1) {
      helpNeeded.splice(index, 1);
    } else {
      helpNeeded.push(option);
    }
    
    setFormData({ ...formData, helpNeeded });
  };

  // Render progress indicator
  const renderProgressIndicator = () => {
    if (currentStep === 6) return null; // No progress on success page
    
    return (
      <div className="progress-section">
        <p className="step-label">Step {currentStep} of {totalSteps}</p>
        <div className="progress-indicators">
          {[1, 2, 3, 4, 5].map((step, index) => (
            <React.Fragment key={step}>
              <div className={`progress-circle ${currentStep >= step ? 'active' : ''}`}>
                {currentStep > step ? (
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M13.3 4.3L6 11.6L2.7 8.3" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                ) : (
                  <span>{step}</span>
                )}
              </div>
              {index < 4 && <div className={`progress-line ${currentStep > step ? 'active' : ''}`}></div>}
            </React.Fragment>
          ))}
        </div>
      </div>
    );
  };

  // STEP 1: Role Selection
  const renderStep1 = () => (
    <div className="step-content">
      <div className="step-header">
        <h2 className="step-title">Welcome to Timeback</h2>
        <p className="step-description">
          Everyone has something to share. Choose the path that's right for you today—you can always switch later
        </p>
      </div>

      <div className="role-cards">
        <div 
          className={`role-card ${formData.role === 'user' ? 'selected' : ''}`}
          onClick={() => handleChange('role', 'user')}
        >
          <div className="role-radio">
            <div className={`radio-circle ${formData.role === 'user' ? 'checked' : ''}`}></div>
          </div>
          <div className="role-icon user-icon">
            <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
              <path d="M28 28C32.4183 28 36 24.4183 36 20C36 15.5817 32.4183 12 28 12C23.5817 12 20 15.5817 20 20C20 24.4183 23.5817 28 28 28Z" fill="#1F7A5E"/>
              <path d="M40 44C40 37.3726 34.6274 32 28 32C21.3726 32 16 37.3726 16 44" stroke="#1F7A5E" strokeWidth="3" strokeLinecap="round"/>
            </svg>
          </div>
          <div className="role-info">
            <h3 className="role-card-title">Continue as a User</h3>
            <p className="role-card-description">I'd like to find support and connect with caring people</p>
          </div>
        </div>

        <div 
          className={`role-card ${formData.role === 'volunteer' ? 'selected' : ''}`}
          onClick={() => handleChange('role', 'volunteer')}
        >
          <div className="role-radio">
            <div className={`radio-circle ${formData.role === 'volunteer' ? 'checked' : ''}`}></div>
          </div>
          <div className="role-icon volunteer-icon">
            <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
              <path d="M28 36L20 44H36L28 36Z" fill="#1F467A"/>
              <path d="M28 12V36M28 36L20 28M28 36L36 28" stroke="#1F467A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div className="role-info">
            <h3 className="role-card-title">Continue as a Volunteer</h3>
            <p className="role-card-description">I'd like to find support and connect with caring people</p>
          </div>
        </div>
      </div>
    </div>
  );

  // STEP 2: Enter Name
  const renderStep2 = () => (
    <div className="step-content step-centered">
      <div className="step-header">
        <h2 className="step-title">We're here to help, let's get started.</h2>
        <p className="step-description">
          At your pace, with care, we'll help you get the support you need while keeping everything safe and personal.
        </p>
      </div>

      <div className="form-group">
        <label htmlFor="name" className="form-label">Enter your Name</label>
        <input
          type="text"
          id="name"
          className="form-input"
          placeholder="E.g., Mary, Mr. Roy, Grandma Lucy"
          value={formData.name}
          onChange={(e) => handleChange('name', e.target.value)}
        />
      </div>

      <p className="privacy-note">
        PS: <em>Your privacy matters. We securely store your data and never share it with anyone you haven't approved.</em>
      </p>
    </div>
  );

  // STEP 3: What Help Needed
  const renderStep3 = () => {
    const helpOptions = [
      'Running Errands',
      'Household Chores',
      'Friendly Conversation',
      'Gardening',
      'Technology Help',
      'Reading aloud',
      'Sharing a Meal',
      'Getting to Places',
      'Health Appointments (Companion)'
    ];

    return (
      <div className="step-content step-wide">
        <div className="step-header">
          <h2 className="step-title">Hi {formData.name || 'there'}, what do you need help with today?</h2>
          <p className="step-description">
            Choose one or more common support options below or describe your situation in your own words — we're here to listen and help.
          </p>
        </div>

        <div className="help-options">
          {helpOptions.map((option) => (
            <button
              key={option}
              className={`help-pill ${formData.helpNeeded.includes(option) ? 'selected' : ''}`}
              onClick={() => toggleHelpOption(option)}
            >
              {option}
            </button>
          ))}
        </div>

        <div className="form-group">
          <label className="form-label">
            If your need wasn't listed above, feel free to tell us here. (optional)
          </label>
          <textarea
            className="form-textarea"
            placeholder="I need someone to help me fix my phone and maybe come by for lunch on Sundays."
            rows="4"
            value={formData.customHelp}
            onChange={(e) => handleChange('customHelp', e.target.value)}
          />
        </div>

        <div className="helpful-tips">
          <button className="tips-toggle">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <circle cx="10" cy="10" r="9" stroke="#1F467A" strokeWidth="1.5"/>
              <path d="M10 7V13M10 7H10.01" stroke="#1F467A" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            <span>Helpful tips for describing your need:</span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M4 6L8 10L12 6" stroke="#1F467A" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>
        </div>
      </div>
    );
  };

  // STEP 4: Contact Information
  const renderStep4 = () => (
    <div className="step-content step-centered">
      <div className="step-header">
        <h2 className="step-title">Almost done, {formData.name}! Just need some details to get started</h2>
        <p className="step-description">
          A few details will connect you to the right volunteer quickly and securely. Your information is safe and used only for assistance.
        </p>
      </div>

      <div className="form-group">
        <label htmlFor="email" className="form-label">Enter your email address</label>
        <input
          type="email"
          id="email"
          className="form-input"
          placeholder="e.g., mary.smith@example.com"
          value={formData.email}
          onChange={(e) => handleChange('email', e.target.value)}
        />
        <p className="field-note">PS: <em>This will also be your login email for future visits.</em></p>
      </div>

      <div className="form-group">
        <label htmlFor="phone" className="form-label">Enter your phone number</label>
        <input
          type="tel"
          id="phone"
          className="form-input"
          placeholder="e.g., +91 98765 43210"
          value={formData.phone}
          onChange={(e) => handleChange('phone', e.target.value)}
        />
        <p className="field-note">PS: <em>So our volunteer can reach you easily if needed.</em></p>
      </div>
    </div>
  );

  // STEP 5: Location
  const renderStep5 = () => (
    <div className="step-content step-centered">
      <div className="step-header">
        <h2 className="step-title">To connect you with nearby support, we'll need your location.</h2>
        <p className="step-description">
          We connect you with nearby volunteers for errands, companionship, or household help, while keeping your information private.
        </p>
      </div>

      <div className="location-form">
        <div className="form-group">
          <label htmlFor="country" className="form-label">Country/Region</label>
          <select
            id="country"
            className="form-select"
            value={formData.country}
            onChange={(e) => handleChange('country', e.target.value)}
          >
            <option value="India-IN">India-IN</option>
            <option value="USA-US">USA-US</option>
            <option value="UK-GB">UK-GB</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="street" className="form-label">Street address</label>
          <input
            type="text"
            id="street"
            className="form-input"
            placeholder="e.g. Kochi"
            value={formData.street}
            onChange={(e) => handleChange('street', e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="flat" className="form-label">Flat, house, etc. (if applicable)</label>
          <input
            type="text"
            id="flat"
            className="form-input"
            placeholder="e.g. Kochi"
            value={formData.flat}
            onChange={(e) => handleChange('flat', e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="city" className="form-label">City/town</label>
          <input
            type="text"
            id="city"
            className="form-input"
            placeholder="e.g. Kochi"
            value={formData.city}
            onChange={(e) => handleChange('city', e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="state" className="form-label">State</label>
          <select
            id="state"
            className="form-select"
            value={formData.state}
            onChange={(e) => handleChange('state', e.target.value)}
          >
            <option value="">Select state</option>
            <option value="Kerala">Kerala</option>
            <option value="Maharashtra">Maharashtra</option>
            <option value="Karnataka">Karnataka</option>
            <option value="Tamil Nadu">Tamil Nadu</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="pincode" className="form-label">PIN code</label>
          <input
            type="text"
            id="pincode"
            className="form-input"
            placeholder="e.g. 682030"
            value={formData.pincode}
            onChange={(e) => handleChange('pincode', e.target.value)}
          />
        </div>
      </div>
    </div>
  );

  // SUCCESS PAGE
  const renderSuccess = () => (
    <div className="success-page">
      <div className="success-icon">
        <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
          <path d="M40 50L50 60L45 55L40 50Z" fill="#102720"/>
          <path d="M70 50L80 60L75 55L70 50Z" fill="#102720"/>
          <path d="M45 55L50 65L60 70L70 65L75 55" stroke="#102720" strokeWidth="3" strokeLinecap="round"/>
          <circle cx="60" cy="60" r="35" stroke="#102720" strokeWidth="2" strokeDasharray="4 4"/>
        </svg>
      </div>
      <h2 className="success-title">Thank you for sharing the details, You're all set</h2>
      <p className="success-description">
        We've got everything we need. Now let's guide you toward the right solution.
      </p>
      <button className="success-button">Continue</button>
    </div>
  );

  // Render current step
  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1:
        return renderStep1();
      case 2:
        return renderStep2();
      case 3:
        return renderStep3();
      case 4:
        return renderStep4();
      case 5:
        return renderStep5();
      case 6:
        return renderSuccess();
      default:
        return renderStep1();
    }
  };

  return (
    <div className="onboarding-container">
      <OnboardingHeader />
      
      <main className="onboarding-main">
        {renderProgressIndicator()}
        {renderCurrentStep()}
      </main>

      {currentStep < 6 && (
        <OnboardingFooter 
          onBack={handleBack}
          onNext={handleNext}
          showBack={currentStep > 1}
        />
      )}
    </div>
  );
}

export default OnboardingFlow;