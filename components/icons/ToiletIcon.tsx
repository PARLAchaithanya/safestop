import React from 'react';

const ToiletIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M20 0H4C2.9 0 2 0.9 2 2V6H22V2C22 0.9 21.1 0 20 0Z" />
        <path d="M17 8H3V15C3 19.97 7.03 24 12 24C16.97 24 21 19.97 21 15V8H17Z" />
    </svg>
);

export default ToiletIcon;