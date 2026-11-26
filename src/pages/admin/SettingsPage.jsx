import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import { COMPANY_INFO } from '../../data/constants';
import { Settings, ShieldCheck, RefreshCw, Save, AlertTriangle } from 'lucide-react';
import toast from 'react-hot-toast';

export default function SettingsPage() {
  const { settings, updateSettings, resetDemoData, currentUser } = useStore();

  const [formState, setFormState] = useState({
    companyName: settings.companyName || COMPANY_INFO.name,
    tagline: settings.tagline || COMPANY_INFO.tagline,
    address: settings.address || COMPANY_INFO.address,
    gstin: settings.gstin || COMPANY_INFO.gstin,
    defaultGstRate: settings.defaultGstRate || 18,
    quoteValidityDays: settings.quoteValidityDays || 15
  });

  const handleSave = (e) => {
    e.preventDefault();
    if (currentUser?.role !== 'manager') {
      toast.error('Only the General Manager can update enterprise system settings.');
      return;
    }

    updateSettings({
      ...formState,
      defaultGstRate: Number(formState.defaultGstRate),
      quoteValidityDays: Number(formState.quoteValidityDays)
    });

    toast.success('System configuration saved successfully!');
  };

  const handleResetData = () => {
    if (currentUser?.role !== 'manager') {
      toast.error('Only Managers can reset system data.');
      return;
    }

    if (window.confirm('Warning: This will reload the 20 default seed quotes and clear any test data you created. Continue?')) {
      resetDemoData();
      toast.success('Demo data restored to initial state.');
    }
  };

  return (
    <div className="max-w-4xl space-y-8 pb-16 font-sans">
      
      {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold text-gray-900 dark:text-white tracking-tight">
          System & Enterprise Settings
        </h1>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
          Managerial settings for quotation templates, default GST percentage, and factory contact headers.
        </p>
      </div>

      {/* Main Settings Form */}
      <div className="bg-white dark:bg-gray-900 rounded-3xl p-6 sm:p-8 border border-gray-200 dark:border-gray-800 shadow-xs space-y-6">
        <form onSubmit={handleSave} className="space-y-6">
          
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider border-b border-gray-100 dark:border-gray-800 pb-2">
              Factory & PDF Header Information
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block font-semibold text-gray-700 dark:text-gray-300 mb-1">
                  Company Name (on PDF Quotation)
                </label>
                <input
                  type="text"
                  value={formState.companyName}
                  onChange={(e) => setFormState({ ...formState, companyName: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-xs focus:ring-2 focus:ring-brand-500 outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-gray-700 dark:text-gray-300 mb-1">
                  Commercial Tagline
                </label>
                <input
                  type="text"
                  value={formState.tagline}
                  onChange={(e) => setFormState({ ...formState, tagline: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-xs focus:ring-2 focus:ring-brand-500 outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-gray-700 dark:text-gray-300 mb-1">
                  Registered GSTIN
                </label>
                <input
                  type="text"
                  value={formState.gstin}
                  onChange={(e) => setFormState({ ...formState, gstin: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-xs font-mono focus:ring-2 focus:ring-brand-500 outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-gray-700 dark:text-gray-300 mb-1">
                  Quote Validity (Calendar Days)
                </label>
                <input
                  type="number"
                  min="1"
                  max="90"
                  value={formState.quoteValidityDays}
                  onChange={(e) => setFormState({ ...formState, quoteValidityDays: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-xs font-mono focus:ring-2 focus:ring-brand-500 outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block font-semibold text-gray-700 dark:text-gray-300 mb-1">
                  Factory Plant Address
                </label>
                <input
                  type="text"
                  value={formState.address}
                  onChange={(e) => setFormState({ ...formState, address: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-xs focus:ring-2 focus:ring-brand-500 outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-gray-700 dark:text-gray-300 mb-1">
                  Default GST Rate (%)
                </label>
                <input
                  type="number"
                  min="0"
                  max="28"
                  value={formState.defaultGstRate}
                  onChange={(e) => setFormState({ ...formState, defaultGstRate: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-xs font-mono focus:ring-2 focus:ring-brand-500 outline-none"
                />
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-gray-100 dark:border-gray-800 flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs text-white bg-brand-600 hover:bg-brand-700 shadow-sm"
            >
              <Save className="w-4 h-4" />
              <span>Save System Settings</span>
            </button>
          </div>

        </form>
      </div>

      {/* Dangerous Action: Reset Demo Seed Data */}
      <div className="bg-rose-50 dark:bg-rose-950/30 rounded-3xl p-6 sm:p-8 border border-rose-200 dark:border-rose-900 space-y-4">
        <div className="flex items-center gap-2 text-rose-700 dark:text-rose-300 font-bold text-sm">
          <AlertTriangle className="w-5 h-5" />
          <span>Demo Data Management (Manager Only)</span>
        </div>
        <p className="text-xs text-rose-600 dark:text-rose-400 leading-relaxed">
          Reset all quotations to the original 20 realistic seed quotes spanning the last 6 months. This will clear any test entries submitted through the public website.
        </p>
        <button
          onClick={handleResetData}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-rose-600 hover:bg-rose-700 shadow-sm"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Reset All Quotes to Default Seed State</span>
        </button>
      </div>

    </div>
  );
}
