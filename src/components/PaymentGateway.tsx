import React, { useState, useEffect } from 'react';
import { X, CreditCard, Calendar, Lock, User, MapPin, Check, ArrowLeft } from 'lucide-react';

interface Plan {
  name: string;
  price: number;
  period: string;
  features: string[];
}

interface PaymentGatewayProps {
  selectedPlan: Plan | null;
  isOpen: boolean;
  onClose: () => void;
}

export const PaymentGateway: React.FC<PaymentGatewayProps> = ({ selectedPlan, isOpen, onClose }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [formData, setFormData] = useState({
    // Payment Info
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardName: '',
    // Billing Info
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    // Agreement
    terms: false,
    newsletter: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    
    let formattedValue = value;
    
    // Format card number with spaces
    if (name === 'cardNumber') {
      formattedValue = value.replace(/\s/g, '').replace(/(.{4})/g, '$1 ').trim();
      if (formattedValue.length > 19) return; // Limit to 16 digits + 3 spaces
    }
    
    // Format expiry date
    if (name === 'expiryDate') {
      formattedValue = value.replace(/\D/g, '').replace(/(\d{2})(\d)/, '$1/$2');
      if (formattedValue.length > 5) return;
    }
    
    // Format CVV
    if (name === 'cvv') {
      formattedValue = value.replace(/\D/g, '');
      if (formattedValue.length > 3) return;
    }

    // Format phone number
    if (name === 'phone') {
      formattedValue = value.replace(/\D/g, '');
      if (formattedValue.length > 10) return;
    }

    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : formattedValue,
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const validateStep1 = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.cardNumber.replace(/\s/g, '')) {
      newErrors.cardNumber = 'Card number is required';
    } else if (formData.cardNumber.replace(/\s/g, '').length !== 16) {
      newErrors.cardNumber = 'Card number must be 16 digits';
    }

    if (!formData.expiryDate) {
      newErrors.expiryDate = 'Expiry date is required';
    } else if (!/^\d{2}\/\d{2}$/.test(formData.expiryDate)) {
      newErrors.expiryDate = 'Invalid expiry date format';
    }

    if (!formData.cvv) {
      newErrors.cvv = 'CVV is required';
    } else if (formData.cvv.length !== 3) {
      newErrors.cvv = 'CVV must be 3 digits';
    }

    if (!formData.cardName.trim()) {
      newErrors.cardName = 'Cardholder name is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!formData.phone) {
      newErrors.phone = 'Phone number is required';
    } else if (formData.phone.length !== 10) {
      newErrors.phone = 'Phone number must be 10 digits';
    }

    if (!formData.address.trim()) {
      newErrors.address = 'Address is required';
    }

    if (!formData.city.trim()) {
      newErrors.city = 'City is required';
    }

    if (!formData.postalCode.trim()) {
      newErrors.postalCode = 'Postal code is required';
    }

    if (!formData.terms) {
      newErrors.terms = 'You must accept the terms and conditions';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (currentStep === 1 && validateStep1()) {
      setCurrentStep(2);
    } else if (currentStep === 2 && validateStep2()) {
      setCurrentStep(3);
    }
  };

  const handlePayment = async () => {
    setIsProcessing(true);
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    setIsProcessing(false);
    setPaymentSuccess(true);
    
    // Auto close after success
    setTimeout(() => {
      setPaymentSuccess(false);
      setCurrentStep(1);
      setFormData({
        cardNumber: '',
        expiryDate: '',
        cvv: '',
        cardName: '',
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        postalCode: '',
        terms: false,
        newsletter: false,
      });
      onClose();
    }, 3000);
  };

  const handleClose = () => {
    if (!isProcessing) {
      setCurrentStep(1);
      setPaymentSuccess(false);
      setErrors({});
      onClose();
    }
  };

  if (!isOpen || !selectedPlan) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-gray-900/95 backdrop-blur-md border border-gray-700 rounded-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-700">
          <div className="flex items-center space-x-4">
            {currentStep > 1 && !paymentSuccess && !isProcessing && (
              <button
                onClick={() => setCurrentStep(currentStep - 1)}
                className="p-2 text-gray-400 hover:text-white transition-colors duration-200"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
            )}
            <h2 className="text-2xl text-white">
              {paymentSuccess ? 'Payment Successful!' : `Complete Your ${selectedPlan.name} Membership`}
            </h2>
          </div>
          
          <button
            onClick={handleClose}
            disabled={isProcessing}
            className="p-2 text-gray-400 hover:text-white transition-colors duration-200 disabled:opacity-50"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Progress Bar */}
        {!paymentSuccess && (
          <div className="px-6 py-4 border-b border-gray-700">
            <div className="flex items-center space-x-4">
              {[1, 2, 3].map((step) => (
                <React.Fragment key={step}>
                  <div className={`flex items-center justify-center w-8 h-8 rounded-full border-2 transition-colors duration-300 ${
                    currentStep >= step ? 'bg-red-600 border-red-600 text-white' : 'border-gray-600 text-gray-400'
                  }`}>
                    {step}
                  </div>
                  {step < 3 && (
                    <div className={`flex-1 h-0.5 transition-colors duration-300 ${
                      currentStep > step ? 'bg-red-600' : 'bg-gray-600'
                    }`} />
                  )}
                </React.Fragment>
              ))}
            </div>
            <div className="flex justify-between mt-2 text-sm text-gray-400">
              <span>Payment Details</span>
              <span>Billing Information</span>
              <span>Confirmation</span>
            </div>
          </div>
        )}

        <div className="overflow-y-auto max-h-[calc(90vh-140px)]">
          {paymentSuccess ? (
            // Success Screen
            <div className="p-8 text-center">
              <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <Check className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl text-white mb-4">Welcome to Ceylon Fitness!</h3>
              <p className="text-gray-300 mb-6">
                Your {selectedPlan.name} membership has been activated successfully. You'll receive a confirmation email shortly.
              </p>
              <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-4 max-w-sm mx-auto">
                <p className="text-sm text-gray-400 mb-2">Amount Charged</p>
                <p className="text-2xl text-red-600">Rs. {selectedPlan.price.toLocaleString()}</p>
                <p className="text-sm text-gray-400">per {selectedPlan.period}</p>
              </div>
            </div>
          ) : (
            <div className="grid lg:grid-cols-3 gap-8 p-6">
              {/* Plan Summary - Always visible */}
              <div className="lg:col-span-1">
                <div className="bg-black/40 backdrop-blur-sm border border-gray-700 rounded-xl p-6 sticky top-6">
                  <h3 className="text-xl text-white mb-4">Order Summary</h3>
                  
                  <div className="space-y-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="text-lg text-white">{selectedPlan.name} Plan</h4>
                        <p className="text-sm text-gray-400">Monthly subscription</p>
                      </div>
                      <div className="text-right">
                        <p className="text-lg text-white">Rs. {selectedPlan.price.toLocaleString()}</p>
                        <p className="text-sm text-gray-400">per month</p>
                      </div>
                    </div>
                    
                    <div className="border-t border-gray-700 pt-4">
                      <div className="flex justify-between items-center">
                        <span className="text-lg text-white">Total</span>
                        <span className="text-xl text-red-600">Rs. {selectedPlan.price.toLocaleString()}</span>
                      </div>
                      <p className="text-sm text-gray-400 mt-1">Billed monthly</p>
                    </div>
                  </div>

                  <div className="mt-6 pt-6 border-t border-gray-700">
                    <h4 className="text-sm text-white mb-3">Included Features:</h4>
                    <ul className="space-y-2">
                      {selectedPlan.features.map((feature, index) => (
                        <li key={index} className="flex items-center text-sm text-gray-300">
                          <Check className="w-4 h-4 text-red-600 mr-2 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Form Content */}
              <div className="lg:col-span-2">
                {currentStep === 1 && (
                  <div className="space-y-6">
                    <h3 className="text-xl text-white mb-6">Payment Information</h3>
                    
                    <div className="grid grid-cols-1 gap-6">
                      <div>
                        <label className="block text-sm text-gray-300 mb-2">
                          <CreditCard className="w-4 h-4 inline mr-2" />
                          Card Number
                        </label>
                        <input
                          type="text"
                          name="cardNumber"
                          value={formData.cardNumber}
                          onChange={handleInputChange}
                          className={`w-full bg-gray-800/50 border ${
                            errors.cardNumber ? 'border-red-500' : 'border-gray-600'
                          } rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-red-600 transition-colors duration-300`}
                          placeholder="1234 5678 9012 3456"
                        />
                        {errors.cardNumber && (
                          <p className="text-red-500 text-sm mt-1">{errors.cardNumber}</p>
                        )}
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm text-gray-300 mb-2">
                            <Calendar className="w-4 h-4 inline mr-2" />
                            Expiry Date
                          </label>
                          <input
                            type="text"
                            name="expiryDate"
                            value={formData.expiryDate}
                            onChange={handleInputChange}
                            className={`w-full bg-gray-800/50 border ${
                              errors.expiryDate ? 'border-red-500' : 'border-gray-600'
                            } rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-red-600 transition-colors duration-300`}
                            placeholder="MM/YY"
                          />
                          {errors.expiryDate && (
                            <p className="text-red-500 text-sm mt-1">{errors.expiryDate}</p>
                          )}
                        </div>

                        <div>
                          <label className="block text-sm text-gray-300 mb-2">
                            <Lock className="w-4 h-4 inline mr-2" />
                            CVV
                          </label>
                          <input
                            type="text"
                            name="cvv"
                            value={formData.cvv}
                            onChange={handleInputChange}
                            className={`w-full bg-gray-800/50 border ${
                              errors.cvv ? 'border-red-500' : 'border-gray-600'
                            } rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-red-600 transition-colors duration-300`}
                            placeholder="123"
                          />
                          {errors.cvv && (
                            <p className="text-red-500 text-sm mt-1">{errors.cvv}</p>
                          )}
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm text-gray-300 mb-2">
                          <User className="w-4 h-4 inline mr-2" />
                          Cardholder Name
                        </label>
                        <input
                          type="text"
                          name="cardName"
                          value={formData.cardName}
                          onChange={handleInputChange}
                          className={`w-full bg-gray-800/50 border ${
                            errors.cardName ? 'border-red-500' : 'border-gray-600'
                          } rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-red-600 transition-colors duration-300`}
                          placeholder="John Doe"
                        />
                        {errors.cardName && (
                          <p className="text-red-500 text-sm mt-1">{errors.cardName}</p>
                        )}
                      </div>
                    </div>

                    <button
                      onClick={handleNext}
                      className="w-full bg-red-600 hover:bg-red-700 text-white py-4 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-red-600/30"
                    >
                      Continue to Billing
                    </button>
                  </div>
                )}

                {currentStep === 2 && (
                  <div className="space-y-6">
                    <h3 className="text-xl text-white mb-6">Billing Information</h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm text-gray-300 mb-2">First Name</label>
                        <input
                          type="text"
                          name="firstName"
                          value={formData.firstName}
                          onChange={handleInputChange}
                          className={`w-full bg-gray-800/50 border ${
                            errors.firstName ? 'border-red-500' : 'border-gray-600'
                          } rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-red-600 transition-colors duration-300`}
                          placeholder="John"
                        />
                        {errors.firstName && (
                          <p className="text-red-500 text-sm mt-1">{errors.firstName}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm text-gray-300 mb-2">Last Name</label>
                        <input
                          type="text"
                          name="lastName"
                          value={formData.lastName}
                          onChange={handleInputChange}
                          className={`w-full bg-gray-800/50 border ${
                            errors.lastName ? 'border-red-500' : 'border-gray-600'
                          } rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-red-600 transition-colors duration-300`}
                          placeholder="Doe"
                        />
                        {errors.lastName && (
                          <p className="text-red-500 text-sm mt-1">{errors.lastName}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm text-gray-300 mb-2">Email Address</label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          className={`w-full bg-gray-800/50 border ${
                            errors.email ? 'border-red-500' : 'border-gray-600'
                          } rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-red-600 transition-colors duration-300`}
                          placeholder="john@example.com"
                        />
                        {errors.email && (
                          <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm text-gray-300 mb-2">Phone Number</label>
                        <input
                          type="text"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          className={`w-full bg-gray-800/50 border ${
                            errors.phone ? 'border-red-500' : 'border-gray-600'
                          } rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-red-600 transition-colors duration-300`}
                          placeholder="0771234567"
                        />
                        {errors.phone && (
                          <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
                        )}
                      </div>

                      <div className="md:col-span-2">
                        <label className="block text-sm text-gray-300 mb-2">
                          <MapPin className="w-4 h-4 inline mr-2" />
                          Address
                        </label>
                        <input
                          type="text"
                          name="address"
                          value={formData.address}
                          onChange={handleInputChange}
                          className={`w-full bg-gray-800/50 border ${
                            errors.address ? 'border-red-500' : 'border-gray-600'
                          } rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-red-600 transition-colors duration-300`}
                          placeholder="123 Main Street"
                        />
                        {errors.address && (
                          <p className="text-red-500 text-sm mt-1">{errors.address}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm text-gray-300 mb-2">City</label>
                        <input
                          type="text"
                          name="city"
                          value={formData.city}
                          onChange={handleInputChange}
                          className={`w-full bg-gray-800/50 border ${
                            errors.city ? 'border-red-500' : 'border-gray-600'
                          } rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-red-600 transition-colors duration-300`}
                          placeholder="Colombo"
                        />
                        {errors.city && (
                          <p className="text-red-500 text-sm mt-1">{errors.city}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm text-gray-300 mb-2">Postal Code</label>
                        <input
                          type="text"
                          name="postalCode"
                          value={formData.postalCode}
                          onChange={handleInputChange}
                          className={`w-full bg-gray-800/50 border ${
                            errors.postalCode ? 'border-red-500' : 'border-gray-600'
                          } rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-red-600 transition-colors duration-300`}
                          placeholder="00100"
                        />
                        {errors.postalCode && (
                          <p className="text-red-500 text-sm mt-1">{errors.postalCode}</p>
                        )}
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="flex items-start space-x-3">
                        <input
                          type="checkbox"
                          id="terms"
                          name="terms"
                          checked={formData.terms}
                          onChange={handleInputChange}
                          className="mt-1 w-5 h-5 text-red-600 bg-gray-800 border-gray-600 rounded focus:ring-red-600 focus:ring-2"
                        />
                        <label htmlFor="terms" className={`text-sm ${errors.terms ? 'text-red-500' : 'text-gray-300'}`}>
                          I agree to the Terms of Service and Privacy Policy
                        </label>
                      </div>
                      {errors.terms && (
                        <p className="text-red-500 text-sm">{errors.terms}</p>
                      )}

                      <div className="flex items-start space-x-3">
                        <input
                          type="checkbox"
                          id="newsletter"
                          name="newsletter"
                          checked={formData.newsletter}
                          onChange={handleInputChange}
                          className="mt-1 w-5 h-5 text-red-600 bg-gray-800 border-gray-600 rounded focus:ring-red-600 focus:ring-2"
                        />
                        <label htmlFor="newsletter" className="text-sm text-gray-300">
                          Subscribe to our newsletter for fitness tips and exclusive offers
                        </label>
                      </div>
                    </div>

                    <button
                      onClick={handleNext}
                      className="w-full bg-red-600 hover:bg-red-700 text-white py-4 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-red-600/30"
                    >
                      Review Order
                    </button>
                  </div>
                )}

                {currentStep === 3 && (
                  <div className="space-y-6">
                    <h3 className="text-xl text-white mb-6">Review & Confirm</h3>
                    
                    <div className="space-y-6">
                      {/* Payment Method Review */}
                      <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-4">
                        <h4 className="text-white mb-3">Payment Method</h4>
                        <div className="flex items-center space-x-3">
                          <CreditCard className="w-8 h-8 text-red-600" />
                          <div>
                            <p className="text-white">**** **** **** {formData.cardNumber.slice(-4)}</p>
                            <p className="text-sm text-gray-400">{formData.cardName}</p>
                          </div>
                        </div>
                      </div>

                      {/* Billing Address Review */}
                      <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-4">
                        <h4 className="text-white mb-3">Billing Address</h4>
                        <div className="text-gray-300 space-y-1">
                          <p>{formData.firstName} {formData.lastName}</p>
                          <p>{formData.address}</p>
                          <p>{formData.city} {formData.postalCode}</p>
                          <p>{formData.email}</p>
                          <p>+94 {formData.phone}</p>
                        </div>
                      </div>

                      {isProcessing ? (
                        <div className="text-center py-8">
                          <div className="w-16 h-16 border-4 border-red-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                          <p className="text-white">Processing your payment...</p>
                          <p className="text-sm text-gray-400 mt-2">Please do not close this window</p>
                        </div>
                      ) : (
                        <button
                          onClick={handlePayment}
                          className="w-full bg-red-600 hover:bg-red-700 text-white py-4 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-red-600/30 flex items-center justify-center space-x-2"
                        >
                          <Lock className="w-5 h-5" />
                          <span>Complete Payment - Rs. {selectedPlan.price.toLocaleString()}</span>
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};