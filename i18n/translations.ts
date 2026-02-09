export type Language = 'en' | 'ta' | 'hi' | 'te' | 'ml';

export interface Translations {
  // Navigation
  issueMap: string;
  cloudDashboard: string;
  myComplaints: string;
  reportIssue: string;
  inbox: string;
  feedbackSupport: string;
  logout: string;
  adminLogin: string;
  exit: string;
  track: string;
  map: string;
  admin: string;

  // Login Page
  loginTitle: string;
  emailAddress: string;
  passwordPlaceholder: string;
  secureLogin: string;
  administrativeAccess: string;
  cancelAndReturn: string;
  authorizedPersonnelOnly: string;

  // Feedback Modal
  feedbackTitle: string;
  feedbackDescription: string;
  topic: string;
  description: string;
  topicPlaceholder: string;
  descriptionPlaceholder: string;
  sendMessage: string;
  messageSent: string;
  thanksFeedback: string;
  close: string;
  directContactInfo: string;
  email: string;

  // Report Issue Page
  gpsIssueReporter: string;
  reportLimitReached: string;
  reportLimitMessage: string;
  nextReportAvailableIn: string;
  hours: string;
  goToMyComplaints: string;
  aiDetectedIssue: string;
  issueType: string;
  retake: string;
  nextStep: string;
  generatedComplaintId: string;
  contactInfo: string;
  mobileNumber: string;
  optional: string;
  statusUpdateMessage: string;
  back: string;
  submitComplaint: string;
  locating: string;
  validatingAnalyzing: string;

  // Dashboard Page
  activeComplaints: string;
  resolvedComplaints: string;
  totalComplaints: string;
  pendingComplaints: string;
  statistics: string;
  recentReports: string;
  viewDetails: string;
  downloadPDF: string;
  filter: string;

  // Complaint Details
  complaintDetails: string;
  status: string;
  assignedTo: string;
  deadline: string;
  timeline: string;
  comments: string;
  addComment: string;
  updateStatus: string;
  posted: string;
  by: string;

  // Issues Map
  nearbyIssues: string;
  searchLocation: string;
  noIssuesFound: string;
  filterByStatus: string;
  all: string;
  new: string;
  inProgress: string;
  resolved: string;
  closed: string;

  // Languages
  english: string;
  tamil: string;
  hindi: string;
  telugu: string;
  malayalam: string;
  language: string;

  // Common
  loading: string;
  error: string;
  success: string;
  noData: string;
}

export const translations: Record<Language, Translations> = {
  en: {
    // Navigation
    issueMap: 'Issue Map',
    cloudDashboard: 'Cloud Dashboard',
    myComplaints: 'My Complaints',
    reportIssue: 'Report Issue',
    inbox: 'Inbox',
    feedbackSupport: 'Feedback & Support',
    logout: 'Logout',
    adminLogin: 'Admin Login',
    exit: 'Exit',
    track: 'Track',
    map: 'Map',
    admin: 'Admin',

    // Login Page
    loginTitle: 'Admin Login',
    emailAddress: 'Email Address',
    passwordPlaceholder: 'Password',
    secureLogin: 'Secure Login',
    administrativeAccess: 'Administrative Access',
    cancelAndReturn: 'Cancel and return to Public View',
    authorizedPersonnelOnly: 'Authorized Personnel Only.',

    // Feedback Modal
    feedbackTitle: 'Feedback & Support',
    feedbackDescription: 'Found a bug? Have a suggestion? Fill out the form below to send a message directly to the admin inbox.',
    topic: 'Topic',
    description: 'Description',
    topicPlaceholder: 'e.g., App Crash, Map Issue, Suggestion',
    descriptionPlaceholder: 'Please describe the issue or idea in detail...',
    sendMessage: 'Send Message',
    messageSent: 'Message Sent!',
    thanksFeedback: 'Your message has been sent to the Admin. Thank you for your feedback.',
    close: 'Close',
    directContactInfo: 'Direct Contact Info',
    email: 'Email',

    // Report Issue Page
    gpsIssueReporter: 'GPS Issue Reporter',
    reportLimitReached: 'Report Limit Reached',
    reportLimitMessage: 'To ensure quality and prevent spam, users can only submit one report every 48 hours.',
    nextReportAvailableIn: 'Next Report Available In',
    hours: 'Hours',
    goToMyComplaints: 'Go to My Complaints',
    aiDetectedIssue: 'AI Detected Issue',
    issueType: 'Issue Type',
    retake: 'Retake',
    nextStep: 'Next Step',
    generatedComplaintId: 'Generated Complaint ID',
    contactInfo: 'Contact Info (Optional)',
    mobileNumber: 'Mobile Number',
    optional: 'We will only use this to update you on status changes.',
    statusUpdateMessage: 'Status Update Message',
    back: 'Back',
    submitComplaint: 'Submit Complaint',
    locating: 'Locating...',
    validatingAnalyzing: 'Validating & Analyzing...',

    // Dashboard Page
    activeComplaints: 'Active Complaints',
    resolvedComplaints: 'Resolved Complaints',
    totalComplaints: 'Total Complaints',
    pendingComplaints: 'Pending Complaints',
    statistics: 'Statistics',
    recentReports: 'Recent Reports',
    viewDetails: 'View Details',
    downloadPDF: 'Download PDF',
    filter: 'Filter',

    // Complaint Details
    complaintDetails: 'Complaint Details',
    status: 'Status',
    assignedTo: 'Assigned To',
    deadline: 'Deadline',
    timeline: 'Timeline',
    comments: 'Comments',
    addComment: 'Add Comment',
    updateStatus: 'Update Status',
    posted: 'Posted',
    by: 'by',

    // Issues Map
    nearbyIssues: 'Nearby Issues',
    searchLocation: 'Search location...',
    noIssuesFound: 'No issues found',
    filterByStatus: 'Filter by Status',
    all: 'All',
    new: 'New',
    inProgress: 'In Progress',
    resolved: 'Resolved',
    closed: 'Closed',

    // Languages
    english: 'English',
    tamil: 'Tamil',
    hindi: 'Hindi',
    telugu: 'Telugu',
    malayalam: 'Malayalam',
    language: 'Language',

    // Common
    loading: 'Loading...',
    error: 'Error',
    success: 'Success',
    noData: 'No data available',
  },

  ta: {
    // Navigation
    issueMap: 'சிக்கல் வரைபடம்',
    cloudDashboard: 'கிளவுட் டாஷ்போர்ட்',
    myComplaints: 'என் புகார்கள்',
    reportIssue: 'சிக்கலை வெளிப்படுத்தவும்',
    inbox: 'உள்ளெ்வைப்பு',
    feedbackSupport: 'கருத்து & ஆதரவு',
    logout: 'வெளியேறுக',
    adminLogin: 'நிர்வாகி உள்நுழைவு',
    exit: 'வெளியேறுக',
    track: 'கண்ணோட்டம்',
    map: 'வரைபடம்',
    admin: 'நிர்வாகி',

    // Login Page
    loginTitle: 'நிர்வாகி உள்நுழைவு',
    emailAddress: 'மின்னஞ்சல் முகவரி',
    passwordPlaceholder: 'கடவுச்சொல்',
    secureLogin: 'பாதுகாப்பான உள்நுழைவு',
    administrativeAccess: 'நிர्वाหक அணுக்கம்',
    cancelAndReturn: 'ரദ்దு செய்து பொது காட்சிக்குத் திரும்பவும்',
    authorizedPersonnelOnly: 'அங்கீகாரம் பெற்ற பணியாளர்கள் மட்டுமே।',

    // Feedback Modal
    feedbackTitle: 'கருத்து & ஆதரவு',
    feedbackDescription: 'பிழை கண்டுபிடித்தீர்களா? ஒரு பரிந்துரை உள்ளதா? நிர்வாகி உள்ளெ்வைப்பிற்கு நேரடி செய்தி அனுப்ப கீழே உள்ள படிவத்தை நிரப்பவும்.',
    topic: 'பொருள்',
    description: 'விளக்கம்',
    topicPlaceholder: 'எ.கா., பயன்பாடு செயலிழப்பு, வரைபட சிக்கல், பரிந்துரை',
    descriptionPlaceholder: 'சிக்கல் அல்லது ধारணையை விளக்கவும்...',
    sendMessage: 'செய்தியை அனுப்பவும்',
    messageSent: 'செய்தி அனுப்பப்பட்டது!',
    thanksFeedback: 'உங்கள் செய்தி நிர्வாகிக்கு அனुப்पப்பट்டுள்ளது. உங்கள் கருத்துக்கு நன்றி.',
    close: 'மூடுக',
    directContactInfo: 'நேரடி தொடர்பு தகவல்',
    email: 'மின்னஞ்சல்',

    // Report Issue Page
    gpsIssueReporter: 'GPS சிக்கல் வெளிப்படுத்துபவர்',
    reportLimitReached: 'வெளிப்படுத்தும் வரம்பு அடைந்துவிட்டது',
    reportLimitMessage: 'தரம் உறுதி செய்ய மற்றும் ஸ்பாம் தடுக்க, பயனர்கள் 48 மணிநேரத்தில் ஒரு வெளிப்படுத்தல் மட்டுமே சமர్ப்pிக்கலாம்।',
    nextReportAvailableIn: 'அடுத்த வெளிப்படுத்தல் கிடைக்கிறது',
    hours: 'மணிநேரங்கள்',
    goToMyComplaints: 'என் புகார்களுக்கு செல்லவும்',
    aiDetectedIssue: 'AI கண்டறிந்த சிக்கல்',
    issueType: 'சிக்கல் வகை',
    retake: 'மீண்டும் எடுக்கவும்',
    nextStep: 'அடுத்த படி',
    generatedComplaintId: 'உருவாக்கப்பட்ட புகார் ID',
    contactInfo: 'தொடர்பு தகவல் (விரும்பினால்)',
    mobileNumber: 'செல்லுலார் எண்',
    optional: 'நிலை மாற்றங்களை உங்களுக்கு அறிவிக்க மட்டுமே பயன்படுத்துவோம்।',
    statusUpdateMessage: 'நிலை புதுப்பிப்பு செய்தி',
    back: 'பின்னோட்டம்',
    submitComplaint: 'புகாரை சமర्ப்pிக்கவும்',
    locating: 'நிலையைக் கண்டறிகிறது...',
    validatingAnalyzing: 'மாய்ப்பு & விश్లेषණம் செய்யப்படுகிறது...',

    // Dashboard Page
    activeComplaints: 'செயல்பாடு புகார்கள்',
    resolvedComplaints: 'தீர்க்கப்பட்ட புகார்கள்',
    totalComplaints: 'மொத்த புகார்கள்',
    pendingComplaints: 'நிலுவையில் உள்ள புகார்கள்',
    statistics: 'புள்ளிவிவரங்கள்',
    recentReports: 'சமீபத்திய வெளிப்படுத்தல்கள்',
    viewDetails: 'விவரங்களைக் காணவும்',
    downloadPDF: 'PDF ஐ பதிவிறக்கவும்',
    filter: 'வடிகட்டி',

    // Complaint Details
    complaintDetails: 'புகார் விவரங்கள்',
    status: 'நிலை',
    assignedTo: 'ஒதுக்கப்பட்டவர்',
    deadline: 'கடைசி நாள்',
    timeline: 'கால வரிசை',
    comments: 'கருத்துக்கள்',
    addComment: 'கருத்து சேர்க்கவும்',
    updateStatus: 'நிலையை புதுப்பிக்கவும்',
    posted: 'பிரகாशிக்கப்பட்டது',
    by: 'மூலம்',

    // Issues Map
    nearbyIssues: 'அருகில் உள்ள சிக்கல்கள்',
    searchLocation: 'இடத்தைத் தேடவும்...',
    noIssuesFound: 'சிக்கல்கள் கண்டுபிடிக்கப்படவில்லை',
    filterByStatus: 'நிலையால் வடிகட்டவும்',
    all: 'அனைத்து',
    new: 'புதியது',
    inProgress: 'முன்னேற்றத்தில்',
    resolved: 'தீர்க்கப்பட்ட',
    closed: 'மூடப்பட்ட',

    // Languages
    english: 'English',
    tamil: 'Tamil',
    hindi: 'Hindi',
    telugu: 'Telugu',
    malayalam: 'Malayalam',
    language: 'மொழி',

    // Common
    loading: 'ஏற்றுதல்...',
    error: 'பிழை',
    success: 'வெற்றி',
    noData: 'தரவு கிடைக்கவில்லை',
  },

  hi: {
    // Navigation
    issueMap: 'समस्या मानचित्र',
    cloudDashboard: 'क्लाउड डैशबोर्ड',
    myComplaints: 'मेरी शिकायतें',
    reportIssue: 'समस्या की रिपोर्ट करें',
    inbox: 'इनबॉक्स',
    feedbackSupport: 'प्रतिक्रिया और सहायता',
    logout: 'लॉग आउट करें',
    adminLogin: 'व्यवस्थापक लॉगिन',
    exit: 'बाहर निकलें',
    track: 'ट्रैक',
    map: 'नक्शा',
    admin: 'व्यवस्थापक',

    // Login Page
    loginTitle: 'व्यवस्थापक लॉगिन',
    emailAddress: 'ईमेल पता',
    passwordPlaceholder: 'पासवर्ड',
    secureLogin: 'सुरक्षित लॉगिन',
    administrativeAccess: 'प्रशासनिक पहुंच',
    cancelAndReturn: 'रद्द करें और सार्वजनिक दृश्य पर लौटें',
    authorizedPersonnelOnly: 'केवल अधिकृत कर्मचारी।',

    // Feedback Modal
    feedbackTitle: 'प्रतिक्रिया और सहायता',
    feedbackDescription: 'एक बग मिला? कोई सुझाव है? व्यवस्थापक इनबॉक्स को सीधे एक संदेश भेजने के लिए नीचे दिए गए फॉर्म को भरें।',
    topic: 'विषय',
    description: 'विवरण',
    topicPlaceholder: 'जैसे, ऐप क्रैश, मानचित्र समस्या, सुझाव',
    descriptionPlaceholder: 'कृपया समस्या या विचार का विस्तार से वर्णन करें...',
    sendMessage: 'संदेश भेजें',
    messageSent: 'संदेश भेजा गया!',
    thanksFeedback: 'आपका संदेश व्यवस्थापक को भेज दिया गया है। आपकी प्रतिक्रिया के लिए धन्यवाद।',
    close: 'बंद करें',
    directContactInfo: 'सीधे संपर्क जानकारी',
    email: 'ईमेल',

    // Report Issue Page
    gpsIssueReporter: 'GPS समस्या रिपोर्टर',
    reportLimitReached: 'रिपोर्ट सीमा पहुंच गई',
    reportLimitMessage: 'गुणवत्ता सुनिश्चित करने और स्पैम को रोकने के लिए, उपयोगकर्ता हर 48 घंटे में केवल एक रिपोर्ट सबमिट कर सकते हैं।',
    nextReportAvailableIn: 'अगली रिपोर्ट उपलब्ध है',
    hours: 'घंटे',
    goToMyComplaints: 'मेरी शिकायतों पर जाएं',
    aiDetectedIssue: 'AI द्वारा पहचानी गई समस्या',
    issueType: 'समस्या का प्रकार',
    retake: 'फिर से लें',
    nextStep: 'अगला कदम',
    generatedComplaintId: 'उत्पन्न शिकायत आईडी',
    contactInfo: 'संपर्क जानकारी (वैकल्पिक)',
    mobileNumber: 'मोबाइल नंबर',
    optional: 'हम इसे केवल स्थिति परिवर्तन के बारे में आपको अपडेट करने के लिए उपयोग करेंगे।',
    statusUpdateMessage: 'स्थिति अपडेट संदेश',
    back: 'पीछे',
    submitComplaint: 'शिकायत सबमिट करें',
    locating: 'स्थान ढूंढ रहे हैं...',
    validatingAnalyzing: 'मान्यकरण और विश्लेषण...',

    // Dashboard Page
    activeComplaints: 'सक्रिय शिकायतें',
    resolvedComplaints: 'हल की गई शिकायतें',
    totalComplaints: 'कुल शिकायतें',
    pendingComplaints: 'लंबित शिकायतें',
    statistics: 'आंकड़े',
    recentReports: 'हाल की रिपोर्टें',
    viewDetails: 'विवरण देखें',
    downloadPDF: 'PDF डाउनलोड करें',
    filter: 'फिल्टर',

    // Complaint Details
    complaintDetails: 'शिकायत विवरण',
    status: 'स्थिति',
    assignedTo: 'को सौंपा गया',
    deadline: 'समय सीमा',
    timeline: 'समयरेखा',
    comments: 'टिप्पणियां',
    addComment: 'टिप्पणी जोड़ें',
    updateStatus: 'स्थिति अपडेट करें',
    posted: 'पोस्ट किया गया',
    by: 'के द्वारा',

    // Issues Map
    nearbyIssues: 'निकटवर्ती समस्याएं',
    searchLocation: 'स्थान खोजें...',
    noIssuesFound: 'कोई समस्या नहीं मिली',
    filterByStatus: 'स्थिति के अनुसार फ़िल्टर करें',
    all: 'सभी',
    new: 'नया',
    inProgress: 'प्रगति में',
    resolved: 'हल किया गया',
    closed: 'बंद',

    // Languages
    english: 'English',
    tamil: 'Tamil',
    hindi: 'Hindi',
    telugu: 'Telugu',
    malayalam: 'Malayalam',
    language: 'भाषा',

    // Common
    loading: 'लोड हो रहा है...',
    error: 'त्रुटि',
    success: 'सफलता',
    noData: 'कोई डेटा उपलब्ध नहीं',
  },

  te: {
    // Navigation
    issueMap: 'సమస్య మ్యాప్',
    cloudDashboard: 'క్లౌడ్ డ్యాష్‌బోర్డ్',
    myComplaints: 'నా ఫిర్యాదులు',
    reportIssue: 'సమస్య నివేదించండి',
    inbox: 'ఇన్‌బాక్స్',
    feedbackSupport: 'ఫీడ్‌బ్యాక్ & సపోర్ట్',
    logout: 'లాగ్ అవుట్',
    adminLogin: 'నిర్వాహక ప్రవేశం',
    exit: 'నిష్క్రమణ',
    track: 'ట్రాక్',
    map: 'మ్యాప్',
    admin: 'నిర్వాహక',

    // Login Page
    loginTitle: 'నిర్వాహక ప్రవేశం',
    emailAddress: 'ఈమెయిల్ చిరునామా',
    passwordPlaceholder: 'పాస్‌వర్డ్',
    secureLogin: 'సురక్షిత ప్రవేశం',
    administrativeAccess: 'నిర్వాహక ప్రవేశాధికారం',
    cancelAndReturn: 'రద్దు చేసి సార్వజనిక దృష్టికి తిరిగి వెళ్లండి',
    authorizedPersonnelOnly: 'అధికృత సిబ్బందికి మాత్రమే',

    // Feedback Modal
    feedbackTitle: 'ఫీడ్‌బ్యాక్ & సపోర్ట్',
    feedbackDescription: 'బగ్ కనుగొన్నారా? సూచన ఉందా? నిర్వాహక ఇన్‌బాక్స్‌కు నేరుగా సందేశం పంపడానికి దిగువ ఫారమ్‌ను పూరించండి.',
    topic: 'విషయం',
    description: 'వివరణ',
    topicPlaceholder: 'ఉదా., అ్యాప్ క్రాష్, మ్యాప్ సమస్య, సూచన',
    descriptionPlaceholder: 'దయచేసి సమస్య లేదా ఐడియాను వివరంగా వివరించండి...',
    sendMessage: 'సందేశం పంపండి',
    messageSent: 'సందేశం పంపబడింది!',
    thanksFeedback: 'మీ సందేశం నిర్వాహకకు పంపబడింది. మీ ఫీడ్‌బ్యాక్‌కు ధన్యవాదాలు.',
    close: 'మూసివేయండి',
    directContactInfo: 'ఖచ్చిత సంపర్క సమాచారం',
    email: 'ఈమెయిల్',

    // Report Issue Page
    gpsIssueReporter: 'GPS సమస్య నివేదక',
    reportLimitReached: 'రిపోర్ట్ పరిమితి చేరుకుంది',
    reportLimitMessage: 'నాణ్యత నిశ్చితం చేయడానికి మరియు స్పామ్‌ను నిరోధించడానికి, వినియోగదారులు ప్రతి 48 గంటలకు ఒక నివేదనను మాత్రమే సమర్పించవచ్చు.',
    nextReportAvailableIn: 'తదుపరి నివేదన లభ్యం',
    hours: 'గంటలు',
    goToMyComplaints: 'నా ఫిర్యాదులకు వెళ్లండి',
    aiDetectedIssue: 'AI కనుగొన్న సమస్య',
    issueType: 'సమస్య రకం',
    retake: 'మళ్ళీ తీసుకోండి',
    nextStep: 'తదుపరి దశ',
    generatedComplaintId: 'ఉత్పత్తి చేసిన ఫిర్యాదు ID',
    contactInfo: 'సంపర్క సమాచారం (ఐచ్ఛికం)',
    mobileNumber: 'మొబైల్ నంబర్',
    optional: 'స్థితి మార్పుల గురించి మిమ్మల్ని నవీకరించడానికి మేము దీనిని మాత్రమే ఉపయోగిస్తాము.',
    statusUpdateMessage: 'స్థితి నవీకరణ సందేశం',
    back: 'వెనుకకు',
    submitComplaint: 'ఫిర్యాదు సమర్పించండి',
    locating: 'స్థానం కనుగొంటోంది...',
    validatingAnalyzing: 'ధృవీకరణ & విశ్లేషణ...',

    // Dashboard Page
    activeComplaints: 'క్రియాశీల ఫిర్యాదులు',
    resolvedComplaints: 'పరిష్కరించిన ఫిర్యాదులు',
    totalComplaints: 'మొత్తం ఫిర్యాదులు',
    pendingComplaints: 'తీరిక కానటు ఫिર్याдులు',
    statistics: 'గణాంకాలు',
    recentReports: 'ఇటీవలి నివేదనలు',
    viewDetails: 'వివరాలను చూడండి',
    downloadPDF: 'PDF డౌన్లోడ్ చేయండి',
    filter: 'ఫిల్టర్',

    // Complaint Details
    complaintDetails: 'ఫిర్యాదు వివరాలు',
    status: 'స్థితి',
    assignedTo: 'కు కేటాయించారు',
    deadline: 'గడువు',
    timeline: 'కालక్రమం',
    comments: 'వ్యాఖ్యలు',
    addComment: 'వ్యాఖ్యను జోడించండి',
    updateStatus: 'స్థితిని నవీకరించండి',
    posted: 'పోస్ట్ చేసారు',
    by: 'ద్వారా',

    // Issues Map
    nearbyIssues: 'సమీపంలో ఉన్న సమస్యలు',
    searchLocation: 'స్థానాన్ని చేతిలో చేసుకోండి...',
    noIssuesFound: 'సమస్యలు కనుగొనబడలేదు',
    filterByStatus: 'స్థితి ద్వారా ఫిల్టర్ చేయండి',
    all: 'అన్ని',
    new: 'కొత్త',
    inProgress: 'ప్రగతిలో',
    resolved: 'పరిష్కరించారు',
    closed: 'మూసివేసారు',

    // Languages
    english: 'English',
    tamil: 'Tamil',
    hindi: 'Hindi',
    telugu: 'Telugu',
    malayalam: 'Malayalam',
    language: 'భాష',

    // Common
    loading: 'లోడ్ చేస్తోంది...',
    error: 'ఎర్రర్',
    success: 'విజయం',
    noData: 'ఎటువంటి డేటా లేదు',
  },

  ml: {
    // Navigation
    issueMap: 'ഇഷ്യു മാപ്പ്',
    cloudDashboard: 'ക്ലൗഡ് ഡാഷ്‌ബോര്‍ഡ്',
    myComplaints: 'എന്റെ പരാതികൾ',
    reportIssue: 'പ്രശ്നം റിപ്പോർട്ട് ചെയ്യുക',
    inbox: 'ഇൻബോക്സ്',
    feedbackSupport: 'ഫീഡ്‌ബാക്ക് & സപ്പോർട്ട്',
    logout: 'ലോഗ് ഔട്ട്',
    adminLogin: 'അഡ്മിൻ ലോഗിൻ',
    exit: 'പുറത്ത് കടക്കുക',
    track: 'ട്രാക്ക്',
    map: 'മാപ്പ്',
    admin: 'അഡ്മിൻ',

    // Login Page
    loginTitle: 'അഡ്മിൻ ലോഗിൻ',
    emailAddress: 'ഇമെയിൽ വിലാസം',
    passwordPlaceholder: 'പാസ്‌വേഡ്',
    secureLogin: 'സുരക്ഷിത ലോഗിൻ',
    administrativeAccess: 'അഡ്മിനിസ്ട്രേറ്റീവ് ആക്സസ്',
    cancelAndReturn: 'റദ്ദാക്കി പൊതു കാഴ്ചയിലേക്ക് മടങ്ങുക',
    authorizedPersonnelOnly: 'അധികൃത ജീവനക്കാർ മാത്രം',

    // Feedback Modal
    feedbackTitle: 'ഫീഡ്‌ബാക്ക് & സപ്പോർട്ട്',
    feedbackDescription: 'ബഗ് കണ്ടെത്തി? എന്തെങ്കിലും നിർദ്ദേശമുണ്ടോ? അഡ്മിൻ ഇൻബോക്സിലേക്ക് നേരിട്ട് സന്ദേശം അയയ്ക്കാൻ താഴെയുള്ള ഫോം പൂരിപ്പിക്കുക.',
    topic: 'വിഷയം',
    description: 'വിവരണം',
    topicPlaceholder: 'ഉദാ., അ്യാപ്പ് ക്രാഷ്, മാപ്പ് ഇഷ്യു, നിർദ്ദേശം',
    descriptionPlaceholder: 'ദയ ചെയ്ത് പ്രശ്നം അല്ലെങ്കിൽ ആശയം വിശദമായി വിവരിക്കുക...',
    sendMessage: 'സന്ദേശം അയയ്ക്കുക',
    messageSent: 'സന്ദേശം അയച്ചു!',
    thanksFeedback: 'നിങ്ങളുടെ സന്ദേശം അഡ്മിനിസ്ട്രേറ്ററിലേക്ക് അയച്ചിരിക്കുന്നു. നിങ്ങളുടെ ഫീഡ്‌ബാക്കിന് ഞങ്ങൾ നന്ദി പറയുന്നു.',
    close: 'അടയ്ക്കുക',
    directContactInfo: 'നേരിട്ടുള്ള സമ്പര്‍ക്കം വിവരങ്ങൾ',
    email: 'ഇമെയിൽ',

    // Report Issue Page
    gpsIssueReporter: 'GPS ഇഷ്യു റിപോർട്ടർ',
    reportLimitReached: 'റിപോർട്ട് ലിമിറ്റ് എത്തി',
    reportLimitMessage: 'ഗുണനിലവാരം ഉറപ്പാക്കാനും സ്പാം തടയാനും, ഉപയോക്താക്കൾ ഓരോ 48 മണിക്കൂറിലും ഒരു റിപോർട്ട് മാത്രം സമർപ്പിക്കാൻ കഴിയും.',
    nextReportAvailableIn: 'അടുത്ത റിപോർട്ട് ലഭ്യം',
    hours: 'മണിക്കൂർ',
    goToMyComplaints: 'എന്റെ പരാതികളിലേക്ക് പോകുക',
    aiDetectedIssue: 'AI കണ്ടെത്തിയ പ്രശ്നം',
    issueType: 'പ്രശ്നത്തിന്റെ തരം',
    retake: 'വീണ്ടും എടുക്കുക',
    nextStep: 'അടുത്ത ബിരുദം',
    generatedComplaintId: 'സൃഷ്ടിച്ച പരാതി ID',
    contactInfo: 'സമ്പര്‍ക്കം വിവരങ്ങൾ (ഐച്ഛികം)',
    mobileNumber: 'മൊബൈൽ നമ്പർ',
    optional: 'സ്ഥിതി മാറ്റങ്ങൾ പറ്റി നിങ്ങളെ അറിയിക്കാൻ മാത്രം ഞങ്ങൾ ഇത് ഉപയോഗിക്കും.',
    statusUpdateMessage: 'സ്ഥിതി അപ്‌ഡേറ്റ് സന്ദേശം',
    back: 'പിറകോട്ട്',
    submitComplaint: 'പരാതി സമർപ്പിക്കുക',
    locating: 'സ്ഥാനം കണക്കാക്കുകയാണ്...',
    validatingAnalyzing: 'പരിശോധനയും വിശകലനവും...',

    // Dashboard Page
    activeComplaints: 'സജീവ പരാതികൾ',
    resolvedComplaints: 'പരിഹരിച്ച പരാതികൾ',
    totalComplaints: 'മൊത്തം പരാതികൾ',
    pendingComplaints: 'തീരാതെ കിടന്ന പരാതികൾ',
    statistics: 'സ്ഥിതിവിവരക്കണക്കുകൾ',
    recentReports: 'സമീപകാല റിപോർട്ടുകൾ',
    viewDetails: 'വിശദാംശങ്ങൾ കാണുക',
    downloadPDF: 'PDF ഡൗൺലോഡ് ചെയ്യുക',
    filter: 'ഫിൽട്ടർ',

    // Complaint Details
    complaintDetails: 'പരാതി വിശദാംശങ്ങൾ',
    status: 'സ്ഥിതി',
    assignedTo: 'നിയോഗിച്ചത്',
    deadline: 'സമയപരിധി',
    timeline: 'സമയരേഖ',
    comments: 'കമന്റുകൾ',
    addComment: 'കമന്റ് ചേർക്കുക',
    updateStatus: 'സ്ഥിതി അപ്‌ഡേറ്റ് ചെയ്യുക',
    posted: 'പോസ്റ്റ് ചെയ്തത്',
    by: 'ഭാഗത്തായി',

    // Issues Map
    nearbyIssues: 'അടുത്ത പ്രശ്നങ്ങൾ',
    searchLocation: 'സ്ഥാനം തിരയുക...',
    noIssuesFound: 'പ്രശ്നങ്ങൾ കണ്ടെത്തിയില്ല',
    filterByStatus: 'സ്ഥിതി ആധാരമാക്കി ഫിൽട്ടർ ചെയ്യുക',
    all: 'എല്ലാം',
    new: 'പുതിയ',
    inProgress: 'പുരോഗതിയിലുണ്ട്',
    resolved: 'പരിഹരിച്ചു',
    closed: 'അടച്ചു',

    // Languages
    english: 'English',
    tamil: 'Tamil',
    hindi: 'Hindi',
    telugu: 'Telugu',
    malayalam: 'Malayalam',
    language: 'ഭാഷ',

    // Common
    loading: 'ലോഡ് ചെയ്യുന്നു...',
    error: 'പിശക്',
    success: 'വിജയം',
    noData: 'ഡാറ്റ ലഭ്യമല്ല',
  },
};
