
import React from 'react';

const Step = ({ number, title, description }: { number: number, title: string, description: string }) => (
    <div className="flex items-start space-x-4">
        <div className="flex-shrink-0 w-12 h-12 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold text-xl">
            {number}
        </div>
        <div>
            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">{title}</h3>
            <p className="text-gray-600 dark:text-gray-400">{description}</p>
        </div>
    </div>
);

export const Welcome = () => {
    return (
        <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700">
            <h2 className="text-2xl font-bold text-center mb-6 text-gray-800 dark:text-gray-200">How It Works</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <Step 
                    number={1} 
                    title="Upload Your Data" 
                    description="Click the upload box and select a CSV file from your computer."
                />
                <Step 
                    number={2} 
                    title="Select a Target" 
                    description="Choose the column from your data that you want the AI to analyze and predict."
                />
                <Step 
                    number={3} 
                    title="Get Insights" 
                    description="Click 'Analyze' to let Gemini reveal key insights, feature importance, and make predictions."
                />
            </div>
        </div>
    );
};
