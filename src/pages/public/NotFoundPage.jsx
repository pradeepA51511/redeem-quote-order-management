import React from 'react';
import { Link } from 'react-router-dom';
import { Leaf, ArrowLeft, Home } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex flex-col items-center justify-center p-6 text-center font-sans">
      <div className="max-w-md space-y-6">
        
        <div className="w-16 h-16 rounded-2xl bg-brand-100 dark:bg-brand-950 text-brand-600 dark:text-brand-400 mx-auto flex items-center justify-center">
          <Leaf className="w-8 h-8" />
        </div>

        <h1 className="text-6xl font-black text-gray-900 dark:text-white font-mono">
          404
        </h1>

        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
            Page Not Found
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            The page or resource you are looking for has been relocated or does not exist on the Redeem Industry portal.
          </p>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold text-white bg-brand-600 hover:bg-brand-700 transition-colors text-sm"
          >
            <Home className="w-4 h-4" />
            <span>Return to Home</span>
          </Link>
          <Link
            to="/request-quote"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 hover:bg-gray-50 text-sm"
          >
            <span>Request A Quote</span>
          </Link>
        </div>

      </div>
    </div>
  );
}
