import type { LanguageCode, VerdictLabel } from "@/lib/api/types";

export const LANGUAGE_STORAGE_KEY = "safemigrate.language";

type Messages = {
  appName: string;
  tagline: string;
  language: string;
  hotlineBanner: string;
  call1989: string;
  urgentHelp: string;
  disclaimer: string;
  neverSafe: string;
  privacyTitle: string;
  privacyBody: string;
  startAgency: string;
  startFee: string;
  startFlight: string;
  startFull: string;
  startChat: string;
  agencyTitle: string;
  feeTitle: string;
  flightTitle: string;
  fullTitle: string;
  chatTitle: string;
  helpTitle: string;
  name: string;
  phone: string;
  address: string;
  country: string;
  jobCategory: string;
  amountLkr: string;
  messageText: string;
  employer: string;
  jobTitle: string;
  feeOptional: string;
  ticketText: string;
  ticketHint: string;
  ticketOptional: string;
  returnPromised: string;
  ticketFeeOptional: string;
  needTicketText: string;
  flightStatus: string;
  matchedRoute: string;
  originAirport: string;
  destinationAirport: string;
  tripType: string;
  submit: string;
  review: string;
  back: string;
  newCheck: string;
  retry: string;
  loading: string;
  needOneField: string;
  invalidAmount: string;
  noPassport: string;
  matchStatus: string;
  licenseStatus: string;
  officialName: string;
  officialPhones: string;
  lastUpdated: string;
  cloneWarning: string;
  notFound: string;
  couldNotVerifyHint: string;
  maxFee: string;
  difference: string;
  outdatedFee: string;
  findings: string;
  nextSteps: string;
  source: string;
  feedbackTitle: string;
  helpful: string;
  notHelpful: string;
  comment: string;
  commentHint: string;
  feedbackRecorded: string;
  chatPlaceholder: string;
  newSession: string;
  starterAgency: string;
  starterFee: string;
  starterVacancy: string;
  starterContract: string;
  starterFlight: string;
  emergencyTitle: string;
  emergencyBody: string;
  rateLimit: string;
  offline: string;
  timeout: string;
  serverError: string;
  unauthorized: string;
  home: string;
  contractOptional: string;
  salary: string;
  hours: string;
  passportClause: string;
  yes: string;
  no: string;
  skipToContent: string;
  howTitle: string;
  howStep1: string;
  howStep2: string;
  howStep3: string;
  agencyHint: string;
  feeHint: string;
  flightHint: string;
  fullHint: string;
  chatHint: string;
  atLeastOne: string;
  findContacts: string;
  chatEmpty: string;
  send: string;
  scoreLabel: string;
  criticalOverride: string;
  helpCountryHint: string;
  reviewHint: string;
  notProvided: string;
  messageHint: string;
  youLabel: string;
  chatLoading: string;
  noFindings: string;
  helpCountry: string;
  verdicts: Record<VerdictLabel, string>;
};

export const messages: Record<LanguageCode, Messages> = {
  en: {
    appName: "SafeMigrate",
    tagline: "Check a recruitment agency, fee, or job offer before you pay or sign.",
    language: "Language",
    hotlineBanner: "In danger, or is your passport held? Call the SLBFE 24-hour hotline.",
    call1989: "Call 1989",
    urgentHelp: "Urgent help",
    disclaimer:
      "SafeMigrate gives informational checks from official SLBFE data and fixed rules. It is not legal advice.",
    neverSafe: "SafeMigrate never declares a job or agency safe.",
    privacyTitle: "Privacy",
    privacyBody:
      "Do not enter passport numbers, NIC numbers, PNRs, passenger names, or full names. SafeMigrate does not store those details. Document photos are not collected in this web app.",
    startAgency: "Verify a recruitment agency",
    startFee: "Check recruitment fee limits",
    startFlight: "Check a promised flight ticket",
    startFull: "Full job ad or contract check",
    startChat: "Ask the SafeMigrate assistant",
    agencyTitle: "Agency check",
    feeTitle: "Fee check",
    flightTitle: "Flight ticket check",
    fullTitle: "Full check",
    chatTitle: "Assistant",
    helpTitle: "Urgent help",
    name: "Agency name",
    phone: "Phone",
    address: "Address",
    country: "Destination country",
    jobCategory: "Job category",
    amountLkr: "Fee demanded (LKR)",
    messageText: "Job ad or WhatsApp message",
    employer: "Foreign employer",
    jobTitle: "Job title",
    feeOptional: "Fee demanded (LKR, optional)",
    ticketText: "Ticket or promised flight details",
    ticketHint: "Paste the ticket, itinerary, or offer text. Include airport codes such as CMB and DXB. Leave out passport, NIC, PNR, and passenger names.",
    ticketOptional: "Promised ticket details (optional)",
    returnPromised: "The agency or contract promised a return ticket",
    ticketFeeOptional: "Extra ticket fee demanded (LKR, optional)",
    needTicketText: "Paste the ticket or promised flight details.",
    flightStatus: "Ticket check status",
    matchedRoute: "Matched CMB route",
    originAirport: "Origin airport",
    destinationAirport: "Destination airport",
    tripType: "Trip type",
    submit: "Check now",
    review: "Review details",
    back: "Back",
    newCheck: "Start a new check",
    retry: "Try again",
    loading: "Checking official records…",
    needOneField: "Enter at least an agency name, phone, or address.",
    invalidAmount: "Enter a fee amount of 0 or more.",
    noPassport: "Do not include passport, NIC, PNR, or passenger names.",
    matchStatus: "Match status",
    licenseStatus: "License status",
    officialName: "Official name",
    officialPhones: "Official phones",
    lastUpdated: "Last updated",
    cloneWarning: "The name may match, but the phone or address does not match the official record.",
    notFound: "No official agency match was found. This is not the same as a completed verification.",
    couldNotVerifyHint: "Some key details were missing, so this result is incomplete.",
    maxFee: "Published maximum fee",
    difference: "Difference",
    outdatedFee: "The published fee formula may be outdated. Confirm the current approved fee with SLBFE 1989.",
    findings: "Findings",
    nextSteps: "Next steps",
    source: "Source",
    feedbackTitle: "Was this check helpful?",
    helpful: "Yes",
    notHelpful: "No",
    comment: "Optional comment",
    commentHint: "Do not include passport, NIC, or contact details.",
    feedbackRecorded: "Thank you. Your feedback was recorded.",
    chatPlaceholder: "Ask about an agency, fee, vacancy, ticket, or contract",
    newSession: "New conversation",
    starterAgency: "Check an agency",
    starterFee: "Check a recruitment fee",
    starterVacancy: "Check a job vacancy",
    starterContract: "Check contract terms",
    starterFlight: "Check a promised flight ticket",
    emergencyTitle: "Immediate help",
    emergencyBody: "Stop and contact official help now. Do not pay or send documents.",
    rateLimit: "Too many assistant requests. Please wait a minute and try again.",
    offline: "SafeMigrate could not be reached. Check your connection and try again.",
    timeout: "The request timed out. Please try again.",
    serverError: "SafeMigrate could not complete this request.",
    unauthorized: "SafeMigrate could not authorize this check. Call SLBFE 1989 if you need urgent help.",
    home: "Home",
    contractOptional: "Optional contract details",
    salary: "Monthly salary",
    hours: "Working hours per day",
    passportClause: "Contract lets the employer keep the passport",
    yes: "Yes",
    no: "No",
    skipToContent: "Skip to main content",
    howTitle: "How to use SafeMigrate",
    howStep1: "Choose a check. Start with an agency name, a fee, a promised ticket, or a job message.",
    howStep2: "Enter only the details you have. Do not enter passport or NIC numbers.",
    howStep3: "Read the verdict, findings, and sources. Call SLBFE 1989 for official help.",
    agencyHint: "Check the agency name or phone against SLBFE records before you pay.",
    feeHint: "See whether the fee you were asked to pay is above the published limit.",
    flightHint: "Check whether the promised CMB route, return ticket, and extra ticket fee match the job offer.",
    fullHint: "Paste a job ad or WhatsApp message and review the combined result.",
    chatHint: "Ask a question. Use the forms when you want a formal check.",
    atLeastOne: "Fill in at least one field.",
    findContacts: "Find official contacts",
    chatEmpty: "Ask a question, or tap a starter prompt. Use the check forms for a formal result.",
    send: "Send",
    scoreLabel: "Score",
    criticalOverride: "critical override",
    helpCountryHint: "Choose the country you are in or travelling to.",
    reviewHint: "Check these details before running the official check.",
    notProvided: "Not provided",
    messageHint: "Paste the advertisement or WhatsApp text. Leave out passport and NIC numbers.",
    youLabel: "You",
    chatLoading: "Waiting for a reply…",
    noFindings: "No extra findings were returned for this check.",
    helpCountry: "Country",
    verdicts: {
      "No red flags found": "No red flags found",
      "Check these points": "Check these points",
      "High risk, do not pay or sign": "High risk, do not pay or sign",
      "Could not verify": "Could not verify",
    },
  },
  si: {
    appName: "SafeMigrate",
    tagline: "මුදල් ගෙවීමට හෝ අත්සන් කිරීමට පෙර ආයතනය, ගාස්තුව හෝ රැකියා යෝජනාව පරීක්ෂා කරන්න.",
    language: "භාෂාව",
    hotlineBanner: "අනතුරකද? ගමන් බලපත්‍රය රඳවාගෙන තිබේද? SLBFE 24 පැය දුරකථනය අමතන්න.",
    call1989: "1989 අමතන්න",
    urgentHelp: "හදිසි උදව්",
    disclaimer:
      "SafeMigrate නිල SLBFE දත්ත සහ ස්ථාවර නීති මත තොරතුරු පරීක්ෂා සපයයි. මෙය නීති උපදෙස් නොවේ.",
    neverSafe: "SafeMigrate කිසි විටෙක රැකියාවක් හෝ ආයතනයක් ආරක්ෂිත යැයි ප්‍රකාශ නොකරයි.",
    privacyTitle: "පෞද්ගලිකත්වය",
    privacyBody:
      "ගමන් බලපත්‍ර අංක, ජා.හැ. අංක, PNR, මගී නම් හෝ සම්පූර්ණ නම් ඇතුළත් නොකරන්න. SafeMigrate එම විස්තර ගබඩා නොකරයි. මෙම වෙබ් යෙදුම ලේඛන ඡායාරූප එකතු නොකරයි.",
    startAgency: "බඳවා ගැනීමේ ආයතනය පරීක්ෂා කරන්න",
    startFee: "බඳවා ගැනීමේ ගාස්තු සීමා පරීක්ෂා කරන්න",
    startFlight: "පොරොන්දු වූ ගුවන් ටිකට් පත පරීක්ෂා කරන්න",
    startFull: "රැකියා දැන්වීම හෝ ගිවිසුම සම්පූර්ණයෙන් පරීක්ෂා කරන්න",
    startChat: "SafeMigrate සහායකයාගෙන් අසන්න",
    agencyTitle: "ආයතන පරීක්ෂාව",
    feeTitle: "ගාස්තු පරීක්ෂාව",
    flightTitle: "ගුවන් ටිකට් පරීක්ෂාව",
    fullTitle: "සම්පූර්ණ පරීක්ෂාව",
    chatTitle: "සහායක",
    helpTitle: "හදිසි උදව්",
    name: "ආයතනයේ නම",
    phone: "දුරකථනය",
    address: "ලිපිනය",
    country: "ගමනාන්ත රට",
    jobCategory: "රැකියා වර්ගය",
    amountLkr: "ඉල්ලූ ගාස්තුව (රු.)",
    messageText: "රැකියා දැන්වීම හෝ WhatsApp පණිවිඩය",
    employer: "විදේශ සේවායෝජකයා",
    jobTitle: "රැකියා නාමය",
    feeOptional: "ඉල්ලූ ගාස්තුව (රු., විකල්ප)",
    ticketText: "ටිකට් පත හෝ පොරොන්දු වූ ගුවන් විස්තර",
    ticketHint: "ටිකට් පත, ගමන් විස්තරය හෝ යෝජනා පෙළ අලවන්න. CMB සහ DXB වැනි ගුවන්තොටුපළ කේත ඇතුළත් කරන්න. ගමන් බලපත්‍ර, ජා.හැ., PNR සහ මගී නම් ඉවත් කරන්න.",
    ticketOptional: "පොරොන්දු වූ ටිකට් විස්තර (විකල්ප)",
    returnPromised: "ආයතනය හෝ ගිවිසුම ආපසු ටිකට් පතක් පොරොන්දු විය",
    ticketFeeOptional: "අමතර ටිකට් ගාස්තුව (රු., විකල්ප)",
    needTicketText: "ටිකට් පත හෝ පොරොන්දු වූ ගුවන් විස්තර අලවන්න.",
    flightStatus: "ටිකට් පරීක්ෂා තත්ත්වය",
    matchedRoute: "ගැලපුණු CMB මාර්ගය",
    originAirport: "පිටත්වන ගුවන්තොටුපළ",
    destinationAirport: "ගමනාන්ත ගුවන්තොටුපළ",
    tripType: "ගමන් වර්ගය",
    submit: "දැන් පරීක්ෂා කරන්න",
    review: "විස්තර සමාලෝචනය",
    back: "ආපසු",
    newCheck: "නව පරීක්ෂාවක් අරඹන්න",
    retry: "නැවත උත්සාහ කරන්න",
    loading: "නිල වාර්තා පරීක්ෂා කරමින්…",
    needOneField: "අවම වශයෙන් ආයතන නම, දුරකථනය හෝ ලිපිනය ඇතුළත් කරන්න.",
    invalidAmount: "0 හෝ ඊට වැඩි ගාස්තුවක් ඇතුළත් කරන්න.",
    noPassport: "ගමන් බලපත්‍ර, ජා.හැ., PNR හෝ මගී නම් ඇතුළත් නොකරන්න.",
    matchStatus: "ගැලපීමේ තත්ත්වය",
    licenseStatus: "බලපත්‍ර තත්ත්වය",
    officialName: "නිල නම",
    officialPhones: "නිල දුරකථන",
    lastUpdated: "අවසන් යාවත්කාලීනය",
    cloneWarning: "නම ගැලපිය හැක, නමුත් දුරකථනය හෝ ලිපිනය නිල වාර්තාවට නොගැලපේ.",
    notFound: "නිල ආයතන ගැලපීමක් හමු නොවීය. මෙය සම්පූර්ණ සත්‍යාපනයක් නොවේ.",
    couldNotVerifyHint: "ප්‍රධාන විස්තර සමහරක් නොමැති නිසා මෙම ප්‍රතිඵලය අසම්පූර්ණයි.",
    maxFee: "ප්‍රකාශිත උපරිම ගාස්තුව",
    difference: "වෙනස",
    outdatedFee: "ප්‍රකාශිත ගාස්තු සූත්‍රය යල් පැන තිබිය හැක. වත්මන් අනුමත ගාස්තුව SLBFE 1989 වෙතින් තහවුරු කරන්න.",
    findings: "සොයාගැනීම්",
    nextSteps: "ඊළඟ පියවර",
    source: "මූලාශ්‍රය",
    feedbackTitle: "මෙම පරීක්ෂාව ප්‍රයෝජනවත් වීද?",
    helpful: "ඔව්",
    notHelpful: "නැත",
    comment: "විකල්ප අදහස",
    commentHint: "ගමන් බලපත්‍ර, ජා.හැ. හෝ සම්බන්ධතා විස්තර ඇතුළත් නොකරන්න.",
    feedbackRecorded: "ස්තූතියි. ඔබේ අදහස සටහන් විය.",
    chatPlaceholder: "ආයතනය, ගාස්තුව, රැකියාව, ටිකට් පත හෝ ගිවිසුම ගැන අසන්න",
    newSession: "නව සංවාදය",
    starterAgency: "ආයතනයක් පරීක්ෂා කරන්න",
    starterFee: "බඳවා ගැනීමේ ගාස්තුව පරීක්ෂා කරන්න",
    starterVacancy: "රැකියා පුරප්පාඩුව පරීක්ෂා කරන්න",
    starterContract: "ගිවිසුම් කොන්දේසි පරීක්ෂා කරන්න",
    starterFlight: "පොරොන්දු වූ ගුවන් ටිකට් පත පරීක්ෂා කරන්න",
    emergencyTitle: "ක්ෂණික උදව්",
    emergencyBody: "නවත්වා දැන් නිල උදව් අමතන්න. මුදල් ගෙවන්න එපා. ලේඛන යවන්න එපා.",
    rateLimit: "සහායක ඉල්ලීම් වැඩිය. මිනිත්තුවක් රැඳී නැවත උත්සාහ කරන්න.",
    offline: "SafeMigrate වෙත ළඟා විය නොහැක. සම්බන්ධතාව පරීක්ෂා කර නැවත උත්සාහ කරන්න.",
    timeout: "ඉල්ලීම කල් ඉකුත් විය. නැවත උත්සාහ කරන්න.",
    serverError: "SafeMigrateට මෙම ඉල්ලීම සම්පූර්ණ කළ නොහැකි විය.",
    unauthorized: "SafeMigrateට මෙම පරීක්ෂාව අවසර දිය නොහැකි විය. හදිසි උදව් සඳහා SLBFE 1989 අමතන්න.",
    home: "මුල් පිටුව",
    contractOptional: "විකල්ප ගිවිසුම් විස්තර",
    salary: "මාසික වැටුප",
    hours: "දිනකට වැඩ කරන පැය",
    passportClause: "ගිවිසුම සේවායෝජකයාට ගමන් බලපත්‍රය තබා ගැනීමට ඉඩ දේ",
    yes: "ඔව්",
    no: "නැත",
    skipToContent: "ප්‍රධාන අන්තර්ගතයට යන්න",
    howTitle: "SafeMigrate භාවිතා කරන ආකාරය",
    howStep1: "පරීක්ෂාවක් තෝරන්න. ආයතන නම, ගාස්තුව, පොරොන්දු වූ ටිකට් පත හෝ රැකියා පණිවිඩයකින් අරඹන්න.",
    howStep2: "ඔබ සතු විස්තර පමණක් ඇතුළත් කරන්න. ගමන් බලපත්‍ර හෝ ජා.හැ. අංක ඇතුළත් නොකරන්න.",
    howStep3: "තීන්දුව, සොයාගැනීම් සහ මූලාශ්‍ර කියවන්න. නිල උදව් සඳහා SLBFE 1989 අමතන්න.",
    agencyHint: "මුදල් ගෙවීමට පෙර ආයතන නම හෝ දුරකථනය SLBFE වාර්තා සමඟ පරීක්ෂා කරන්න.",
    feeHint: "ඔබෙන් ඉල්ලූ ගාස්තුව ප්‍රකාශිත සීමාවට වඩා වැඩිදැයි බලන්න.",
    flightHint: "පොරොන්දු වූ CMB මාර්ගය, ආපසු ටිකට් පත සහ අමතර ටිකට් ගාස්තුව රැකියා යෝජනාවට ගැලපේදැයි පරීක්ෂා කරන්න.",
    fullHint: "රැකියා දැන්වීමක් හෝ WhatsApp පණිවිඩයක් අලවා ඒකාබද්ධ ප්‍රතිඵලය බලන්න.",
    chatHint: "ප්‍රශ්නයක් අසන්න. නිල පරීක්ෂාවක් සඳහා පෝරම භාවිතා කරන්න.",
    atLeastOne: "අවම වශයෙන් එක් ක්ෂේත්‍රයක් පුරවන්න.",
    findContacts: "නිල සම්බන්ධතා සොයන්න",
    chatEmpty: "ප්‍රශ්නයක් අසන්න, නැතහොත් ආරම්භක යෝජනාවක් තට්ටු කරන්න. නිල ප්‍රතිඵලය සඳහා පරීක්ෂා පෝරම භාවිතා කරන්න.",
    send: "යවන්න",
    scoreLabel: "ලකුණු",
    criticalOverride: "තීරණාත්මක අභිබවා යාම",
    helpCountryHint: "ඔබ සිටින හෝ යන රට තෝරන්න.",
    reviewHint: "නිල පරීක්ෂාව ධාවනය කිරීමට පෙර මෙම විස්තර පරීක්ෂා කරන්න.",
    notProvided: "සපයා නැත",
    messageHint: "දැන්වීම හෝ WhatsApp පෙළ අලවන්න. ගමන් බලපත්‍ර සහ ජා.හැ. අංක ඉවත් කරන්න.",
    youLabel: "ඔබ",
    chatLoading: "පිළිතුරක් එන තෙක් රැඳී සිටින්න…",
    noFindings: "මෙම පරීක්ෂාව සඳහා අමතර සොයාගැනීම් ලැබුණේ නැත.",
    helpCountry: "රට",
    verdicts: {
      "No red flags found": "රතු කොඩි හමු නොවීය",
      "Check these points": "මෙම කරුණු පරීක්ෂා කරන්න",
      "High risk, do not pay or sign": "අධික අවදානම, ගෙවන්න එපා අත්සන් කරන්න එපා",
      "Could not verify": "සත්‍යාපනය කළ නොහැකි විය",
    },
  },
  ta: {
    appName: "SafeMigrate",
    tagline: "பணம் செலுத்தும் அல்லது கையெழுத்திடும் முன் முகவர், கட்டணம் அல்லது வேலை வாய்ப்பைச் சரிபார்க்கவும்.",
    language: "மொழி",
    hotlineBanner: "ஆபத்தா? கடவுச்சீட்டு பிடிக்கப்பட்டுள்ளதா? SLBFE 24 மணி நேர உதவி எண்ணை அழைக்கவும்.",
    call1989: "1989 அழைக்கவும்",
    urgentHelp: "அவசர உதவி",
    disclaimer:
      "SafeMigrate அதிகாரப்பூர்வ SLBFE தரவு மற்றும் நிலையான விதிகளின் அடிப்படையில் தகவல் சரிபார்ப்புகளை வழங்குகிறது. இது சட்ட ஆலோசனை அல்ல.",
    neverSafe: "SafeMigrate ஒரு வேலையையோ முகவரையோ பாதுகாப்பானது என்று அறிவிக்காது.",
    privacyTitle: "தனியுரிமை",
    privacyBody:
      "கடவுச்சீட்டு எண், தே.அ. எண், PNR, பயணி பெயர் அல்லது முழுப் பெயரை உள்ளிட வேண்டாம். SafeMigrate அவற்றைச் சேமிக்காது. இந்த வலைச் செயலி ஆவணப் படங்களைச் சேகரிப்பதில்லை.",
    startAgency: "ஆட்சேர்ப்பு முகவரைச் சரிபார்க்கவும்",
    startFee: "ஆட்சேர்ப்பு கட்டண வரம்பைச் சரிபார்க்கவும்",
    startFlight: "வாக்களிக்கப்பட்ட விமான டிக்கெட்டைச் சரிபார்க்கவும்",
    startFull: "வேலை விளம்பரம் அல்லது ஒப்பந்தத்தை முழுமையாகச் சரிபார்க்கவும்",
    startChat: "SafeMigrate உதவியாளரிடம் கேளுங்கள்",
    agencyTitle: "முகவர் சரிபார்ப்பு",
    feeTitle: "கட்டணச் சரிபார்ப்பு",
    flightTitle: "விமான டிக்கெட் சரிபார்ப்பு",
    fullTitle: "முழுச் சரிபார்ப்பு",
    chatTitle: "உதவியாளர்",
    helpTitle: "அவசர உதவி",
    name: "முகவர் பெயர்",
    phone: "தொலைபேசி",
    address: "முகவரி",
    country: "செல்லும் நாடு",
    jobCategory: "வேலை வகை",
    amountLkr: "கேட்கப்பட்ட கட்டணம் (ரூ.)",
    messageText: "வேலை விளம்பரம் அல்லது WhatsApp செய்தி",
    employer: "வெளிநாட்டு முதலாளி",
    jobTitle: "வேலைப் பெயர்",
    feeOptional: "கேட்கப்பட்ட கட்டணம் (ரூ., விருப்பம்)",
    ticketText: "டிக்கெட் அல்லது வாக்களிக்கப்பட்ட விமான விவரங்கள்",
    ticketHint: "டிக்கெட், பயண விவரம் அல்லது வாய்ப்பு உரையை ஒட்டவும். CMB மற்றும் DXB போன்ற விமான நிலையக் குறியீடுகளைச் சேர்க்கவும். கடவுச்சீட்டு, தே.அ., PNR மற்றும் பயணி பெயர்களை விடவும்.",
    ticketOptional: "வாக்களிக்கப்பட்ட டிக்கெட் விவரங்கள் (விருப்பம்)",
    returnPromised: "முகவர் அல்லது ஒப்பந்தம் திரும்பும் டிக்கெட்டை வாக்களித்தது",
    ticketFeeOptional: "கூடுதல் டிக்கெட் கட்டணம் (ரூ., விருப்பம்)",
    needTicketText: "டிக்கெட் அல்லது வாக்களிக்கப்பட்ட விமான விவரங்களை ஒட்டவும்.",
    flightStatus: "டிக்கெட் சரிபார்ப்பு நிலை",
    matchedRoute: "பொருந்திய CMB பாதை",
    originAirport: "புறப்படும் விமான நிலையம்",
    destinationAirport: "சேரும் விமான நிலையம்",
    tripType: "பயண வகை",
    submit: "இப்போது சரிபார்க்கவும்",
    review: "விவரங்களை மதிப்பாய்வு செய்க",
    back: "பின்செல்",
    newCheck: "புதிய சரிபார்ப்பைத் தொடங்கு",
    retry: "மீண்டும் முயலவும்",
    loading: "அதிகாரப்பூர்வ பதிவுகள் சரிபார்க்கப்படுகின்றன…",
    needOneField: "குறைந்தது முகவர் பெயர், தொலைபேசி அல்லது முகவரியை உள்ளிடவும்.",
    invalidAmount: "0 அல்லது அதற்கு மேற்பட்ட கட்டணத்தை உள்ளிடவும்.",
    noPassport: "கடவுச்சீட்டு, தே.அ., PNR அல்லது பயணி பெயர்களைச் சேர்க்க வேண்டாம்.",
    matchStatus: "பொருத்த நிலை",
    licenseStatus: "உரிம நிலை",
    officialName: "அதிகாரப்பூர்வ பெயர்",
    officialPhones: "அதிகாரப்பூர்வ தொலைபேசிகள்",
    lastUpdated: "கடைசி புதுப்பிப்பு",
    cloneWarning: "பெயர் பொருந்தலாம், ஆனால் தொலைபேசி அல்லது முகவரி அதிகாரப்பூர்வ பதிவுடன் பொருந்தவில்லை.",
    notFound: "அதிகாரப்பூர்வ முகவர் பொருத்தம் கிடைக்கவில்லை. இது முழுமையான சரிபார்ப்பு அல்ல.",
    couldNotVerifyHint: "சில முக்கிய விவரங்கள் இல்லாததால் இந்த முடிவு முழுமையற்றது.",
    maxFee: "வெளியிடப்பட்ட அதிகபட்ச கட்டணம்",
    difference: "வேறுபாடு",
    outdatedFee: "வெளியிடப்பட்ட கட்டண முறை காலாவதியாக இருக்கலாம். தற்போதைய அனுமதிக்கப்பட்ட கட்டணத்தை SLBFE 1989 இல் உறுதிப்படுத்தவும்.",
    findings: "கண்டுபிடிப்புகள்",
    nextSteps: "அடுத்த படிகள்",
    source: "மூலம்",
    feedbackTitle: "இந்தச் சரிபார்ப்பு பயனுள்ளதாக இருந்ததா?",
    helpful: "ஆம்",
    notHelpful: "இல்லை",
    comment: "விருப்பக் கருத்து",
    commentHint: "கடவுச்சீட்டு, தே.அ. அல்லது தொடர்பு விவரங்களைச் சேர்க்க வேண்டாம்.",
    feedbackRecorded: "நன்றி. உங்கள் கருத்து பதிவு செய்யப்பட்டது.",
    chatPlaceholder: "முகவர், கட்டணம், வேலை, டிக்கெட் அல்லது ஒப்பந்தம் பற்றி கேளுங்கள்",
    newSession: "புதிய உரையாடல்",
    starterAgency: "முகவரைச் சரிபார்க்கவும்",
    starterFee: "ஆட்சேர்ப்பு கட்டணத்தைச் சரிபார்க்கவும்",
    starterVacancy: "வேலை காலியிடத்தைச் சரிபார்க்கவும்",
    starterContract: "ஒப்பந்த விதிகளைச் சரிபார்க்கவும்",
    starterFlight: "வாக்களிக்கப்பட்ட விமான டிக்கெட்டைச் சரிபார்க்கவும்",
    emergencyTitle: "உடனடி உதவி",
    emergencyBody: "நிறுத்தி இப்போது அதிகாரப்பூர்வ உதவியைத் தொடர்புகொள்ளவும். பணம் செலுத்த வேண்டாம். ஆவணங்களை அனுப்ப வேண்டாம்.",
    rateLimit: "உதவியாளர் கோரிக்கைகள் அதிகம். ஒரு நிமிடம் காத்திருந்து மீண்டும் முயலவும்.",
    offline: "SafeMigrate ஐ அணுக முடியவில்லை. இணைப்பைச் சரிபார்த்து மீண்டும் முயலவும்.",
    timeout: "கோரிக்கை நேரம் முடிந்தது. மீண்டும் முயலவும்.",
    serverError: "SafeMigrate இந்தக் கோரிக்கையை முடிக்க முடியவில்லை.",
    unauthorized: "SafeMigrate இந்தச் சரிபார்ப்பை அனுமதிக்க முடியவில்லை. அவசர உதவிக்கு SLBFE 1989 ஐ அழைக்கவும்.",
    home: "முகப்பு",
    contractOptional: "விருப்ப ஒப்பந்த விவரங்கள்",
    salary: "மாதச் சம்பளம்",
    hours: "நாளொன்றுக்கான வேலை நேரம்",
    passportClause: "ஒப்பந்தம் முதலாளி கடவுச்சீட்டை வைத்திருக்க அனுமதிக்கிறது",
    yes: "ஆம்",
    no: "இல்லை",
    skipToContent: "முதன்மை உள்ளடக்கத்திற்குச் செல்லவும்",
    howTitle: "SafeMigrate ஐ எப்படிப் பயன்படுத்துவது",
    howStep1: "ஒரு சரிபார்ப்பைத் தேர்ந்தெடுக்கவும். முகவர் பெயர், கட்டணம், வாக்களிக்கப்பட்ட டிக்கெட் அல்லது வேலைச் செய்தியுடன் தொடங்கவும்.",
    howStep2: "உங்களிடம் உள்ள விவரங்களை மட்டும் உள்ளிடவும். கடவுச்சீட்டு அல்லது தே.அ. எண்களை உள்ளிட வேண்டாம்.",
    howStep3: "தீர்ப்பு, கண்டுபிடிப்புகள் மற்றும் மூலங்களைப் படிக்கவும். அதிகாரப்பூர்வ உதவிக்கு SLBFE 1989 ஐ அழைக்கவும்.",
    agencyHint: "பணம் செலுத்தும் முன் முகவர் பெயர் அல்லது தொலைபேசியை SLBFE பதிவுகளுடன் சரிபார்க்கவும்.",
    feeHint: "உங்களிடம் கேட்கப்பட்ட கட்டணம் வெளியிடப்பட்ட வரம்பை விட அதிகமா எனப் பார்க்கவும்.",
    flightHint: "வாக்களிக்கப்பட்ட CMB பாதை, திரும்பும் டிக்கெட் மற்றும் கூடுதல் டிக்கெட் கட்டணம் வேலை வாய்ப்புடன் பொருந்துகிறதா எனச் சரிபார்க்கவும்.",
    fullHint: "வேலை விளம்பரம் அல்லது WhatsApp செய்தியை ஒட்டி ஒருங்கிணைந்த முடிவைப் பார்க்கவும்.",
    chatHint: "ஒரு கேள்வியைக் கேளுங்கள். முறையான சரிபார்ப்புக்கு படிவங்களைப் பயன்படுத்தவும்.",
    atLeastOne: "குறைந்தது ஒரு புலத்தை நிரப்பவும்.",
    findContacts: "அதிகாரப்பூர்வ தொடர்புகளைக் கண்டறியவும்",
    chatEmpty: "ஒரு கேள்வியைக் கேளுங்கள் அல்லது தொடக்கக் குறிப்பைத் தட்டவும். முறையான முடிவுக்கு சரிபார்ப்பு படிவங்களைப் பயன்படுத்தவும்.",
    send: "அனுப்பு",
    scoreLabel: "மதிப்பெண்",
    criticalOverride: "முக்கிய மேலெழுதல்",
    helpCountryHint: "நீங்கள் இருக்கும் அல்லது செல்லும் நாட்டைத் தேர்ந்தெடுக்கவும்.",
    reviewHint: "அதிகாரப்பூர்வ சரிபார்ப்பை இயக்கும் முன் இந்த விவரங்களைச் சரிபார்க்கவும்.",
    notProvided: "வழங்கப்படவில்லை",
    messageHint: "விளம்பரம் அல்லது WhatsApp உரையை ஒட்டவும். கடவுச்சீட்டு மற்றும் தே.அ. எண்களை விடவும்.",
    youLabel: "நீங்கள்",
    chatLoading: "பதிலுக்காக காத்திருக்கிறது…",
    noFindings: "இந்தச் சரிபார்ப்புக்கு கூடுதல் கண்டுபிடிப்புகள் வரவில்லை.",
    helpCountry: "நாடு",
    verdicts: {
      "No red flags found": "சிவப்பு எச்சரிக்கைகள் இல்லை",
      "Check these points": "இந்த புள்ளிகளைச் சரிபார்க்கவும்",
      "High risk, do not pay or sign": "அதிக ஆபத்து, பணம் செலுத்தவோ கையெழுத்திடவோ வேண்டாம்",
      "Could not verify": "சரிபார்க்க முடியவில்லை",
    },
  },
};

export function detectLanguage(): LanguageCode {
  if (typeof window === "undefined") return "en";
  const stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
  if (stored === "si" || stored === "ta" || stored === "en") return stored;
  const nav = window.navigator.language.toLowerCase();
  if (nav.startsWith("si")) return "si";
  if (nav.startsWith("ta")) return "ta";
  return "en";
}
