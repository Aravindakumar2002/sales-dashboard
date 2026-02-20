import React from 'react';
import { Inbox } from 'lucide-react';

const EmptyState = ({ message = "No data available for the selected period." }) => {
    return (
        <div className="flex flex-col items-center justify-center p-20 glass-card w-full">
            <div className="bg-surface-hover p-6 rounded-full mb-4">
                <Inbox size={48} className="text-muted" />
            </div>
            <h3 className="text-xl font-bold mb-2">No Results Found</h3>
            <p className="text-muted text-center max-w-xs">{message}</p>
        </div>
    );
};

export default EmptyState;
