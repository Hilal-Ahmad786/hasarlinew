export const GA_TRACKING_ID = process.env.NEXT_PUBLIC_GA_ID || '';
export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || '';
export const GOOGLE_ADS_ID = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || '';

// Google Analytics pageview
export const pageview = (url: string) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('config', GA_TRACKING_ID, {
      page_path: url,
    });
  }
};

// Google Analytics event tracking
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

// Conversion tracking for Google Ads
export const trackConversion = (conversionId: string, conversionLabel: string, value?: number) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'conversion', {
      send_to: `${conversionId}/${conversionLabel}`,
      value: value || 1,
      currency: 'TRY',
    });
  }
};

// Predefined conversion events
export const conversions = {
  PHONE_CALL: () => {
    event({
      action: 'phone_call',
      category: 'engagement',
      label: 'header_phone_click',
    });
    
    // Track as Google Ads conversion
    trackConversion(GOOGLE_ADS_ID, 'phone_call_conversion');
  },
  
  WHATSAPP_CLICK: () => {
    event({
      action: 'whatsapp_click',
      category: 'engagement',
      label: 'whatsapp_button',
    });
    
    trackConversion(GOOGLE_ADS_ID, 'whatsapp_conversion');
  },
  
  FORM_SUBMIT: (formType: string) => {
    event({
      action: 'form_submit',
      category: 'lead_generation',
      label: formType,
    });
    
    trackConversion(GOOGLE_ADS_ID, 'form_submit_conversion');
  },
  
  PAGE_VIEW: (pageName: string) => {
    event({
      action: 'page_view',
      category: 'engagement',
      label: pageName,
    });
  },
  
  SCROLL_DEPTH: (percentage: number) => {
    event({
      action: 'scroll',
      category: 'engagement',
      label: `${percentage}%`,
      value: percentage,
    });
  }
};

// Enhanced ecommerce tracking (for potential future use)
export const trackPurchase = (transactionId: string, value: number, items: any[]) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'purchase', {
      transaction_id: transactionId,
      value: value,
      currency: 'TRY',
      items: items,
    });
  }
};