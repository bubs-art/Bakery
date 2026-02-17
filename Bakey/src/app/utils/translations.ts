// Multi-language translations for Kitchen Command Center
import { Language } from '../types/order';

export const translations: Record<Language, Record<string, string>> = {
  en: {
    // Login
    login: 'Login',
    signUp: 'Sign Up',
    email: 'Email',
    password: 'Password',
    username: 'Username',
    enterEmail: 'Enter your email',
    enterPassword: 'Enter your password',
    
    // Dashboard
    dashboard: 'Kitchen Dashboard',
    todayToDo: "Today's To-Do Cakes",
    allOrders: 'All Orders',
    calendar: 'Calendar',
    addOrder: 'Add Order',
    
    // Order Status
    pending: 'Pending',
    inProgress: 'In Progress',
    done: 'Done',
    accepted: 'Accepted',
    rejected: 'Rejected',
    
    // Order Details
    customerName: 'Customer Name',
    cakeType: 'Cake Type',
    size: 'Size',
    deadline: 'Deadline',
    deliveryDate: 'Delivery Date',
    paymentType: 'Payment Type',
    prepaid: 'Prepaid',
    postpaid: 'Postpaid',
    transactionId: 'Transaction ID',
    paid: 'PAID',
    unpaid: 'UNPAID',
    regularCustomer: 'Regular Customer',
    deliveryMode: 'Delivery Mode',
    pickup: 'Pickup',
    delivery: 'Delivery',
    occasion: 'Occasion',
    
    // Occasions
    birthday: 'Birthday',
    wedding: 'Wedding',
    anniversary: 'Anniversary',
    party: 'Party',
    other: 'Other',
    
    // Actions
    accept: 'Accept',
    reject: 'Reject',
    startWork: 'Start Work',
    markDone: 'Mark Done',
    markPaid: 'Mark Paid',
    markUnpaid: 'Mark Unpaid',
    delete: 'Delete',
    save: 'Save',
    cancel: 'Cancel',
    
    // Notifications
    pickupReady: 'PICK UP FOR',
    urgent: 'URGENT',
    dueToday: 'Due Today',
    upcoming: 'Upcoming',
    
    // Urgency
    urgentToday: 'Urgent (Today)',
    upcomingTomorrow: 'Upcoming (Tomorrow)',
    future: 'Future',
    
    // Form
    selectLanguage: 'Select Language',
    enterCustomerName: 'Enter customer name',
    enterCakeType: 'Enter cake type (e.g., Chocolate, Vanilla)',
    enterSize: 'Enter size (e.g., 1kg, 2kg)',
    selectOccasion: 'Select occasion',
    selectDeliveryMode: 'Select delivery mode',
    selectPaymentType: 'Select payment type',
    enterTransactionId: 'Enter transaction ID (optional)',
    
    // Messages
    noOrders: 'No orders yet',
    noTodayOrders: 'No orders due today',
    orderAdded: 'Order added successfully!',
    orderAccepted: 'Order accepted',
    orderRejected: 'Order rejected',
    orderCompleted: 'Order completed!',
    readyForPickup: 'Ready for pickup!',
    
    // Customer Names
    'customer.priya': 'Priya Sharma',
    'customer.rajesh': 'Rajesh Kumar',
    'customer.ananya': 'Ananya Reddy',
    'customer.mohammed': 'Mohammed Ali',
    'customer.lakshmi': 'Lakshmi Iyer',
    
    // Cake Types
    'cake.chocolate': 'Chocolate Truffle',
    'cake.redvelvet': 'Red Velvet',
    'cake.vanilla': 'Vanilla Butterscotch',
    'cake.blackforest': 'Black Forest',
    'cake.pineapple': 'Pineapple Cake',
  },
  
  hi: {
    // Login (Hindi)
    login: 'लॉगिन',
    signUp: 'साइन अप',
    email: 'ईमेल',
    password: 'पासवर्ड',
    username: 'उपयोगकर्ता नाम',
    enterEmail: 'अपना ईमेल दर्ज करें',
    enterPassword: 'अपना पासवर्ड दर्ज करें',
    
    // Dashboard
    dashboard: 'किचन डैशबोर्ड',
    todayToDo: 'आज के केक',
    allOrders: 'सभी ऑर्डर',
    calendar: 'कैलेंडर',
    addOrder: 'ऑर्डर जोड़ें',
    
    // Order Status
    pending: 'लंबित',
    inProgress: 'प्रगति में',
    done: 'पूर्ण',
    accepted: 'स्वीकृत',
    rejected: 'अस्वीकृत',
    
    // Order Details
    customerName: 'ग्राहक का नाम',
    cakeType: 'केक का प्रकार',
    size: 'आकार',
    deadline: 'समय सीमा',
    deliveryDate: 'डिलीवरी की तारीख',
    paymentType: 'भुगतान का प्रकार',
    prepaid: 'पूर्व भुगतान',
    postpaid: 'बाद में भुगतान',
    transactionId: 'लेनदेन ID',
    paid: 'भुगतान हो गया',
    unpaid: 'भुगतान नहीं',
    regularCustomer: 'नियमित ग्राहक',
    deliveryMode: 'डिलीवरी मोड',
    pickup: 'उठाना',
    delivery: 'डिलीवरी',
    occasion: 'अवसर',
    
    // Occasions
    birthday: 'जन्मदिन',
    wedding: 'शादी',
    anniversary: 'वर्षगाँठ',
    party: 'पार्टी',
    other: 'अन्य',
    
    // Actions
    accept: 'स्वीकार करें',
    reject: 'अस्वीकार करें',
    startWork: 'काम शुरू करें',
    markDone: 'पूर्ण करें',
    markPaid: 'भुगतान अंकित करें',
    markUnpaid: 'अभुगतान अंकित करें',
    delete: 'हटाएं',
    save: 'सहेजें',
    cancel: 'रद्द करें',
    
    // Notifications
    pickupReady: 'उठाने के लिए तैयार',
    urgent: 'तत्काल',
    dueToday: 'आज देय',
    upcoming: 'आगामी',
    
    // Urgency
    urgentToday: 'तत्काल (आज)',
    upcomingTomorrow: 'आगामी (कल)',
    future: 'भविष्य',
    
    // Form
    selectLanguage: 'भाषा चुनें',
    enterCustomerName: 'ग्राहक का नाम दर्ज करें',
    enterCakeType: 'केक का प्रकार दर्ज करें',
    enterSize: 'आकार दर्ज करें',
    selectOccasion: 'अवसर चुनें',
    selectDeliveryMode: 'डिलीवरी मोड चुनें',
    selectPaymentType: 'भुगतान का प्रकार चुनें',
    enterTransactionId: 'लेनदेन ID दर्ज करें (वैकल्पिक)',
    
    // Messages
    noOrders: 'अभी तक कोई ऑर्डर नहीं',
    noTodayOrders: 'आज कोई ऑर्डर देय नहीं',
    orderAdded: 'ऑर्डर सफलतापूर्वक जोड़ा गया!',
    orderAccepted: 'ऑर्डर स्वीकार किया गया',
    orderRejected: 'ऑर्डर अस्वीकार किया गया',
    orderCompleted: 'ऑर्डर पूर्ण हुआ!',
    readyForPickup: 'उठाने के लिए तैयार!',
    
    // Customer Names
    'customer.priya': 'प्रिया शर्मा',
    'customer.rajesh': 'राजेश कुमार',
    'customer.ananya': 'अनन्या रेड्डी',
    'customer.mohammed': 'मोहम्मद अली',
    'customer.lakshmi': 'लक्ष्मी अय्यर',
    
    // Cake Types
    'cake.chocolate': 'चॉकलेट ट्रफल',
    'cake.redvelvet': 'रेड वेलवेट',
    'cake.vanilla': 'वनीला बटरस्कॉच',
    'cake.blackforest': 'ब्लैक फॉरेस्ट',
    'cake.pineapple': 'अनानास केक',
  },
  
  kn: {
    // Login (Kannada)
    login: 'ಲಾಗಿನ್',
    signUp: 'ಸೈನ್ ಅಪ್',
    email: 'ಇಮೇಲ್',
    password: 'ಪಾಸ್ವರ್ಡ್',
    username: 'ಬಳಕೆದಾರರ ಹೆಸರು',
    enterEmail: 'ನಿಮ್ಮ ಇಮೇಲ್ ನಮೂದಿಸಿ',
    enterPassword: 'ನಿಮ್ಮ ಪಾಸ್ವರ್ಡ್ ನಮೂದಿಸಿ',
    
    // Dashboard
    dashboard: 'ಕಿಚನ್ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
    todayToDo: 'ಇವತ್ತಿನ ಕೇಕ್‌ಗಳು',
    allOrders: 'ಎಲ್ಲಾ ಆರ್ಡರ್‌ಗಳು',
    calendar: 'ಕ್ಯಾಲೆಂಡರ್',
    addOrder: 'ಆರ್ಡರ್ ಸೇರಿಸಿ',
    
    // Order Status
    pending: 'ಬಾಕಿ ಇದೆ',
    inProgress: 'ಪ್ರಗತಿಯಲ್ಲಿದೆ',
    done: 'ಮುಗಿದಿದೆ',
    accepted: 'ಸ್ವೀಕರಿಸಲಾಗಿದೆ',
    rejected: 'ತಿರಸ್ಕರಿಸಲಾಗಿದೆ',
    
    // Order Details
    customerName: 'ಗ್ರಾಹಕನ ಹೆಸರು',
    cakeType: 'ಕೇಕ್ ಪ್ರಕಾರ',
    size: 'ಗಾತ್ರ',
    deadline: 'ಗಡುವು',
    deliveryDate: 'ವಿತರಣಾ ದಿನಾಂಕ',
    paymentType: 'ಪಾವತಿ ಪ್ರಕಾರ',
    prepaid: 'ಮುಂಗಡ',
    postpaid: 'ನಂತರ ಪಾವತಿ',
    transactionId: 'ವಹಿವಾಟು ID',
    paid: 'ಪಾವತಿಸಲಾಗಿದೆ',
    unpaid: 'ಪಾವತಿಸಲಾಗಿಲ್ಲ',
    regularCustomer: 'ನಿಯಮಿತ ಗ್ರಾಹಕ',
    deliveryMode: 'ವಿತರಣಾ ವಿಧಾನ',
    pickup: 'ಪಿಕಪ್',
    delivery: 'ವಿತರಣೆ',
    occasion: 'ಸಂದರ್ಭ',
    
    // Occasions
    birthday: 'ಹುಟ್ಟುಹಬ್ಬ',
    wedding: 'ಮದುವೆ',
    anniversary: 'ವಾರ್ಷಿಕೋತ್ಸವ',
    party: 'ಪಾರ್ಟಿ',
    other: 'ಇತರೆ',
    
    // Actions
    accept: 'ಸ್ವೀಕರಿಸಿ',
    reject: 'ತಿರಸ್ಕರಿಸಿ',
    startWork: 'ಕೆಲಸ ಪ್ರಾರಂಭಿಸಿ',
    markDone: 'ಮುಗಿದಿದೆ ಎಂದು ಗುರುತಿಸಿ',
    markPaid: 'ಪಾವತಿಸಲಾಗಿದೆ ಎಂದು ಗುರುತಿಸಿ',
    markUnpaid: 'ಪಾವತಿಸಿಲ್ಲ ಎಂದು ಗುರುತಿಸಿ',
    delete: 'ಅಳಿಸಿ',
    save: 'ಉಳಿಸಿ',
    cancel: 'ರದ್ದುಮಾಡಿ',
    
    // Notifications
    pickupReady: 'ಪಿಕಪ್‌ಗೆ ತೆಗೆದುಕೊಳ್ಳಿ',
    urgent: 'ತುರ್ತು',
    dueToday: 'ಇಂದು ಗಡುವು',
    upcoming: 'ಮುಂಬರುವ',
    
    // Urgency
    urgentToday: 'ತುರ್ತು (ಇಂದು)',
    upcomingTomorrow: 'ಮುಂಬರುವ (ನಾಳೆ)',
    future: 'ಭವಿಷ್ಯ',
    
    // Form
    selectLanguage: 'ಭಾಷೆ ಆಯ್ಕೆಮಾಡಿ',
    enterCustomerName: 'ಗ್ರಾಹಕನ ಹೆಸರು ನಮೂದಿಸಿ',
    enterCakeType: 'ಕೇಕ್ ಪ್ರಕಾರ ನಮೂದಿಸಿ',
    enterSize: 'ಗಾತ್ರ ನಮೂದಿಸಿ',
    selectOccasion: 'ಸಂದರ್ಭ ಆಯ್ಕೆಮಾಡಿ',
    selectDeliveryMode: 'ವಿತರಣಾ ವಿಧಾನ ಆಯ್ಕೆಮಾಡಿ',
    selectPaymentType: 'ಪಾವತಿ ಪ್ರಕಾರ ಆಯ್ಕೆಮಾಡಿ',
    enterTransactionId: 'ವಹಿವಾಟು ID ನಮೂದಿಸಿ (ಐಚ್ಛಿಕ)',
    
    // Messages
    noOrders: 'ಇನ್ನೂ ಆರ್ಡರ್‌ಗಳಿಲ್ಲ',
    noTodayOrders: 'ಇಂದು ಯಾವುದೇ ಆರ್ಡರ್‌ಗಳು ಗಡುವು ಇಲ್ಲ',
    orderAdded: 'ಆರ್ಡರ್ ಯಶಸ್ವಿಯಾಗಿ ಸೇರಿಸಲಾಗಿದೆ!',
    orderAccepted: 'ಆರ್ಡರ್ ಸ್ವೀಕರಿಸಲಾಗಿದೆ',
    orderRejected: 'ಆರ್ಡರ್ ತಿರಸ್ಕರಿಸಲಾಗಿದೆ',
    orderCompleted: 'ಆರ್ಡರ್ ಪೂರ್ಣಗೊಂಡಿದೆ!',
    readyForPickup: 'ಪಿಕಪ್‌ಗೆ ಸಿದ್ಧವಾಗಿದೆ!',
    
    // Customer Names
    'customer.priya': 'ಪ್ರಿಯಾ ಶರ್ಮಾ',
    'customer.rajesh': 'ರಾಜೇಶ್ ಕುಮಾರ್',
    'customer.ananya': 'ಅನನ್ಯಾ ರೆಡ್ಡಿ',
    'customer.mohammed': 'ಮೊಹಮ್ಮದ್ ಅಲಿ',
    'customer.lakshmi': 'ಲಕ್ಷ್ಮೀ ಅಯ್ಯರ್',
    
    // Cake Types
    'cake.chocolate': 'ಚಾಕೊಲೇಟ್ ಟ್ರಫಲ್',
    'cake.redvelvet': 'ರೆಡ್ ವೆಲ್ವೆಟ್',
    'cake.vanilla': 'ವೆನಿಲ್ಲಾ ಬಟರ್‌ಸ್ಕಾಚ್',
    'cake.blackforest': 'ಬ್ಲ್ಯಾಕ್ ಫಾರೆಸ್ಟ್',
    'cake.pineapple': 'ಅನಾನಸ್ ಕೇಕ್',
  },
  
  te: {
    // Login (Telugu)
    login: 'లాగిన్',
    signUp: 'సైన్ అప్',
    email: 'ఇమెయిల్',
    password: 'పాస్‌వర్డ్',
    username: 'యూజర్‌నేమ్',
    enterEmail: 'మీ ఇమెయిల్ నమోదు చేయండి',
    enterPassword: 'మీ పాస్‌వర్డ్ నమోదు చేయండి',
    
    // Dashboard
    dashboard: 'కిచెన్ డ్యాష్‌బోర్డ్',
    todayToDo: 'నేటి కేక్‌లు',
    allOrders: 'అన్ని ఆర్డర్లు',
    calendar: 'క్యాలెండర్',
    addOrder: 'ఆర్డర్ జోడించండి',
    
    // Order Status
    pending: 'పెండింగ్',
    inProgress: 'ప్రోగ్రెస్‌లో ఉంది',
    done: 'పూర్తయింది',
    accepted: 'అంగీకరించబడింది',
    rejected: 'తిరస్కరించబడింది',
    
    // Order Details
    customerName: 'కస్టమర్ పేరు',
    cakeType: 'కేక్ రకం',
    size: 'పరిమాణం',
    deadline: 'గడువు',
    deliveryDate: 'డెలివరీ తేదీ',
    paymentType: 'చెల్లింపు రకం',
    prepaid: 'ముందస్తు చెల్లింపు',
    postpaid: 'తర్వాత చెల్లింపు',
    transactionId: 'లావాదేవీ ID',
    paid: 'చెల్లించబడింది',
    unpaid: 'చెల్లించలేదు',
    regularCustomer: 'రెగ్యులర్ కస్టమర్',
    deliveryMode: 'డెలివరీ మోడ్',
    pickup: 'పికప్',
    delivery: 'డెలివరీ',
    occasion: 'సందర్భం',
    
    // Occasions
    birthday: 'పుట్టినరోజు',
    wedding: 'వివాహం',
    anniversary: 'వార్షికోత్సవం',
    party: 'పార్టీ',
    other: 'ఇతర',
    
    // Actions
    accept: 'అంగీకరించు',
    reject: 'తిరస్కరించు',
    startWork: 'పని ప్రారంభించండి',
    markDone: 'పూర్తయింది గుర్తించు',
    markPaid: 'చెల్లించబడింది గుర్తించు',
    markUnpaid: 'చెల్లించలేదు గుర్తించు',
    delete: 'తొలగించు',
    save: 'సేవ్ చేయి',
    cancel: 'రద్దు చేయి',
    
    // Notifications
    pickupReady: 'పికప్ కోసం తీసుకోండి',
    urgent: 'అత్యవసరం',
    dueToday: 'ఈరోజు గడువు',
    upcoming: 'రాబోయే',
    
    // Urgency
    urgentToday: 'అత్యవసరం (ఈరోజు)',
    upcomingTomorrow: 'రాబోయే (రేపు)',
    future: 'భవిష్యత్తు',
    
    // Form
    selectLanguage: 'భాష ఎంచుకోండి',
    enterCustomerName: 'కస్టమర్ పేరు నమోదు చేయండి',
    enterCakeType: 'కేక్ రకం నమోదు చేయండి',
    enterSize: 'పరిమాణం నమోదు చేయండి',
    selectOccasion: 'సందర్భం ఎంచుకోండి',
    selectDeliveryMode: 'డెలివరీ మోడ్ ఎంచుకోండి',
    selectPaymentType: 'చెల్లింపు రకం ఎంచుకోండి',
    enterTransactionId: 'లావాదేవీ ID నమోదు చేయండి (ఐచ్ఛికం)',
    
    // Messages
    noOrders: 'ఇంకా ఆర్డర్లు లేవు',
    noTodayOrders: 'ఈరోజు గడువు ఆర్డర్లు లేవు',
    orderAdded: 'ఆర్డర్ విజయవంతంగా జోడించబడింది!',
    orderAccepted: 'ఆర్డర్ అంగీకరించబడింది',
    orderRejected: 'ఆర్డర్ తిరస్కరించబడింది',
    orderCompleted: 'ఆర్డర్ పూర్తయింది!',
    readyForPickup: 'పికప్ కోసం సిద్ధంగా ఉంది!',
    
    // Customer Names
    'customer.priya': 'ప్రియా శర్మ',
    'customer.rajesh': 'రాజేష్ కుమార్',
    'customer.ananya': 'అనన్యా రెడ్డి',
    'customer.mohammed': 'మొహమ్మద్ అలీ',
    'customer.lakshmi': 'లక్ష్మీ అయ్యర్',
    
    // Cake Types
    'cake.chocolate': 'చాక్లెట్ ట్రఫుల్',
    'cake.redvelvet': 'రెడ్ వెల్వెట్',
    'cake.vanilla': 'వనిల్లా బటర్‌స్కాచ్',
    'cake.blackforest': 'బ్ల్యాక్ ఫారెస్ట్',
    'cake.pineapple': 'పైనాపిల్ కేక్',
  },
};

export function t(key: string, lang: Language = 'en'): string {
  return translations[lang][key] || translations.en[key] || key;
}

// Helper function to get translated customer name
export function getCustomerName(customerName: string, customerNameKey: string | undefined, lang: Language = 'en'): string {
  if (customerNameKey && translations[lang][customerNameKey]) {
    return translations[lang][customerNameKey];
  }
  return customerName;
}

// Helper function to get translated cake type
export function getCakeType(cakeType: string, cakeTypeKey: string | undefined, lang: Language = 'en'): string {
  if (cakeTypeKey && translations[lang][cakeTypeKey]) {
    return translations[lang][cakeTypeKey];
  }
  return cakeType;
}