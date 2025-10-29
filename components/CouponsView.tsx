import React, { useState } from 'react';
import { TicketIcon } from './icons';

// --- Types and Data ---

interface Coupon {
  id: number;
  name: string;
  offer: string;
  expires: string; // ISO Date string (e.g., "2024-12-31T23:59:59")
  logoBg: string;
  redeemed: boolean;
}

const initialMockCoupons: Coupon[] = [
  { id: 1, name: 'Toit Brewpub', offer: 'BOGO on Craft Beers', expires: '2025-12-15T23:59:59', logoBg: 'bg-amber-900', redeemed: false },
  { id: 5, name: 'UB City Mall', offer: '15% off at select dining', expires: '2025-10-31T23:59:59', logoBg: 'bg-slate-700', redeemed: false },
  { id: 3, name: 'Orion Mall', offer: 'Free Popcorn at PVR', expires: '2025-12-31T23:59:59', logoBg: 'bg-indigo-700', redeemed: false },
  { id: 6, name: 'Kempegowda Int\'l Airport', offer: '₹200 off Duty-Free', expires: '2025-08-20T23:59:59', logoBg: 'bg-cyan-700', redeemed: false },
  { id: 7, name: 'Indiranagar Metro Station', offer: 'Free Chai at Metro Chai', expires: '2025-09-01T23:59:59', logoBg: 'bg-teal-600', redeemed: false },
  { id: 8, name: 'Majestic Bus Station', offer: '20% off at A2B Restaurant', expires: '2025-11-10T23:59:59', logoBg: 'bg-orange-600', redeemed: false },
  { id: 9, name: 'Jayanagar 4th Block', offer: 'Free Cold Coffee at Cool Joint', expires: '2025-09-30T23:59:59', logoBg: 'bg-fuchsia-600', redeemed: false },
  { id: 10, name: 'Lalbagh Botanical Garden', offer: '₹50 off on Nursery Plants', expires: '2025-07-31T23:59:59', logoBg: 'bg-green-700', redeemed: false },
  { id: 2, name: 'Forum Mall', offer: '10% Off at Food Court', expires: '2025-01-31T23:59:59', logoBg: 'bg-sky-600', redeemed: true }, // Example of already redeemed
  { id: 4, name: 'Phoenix Marketcity', offer: 'Free Parking for 3 hours', expires: '2023-11-30T23:59:59', logoBg: 'bg-rose-600', redeemed: false }, // Expired example
];


// --- Helper Functions ---

const isCouponExpired = (expiryDate: string): boolean => {
    return new Date(expiryDate) < new Date();
};

const formatDate = (dateString: string): string => {
    const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
};

// --- Sub-components ---

interface CouponCardProps {
    coupon: Coupon;
    onRedeem: (id: number) => void;
}

const CouponCard: React.FC<CouponCardProps> = ({ coupon, onRedeem }) => {
  const isExpired = isCouponExpired(coupon.expires);
  const isActionable = !coupon.redeemed && !isExpired;

  let buttonText = 'Redeem';
  let buttonClass = 'bg-blue-500 hover:bg-blue-600 focus:ring-blue-400';
  let cardClass = 'transition-transform hover:scale-105 duration-200';
  let overlayText: string | null = null;

  if (coupon.redeemed) {
      buttonText = 'Redeemed';
      buttonClass = 'bg-gray-400 cursor-not-allowed';
      cardClass = 'opacity-60 grayscale';
      overlayText = 'REDEEMED';
  } else if (isExpired) {
      buttonText = 'Expired';
      buttonClass = 'bg-red-400 cursor-not-allowed';
      cardClass = 'opacity-60 grayscale';
      overlayText = 'EXPIRED';
  }

  return (
    <div className={`bg-white rounded-2xl shadow-md overflow-hidden flex relative ${cardClass}`}>
      <div className={`w-20 flex-shrink-0 flex flex-col items-center justify-center ${coupon.logoBg}`}>
          <TicketIcon className="w-10 h-10 text-white opacity-80" />
      </div>
      <div className="p-4 flex-grow flex flex-col justify-between relative bg-gray-50/50">
        {/* Dotted line separator */}
        <div className="absolute left-0 top-0 bottom-0 w-px bg-repeat-y bg-center" style={{backgroundImage: 'linear-gradient(to bottom, #cbd5e1 6px, transparent 6px)', backgroundSize: '1px 12px'}}></div>
        {/* Semicircle cutouts */}
        <div className="absolute left-0 top-1/2 -translate-y-1/2 -ml-3 w-6 h-6 rounded-full bg-white shadow-inner"></div>
        
        <div>
          <h3 className="font-bold text-gray-800 text-lg">{coupon.name}</h3>
          <p className="text-blue-600 font-semibold text-md mt-1">{coupon.offer}</p>
        </div>
        <div className="flex justify-between items-end mt-3">
          <p className="text-xs text-gray-500">Expires: {formatDate(coupon.expires)}</p>
          <button 
            onClick={() => onRedeem(coupon.id)}
            disabled={!isActionable}
            className={`px-4 py-1.5 text-white text-sm font-semibold rounded-lg focus:outline-none focus:ring-2 ${buttonClass}`}
          >
            {buttonText}
          </button>
        </div>
      </div>
      {overlayText && (
         <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-2xl font-black text-white bg-black/50 px-4 py-2 rounded-lg transform -rotate-12">
                {overlayText}
            </span>
        </div>
      )}
    </div>
  );
};


// --- Main Component ---

const CouponsView: React.FC = () => {
    const [coupons, setCoupons] = useState(initialMockCoupons);
    const [showConfirmation, setShowConfirmation] = useState<Coupon | null>(null);

    const handleRedeemClick = (couponId: number) => {
        const couponToRedeem = coupons.find(c => c.id === couponId);
        if (couponToRedeem) {
            setShowConfirmation(couponToRedeem);
        }
    };

    const confirmRedeem = () => {
        if (showConfirmation) {
            setCoupons(prevCoupons => 
                prevCoupons.map(c => 
                    c.id === showConfirmation.id ? { ...c, redeemed: true } : c
                )
            );
            setShowConfirmation(null);
        }
    };
    
    const cancelRedeem = () => {
        setShowConfirmation(null);
    };

    return (
        <div className="h-full relative">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Discount Coupons</h2>
            <div className="space-y-4">
                {coupons.map(coupon => (
                    <CouponCard key={coupon.id} coupon={coupon} onRedeem={handleRedeemClick} />
                ))}
            </div>

            {/* Confirmation Modal */}
            {showConfirmation && (
                <div className="absolute inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-6 animate-fade-in">
                    <div className="bg-white rounded-2xl p-6 shadow-xl w-full max-w-sm text-center">
                        <h3 className="text-lg font-bold text-gray-800">Confirm Redemption</h3>
                        <p className="text-gray-600 mt-2">
                            You are about to redeem the coupon for <span className="font-semibold">{showConfirmation.offer}</span> at <span className="font-semibold">{showConfirmation.name}</span>.
                        </p>
                        <p className="text-sm text-red-600 mt-4 font-medium">This action cannot be undone.</p>
                        <div className="flex gap-4 mt-6">
                            <button
                                onClick={cancelRedeem}
                                className="w-full py-3 bg-gray-200 text-gray-800 font-bold rounded-xl hover:bg-gray-300 transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={confirmRedeem}
                                className="w-full py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-colors"
                            >
                                Redeem Now
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Add animations for modal */}
            <style>
            {`
            @keyframes fade-in {
                0% { opacity: 0; }
                100% { opacity: 1; }
            }
            .animate-fade-in {
                animation: fade-in 0.2s ease-out forwards;
            }
            `}
            </style>
        </div>
    );
};

export default CouponsView;