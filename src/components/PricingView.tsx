import { useState, FormEvent } from 'react';
import { Check, Sparkles, CreditCard, Lock, X } from 'lucide-react';
import { PRICING_PLANS } from '../data';
import { PricingPlan } from '../types';

interface PricingViewProps {
  subscription: string;
  purchaseSubscription: (planName: string) => void;
}

export default function PricingView({ subscription, purchaseSubscription }: PricingViewProps) {
  const [isAnnual, setIsAnnual] = useState(true);
  const [selectedPlanForCheckout, setSelectedPlanForCheckout] = useState<PricingPlan | null>(null);
  
  // Checkout form state
  const [email, setEmail] = useState('learner@aether.org');
  const [cardHolder, setCardHolder] = useState('learner name');
  const [cardNumber, setCardNumber] = useState('4242 4242 4242 4242');
  const [expiry, setExpiry] = useState('12/28');
  const [cvv, setCvv] = useState('123');
  const [checkoutSuccessful, setCheckoutSuccessful] = useState(false);
  const [processing, setProcessing] = useState(false);

  const handleOpenCheckout = (plan: PricingPlan) => {
    setSelectedPlanForCheckout(plan);
    setCheckoutSuccessful(false);
    setProcessing(false);
  };

  const handleCloseCheckout = () => {
    setSelectedPlanForCheckout(null);
  };

  const handlePaymentSubmit = (e: FormEvent) => {
    e.preventDefault();
    setProcessing(true);

    setTimeout(() => {
      setProcessing(false);
      setCheckoutSuccessful(true);
      purchaseSubscription(selectedPlanForCheckout?.name || 'Starter');
      setTimeout(() => {
        handleCloseCheckout();
      }, 2000);
    }, 1500);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-10 animate-fade-in" id="pricing-view-container">
      
      {/* Title Header */}
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <span className="font-mono text-[10px] font-bold text-violet-400 tracking-wider uppercase bg-violet-950/60 border border-violet-900/50 px-2.5 py-1 rounded-full">
          AETHER MEMBERSHIP PLANS
        </span>
        <h1 className="font-sans text-3xl font-black tracking-tight text-white sm:text-4xl">
          Investment in Absolute Skill Velocity
        </h1>
        <p className="text-sm text-zinc-400">
          Gain unrestricted access to our interactive compilers, sandboxes, and expert advisory calendars. Cancels instantly with one simple click.
        </p>
      </div>

      {/* Monthly vs Annual Toggle slider wrapper */}
      <div className="flex items-center justify-center space-x-3" id="cycle-toggle-wrapper">
        <span className={`text-xs font-semibold ${!isAnnual ? 'text-white' : 'text-zinc-500'}`}>Bill Monthly</span>
        <button
          onClick={() => setIsAnnual(!isAnnual)}
          className="relative inline-flex h-6.5 w-12 shrink-0 cursor-pointer rounded-full border-2 border-transparent bg-zinc-800 transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2"
          style={{ backgroundColor: isAnnual ? '#7c3aed' : '#27272a' }}
        >
          <span
            className="pointer-events-none inline-block h-5.5 w-5.5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out"
            style={{ transform: isAnnual ? 'translateX(22px)' : 'translateX(0px)' }}
          />
        </button>
        <span className={`text-xs font-semibold flex items-center gap-1.5 ${isAnnual ? 'text-violet-400' : 'text-zinc-500'}`}>
          <span>Bill Annually</span>
          <span className="bg-emerald-950/55 text-emerald-400 border border-emerald-900 flex items-center text-[9px] font-bold px-2 py-0.5 rounded-full uppercase leading-none">
            Save 20%
          </span>
        </span>
      </div>

      {/* Pricing Cards Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto" id="pricing-matrix">
        {PRICING_PLANS.map((plan) => {
          const isCurrentSub = subscription === plan.name;
          const displayPrice = isAnnual ? plan.priceAnnually : plan.priceMonthly;
          
          return (
            <div
              key={plan.id}
              className={`relative flex flex-col rounded-2xl border bg-zinc-900/40 p-6.5 shadow-sm transition-all hover:shadow-lg bento-card ${
                plan.isPopular 
                  ? 'border-violet-500 ring-1 ring-violet-500 relative bg-violet-950/10' 
                  : 'border-zinc-800'
              }`}
            >
              {/* Popular flag */}
              {plan.isPopular && (
                <div className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-semibold text-[10px] tracking-wider uppercase px-3 py-1 rounded-full shadow-md flex items-center space-x-1 z-10">
                  <Sparkles className="h-3 w-3 animate-pulse text-amber-300" />
                  <span>Most Selected</span>
                </div>
              )}

              <div className="space-y-4 flex flex-col h-full justify-between">
                <div>
                  <h3 className="font-sans text-lg font-bold text-white">{plan.name}</h3>
                  <p className="text-xs text-zinc-400 mt-1.5 h-10 leading-relaxed">{plan.description}</p>
                </div>

                {/* Price block */}
                <div className="border-b border-zinc-805 pb-4 mt-2 flex items-baseline border-zinc-800">
                  <span className="font-sans text-3xl font-black text-white">${displayPrice}</span>
                  <span className="text-xs text-zinc-500 font-semibold ml-1">/ month</span>
                </div>

                {/* Features Checkbox checklist */}
                <ul className="space-y-2.5 text-xs text-zinc-300 flex-1 py-4">
                  {plan.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-start space-x-2">
                      <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Main Action Button */}
                {isCurrentSub ? (
                  <button
                    disabled
                    className="w-full rounded-xl bg-zinc-800 text-zinc-500 font-bold text-xs py-3 cursor-not-allowed border border-zinc-700 text-center uppercase tracking-wider"
                  >
                    Your Current Sub
                  </button>
                ) : plan.priceMonthly === 0 ? (
                  <button
                    onClick={() => purchaseSubscription('Starter')}
                    className="w-full rounded-xl bg-zinc-950 border border-zinc-800 text-zinc-300 font-bold text-xs py-3 hover:bg-zinc-900 transition cursor-pointer"
                  >
                    Default Starter Plan
                  </button>
                ) : (
                  <button
                    onClick={() => handleOpenCheckout(plan)}
                    className={`w-full rounded-xl text-center font-bold text-xs py-3 transition shadow-sm hover:scale-[1.01] cursor-pointer ${
                      plan.isPopular
                        ? 'bg-violet-650 bg-violet-600 text-white hover:bg-violet-500'
                        : 'bg-zinc-950 border border-zinc-800 hover:border-zinc-700 text-zinc-250 hover:bg-zinc-900 text-white'
                    }`}
                  >
                    Unlock {plan.name}
                  </button>
                )}

              </div>
            </div>
          );
        })}
      </div>

      {/* Sandbox Secure Checkout Modal Overlay */}
      {selectedPlanForCheckout && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm px-4">
          <div className="w-full max-w-md overflow-hidden rounded-2xl bg-zinc-950 shadow-2xl border border-zinc-850 animate-fade-in relative text-white">
            
            {/* Header Banner */}
            <div className="bg-zinc-90 w-full bg-zinc-900 p-5 flex items-center justify-between border-b border-zinc-850 relative">
              <div className="absolute top-0 right-0 h-full w-48 bg-violet-500/10 blur-xl pointer-events-none" />
              <div>
                <span className="text-[10px] font-bold text-violet-400 uppercase tracking-wider block">SECURE DIRECT GATEWAY</span>
                <h3 className="font-sans text-sm font-bold text-white uppercase block mt-0.5">
                  Unlock Membership
                </h3>
              </div>
              <button 
                onClick={handleCloseCheckout}
                className="text-zinc-500 hover:text-white cursor-pointer"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            {checkoutSuccessful ? (
              <div className="p-6 text-center space-y-4">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-950/50 border border-emerald-800 text-emerald-400 shadow-md">
                  <Check className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-sans text-lg font-bold text-white">Subscription Updated!</h3>
                  <p className="text-xs text-zinc-400 mt-1 max-w-xs mx-auto">
                    You are now fully enrolled in the **{selectedPlanForCheckout.name}** curriculum. Direct compile systems are initialized on your learner profile.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handlePaymentSubmit} className="p-6 space-y-4.5">
                
                {/* Cost summary card */}
                <div className="bg-zinc-900 rounded-xl border border-zinc-800 p-4.5 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-zinc-200 block capitalize">{selectedPlanForCheckout.name} Tier</span>
                    <span className="text-[10px] text-zinc-550 text-zinc-400 mt-0.5 block">{isAnnual ? 'Bill Annually' : 'Bill Monthly'}</span>
                  </div>
                  <span className="font-sans text-lg font-black text-white">
                    ${isAnnual ? selectedPlanForCheckout.priceAnnually : selectedPlanForCheckout.priceMonthly} / mo
                  </span>
                </div>

                {/* Email inputs */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-zinc-400 uppercase">Billing Email address</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-xl border border-zinc-800 bg-zinc-900 py-2 px-3 text-xs text-white outline-none focus:border-violet-500"
                  />
                </div>

                {/* Credit card credentials mockup */}
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-zinc-400 uppercase flex items-center space-x-1">
                      <CreditCard className="h-3.5 w-3.5 text-zinc-400" />
                      <span>Cardholder Name</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={cardHolder}
                      onChange={(e) => setCardHolder(e.target.value)}
                      className="w-full rounded-xl border border-zinc-800 bg-zinc-900 py-2 px-3 text-xs text-white outline-none focus:border-violet-500"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-zinc-400 uppercase">Card Number</label>
                    <input
                      type="text"
                      required
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      className="w-full rounded-xl border border-zinc-800 bg-zinc-900 py-2 px-3 text-xs text-white outline-none focus:border-violet-500 font-mono"
                    />
                  </div>

                  <div className="grid gap-4 grid-cols-2">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-zinc-400 uppercase">Expiration</label>
                      <input
                        type="text"
                        required
                        value={expiry}
                        onChange={(e) => setExpiry(e.target.value)}
                        className="w-full rounded-xl border border-zinc-800 bg-zinc-900 py-2 px-3 text-xs text-white outline-none focus:border-violet-500 font-mono text-center"
                        placeholder="MM/YY"
                      />
                    </div>
                    
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-zinc-400 uppercase">Security Code (CVV)</label>
                      <input
                        type="password"
                        required
                        value={cvv}
                        onChange={(e) => setCvv(e.target.value)}
                        maxLength={4}
                        className="w-full rounded-xl border border-zinc-800 bg-zinc-900 py-2 px-3 text-xs text-white outline-none focus:border-violet-500 font-mono text-center"
                        placeholder="•••"
                      />
                    </div>
                  </div>
                </div>

                {/* Security pledge disclaimer */}
                <div className="flex items-center space-x-2 text-[10px] text-zinc-405 bg-zinc-900 border border-zinc-800 p-2.5 rounded-lg text-zinc-400">
                  <Lock className="h-4 w-4 text-emerald-400" />
                  <span>Sandbox Stripe secure transmission. Real money or credentials are not charged.</span>
                </div>

                {/* Submit Payment button */}
                <button
                  type="submit"
                  disabled={processing}
                  className="w-full flex items-center justify-center space-x-2 rounded-xl bg-violet-600 text-white font-bold text-xs py-3.5 hover:bg-violet-500 transition shadow-sm disabled:opacity-50 cursor-pointer"
                >
                  {processing ? 'Decrypting Secure Pipeline...' : 'Authorize Transaction'}
                </button>

              </form>
            )}

          </div>
        </div>
      )}

    </div>
  );
}
