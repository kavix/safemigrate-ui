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
  scenarioTitle: string;
  backHome: string;
  moreDetails: string;
  hideDetails: string;
  startHere: string;
  menu: string;
  closeMenu: string;
  nextAction: string;
  callBeforePay: string;
  matchExact: string;
  matchFuzzy: string;
  matchClone: string;
  matchNotFound: string;
  verdictNextNoFlags: string;
  verdictNextCheck: string;
  verdictNextHigh: string;
  verdictNextUnknown: string;
  optionalLabel: string;
  planFlight: string;
  pasteTicket: string;
  itineraryHint: string;
  originAirportLabel: string;
  destinationAirportLabel: string;
  departureDate: string;
  returnDate: string;
  checkItinerary: string;
  needItinerary: string;
  sampleItinerary: string;
  fromLabel: string;
  toLabel: string;
  colomboOrigin: string;
  atLeastOne: string;
  findContacts: string;
  chatEmpty: string;
  send: string;
  helpCountryHint: string;
  reviewHint: string;
  notProvided: string;
  messageHint: string;
  youLabel: string;
  chatLoading: string;
  noFindings: string;
  helpCountry: string;
  identityTitle: string;
  identityHint: string;
  identityNav: string;
  identityProtected: string;
  identityOffline: string;
  identityDisabled: string;
  identityNoLogin: string;
  identityCoversChecks: string;
  identityCoversChat: string;
  identityCoversBooking: string;
  identityCoversFacts: string;
  identityBannerOn: string;
  identityBannerOff: string;
  bookTitle: string;
  bookHint: string;
  startBook: string;
  searchFlights: string;
  passengers: string;
  holdSeat: string;
  payAgency: string;
  payBank: string;
  bookingHeld: string;
  bookingPaid: string;
  bookingRef: string;
  fareLkr: string;
  seatsLeft: string;
  officialFacts: string;
  officialFactsHint: string;
  signIn: string;
  signOut: string;
  signedIn: string;
  signedInAs: string;
  signedInWithThunderId: string;
  loginOptional: string;
  loginRequired: string;
  signInToContinue: string;
  identityLoginRequired: string;
  permissionChat: string;
  permissionChecks: string;
  permissionBooking: string;
  tracesTitle: string;
  tracesHint: string;
  specialistLabel: string;
  toolLabel: string;
  deterministicVerdict: string;
  loginFailed: string;
  loginUnavailable: string;
  agentsTitle: string;
  agentsHint: string;
  agentsLink: string;
  agentsCredentialsReady: string;
  agentsCredentialsMissing: string;
  agentsCardPublic: string;
  agentsCardUnreachable: string;
  agentsTasksProtected: string;
  agentsTasksOpen: string;
  agentsNoA2a: string;
  agentsRoleCoordinator: string;
  agentsRoleAgency: string;
  agentsRoleFlight: string;
  agentsRoleTelegram: string;
  agentsRoleApi: string;
  wordingTitle: string;
  wordingHint: string;
  startWording: string;
  wordingNeedText: string;
  wordingEmergency: string;
  wordingEmergencyClear: string;
  wordingScam: string;
  wordingScamClear: string;
  wordingConfidence: string;
  wordingNextEmergency: string;
  wordingNextScam: string;
  wordingNextClear: string;
  wordingDisclaimer: string;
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
      "Do not enter passport numbers, NIC numbers, ticket booking numbers, passenger names, or full names. SafeMigrate does not store those details. Document photos are not collected in this web app.",
    startAgency: "Is this agency real?",
    startFee: "They asked me to pay a fee",
    startFlight: "They promised me a ticket",
    startFull: "I got a job offer",
    startChat: "I have a question",
    agencyTitle: "Agency",
    feeTitle: "Fee",
    flightTitle: "Promised ticket",
    fullTitle: "Job offer",
    chatTitle: "Ask",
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
    ticketHint: "Paste the ticket, itinerary, or offer text. Include the cities if they appear. Leave out passport, NIC, booking numbers, and passenger names.",
    ticketOptional: "Promised ticket details (optional)",
    returnPromised: "The agency or contract promised a return ticket",
    ticketFeeOptional: "Extra ticket fee demanded (LKR, optional)",
    needTicketText: "Paste the ticket or promised flight details.",
    flightStatus: "Ticket check",
    matchedRoute: "Promised route",
    originAirport: "From",
    destinationAirport: "To",
    tripType: "Journey",
    submit: "Check now",
    review: "Review details",
    back: "Back",
    newCheck: "Start a new check",
    retry: "Try again",
    loading: "Checking official records…",
    needOneField: "Enter at least an agency name, phone, or address.",
    invalidAmount: "Enter a fee amount of 0 or more.",
    noPassport: "Do not include passport, NIC, booking numbers, or passenger names.",
    matchStatus: "Agency record",
    licenseStatus: "License",
    officialName: "Official name",
    officialPhones: "Official phones",
    lastUpdated: "Last updated",
    cloneWarning: "The name may match, but the phone or address does not match the official record.",
    notFound: "No official agency match was found. This is not the same as a completed verification.",
    couldNotVerifyHint: "Some key details were missing, so this result is incomplete.",
    maxFee: "Published maximum fee",
    difference: "Difference",
    outdatedFee: "The published fee formula may be outdated. Confirm the current approved fee with SLBFE 1989.",
    findings: "What we found",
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
    starterFlight: "Check a promised flight itinerary",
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
    howStep1: "Choose the situation that matches yours: a job offer, an agency, a fee, a promised ticket, or urgent help.",
    howStep2: "Enter only the details you have. Do not enter passport or NIC numbers.",
    howStep3: "Read the result and the official sources. Call SLBFE 1989 for help.",
    agencyHint: "Check the agency name or phone against SLBFE records before you pay.",
    feeHint: "See whether the fee you were asked to pay is above the published limit.",
    flightHint: "Check the promised Colombo flight, return ticket, and any extra ticket fee before you pay.",
    fullHint: "Paste the WhatsApp message or job ad and check the agency, fee, ticket, and contract together.",
    chatHint: "Ask a question. For a full check, choose a situation from the home page.",
    scenarioTitle: "What happened?",
    backHome: "Choose another situation",
    moreDetails: "Add more details (optional)",
    hideDetails: "Hide extra details",
    startHere: "Start here",
    menu: "Menu",
    closeMenu: "Close menu",
    nextAction: "What to do next",
    callBeforePay: "Call SLBFE 1989 before you pay or sign.",
    matchExact: "Official record matched",
    matchFuzzy: "Possible match. Confirm the official name and phone.",
    matchClone: "The name may match, but other details do not match the official record.",
    matchNotFound: "No official agency match was found.",
    verdictNextNoFlags: "Keep the official contacts. Call SLBFE 1989 if anything changes.",
    verdictNextCheck: "Read each finding, then call SLBFE 1989 before you pay or sign.",
    verdictNextHigh: "Stop. Do not pay or sign. Call SLBFE 1989 now.",
    verdictNextUnknown: "Some details were missing. Add what you have, or call SLBFE 1989.",
    optionalLabel: "Optional",
    planFlight: "Enter the promised route",
    pasteTicket: "Paste the ticket details",
    itineraryHint: "Pick the city and dates from the job offer. Flights leave from Colombo.",
    originAirportLabel: "From",
    destinationAirportLabel: "To",
    departureDate: "Departure date",
    returnDate: "Return date (optional)",
    checkItinerary: "Check this itinerary",
    needItinerary: "Choose a destination and departure date.",
    sampleItinerary: "Use a sample Colombo to Dubai itinerary",
    fromLabel: "From",
    toLabel: "To",
    colomboOrigin: "Colombo",
    atLeastOne: "Fill in at least one field.",
    findContacts: "Find official contacts",
    chatEmpty: "Ask a question, or tap a starter. For a full check, go back to the home page.",
    send: "Send",
    helpCountryHint: "Choose the country you are in or travelling to.",
    reviewHint: "Check these details before running the official check.",
    notProvided: "Not provided",
    messageHint: "Paste the advertisement or WhatsApp text. Leave out passport and NIC numbers.",
    youLabel: "You",
    chatLoading: "Waiting for a reply…",
    noFindings: "No extra findings were returned for this check.",
    helpCountry: "Country",
    identityTitle: "ThunderID protection",
    identityHint: "See how SafeMigrate authorizes official checks, chat, booking, and official facts.",
    identityNav: "ThunderID",
    identityProtected: "ThunderID is protecting this website.",
    identityOffline: "ThunderID is switched on, but the identity service could not be reached.",
    identityDisabled: "ThunderID protection is switched off on this copy of SafeMigrate.",
    identityNoLogin: "When ThunderID is switched off, checks can run without worker sign-in. Secrets stay on the server.",
    identityCoversChecks: "Agency, fee, ticket, and job-offer checks are authorized before they run.",
    identityCoversChat: "Assistant chat is authorized before the coordinator replies.",
    identityCoversBooking: "Flight search, booking, and payment confirmation are authorized before they run.",
    identityCoversFacts: "Official SLBFE guidance is retrieved with citations. Verdicts still come from fixed rules.",
    identityBannerOn: "ThunderID is protecting checks, chat, and booking.",
    identityBannerOff: "ThunderID status is unavailable. Official checks still follow the same safety rules.",
    bookTitle: "Book a Colombo flight",
    bookHint: "Search a Colombo departure, hold seats, and confirm payment without entering passport, NIC, or card numbers.",
    startBook: "I need to book a flight",
    searchFlights: "Search flights",
    passengers: "Passengers",
    holdSeat: "Hold these seats",
    payAgency: "Pay at the agency counter",
    payBank: "Confirm bank transfer",
    bookingHeld: "Seats are held. Confirm payment to finish.",
    bookingPaid: "Payment confirmed. Keep this booking reference.",
    bookingRef: "Booking reference",
    fareLkr: "Fare (LKR)",
    seatsLeft: "Seats left",
    officialFacts: "Official guidance",
    officialFactsHint: "These facts come from official sources. They do not replace a check or SLBFE 1989.",
    signIn: "Sign in",
    signOut: "Sign out",
    signedIn: "Signed in",
    signedInAs: "Signed in as",
    signedInWithThunderId: "Signed in with ThunderID.",
    loginOptional: "Sign-in is optional.",
    loginRequired: "Sign in with ThunderID before chat, checks, or booking.",
    signInToContinue: "Sign in to continue",
    identityLoginRequired: "Sign in first. Chat needs the agent:access permission. Checks, booking, and official facts need verify:read.",
    permissionChat: "Chat permission",
    permissionChecks: "Checks permission",
    permissionBooking: "Booking permission",
    tracesTitle: "What the agents did",
    tracesHint: "Each step shows the specialist, the tool it called, and the official source that came back.",
    specialistLabel: "Specialist",
    toolLabel: "Tool",
    deterministicVerdict: "Official verdict",
    loginFailed: "ThunderID sign-in did not finish. Try again.",
    loginUnavailable: "ThunderID sign-in is not configured on this copy of SafeMigrate.",
    agentsTitle: "SafeMigrate agents",
    agentsHint: "See which SafeMigrate agents are registered with ThunderID and whether their agent-to-agent calls are protected. Secrets stay on the server.",
    agentsLink: "See registered agents",
    agentsCredentialsReady: "ThunderID credentials are configured.",
    agentsCredentialsMissing: "ThunderID credentials are not configured.",
    agentsCardPublic: "The agent card is public.",
    agentsCardUnreachable: "The agent card could not be reached.",
    agentsTasksProtected: "Task calls require a ThunderID token.",
    agentsTasksOpen: "Task calls are not requiring a ThunderID token.",
    agentsNoA2a: "This agent calls other services. It does not host an A2A endpoint.",
    agentsRoleCoordinator: "Coordinator",
    agentsRoleAgency: "Agency and fee checks",
    agentsRoleFlight: "Flight ticket checks",
    agentsRoleTelegram: "Telegram assistant",
    agentsRoleApi: "Website API",
    wordingTitle: "Check the wording",
    wordingHint:
      "Paste a job ad or WhatsApp message. This looks for urgent danger or scam-like wording. It does not give a verdict.",
    startWording: "Does this message sound dangerous?",
    wordingNeedText: "Paste the job ad or message first.",
    wordingEmergency: "This wording may describe urgent danger.",
    wordingEmergencyClear: "No urgent-danger wording was flagged.",
    wordingScam: "This wording may include scam-like recruitment pressure.",
    wordingScamClear: "No scam-like wording was flagged.",
    wordingConfidence: "Confidence",
    wordingNextEmergency: "If you are in danger or your passport is held, call SLBFE 1989 now.",
    wordingNextScam: "Do not pay or sign yet. Run the full job-offer check and call SLBFE 1989.",
    wordingNextClear: "This is not a completed check. Use the job-offer check before you pay or sign.",
    wordingDisclaimer:
      "This wording check is advisory. SafeMigrate never declares a job or agency safe. Call SLBFE 1989.",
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
      "ගමන් බලපත්‍ර අංක, ජා.හැ. අංක, ටිකට් වෙන්කිරීමේ අංක, මගී නම් හෝ සම්පූර්ණ නම් ඇතුළත් නොකරන්න. SafeMigrate එම විස්තර ගබඩා නොකරයි. මෙම වෙබ් යෙදුම ලේඛන ඡායාරූප එකතු නොකරයි.",
    startAgency: "මේ ආයතනය නියමද?",
    startFee: "ඔවුන් ගාස්තුවක් ඉල්ලුවා",
    startFlight: "ඔවුන් ටිකට් පතක් පොරොන්දු වුණා",
    startFull: "මට රැකියා යෝජනාවක් ලැබුණා",
    startChat: "මට ප්‍රශ්නයක් තියෙනවා",
    agencyTitle: "ආයතනය",
    feeTitle: "ගාස්තුව",
    flightTitle: "පොරොන්දු වූ ටිකට් පත",
    fullTitle: "රැකියා යෝජනාව",
    chatTitle: "අසන්න",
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
    ticketHint: "ටිකට් පත, ගමන් විස්තරය හෝ යෝජනා පෙළ අලවන්න. නගර නම් පෙනේ නම් ඇතුළත් කරන්න. ගමන් බලපත්‍ර, ජා.හැ., වෙන්කිරීමේ අංක සහ මගී නම් ඉවත් කරන්න.",
    ticketOptional: "පොරොන්දු වූ ටිකට් විස්තර (විකල්ප)",
    returnPromised: "ආයතනය හෝ ගිවිසුම ආපසු ටිකට් පතක් පොරොන්දු විය",
    ticketFeeOptional: "අමතර ටිකට් ගාස්තුව (රු., විකල්ප)",
    needTicketText: "ටිකට් පත හෝ පොරොන්දු වූ ගුවන් විස්තර අලවන්න.",
    flightStatus: "ටිකට් පරීක්ෂාව",
    matchedRoute: "පොරොන්දු වූ මාර්ගය",
    originAirport: "සිට",
    destinationAirport: "දක්වා",
    tripType: "ගමන",
    submit: "දැන් පරීක්ෂා කරන්න",
    review: "විස්තර සමාලෝචනය",
    back: "ආපසු",
    newCheck: "නව පරීක්ෂාවක් අරඹන්න",
    retry: "නැවත උත්සාහ කරන්න",
    loading: "නිල වාර්තා පරීක්ෂා කරමින්…",
    needOneField: "අවම වශයෙන් ආයතන නම, දුරකථනය හෝ ලිපිනය ඇතුළත් කරන්න.",
    invalidAmount: "0 හෝ ඊට වැඩි ගාස්තුවක් ඇතුළත් කරන්න.",
    noPassport: "ගමන් බලපත්‍ර, ජා.හැ., වෙන්කිරීමේ අංක හෝ මගී නම් ඇතුළත් නොකරන්න.",
    matchStatus: "ආයතන වාර්තාව",
    licenseStatus: "බලපත්‍රය",
    officialName: "නිල නම",
    officialPhones: "නිල දුරකථන",
    lastUpdated: "අවසන් යාවත්කාලීනය",
    cloneWarning: "නම ගැලපිය හැක, නමුත් දුරකථනය හෝ ලිපිනය නිල වාර්තාවට නොගැලපේ.",
    notFound: "නිල ආයතන ගැලපීමක් හමු නොවීය. මෙය සම්පූර්ණ සත්‍යාපනයක් නොවේ.",
    couldNotVerifyHint: "ප්‍රධාන විස්තර සමහරක් නොමැති නිසා මෙම ප්‍රතිඵලය අසම්පූර්ණයි.",
    maxFee: "ප්‍රකාශිත උපරිම ගාස්තුව",
    difference: "වෙනස",
    outdatedFee: "ප්‍රකාශිත ගාස්තු සූත්‍රය යල් පැන තිබිය හැක. වත්මන් අනුමත ගාස්තුව SLBFE 1989 වෙතින් තහවුරු කරන්න.",
    findings: "අපට හමු වූ දේ",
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
    starterFlight: "පොරොන්දු වූ ගුවන් ගමන් විස්තරය පරීක්ෂා කරන්න",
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
    howStep1: "ඔබේ තත්ත්වයට ගැලපෙන අවස්ථාව තෝරන්න: රැකියා යෝජනාව, ආයතනය, ගාස්තුව, පොරොන්දු වූ ටිකට් පත හෝ හදිසි උදව්.",
    howStep2: "ඔබ සතු විස්තර පමණක් ඇතුළත් කරන්න. ගමන් බලපත්‍ර හෝ ජා.හැ. අංක ඇතුළත් නොකරන්න.",
    howStep3: "ප්‍රතිඵලය සහ නිල මූලාශ්‍ර කියවන්න. උදව් සඳහා SLBFE 1989 අමතන්න.",
    agencyHint: "මුදල් ගෙවීමට පෙර ආයතන නම හෝ දුරකථනය SLBFE වාර්තා සමඟ පරීක්ෂා කරන්න.",
    feeHint: "ඔබෙන් ඉල්ලූ ගාස්තුව ප්‍රකාශිත සීමාවට වඩා වැඩිදැයි බලන්න.",
    flightHint: "මුදල් ගෙවීමට පෙර පොරොන්දු වූ කොළඹ ගුවන් ගමන, ආපසු ටිකට් පත සහ අමතර ටිකට් ගාස්තුව පරීක්ෂා කරන්න.",
    fullHint: "WhatsApp පණිවිඩය හෝ රැකියා දැන්වීම අලවා ආයතනය, ගාස්තුව, ටිකට් පත සහ ගිවිසුම එකට පරීක්ෂා කරන්න.",
    chatHint: "ප්‍රශ්නයක් අසන්න. සම්පූර්ණ පරීක්ෂාවක් සඳහා මුල් පිටුවෙන් තත්ත්වයක් තෝරන්න.",
    scenarioTitle: "මොකද වුණේ?",
    backHome: "වෙනත් තත්ත්වයක් තෝරන්න",
    moreDetails: "තවත් විස්තර එක් කරන්න (විකල්ප)",
    hideDetails: "අමතර විස්තර සඟවන්න",
    startHere: "මෙතැනින් අරඹන්න",
    menu: "මෙනුව",
    closeMenu: "මෙනුව වසන්න",
    nextAction: "ඊළඟට කළ යුත්තේ කුමක්ද",
    callBeforePay: "මුදල් ගෙවීමට හෝ අත්සන් කිරීමට පෙර SLBFE 1989 අමතන්න.",
    matchExact: "නිල වාර්තාව ගැලපුණි",
    matchFuzzy: "ගැලපීමක් විය හැක. නිල නම සහ දුරකථනය තහවුරු කරන්න.",
    matchClone: "නම ගැලපිය හැක, නමුත් අනෙක් විස්තර නිල වාර්තාවට නොගැලපේ.",
    matchNotFound: "නිල ආයතන ගැලපීමක් හමු නොවීය.",
    verdictNextNoFlags: "නිල සම්බන්ධතා තබා ගන්න. යමක් වෙනස් වුවහොත් SLBFE 1989 අමතන්න.",
    verdictNextCheck: "සෑම සොයාගැනීමක්ම කියවා, මුදල් ගෙවීමට හෝ අත්සන් කිරීමට පෙර SLBFE 1989 අමතන්න.",
    verdictNextHigh: "නවත්වන්න. ගෙවන්න එපා. අත්සන් කරන්න එපා. දැන් SLBFE 1989 අමතන්න.",
    verdictNextUnknown: "සමහර විස්තර නොමැත. ඔබ සතු දේ එක් කරන්න, නැතහොත් SLBFE 1989 අමතන්න.",
    optionalLabel: "විකල්ප",
    planFlight: "පොරොන්දු වූ මාර්ගය ඇතුළත් කරන්න",
    pasteTicket: "ටිකට් විස්තර අලවන්න",
    itineraryHint: "රැකියා යෝජනාවෙන් නගරය සහ දින තෝරන්න. ගුවන් ගමන් කොළඹින් පිටත් වේ.",
    originAirportLabel: "සිට",
    destinationAirportLabel: "දක්වා",
    departureDate: "පිටත්වන දිනය",
    returnDate: "ආපසු දිනය (විකල්ප)",
    checkItinerary: "මෙම ගමන් විස්තරය පරීක්ෂා කරන්න",
    needItinerary: "ගමනාන්තය සහ පිටත්වන දිනය තෝරන්න.",
    sampleItinerary: "කොළඹ සිට ඩුබායි නියැදි ගමන් විස්තරය භාවිතා කරන්න",
    fromLabel: "සිට",
    toLabel: "දක්වා",
    colomboOrigin: "කොළඹ",
    atLeastOne: "අවම වශයෙන් එක් ක්ෂේත්‍රයක් පුරවන්න.",
    findContacts: "නිල සම්බන්ධතා සොයන්න",
    chatEmpty: "ප්‍රශ්නයක් අසන්න, නැතහොත් ආරම්භක යෝජනාවක් තට්ටු කරන්න. සම්පූර්ණ පරීක්ෂාවක් සඳහා මුල් පිටුවට යන්න.",
    send: "යවන්න",
    helpCountryHint: "ඔබ සිටින හෝ යන රට තෝරන්න.",
    reviewHint: "නිල පරීක්ෂාව ධාවනය කිරීමට පෙර මෙම විස්තර පරීක්ෂා කරන්න.",
    notProvided: "සපයා නැත",
    messageHint: "දැන්වීම හෝ WhatsApp පෙළ අලවන්න. ගමන් බලපත්‍ර සහ ජා.හැ. අංක ඉවත් කරන්න.",
    youLabel: "ඔබ",
    chatLoading: "පිළිතුරක් එන තෙක් රැඳී සිටින්න…",
    noFindings: "මෙම පරීක්ෂාව සඳහා අමතර සොයාගැනීම් ලැබුණේ නැත.",
    helpCountry: "රට",
    identityTitle: "ThunderID ආරක්ෂාව",
    identityHint: "නිල පරීක්ෂා, සංවාදය, වෙන්කිරීම සහ නිල කරුණු SafeMigrate අවසර දෙන ආකාරය බලන්න.",
    identityNav: "ThunderID",
    identityProtected: "ThunderID මෙම වෙබ් අඩවිය ආරක්ෂා කරයි.",
    identityOffline: "ThunderID ක්‍රියාත්මකයි, නමුත් අනන්‍යතා සේවාවට ළඟා විය නොහැකි විය.",
    identityDisabled: "මෙම SafeMigrate පිටපතේ ThunderID ආරක්ෂාව ක්‍රියාවිරහිතයි.",
    identityNoLogin: "ThunderID ක්‍රියාවිරහිත විට පරීක්ෂා සේවක පිවිසීමකින් තොරව ධාවනය විය හැක. රහස්‍ය තොරතුරු සේවාදායකයේ පවතී.",
    identityCoversChecks: "ආයතන, ගාස්තු, ටිකට් සහ රැකියා යෝජනා පරීක්ෂා ධාවනයට පෙර අවසර දේ.",
    identityCoversChat: "සම්බන්ධීකාරකයා පිළිතුරු දීමට පෙර සහායක සංවාදය අවසර දේ.",
    identityCoversBooking: "ගුවන් සෙවීම, වෙන්කිරීම සහ ගෙවීම් තහවුරු කිරීම ධාවනයට පෙර අවසර දේ.",
    identityCoversFacts: "නිල SLBFE මඟ පෙන්වීම් උපුටා දැක්වීම් සමඟ ලබා ගනී. තීන්දු තවමත් ස්ථාවර නීතිවලින් එයි.",
    identityBannerOn: "ThunderID පරීක්ෂා, සංවාදය සහ වෙන්කිරීම ආරක්ෂා කරයි.",
    identityBannerOff: "ThunderID තත්ත්වය ලබා ගත නොහැක. නිල පරීක්ෂා එකම ආරක්ෂක නීති අනුගමනය කරයි.",
    bookTitle: "කොළඹ ගුවන් ගමනක් වෙන්කරන්න",
    bookHint: "කොළඹ පිටත්වීමක් සොයා, ආසන රඳවා, ගමන් බලපත්‍ර, ජා.හැ. හෝ කාඩ් අංක ඇතුළත් නොකර ගෙවීම තහවුරු කරන්න.",
    startBook: "මට ගුවන් ගමනක් වෙන්කරන්න ඕනෑ",
    searchFlights: "ගුවන් ගමන් සොයන්න",
    passengers: "මගීන්",
    holdSeat: "මෙම ආසන රඳවන්න",
    payAgency: "ආයතන කවුන්ටරයේ ගෙවන්න",
    payBank: "බැංකු මාරුව තහවුරු කරන්න",
    bookingHeld: "ආසන රඳවා ඇත. අවසන් කිරීමට ගෙවීම තහවුරු කරන්න.",
    bookingPaid: "ගෙවීම තහවුරු විය. මෙම වෙන්කිරීමේ යොමුව තබා ගන්න.",
    bookingRef: "වෙන්කිරීමේ යොමුව",
    fareLkr: "ගාස්තුව (රු.)",
    seatsLeft: "ඉතිරි ආසන",
    officialFacts: "නිල මඟ පෙන්වීම",
    officialFactsHint: "මෙම කරුණු නිල මූලාශ්‍රවලින් එයි. ඒවා පරීක්ෂාවක් හෝ SLBFE 1989 වෙනුවට නොවේ.",
    signIn: "පිවිසෙන්න",
    signOut: "ඉවත් වන්න",
    signedIn: "පිවිසී ඇත",
    signedInAs: "පිවිසී ඇත්තේ",
    signedInWithThunderId: "ThunderID සමඟ පිවිසී ඇත.",
    loginOptional: "පිවිසීම විකල්පයකි.",
    loginRequired: "සංවාදය, පරීක්ෂා හෝ වෙන්කිරීමට පෙර ThunderID සමඟ පිවිසෙන්න.",
    signInToContinue: "ඉදිරියට යාමට පිවිසෙන්න",
    identityLoginRequired: "පළමුව පිවිසෙන්න. සංවාදයට agent:access අවසරය අවශ්‍යයි. පරීක්ෂා, වෙන්කිරීම සහ නිල කරුණු සඳහා verify:read අවශ්‍යයි.",
    permissionChat: "සංවාද අවසරය",
    permissionChecks: "පරීක්ෂා අවසරය",
    permissionBooking: "වෙන්කිරීමේ අවසරය",
    tracesTitle: "නියෝජිතයන් කළ දේ",
    tracesHint: "සෑම පියවරකම විශේෂඥයා, භාවිත කළ මෙවලම සහ ආපසු ලැබුණු නිල මූලාශ්‍රය පෙන්වයි.",
    specialistLabel: "විශේෂඥයා",
    toolLabel: "මෙවලම",
    deterministicVerdict: "නිල තීන්දුව",
    loginFailed: "ThunderID පිවිසීම අවසන් නොවීය. නැවත උත්සාහ කරන්න.",
    loginUnavailable: "මෙම SafeMigrate පිටපතේ ThunderID පිවිසීම සකසා නැත.",
    agentsTitle: "SafeMigrate නියෝජිතයන්",
    agentsHint: "ThunderID සමඟ ලියාපදිංචි SafeMigrate නියෝජිතයන් සහ ඔවුන්ගේ නියෝජිත-නියෝජිත ඇමතුම් ආරක්ෂිතදැයි බලන්න. රහස්‍ය තොරතුරු සේවාදායකයේ පවතී.",
    agentsLink: "ලියාපදිංචි නියෝජිතයන් බලන්න",
    agentsCredentialsReady: "ThunderID අක්තපත්‍ර සකසා ඇත.",
    agentsCredentialsMissing: "ThunderID අක්තපත්‍ර සකසා නැත.",
    agentsCardPublic: "නියෝජිත කාඩ්පත ප්‍රසිද්ධය.",
    agentsCardUnreachable: "නියෝජිත කාඩ්පතට ළඟා විය නොහැකි විය.",
    agentsTasksProtected: "කාර්ය ඇමතුම් සඳහා ThunderID ටෝකනයක් අවශ්‍යයි.",
    agentsTasksOpen: "කාර්ය ඇමතුම් ThunderID ටෝකනයක් ඉල්ලන්නේ නැත.",
    agentsNoA2a: "මෙම නියෝජිතයා අනෙකුත් සේවා අමතයි. එය A2A අන්ත ලක්ෂ්‍යයක් ධාරණය නොකරයි.",
    agentsRoleCoordinator: "සම්බන්ධීකාරක",
    agentsRoleAgency: "ආයතන සහ ගාස්තු පරීක්ෂා",
    agentsRoleFlight: "ගුවන් ටිකට් පරීක්ෂා",
    agentsRoleTelegram: "Telegram සහායක",
    agentsRoleApi: "වෙබ් අඩවි API",
    wordingTitle: "වචන පරීක්ෂා කරන්න",
    wordingHint:
      "රැකියා දැන්වීමක් හෝ WhatsApp පණිවිඩයක් අලවන්න. මෙය හදිසි අනතුරක් හෝ වංචා සහිත වචන සොයයි. එය තීන්දුවක් නොදේ.",
    startWording: "මෙම පණිවිඩය අනතුරුදායකද?",
    wordingNeedText: "පළමුව රැකියා දැන්වීම හෝ පණිවිඩය අලවන්න.",
    wordingEmergency: "මෙම වචන හදිසි අනතුරක් විස්තර කරනවා විය හැක.",
    wordingEmergencyClear: "හදිසි අනතුරු වචන සලකුණු නොවීය.",
    wordingScam: "මෙම වචනවල වංචා සහිත බඳවා ගැනීමේ පීඩනයක් තිබිය හැක.",
    wordingScamClear: "වංචා සහිත වචන සලකුණු නොවීය.",
    wordingConfidence: "විශ්වාසය",
    wordingNextEmergency: "ඔබ අනතුරේ නම් හෝ ගමන් බලපත්‍රය රඳවා ඇත්නම් දැන්ම SLBFE 1989 අමතන්න.",
    wordingNextScam: "තවම ගෙවන්න එපා අත්සන් කරන්න එපා. සම්පූර්ණ රැකියා යෝජනා පරීක්ෂාව කර SLBFE 1989 අමතන්න.",
    wordingNextClear: "මෙය සම්පූර්ණ පරීක්ෂාවක් නොවේ. ගෙවීමට හෝ අත්සන් කිරීමට පෙර රැකියා යෝජනා පරීක්ෂාව භාවිත කරන්න.",
    wordingDisclaimer:
      "මෙම වචන පරීක්ෂාව උපදේශනාත්මකයි. SafeMigrate කිසි විටෙක රැකියාවක් හෝ ආයතනයක් ආරක්ෂිත යැයි නොකියයි. SLBFE 1989 අමතන්න.",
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
      "கடவுச்சீட்டு எண், தே.அ. எண், டிக்கெட் முன்பதிவு எண், பயணி பெயர் அல்லது முழுப் பெயரை உள்ளிட வேண்டாம். SafeMigrate அவற்றைச் சேமிக்காது. இந்த வலைச் செயலி ஆவணப் படங்களைச் சேகரிப்பதில்லை.",
    startAgency: "இந்த முகவர் உண்மையானவரா?",
    startFee: "அவர்கள் கட்டணம் கேட்டார்கள்",
    startFlight: "அவர்கள் டிக்கெட் வாக்களித்தார்கள்",
    startFull: "எனக்கு வேலை வாய்ப்பு கிடைத்தது",
    startChat: "எனக்கு ஒரு கேள்வி உள்ளது",
    agencyTitle: "முகவர்",
    feeTitle: "கட்டணம்",
    flightTitle: "வாக்களிக்கப்பட்ட டிக்கெட்",
    fullTitle: "வேலை வாய்ப்பு",
    chatTitle: "கேளுங்கள்",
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
    ticketHint: "டிக்கெட், பயண விவரம் அல்லது வாய்ப்பு உரையை ஒட்டவும். நகரப் பெயர்கள் இருந்தால் சேர்க்கவும். கடவுச்சீட்டு, தே.அ., முன்பதிவு எண் மற்றும் பயணி பெயர்களை விடவும்.",
    ticketOptional: "வாக்களிக்கப்பட்ட டிக்கெட் விவரங்கள் (விருப்பம்)",
    returnPromised: "முகவர் அல்லது ஒப்பந்தம் திரும்பும் டிக்கெட்டை வாக்களித்தது",
    ticketFeeOptional: "கூடுதல் டிக்கெட் கட்டணம் (ரூ., விருப்பம்)",
    needTicketText: "டிக்கெட் அல்லது வாக்களிக்கப்பட்ட விமான விவரங்களை ஒட்டவும்.",
    flightStatus: "டிக்கெட் சரிபார்ப்பு",
    matchedRoute: "வாக்களிக்கப்பட்ட பாதை",
    originAirport: "இருந்து",
    destinationAirport: "வரை",
    tripType: "பயணம்",
    submit: "இப்போது சரிபார்க்கவும்",
    review: "விவரங்களை மதிப்பாய்வு செய்க",
    back: "பின்செல்",
    newCheck: "புதிய சரிபார்ப்பைத் தொடங்கு",
    retry: "மீண்டும் முயலவும்",
    loading: "அதிகாரப்பூர்வ பதிவுகள் சரிபார்க்கப்படுகின்றன…",
    needOneField: "குறைந்தது முகவர் பெயர், தொலைபேசி அல்லது முகவரியை உள்ளிடவும்.",
    invalidAmount: "0 அல்லது அதற்கு மேற்பட்ட கட்டணத்தை உள்ளிடவும்.",
    noPassport: "கடவுச்சீட்டு, தே.அ., முன்பதிவு எண் அல்லது பயணி பெயர்களைச் சேர்க்க வேண்டாம்.",
    matchStatus: "முகவர் பதிவு",
    licenseStatus: "உரிமம்",
    officialName: "அதிகாரப்பூர்வ பெயர்",
    officialPhones: "அதிகாரப்பூர்வ தொலைபேசிகள்",
    lastUpdated: "கடைசி புதுப்பிப்பு",
    cloneWarning: "பெயர் பொருந்தலாம், ஆனால் தொலைபேசி அல்லது முகவரி அதிகாரப்பூர்வ பதிவுடன் பொருந்தவில்லை.",
    notFound: "அதிகாரப்பூர்வ முகவர் பொருத்தம் கிடைக்கவில்லை. இது முழுமையான சரிபார்ப்பு அல்ல.",
    couldNotVerifyHint: "சில முக்கிய விவரங்கள் இல்லாததால் இந்த முடிவு முழுமையற்றது.",
    maxFee: "வெளியிடப்பட்ட அதிகபட்ச கட்டணம்",
    difference: "வேறுபாடு",
    outdatedFee: "வெளியிடப்பட்ட கட்டண முறை காலாவதியாக இருக்கலாம். தற்போதைய அனுமதிக்கப்பட்ட கட்டணத்தை SLBFE 1989 இல் உறுதிப்படுத்தவும்.",
    findings: "நாங்கள் கண்டவை",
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
    starterFlight: "வாக்களிக்கப்பட்ட விமானப் பயண விவரத்தைச் சரிபார்க்கவும்",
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
    howStep1: "உங்கள் நிலைக்கு பொருந்தும் சூழ்நிலையைத் தேர்ந்தெடுக்கவும்: வேலை வாய்ப்பு, முகவர், கட்டணம், வாக்களிக்கப்பட்ட டிக்கெட் அல்லது அவசர உதவி.",
    howStep2: "உங்களிடம் உள்ள விவரங்களை மட்டும் உள்ளிடவும். கடவுச்சீட்டு அல்லது தே.அ. எண்களை உள்ளிட வேண்டாம்.",
    howStep3: "முடிவையும் அதிகாரப்பூர்வ மூலங்களையும் படிக்கவும். உதவிக்கு SLBFE 1989 ஐ அழைக்கவும்.",
    agencyHint: "பணம் செலுத்தும் முன் முகவர் பெயர் அல்லது தொலைபேசியை SLBFE பதிவுகளுடன் சரிபார்க்கவும்.",
    feeHint: "உங்களிடம் கேட்கப்பட்ட கட்டணம் வெளியிடப்பட்ட வரம்பை விட அதிகமா எனப் பார்க்கவும்.",
    flightHint: "பணம் செலுத்தும் முன் வாக்களிக்கப்பட்ட கொழும்பு விமானம், திரும்பும் டிக்கெட் மற்றும் கூடுதல் டிக்கெட் கட்டணத்தைச் சரிபார்க்கவும்.",
    fullHint: "WhatsApp செய்தி அல்லது வேலை விளம்பரத்தை ஒட்டி முகவர், கட்டணம், டிக்கெட் மற்றும் ஒப்பந்தத்தை ஒன்றாகச் சரிபார்க்கவும்.",
    chatHint: "ஒரு கேள்வியைக் கேளுங்கள். முழு சரிபார்ப்புக்கு முகப்புப் பக்கத்திலிருந்து ஒரு சூழ்நிலையைத் தேர்ந்தெடுக்கவும்.",
    scenarioTitle: "என்ன நடந்தது?",
    backHome: "வேறு சூழ்நிலையைத் தேர்ந்தெடுக்கவும்",
    moreDetails: "மேலும் விவரங்களைச் சேர்க்கவும் (விருப்பம்)",
    hideDetails: "கூடுதல் விவரங்களை மறைக்கவும்",
    startHere: "இங்கிருந்து தொடங்குங்கள்",
    menu: "பட்டி",
    closeMenu: "பட்டியை மூடு",
    nextAction: "அடுத்து என்ன செய்வது",
    callBeforePay: "பணம் செலுத்தும் அல்லது கையெழுத்திடும் முன் SLBFE 1989 ஐ அழைக்கவும்.",
    matchExact: "அதிகாரப்பூர்வ பதிவு பொருந்தியது",
    matchFuzzy: "பொருத்தம் இருக்கலாம். அதிகாரப்பூர்வ பெயர் மற்றும் தொலைபேசியை உறுதிப்படுத்தவும்.",
    matchClone: "பெயர் பொருந்தலாம், ஆனால் மற்ற விவரங்கள் அதிகாரப்பூர்வ பதிவுடன் பொருந்தவில்லை.",
    matchNotFound: "அதிகாரப்பூர்வ முகவர் பொருத்தம் கிடைக்கவில்லை.",
    verdictNextNoFlags: "அதிகாரப்பூர்வ தொடர்புகளை வைத்திருங்கள். ஏதேனும் மாறினால் SLBFE 1989 ஐ அழைக்கவும்.",
    verdictNextCheck: "ஒவ்வொரு கண்டுபிடிப்பையும் படித்து, பணம் செலுத்தும் அல்லது கையெழுத்திடும் முன் SLBFE 1989 ஐ அழைக்கவும்.",
    verdictNextHigh: "நிறுத்துங்கள். பணம் செலுத்த வேண்டாம். கையெழுத்திட வேண்டாம். இப்போது SLBFE 1989 ஐ அழைக்கவும்.",
    verdictNextUnknown: "சில விவரங்கள் இல்லை. உங்களிடம் உள்ளதைச் சேர்க்கவும், அல்லது SLBFE 1989 ஐ அழைக்கவும்.",
    optionalLabel: "விருப்பம்",
    planFlight: "வாக்களிக்கப்பட்ட பாதையை உள்ளிடவும்",
    pasteTicket: "டிக்கெட் விவரங்களை ஒட்டவும்",
    itineraryHint: "வேலை வாய்ப்பிலிருந்து நகரத்தையும் தேதிகளையும் தேர்ந்தெடுக்கவும். விமானங்கள் கொழும்பிலிருந்து புறப்படும்.",
    originAirportLabel: "இருந்து",
    destinationAirportLabel: "வரை",
    departureDate: "புறப்படும் தேதி",
    returnDate: "திரும்பும் தேதி (விருப்பம்)",
    checkItinerary: "இந்தப் பயண விவரத்தைச் சரிபார்க்கவும்",
    needItinerary: "சேரும் இடத்தையும் புறப்படும் தேதியையும் தேர்ந்தெடுக்கவும்.",
    sampleItinerary: "கொழும்பு முதல் துபாய் மாதிரி பயண விவரத்தைப் பயன்படுத்தவும்",
    fromLabel: "இருந்து",
    toLabel: "வரை",
    colomboOrigin: "கொழும்பு",
    atLeastOne: "குறைந்தது ஒரு புலத்தை நிரப்பவும்.",
    findContacts: "அதிகாரப்பூர்வ தொடர்புகளைக் கண்டறியவும்",
    chatEmpty: "ஒரு கேள்வியைக் கேளுங்கள் அல்லது தொடக்கக் குறிப்பைத் தட்டவும். முழு சரிபார்ப்புக்கு முகப்புப் பக்கத்திற்குச் செல்லவும்.",
    send: "அனுப்பு",
    helpCountryHint: "நீங்கள் இருக்கும் அல்லது செல்லும் நாட்டைத் தேர்ந்தெடுக்கவும்.",
    reviewHint: "அதிகாரப்பூர்வ சரிபார்ப்பை இயக்கும் முன் இந்த விவரங்களைச் சரிபார்க்கவும்.",
    notProvided: "வழங்கப்படவில்லை",
    messageHint: "விளம்பரம் அல்லது WhatsApp உரையை ஒட்டவும். கடவுச்சீட்டு மற்றும் தே.அ. எண்களை விடவும்.",
    youLabel: "நீங்கள்",
    chatLoading: "பதிலுக்காக காத்திருக்கிறது…",
    noFindings: "இந்தச் சரிபார்ப்புக்கு கூடுதல் கண்டுபிடிப்புகள் வரவில்லை.",
    helpCountry: "நாடு",
    identityTitle: "ThunderID பாதுகாப்பு",
    identityHint: "அதிகாரப்பூர்வ சரிபார்ப்பு, உரையாடல், முன்பதிவு மற்றும் அதிகாரப்பூர்வ தகவல்களை SafeMigrate எப்படி அனுமதிக்கிறது எனப் பார்க்கவும்.",
    identityNav: "ThunderID",
    identityProtected: "ThunderID இந்த வலைத்தளத்தைப் பாதுகாக்கிறது.",
    identityOffline: "ThunderID இயக்கத்தில் உள்ளது, ஆனால் அடையாள சேவையை அணுக முடியவில்லை.",
    identityDisabled: "இந்த SafeMigrate நகலில் ThunderID பாதுகாப்பு அணைக்கப்பட்டுள்ளது.",
    identityNoLogin: "ThunderID அணைக்கப்பட்டிருக்கும்போது பணியாளர் உள்நுழைவு இல்லாமல் சரிபார்ப்புகள் இயங்கலாம். ரகசியங்கள் சேவையகத்தில் இருக்கும்.",
    identityCoversChecks: "முகவர், கட்டணம், டிக்கெட் மற்றும் வேலை வாய்ப்பு சரிபார்ப்புகள் இயங்கும் முன் அனுமதிக்கப்படுகின்றன.",
    identityCoversChat: "ஒருங்கிணைப்பாளர் பதிலளிக்கும் முன் உதவியாளர் உரையாடல் அனுமதிக்கப்படுகிறது.",
    identityCoversBooking: "விமானத் தேடல், முன்பதிவு மற்றும் கட்டண உறுதிப்படுத்தல் இயங்கும் முன் அனுமதிக்கப்படுகின்றன.",
    identityCoversFacts: "அதிகாரப்பூர்வ SLBFE வழிகாட்டுதல் மேற்கோள்களுடன் பெறப்படுகிறது. முடிவுகள் இன்னும் நிலையான விதிகளிலிருந்து வருகின்றன.",
    identityBannerOn: "ThunderID சரிபார்ப்பு, உரையாடல் மற்றும் முன்பதிவைப் பாதுகாக்கிறது.",
    identityBannerOff: "ThunderID நிலை கிடைக்கவில்லை. அதிகாரப்பூர்வ சரிபார்ப்புகள் அதே பாதுகாப்பு விதிகளைப் பின்பற்றுகின்றன.",
    bookTitle: "கொழும்பு விமானத்தை முன்பதிவு செய்க",
    bookHint: "கொழும்பு புறப்பாட்டைத் தேடி, இருக்கைகளைப் பிடித்து, கடவுச்சீட்டு, தே.அ. அல்லது அட்டை எண்களை உள்ளிடாமல் கட்டணத்தை உறுதிப்படுத்தவும்.",
    startBook: "எனக்கு விமானம் முன்பதிவு செய்ய வேண்டும்",
    searchFlights: "விமானங்களைத் தேடு",
    passengers: "பயணிகள்",
    holdSeat: "இந்த இருக்கைகளைப் பிடி",
    payAgency: "முகவர் கவுண்டரில் செலுத்து",
    payBank: "வங்கி பரிமாற்றத்தை உறுதிப்படுத்து",
    bookingHeld: "இருக்கைகள் பிடிக்கப்பட்டுள்ளன. முடிக்க கட்டணத்தை உறுதிப்படுத்தவும்.",
    bookingPaid: "கட்டணம் உறுதிப்படுத்தப்பட்டது. இந்த முன்பதிவு குறிப்பை வைத்திருங்கள்.",
    bookingRef: "முன்பதிவு குறிப்பு",
    fareLkr: "கட்டணம் (ரூ.)",
    seatsLeft: "மீதமுள்ள இருக்கைகள்",
    officialFacts: "அதிகாரப்பூர்வ வழிகாட்டுதல்",
    officialFactsHint: "இந்த தகவல்கள் அதிகாரப்பூர்வ மூலங்களிலிருந்து வருகின்றன. அவை சரிபார்ப்பு அல்லது SLBFE 1989 க்கு பதிலாகாது.",
    signIn: "உள்நுழைக",
    signOut: "வெளியேறு",
    signedIn: "உள்நுழைந்துள்ளீர்கள்",
    signedInAs: "உள்நுழைந்தவர்",
    signedInWithThunderId: "ThunderID மூலம் உள்நுழைந்துள்ளீர்கள்.",
    loginOptional: "உள்நுழைவு விருப்பமானது.",
    loginRequired: "உரையாடல், சரிபார்ப்பு அல்லது முன்பதிவுக்கு முன் ThunderID மூலம் உள்நுழைக.",
    signInToContinue: "தொடர உள்நுழைக",
    identityLoginRequired: "முதலில் உள்நுழைக. உரையாடலுக்கு agent:access அனுமதி தேவை. சரிபார்ப்பு, முன்பதிவு மற்றும் அதிகாரப்பூர்வ தகவல்களுக்கு verify:read தேவை.",
    permissionChat: "உரையாடல் அனுமதி",
    permissionChecks: "சரிபார்ப்பு அனுமதி",
    permissionBooking: "முன்பதிவு அனுமதி",
    tracesTitle: "முகவர்கள் செய்தவை",
    tracesHint: "ஒவ்வொரு படியும் நிபுணர், அழைத்த கருவி மற்றும் திரும்பிய அதிகாரப்பூர்வ மூலத்தைக் காட்டுகிறது.",
    specialistLabel: "நிபுணர்",
    toolLabel: "கருவி",
    deterministicVerdict: "அதிகாரப்பூர்வ முடிவு",
    loginFailed: "ThunderID உள்நுழைவு முடியவில்லை. மீண்டும் முயலவும்.",
    loginUnavailable: "இந்த SafeMigrate நகலில் ThunderID உள்நுழைவு அமைக்கப்படவில்லை.",
    agentsTitle: "SafeMigrate முகவர்கள்",
    agentsHint: "ThunderID உடன் பதிவு செய்யப்பட்ட SafeMigrate முகவர்களையும் அவர்களின் முகவர்-முகவர் அழைப்புகள் பாதுகாக்கப்படுகிறதா என்பதையும் பார்க்கவும். ரகசியங்கள் சேவையகத்தில் இருக்கும்.",
    agentsLink: "பதிவு செய்யப்பட்ட முகவர்களைப் பார்க்கவும்",
    agentsCredentialsReady: "ThunderID சான்றுகள் அமைக்கப்பட்டுள்ளன.",
    agentsCredentialsMissing: "ThunderID சான்றுகள் அமைக்கப்படவில்லை.",
    agentsCardPublic: "முகவர் அட்டை பொதுவானது.",
    agentsCardUnreachable: "முகவர் அட்டையை அணுக முடியவில்லை.",
    agentsTasksProtected: "பணி அழைப்புகளுக்கு ThunderID டோக்கன் தேவை.",
    agentsTasksOpen: "பணி அழைப்புகள் ThunderID டோக்கனைக் கேட்கவில்லை.",
    agentsNoA2a: "இந்த முகவர் மற்ற சேவைகளை அழைக்கிறது. இது A2A முனையத்தை வழங்காது.",
    agentsRoleCoordinator: "ஒருங்கிணைப்பாளர்",
    agentsRoleAgency: "முகவர் மற்றும் கட்டண சரிபார்ப்புகள்",
    agentsRoleFlight: "விமான டிக்கெட் சரிபார்ப்புகள்",
    agentsRoleTelegram: "Telegram உதவியாளர்",
    agentsRoleApi: "வலைத்தள API",
    wordingTitle: "சொற்களைச் சரிபார்க்கவும்",
    wordingHint:
      "வேலை விளம்பரம் அல்லது WhatsApp செய்தியை ஒட்டவும். இது அவசர ஆபத்து அல்லது மோசடி போன்ற சொற்களைத் தேடுகிறது. இது முடிவைத் தராது.",
    startWording: "இந்த செய்தி ஆபத்தானதாகத் தெரிகிறதா?",
    wordingNeedText: "முதலில் வேலை விளம்பரம் அல்லது செய்தியை ஒட்டவும்.",
    wordingEmergency: "இந்த சொற்கள் அவசர ஆபத்தை விவரிக்கலாம்.",
    wordingEmergencyClear: "அவசர ஆபத்து சொற்கள் குறிக்கப்படவில்லை.",
    wordingScam: "இந்த சொற்களில் மோசடி போன்ற ஆட்சேர்ப்பு அழுத்தம் இருக்கலாம்.",
    wordingScamClear: "மோசடி போன்ற சொற்கள் குறிக்கப்படவில்லை.",
    wordingConfidence: "நம்பிக்கை",
    wordingNextEmergency: "நீங்கள் ஆபத்தில் இருந்தால் அல்லது கடவுச்சீட்டு வைத்திருக்கப்பட்டால் இப்போதே SLBFE 1989 ஐ அழைக்கவும்.",
    wordingNextScam: "இன்னும் பணம் செலுத்தவோ கையெழுத்திடவோ வேண்டாம். முழு வேலை வாய்ப்பு சரிபார்ப்பை செய்து SLBFE 1989 ஐ அழைக்கவும்.",
    wordingNextClear: "இது முழுமையான சரிபார்ப்பு அல்ல. பணம் செலுத்தும் அல்லது கையெழுத்திடும் முன் வேலை வாய்ப்பு சரிபார்ப்பைப் பயன்படுத்தவும்.",
    wordingDisclaimer:
      "இந்த சொல் சரிபார்ப்பு ஆலோசனை மட்டுமே. SafeMigrate ஒருபோதும் வேலை அல்லது முகவரை பாதுகாப்பானது என்று கூறாது. SLBFE 1989 ஐ அழைக்கவும்.",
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
