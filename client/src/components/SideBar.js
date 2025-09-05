import React, { useState } from 'react';
import { Activity, AlertTriangle, Globe, Settings, Users, Bell, MoreHorizontal, X, Check } from 'lucide-react';

export default function Sidebar({ activeRoute, setActiveRoute }) {
  const [showPricingModal, setShowPricingModal] = useState(false);

  const menuItems = [
    { id: 'monitoring', icon: Activity, label: 'Monitoring', active: true },
    { id: 'incidents', icon: AlertTriangle, label: 'Incidents' },
    { id: 'status-pages', icon: Globe, label: 'Status pages' },
    { id: 'maintenance', icon: Settings, label: 'Maintenance' },
    { id: 'team', icon: Users, label: 'Team members' },
    { id: 'integrations', icon: Bell, label: 'Integrations & API' }
  ];

  const pricingPlans = [
    {
      id: 'free',
      name: 'Free',
      price: 0,
      originalPrice: null,
      description: 'Good for hobby projects. No credit card required!',
      features: [
        '1 Monitor',
        '5-minute checks',
        'Email notifications',
        '30-day data retention'
      ],
      buttonText: 'Your plan',
      buttonStyle: 'bg-gray-500 text-white cursor-not-allowed',
      isCurrentPlan: true
    },
    {
      id: 'solo',
      name: 'Solo',
      price: 7,
      originalPrice: 8,
      description: 'Great for solopreneurs and hobbyists.',
      features: [
        '10 Monitors',
        '1-minute checks',
        'Email & SMS notifications',
        '1-year data retention',
        'Custom status pages',
        'Priority support'
      ],
      buttonText: 'Select plan',
      buttonStyle: 'bg-green-500 hover:bg-green-600 text-white',
      isCurrentPlan: false
    },
    {
      id: 'team',
      name: 'Team',
      price: 29,
      originalPrice: 34,
      description: 'For a small team who needs to collaborate.',
      features: [
        '50 Monitors',
        '30-second checks',
        'All notification channels',
        'Unlimited data retention',
        'Custom branding',
        'Team collaboration',
        'Advanced integrations',
        'Phone support'
      ],
      buttonText: 'Select plan',
      buttonStyle: 'bg-green-500 hover:bg-green-600 text-white',
      isCurrentPlan: false,
      popular: true
    }
  ];

  const handlePlanSelect = (planId) => {
    console.log('Selected plan:', planId);
    setShowPricingModal(false);
    // Here you would typically handle the plan selection
    // e.g., redirect to payment or update user plan
  };

  return (
    <>
      <div className="fixed left-0 top-0 h-full w-64 bg-gray-800 border-r border-gray-700 z-10">
        <div className="p-6">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <h1 className="text-xl font-bold text-white">UptimeChecker</h1>
          </div>
        </div>
        
        <nav className="mt-8">
          <div className="px-6 space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeRoute === item.id;
              
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveRoute(item.id)}
                  className={`w-full flex items-center space-x-3 rounded-lg px-3 py-2 text-left transition-colors ${
                    isActive
                     ? 'text-green-400 bg-gray-700'
                     : 'text-gray-300 hover:text-white hover:bg-gray-700'
                  }`}
                >
                  {isActive ? (
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  ) : (
                    <Icon className="w-4 h-4" />
                  )}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-6">
          <div className="flex items-center space-x-2 mb-4">
            <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-sm font-bold text-white">
              BC
            </div>
            <div>
              <div className="text-sm font-medium text-white">Bhushan Ch...</div>
            </div>
            <MoreHorizontal className="w-4 h-4 text-gray-400 ml-auto" />
          </div>
          <button 
            onClick={() => setShowPricingModal(true)}
            className="w-full bg-green-500 hover:bg-green-600 text-white font-medium py-2 px-4 rounded-lg transition-colors"
          >
            Upgrade now
          </button>
        </div>
      </div>

      {/* Pricing Modal */}
      {showPricingModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b px-6 py-4 flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-900">Choose Your Plan</h2>
              <button
                onClick={() => setShowPricingModal(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>
            
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {pricingPlans.map((plan) => (
                  <div
                    key={plan.id}
                    className={`relative bg-white border-2 rounded-xl p-6 ${
                      plan.popular 
                        ? 'border-green-500 shadow-lg' 
                        : 'border-gray-200'
                    }`}
                  >
                    {plan.popular && (
                      <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                        <span className="bg-green-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                          Most Popular
                        </span>
                      </div>
                    )}
                    
                    <div className="text-center mb-6">
                      <div className="flex items-center justify-center mb-4">
                        <div className="w-12 h-12 bg-gray-800 rounded-lg flex items-center justify-center">
                          <div className="w-6 h-6 bg-green-500 rounded"></div>
                        </div>
                        {plan.id === 'team' && (
                          <div className="w-12 h-12 bg-gray-800 rounded-lg flex items-center justify-center ml-2">
                            <div className="w-6 h-6 bg-green-500 rounded"></div>
                          </div>
                        )}
                      </div>
                      
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}.</h3>
                      
                      <div className="mb-4">
                        <span className="text-sm text-gray-500">Starts at</span>
                        <div className="flex items-center justify-center space-x-2">
                          <span className="text-4xl font-bold text-gray-900">${plan.price}</span>
                          {plan.originalPrice && (
                            <span className="text-2xl text-gray-400 line-through">{plan.originalPrice}</span>
                          )}
                          <span className="text-gray-500">/ month</span>
                        </div>
                      </div>
                      
                      <p className="text-gray-600 text-sm">{plan.description}</p>
                    </div>
                    
                    <div className="space-y-3 mb-6">
                      {plan.features.map((feature, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                    
                    <button
                      onClick={() => handlePlanSelect(plan.id)}
                      disabled={plan.isCurrentPlan}
                      className={`w-full py-3 px-4 rounded-lg font-medium transition-colors ${plan.buttonStyle}`}
                    >
                      {plan.buttonText}
                    </button>
                  </div>
                ))}
              </div>
              
              <div className="text-center mt-8 text-sm text-gray-500">
                All plans include 14-day free trial • No setup fees • Cancel anytime
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}