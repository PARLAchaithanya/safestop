import React from 'react';

const InboxIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 13.5h3.86a2.25 2.25 0 012.25 2.25v3.86a2.25 2.25 0 002.25 2.25h3.86a2.25 2.25 0 002.25-2.25v-3.86a2.25 2.25 0 012.25-2.25h3.86m-16.5 0a2.25 2.25 0 002.25-2.25V7.86a2.25 2.25 0 012.25-2.25h3.86a2.25 2.25 0 012.25 2.25v3.86a2.25 2.25 0 002.25 2.25m-16.5 0h16.5" />
    </svg>
);

export default InboxIcon;