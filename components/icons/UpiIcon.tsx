import React from 'react';

const UpiIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
        <path d="M3 3h4v4H3V3zm5 0h4v4H8V3zM3 8h4v4H3V8zm5 0h4v4H8V8zM8 13h4v4H8v-4zM3 13h4v4H3v-4zm10-5h4v4h-4V8zm0 5h4v4h-4v-4zm5-5h-4V3h4v4z"/>
    </svg>
);

export default UpiIcon;
