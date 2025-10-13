import React from 'react';

const UserCircleIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <g>
        <circle cx="12" cy="12" r="12" fill="#E5E7EB"/>
        <path d="M12 11C13.6569 11 15 9.65685 15 8C15 6.34315 13.6569 5 12 5C10.3431 5 9 6.34315 9 8C9 9.65685 10.3431 11 12 11Z" fill="#757575"/>
        <path d="M18 19H6C6 16.2386 8.68629 14 12 14C15.3137 14 18 16.2386 18 19Z" fill="#757575"/>
      </g>
    </svg>
);

export default UserCircleIcon;