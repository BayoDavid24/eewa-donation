import React, { useState } from 'react';
import { Heart, MapPin, Truck, Shield, ChevronRight } from 'lucide-react';

export default function DonationApp() {
  const [amount, setAmount] = useState('');
  const [customAmount, setCustomAmount] = useState('');
  const [frequency, setFrequency] = useState('once');
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: ''
  });
  
  const publicKey = import.meta.env.VITE_PAYSTACK_PUBLIC_KEY;


  const presetAmounts = [1000, 5000, 10000, 25000, 50000];

  const handleAmountSelect = (value) => {
    setAmount(value);
    setCustomAmount('');
  };

  const handleCustomAmount = (value) => {
    setCustomAmount(value);
    setAmount('custom');
  };

  const handleFormChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const getDonationAmount = () => {
    return amount === 'custom' ? customAmount : amount;
  };

  const handlePaystackSuccess = (reference) => {
    alert(`Thank you for your ${frequency === 'once' ? 'one-time' : 'monthly'} donation of ₦${parseInt(getDonationAmount()).toLocaleString()}! Payment successful. Reference: ${reference.reference}`);
    // Reset form
    setStep(1);
    setAmount('');
    setCustomAmount('');
    setFormData({ name: '', email: '', phone: '' });
  };

  const handlePaystackClose = () => {
    alert('Payment cancelled. Your donation was not processed.');
  };

  const initializePayment = () => {
    const amountInKobo = parseInt(getDonationAmount()) * 100; // Paystack uses kobo
    
    const handler = window.PaystackPop.setup({
      key: publicKey,
      email: formData.email,
      amount: amountInKobo,
      currency: 'NGN',
      ref: 'EEWA_' + Math.floor((Math.random() * 1000000000) + 1),
      metadata: {
        custom_fields: [
          {
            display_name: "Donor Name",
            variable_name: "donor_name",
            value: formData.name
          },
          {
            display_name: "Phone Number",
            variable_name: "phone_number",
            value: formData.phone || 'Not provided'
          },
          {
            display_name: "Donation Type",
            variable_name: "donation_type",
            value: frequency === 'once' ? 'One-time' : 'Monthly'
          },
          {
            display_name: "Project",
            variable_name: "project",
            value: "GeoGuardian Development"
          }
        ]
      },
      onClose: handlePaystackClose,
      callback: handlePaystackSuccess
    });
    
    handler.openIframe();
  };

  // Load Paystack inline script
  React.useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://js.paystack.co/v1/inline.js';
    script.async = true;
    document.body.appendChild(script);
    
    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Eewa Concept and Resource</h1>
              <p className="text-sm text-gray-600 mt-1">Innovating Fleet Management Solutions</p>
            </div>
            <Shield className="w-12 h-12 text-blue-600" />
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-4">Support GeoGuardian Development</h2>
              <p className="text-lg text-blue-100 mb-6">
                Help us revolutionize procurement vehicle monitoring with real-time location tracking technology. Your donation powers innovation in fleet management and logistics security.
              </p>
              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <MapPin className="w-5 h-5" />
                  <span>Real-time Tracking</span>
                </div>
                <div className="flex items-center gap-2">
                  <Truck className="w-5 h-5" />
                  <span>Fleet Monitoring</span>
                </div>
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <h3 className="text-2xl font-semibold mb-4">GeoGuardian Impact</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-green-400 rounded-full mt-2"></div>
                  <span>Enhanced vehicle security and theft prevention</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-green-400 rounded-full mt-2"></div>
                  <span>Optimized route planning and fuel efficiency</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-green-400 rounded-full mt-2"></div>
                  <span>Improved procurement transparency and accountability</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Donation Form */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            {/* Progress Steps */}
            <div className="bg-gray-50 px-8 py-6 border-b">
              <div className="flex items-center justify-center gap-4">
                <div className={`flex items-center gap-2 ${step >= 1 ? 'text-blue-600' : 'text-gray-400'}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 1 ? 'bg-blue-600 text-white' : 'bg-gray-300'}`}>
                    1
                  </div>
                  <span className="font-medium">Amount</span>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
                <div className={`flex items-center gap-2 ${step >= 2 ? 'text-blue-600' : 'text-gray-400'}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 2 ? 'bg-blue-600 text-white' : 'bg-gray-300'}`}>
                    2
                  </div>
                  <span className="font-medium">Details</span>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
                <div className={`flex items-center gap-2 ${step >= 3 ? 'text-blue-600' : 'text-gray-400'}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 3 ? 'bg-blue-600 text-white' : 'bg-gray-300'}`}>
                    3
                  </div>
                  <span className="font-medium">Payment</span>
                </div>
              </div>
            </div>

            <div className="p-8">
              {step === 1 && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">Choose Your Donation Amount</h3>
                    <p className="text-gray-600">Every contribution helps advance GeoGuardian technology</p>
                  </div>

                  {/* Frequency Toggle */}
                  <div className="flex gap-4">
                    <button
                      type="button"
                      onClick={() => setFrequency('once')}
                      className={`flex-1 py-3 px-6 rounded-lg font-medium transition-all ${
                        frequency === 'once'
                          ? 'bg-blue-600 text-white shadow-md'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      One-time
                    </button>
                    <button
                      type="button"
                      onClick={() => setFrequency('monthly')}
                      className={`flex-1 py-3 px-6 rounded-lg font-medium transition-all ${
                        frequency === 'monthly'
                          ? 'bg-blue-600 text-white shadow-md'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      Monthly
                    </button>
                  </div>

                  {/* Preset Amounts */}
                  <div className="grid grid-cols-3 gap-4">
                    {presetAmounts.map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => handleAmountSelect(preset)}
                        className={`py-4 px-6 rounded-lg font-semibold transition-all ${
                          amount === preset
                            ? 'bg-blue-600 text-white shadow-lg scale-105'
                            : 'bg-gray-50 text-gray-900 hover:bg-gray-100 border-2 border-gray-200'
                        }`}
                      >
                        ₦{(preset / 1000).toFixed(0)}k
                      </button>
                    ))}
                  </div>

                  {/* Custom Amount */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Or enter custom amount
                    </label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium">₦</span>
                      <input
                        type="number"
                        value={customAmount}
                        onChange={(e) => handleCustomAmount(e.target.value)}
                        placeholder="Enter amount"
                        className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    disabled={!getDonationAmount()}
                    className="w-full bg-blue-600 text-white py-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
                  >
                    Continue
                  </button>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">Your Information</h3>
                    <p className="text-gray-600">We'll send you a receipt and updates on GeoGuardian</p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleFormChange}
                      required
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none"
                      placeholder="John Doe"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleFormChange}
                      required
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none"
                      placeholder="john@example.com"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number (Optional)
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleFormChange}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none"
                      placeholder="+234 800 000 0000"
                    />
                  </div>

                  <div className="flex gap-4">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="flex-1 bg-gray-100 text-gray-700 py-4 rounded-lg font-semibold hover:bg-gray-200 transition-colors"
                    >
                      Back
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      disabled={!formData.name || !formData.email}
                      className="flex-1 bg-blue-600 text-white py-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
                    >
                      Continue to Payment
                    </button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">Confirm Your Donation</h3>
                    <p className="text-gray-600">Review your contribution details</p>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-6 space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Amount:</span>
                      <span className="text-2xl font-bold text-gray-900">
                        ₦{parseInt(getDonationAmount()).toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Frequency:</span>
                      <span className="font-semibold text-gray-900">
                        {frequency === 'once' ? 'One-time' : 'Monthly'}
                      </span>
                    </div>
                    <div className="border-t pt-3 mt-3">
                      <div className="text-sm text-gray-600">
                        <p><strong>Name:</strong> {formData.name}</p>
                        <p><strong>Email:</strong> {formData.email}</p>
                        {formData.phone && <p><strong>Phone:</strong> {formData.phone}</p>}
                      </div>
                    </div>
                  </div>

                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-start gap-3">
                    <Heart className="w-5 h-5 text-blue-600 mt-0.5" />
                    <p className="text-sm text-blue-900">
                      Your donation will directly support the development and deployment of GeoGuardian technology, helping to secure and optimize vehicle fleet management across Nigeria.
                    </p>
                  </div>

                  <div className="flex gap-4">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="flex-1 bg-gray-100 text-gray-700 py-4 rounded-lg font-semibold hover:bg-gray-200 transition-colors"
                    >
                      Back
                    </button>
                    <button
                      type="button"
                      onClick={initializePayment}
                      className="flex-1 bg-green-600 text-white py-4 rounded-lg font-semibold hover:bg-green-700 transition-colors shadow-lg"
                    >
                      Pay with Paystack
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="text-gray-400">
            © 2026 Eewa Concept and Resource. All rights reserved.
          </p>
          <p className="text-sm text-gray-500 mt-2">
            GeoGuardian - Real-time Vehicle Monitoring Solutions
          </p>
        </div>
      </footer>
    </div>
  );
}