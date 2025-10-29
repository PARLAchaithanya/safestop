import React from 'react';
import { ExclamationIcon, ClockIcon, SparklesIcon, InboxIcon } from './icons';

const mockAlerts = [
  {
    id: 1,
    type: 'closure',
    title: 'Temporarily Closed',
    description: 'The main restroom at Indiranagar Metro Station is closed for urgent maintenance.',
    time: '15m ago',
  },
  {
    id: 2,
    type: 'cleaning',
    title: 'Cleaning in Progress',
    description: 'Toilets at Kempegowda Bus Station (Majestic) are being cleaned. Expected to open in 30 mins.',
    time: '45m ago',
  },
  {
    id: 3,
    type: 'favorite',
    title: 'Favorite Now Available',
    description: 'The restroom at Orion Mall, a favorite of yours, is now available and clean.',
    time: '2h ago',
  },
  {
    id: 4,
    type: 'warning',
    title: 'High Traffic Warning',
    description: 'Expect queues at Phoenix Marketcity due to the weekend rush.',
    time: '4h ago',
  },
];


// Set to true to test the empty state
const noAlerts = false; 

const alertStyles: { [key: string]: { icon: React.ComponentType<{ className?: string }>, iconBg: string, iconText: string } } = {
    closure: {
        icon: ExclamationIcon,
        iconBg: 'bg-red-100',
        iconText: 'text-red-600',
    },
    cleaning: {
        icon: ClockIcon,
        iconBg: 'bg-yellow-100',
        iconText: 'text-yellow-600',
    },
    favorite: {
        icon: SparklesIcon,
        iconBg: 'bg-green-100',
        iconText: 'text-green-600',
    },
    warning: {
        icon: ExclamationIcon,
        iconBg: 'bg-orange-100',
        iconText: 'text-orange-600',
    }
};


const AlertItem: React.FC<{ alert: typeof mockAlerts[0] }> = ({ alert }) => {
    const styles = alertStyles[alert.type] || alertStyles.warning;
    const Icon = styles.icon;

    return (
        <div className="flex items-start gap-4 p-4 rounded-2xl bg-gray-50/80">
            <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${styles.iconBg}`}>
                <Icon className={`w-6 h-6 ${styles.iconText}`} />
            </div>
            <div className="flex-grow">
                <div className="flex justify-between items-center">
                    <h3 className="font-bold text-gray-800">{alert.title}</h3>
                    <p className="text-xs text-gray-400 whitespace-nowrap">{alert.time}</p>
                </div>
                <p className="text-sm text-gray-600 mt-0.5">{alert.description}</p>
            </div>
        </div>
    );
};


const AlertsView: React.FC = () => {
    const alertsToShow = noAlerts ? [] : mockAlerts;
    
    return (
        <div className="h-full">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Notifications & Alerts</h2>
            {alertsToShow.length > 0 ? (
                <div className="space-y-3">
                    {alertsToShow.map(alert => (
                        <AlertItem key={alert.id} alert={alert} />
                    ))}
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center text-center h-4/5 text-gray-500">
                    <InboxIcon className="w-20 h-20 mb-4 text-gray-300" />
                    <h3 className="text-lg font-bold text-gray-700">All clear!</h3>
                    <p className="text-sm">You have no new notifications.</p>
                </div>
            )}
        </div>
    );
};

export default AlertsView;