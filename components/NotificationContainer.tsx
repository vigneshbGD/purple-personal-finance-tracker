import React, { useEffect } from 'react';
import { AppNotification } from '../types';
import Icon from './common/Icon';

interface NotificationToastProps extends AppNotification {
    removeNotification: (id: string) => void;
}

const NotificationToast: React.FC<NotificationToastProps> = ({ id, message, type, removeNotification }) => {
    useEffect(() => {
        const timer = setTimeout(() => {
            removeNotification(id);
        }, 5000); // Auto-dismiss after 5 seconds

        return () => clearTimeout(timer);
    }, [id, removeNotification]);

    const colors = {
        warning: 'border-yellow-500 text-yellow-300',
        error: 'border-red-500 text-red-300',
    };

    return (
        <div 
            className={`w-full max-w-sm bg-primary-800 shadow-lg rounded-lg pointer-events-auto ring-1 ring-black ring-opacity-5 overflow-hidden border-l-4 ${colors[type]} animate-fade-in-right`}
            role="alert"
        >
            <style>{`
                @keyframes fade-in-right {
                    from { opacity: 0; transform: translateX(100%); }
                    to { opacity: 1; transform: translateX(0); }
                }
                .animate-fade-in-right { animation: fade-in-right 0.3s ease-out forwards; }
            `}</style>
            <div className="p-4">
                <div className="flex items-start">
                    <div className="flex-shrink-0">
                        <Icon name="warning" className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <div className="ml-3 w-0 flex-1 pt-0.5">
                        <p className="text-sm font-medium text-white">{message}</p>
                    </div>
                    <div className="ml-4 flex-shrink-0 flex">
                        <button
                            onClick={() => removeNotification(id)}
                            className="inline-flex rounded-md text-primary-400 hover:text-primary-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                        >
                            <span className="sr-only">Close</span>
                            <Icon name="close" className="h-5 w-5" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};


interface NotificationContainerProps {
    notifications: AppNotification[];
    removeNotification: (id: string) => void;
}

const NotificationContainer: React.FC<NotificationContainerProps> = ({ notifications, removeNotification }) => {
    return (
        <div className="fixed inset-0 flex items-end justify-center px-4 py-6 pointer-events-none sm:p-6 sm:items-end sm:justify-end z-50">
            <div className="w-full max-w-sm space-y-4">
                {notifications.map(notification => (
                    <NotificationToast 
                        key={notification.id}
                        {...notification}
                        removeNotification={removeNotification}
                    />
                ))}
            </div>
        </div>
    );
};

export default NotificationContainer;
