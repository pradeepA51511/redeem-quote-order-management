import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { SEED_QUOTES } from '../data/seedData';
import { COMPANY_INFO } from '../data/constants';

export const useStore = create(
  persist(
    (set, get) => ({
      // Quotes State
      quotes: SEED_QUOTES,
      nextQuoteNumber: 21,

      // Settings State
      settings: {
        companyName: COMPANY_INFO.name,
        tagline: COMPANY_INFO.tagline,
        address: COMPANY_INFO.address,
        phones: COMPANY_INFO.phones,
        emails: COMPANY_INFO.emails,
        gstin: COMPANY_INFO.gstin,
        defaultGstRate: 18,
        quoteValidityDays: 15,
        termsAndConditions: [
          "Quotation is valid for 15 days from the date of issue.",
          "50% advance payment required along with the purchase order.",
          "Balance payment prior to final dispatch from our Rampur factory.",
          "Delivery timeline: 7-10 business days from advance and artwork confirmation.",
          "Goods once manufactured to custom specifications cannot be returned."
        ]
      },

      // Auth State
      // Roles: 'staff' (admin/admin123), 'manager' (manager/manager123)
      currentUser: null, // { username, role, name }

      // UI State
      darkMode: false,

      // Actions
      toggleDarkMode: () => set((state) => {
        const next = !state.darkMode;
        if (next) {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
        return { darkMode: next };
      }),

      setDarkMode: (val) => set(() => {
        if (val) {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
        return { darkMode: val };
      }),

      login: (username, password) => {
        if (username === 'admin' && password === 'admin123') {
          const user = { username: 'admin', role: 'staff', name: 'Sales Staff (Admin)' };
          set({ currentUser: user });
          return { success: true, user };
        } else if (username === 'manager' && password === 'manager123') {
          const user = { username: 'manager', role: 'manager', name: 'General Manager' };
          set({ currentUser: user });
          return { success: true, user };
        }
        return { success: false, error: 'Invalid username or password' };
      },

      logout: () => set({ currentUser: null }),

      // Quote Management Actions
      addQuote: (quoteData) => {
        const state = get();
        const paddedNum = String(state.nextQuoteNumber).padStart(4, '0');
        const quoteId = `RQ-${paddedNum}`;
        const now = new Date().toISOString();

        // compute initial item if valid rate
        const initialItem = quoteData.items && quoteData.items.length > 0
          ? quoteData.items
          : [];

        const newQuote = {
          id: quoteId,
          ...quoteData,
          items: initialItem,
          discount: quoteData.discount || 0,
          gst: state.settings.defaultGstRate,
          total: quoteData.total || 0,
          status: 'New',
          history: [
            {
              status: 'New',
              at: now,
              by: 'Customer (Online Request)'
            }
          ],
          internalNotes: [],
          createdAt: now,
          updatedAt: now
        };

        set({
          quotes: [newQuote, ...state.quotes],
          nextQuoteNumber: state.nextQuoteNumber + 1
        });

        return newQuote;
      },

      updateQuoteStatus: (id, newStatus, actorName = 'staff') => {
        set((state) => {
          const now = new Date().toISOString();
          const updated = state.quotes.map((q) => {
            if (q.id === id) {
              return {
                ...q,
                status: newStatus,
                updatedAt: now,
                history: [
                  ...q.history,
                  { status: newStatus, at: now, by: actorName }
                ]
              };
            }
            return q;
          });
          return { quotes: updated };
        });
      },

      bulkUpdateStatus: (ids, newStatus, actorName = 'staff') => {
        set((state) => {
          const now = new Date().toISOString();
          const updated = state.quotes.map((q) => {
            if (ids.includes(q.id)) {
              return {
                ...q,
                status: newStatus,
                updatedAt: now,
                history: [
                  ...q.history,
                  { status: newStatus, at: now, by: actorName }
                ]
              };
            }
            return q;
          });
          return { quotes: updated };
        });
      },

      updateQuotePricing: (id, { items, discount, gst, total }, actorName = 'staff') => {
        set((state) => {
          const now = new Date().toISOString();
          const updated = state.quotes.map((q) => {
            if (q.id === id) {
              const prevStatus = q.status;
              const nextStatus = prevStatus === 'New' ? 'Quoted' : prevStatus;
              const hasStatusChanged = prevStatus !== nextStatus;

              const nextHistory = hasStatusChanged
                ? [...q.history, { status: nextStatus, at: now, by: actorName }]
                : q.history;

              return {
                ...q,
                items,
                discount,
                gst,
                total,
                status: nextStatus,
                updatedAt: now,
                history: nextHistory
              };
            }
            return q;
          });
          return { quotes: updated };
        });
      },

      addInternalNote: (quoteId, noteText, author = 'staff') => {
        set((state) => {
          const now = new Date().toISOString();
          const newNote = {
            id: 'n_' + Date.now(),
            text: noteText,
            at: now,
            by: author
          };
          const updated = state.quotes.map((q) => {
            if (q.id === quoteId) {
              return {
                ...q,
                internalNotes: [newNote, ...(q.internalNotes || [])],
                updatedAt: now
              };
            }
            return q;
          });
          return { quotes: updated };
        });
      },

      deleteQuote: (id) => {
        set((state) => ({
          quotes: state.quotes.filter((q) => q.id !== id)
        }));
      },

      updateSettings: (newSettings) => {
        set((state) => ({
          settings: { ...state.settings, ...newSettings }
        }));
      },

      resetDemoData: () => {
        set({
          quotes: SEED_QUOTES,
          nextQuoteNumber: 21
        });
      }
    }),
    {
      name: 'rqoms_redeem_storage',
      partialize: (state) => ({
        quotes: state.quotes,
        nextQuoteNumber: state.nextQuoteNumber,
        settings: state.settings,
        currentUser: state.currentUser,
        darkMode: state.darkMode
      }),
    }
  )
);
