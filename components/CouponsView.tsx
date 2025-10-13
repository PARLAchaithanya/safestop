import React from 'react';
import { TicketIcon } from './icons';

const mockCoupons = [
  { id: 1, name: 'Starbucks', offer: '20% Off Any Drink', expires: 'Dec 31, 2024', logoBg: 'bg-green-800' },
  { id: 2, name: 'Shell Gas Station', offer: '$5 Off Car Wash', expires: 'Nov 30, 2024', logoBg: 'bg-red-600' },
  { id: 3, name: 'McDonald\'s', offer: 'Free McFlurry', expires: 'Jan 15, 2025', logoBg: 'bg-yellow-500' },
  { id: 4, name: 'City Park', offer: 'Free Parking', expires: 'Dec 01, 2024', logoBg: 'bg-blue-500' },
];

const CouponCard: React.FC<{ coupon: typeof mockCoupons[0] }> = ({ coupon }) => {
  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden flex transition-transform hover:scale-105 duration-200">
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
          <p className="text-xs text-gray-500">Expires: {coupon.expires}</p>
          <button className="px-4 py-1.5 bg-blue-500 text-white text-sm font-semibold rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-400">
            Redeem
          </button>
        </div>
      </div>
    </div>
  );
};

const CouponsView: React.FC = () => {
    return (
        <div className="h-full">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Discount Coupons</h2>
            <div className="space-y-4">
                {mockCoupons.map(coupon => (
                    <CouponCard key={coupon.id} coupon={coupon} />
                ))}
            </div>
        </div>
    );
};

export default CouponsView;