// lib/gtag.ts
export const GA_TRACKING_ID = process.env.NEXT_PUBLIC_GA_ID || 'G-XXXXXXXXXX';
export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || 'GTM-XXXXXXX';

// Extend the Window interface to include gtag
declare global {
  interface Window {
    gtag: (
      command: string,
      ...args: any[]
    ) => void;
    dataLayer: any[];
  }
}

// Page view tracking
export const pageview = (url: string) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('config', GA_TRACKING_ID, {
      page_path: url,
    });
  }
};

// Event tracking
export const event = ({
  action,
  category,
  label,
  value,
}: {
  action: string;
  category: string;
  label?: string;
  value?: number;
}) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', action, {
      event_category: category,
      event_label: label,
      value: value,
    });
  }
};

// Conversion tracking functions
export const conversions = {
  PHONE_CALL: () => {
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'conversion', {
        send_to: `${GA_TRACKING_ID}/phone_call`,
        event_category: 'engagement',
        event_label: 'Phone Call Click',
      });
    }
  },
  
  WHATSAPP_CLICK: () => {
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'conversion', {
        send_to: `${GA_TRACKING_ID}/whatsapp_click`,
        event_category: 'engagement',
        event_label: 'WhatsApp Click',
      });
    }
  },
  
  FORM_SUBMIT: () => {
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'conversion', {
        send_to: `${GA_TRACKING_ID}/form_submit`,
        event_category: 'engagement',
        event_label: 'Form Submission',
      });
    }
  },
  
  PAGE_VIEW: (page_name: string) => {
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'page_view', {
        page_title: page_name,
        page_location: window.location.href,
        page_path: window.location.pathname,
      });
    }
  },
  
  SCROLL_DEPTH: (percentage: number) => {
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'scroll', {
        event_category: 'engagement',
        event_label: `${percentage}%`,
        value: percentage,
      });
    }
  },
};

// Enhanced ecommerce tracking
export const trackPurchase = (transactionData: {
  transactionId: string;
  transactionTotal: number;
  transactionProducts: Array<{
    name: string;
    price: number;
    quantity: number;
  }>;
}) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'purchase', {
      transaction_id: transactionData.transactionId,
      value: transactionData.transactionTotal,
      currency: 'TRY',
      items: transactionData.transactionProducts,
    });
  }
};

// Custom event helper
export const trackCustomEvent = (eventName: string, parameters?: Record<string, any>) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', eventName, parameters);
  }
};