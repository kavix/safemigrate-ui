import type {
  AgencyLookupResult,
  AgencyStatus,
  FlightCheckResult,
  LanguageCode,
  SeverityLevel,
} from "@/lib/api/types";
import { CMB_ROUTE_OPTIONS } from "@/lib/flightItinerary";

const AIRPORT_CITIES: Record<string, string> = {
  CMB: "Colombo",
  ...Object.fromEntries(CMB_ROUTE_OPTIONS.map((route) => [route.airport, route.city])),
};

const FINDING_TITLES: Record<LanguageCode, Record<string, string>> = {
  en: {
    unreadable_ticket: "Ticket details could not be read",
    unexpected_origin_airport: "The flight does not leave from Colombo",
    unknown_flight_route: "This is not a known Colombo flight",
    destination_country_mismatch: "The ticket destination does not match the job country",
    missing_return_ticket: "A return ticket was promised but not shown",
    return_ticket_unconfirmed: "The return ticket could not be confirmed",
    extra_ticket_fee: "An extra ticket fee was requested",
    fake_or_prepaid_ticket_pattern: "The ticket text looks suspicious",
    route_matched: "The route matches a known Colombo flight",
    ticket_job_order_country_mismatch: "The ticket country does not match the job order",
    agency_not_found: "The agency was not found in official records",
    clone_agency_phone_mismatch: "The phone or address does not match the official agency",
    agency_suspended_or_cancelled: "The agency license is suspended or cancelled",
    agency_license_expired: "The agency license has expired",
    cancelled_owner_overlap: "The owner is linked to a cancelled agency",
    vacancy_not_found: "The job vacancy was not found in official records",
    fee_above_limit: "The fee is above the published limit",
    unreadable_contract_pages: "Some contract pages could not be read",
    salary_missing: "The salary is missing",
    passport_holding_clause: "The contract lets the employer keep the passport",
    illegal_salary_deduction: "The contract includes an unlawful salary deduction",
    excessive_working_hours: "The working hours look too long",
    ad_contract_job_mismatch: "The job title in the ad and contract do not match",
    ad_contract_salary_mismatch: "The salary in the ad and contract do not match",
    job_order_vacancies_filled: "The official job vacancies are already filled",
    fee_exceeds_job_order_maximum: "The fee is above the job order maximum",
    salary_below_slbfe_minimum: "The salary is below the SLBFE minimum",
    missing_agency_and_license: "The ad does not name an agency or license",
    inbox_only_no_license: "Contact is only by message, with no license shown",
    payment_before_job_order: "Payment is requested before an official job order",
    personal_bank_or_wallet: "Payment is requested to a personal account or wallet",
    no_experience_high_salary: "A high salary is promised with no experience needed",
    urgency_pressure: "You are being pressed to decide or pay immediately",
    passport_request: "You are asked to hand over your passport",
    jev_upfront_payment_pressure: "Payment is requested before the job is verified",
    jev_unrealistic_promise: "The salary or visa promise looks unrealistic",
    jev_passport_retention_request: "Passport handover or holding was requested",
    unspecified_finding: "Check this point",
    suspended: "The agency license is suspended",
  },
  si: {
    unreadable_ticket: "ටිකට් විස්තර කියවිය නොහැකි විය",
    unexpected_origin_airport: "ගුවන් ගමන කොළඹින් පිටත් නොවේ",
    unknown_flight_route: "මෙය දන්නා කොළඹ ගුවන් මාර්ගයක් නොවේ",
    destination_country_mismatch: "ටිකට් ගමනාන්තය රැකියා රටට නොගැලපේ",
    missing_return_ticket: "ආපසු ටිකට් පතක් පොරොන්දු වූ නමුත් පෙන්වා නැත",
    return_ticket_unconfirmed: "ආපසු ටිකට් පත තහවුරු කළ නොහැකි විය",
    extra_ticket_fee: "අමතර ටිකට් ගාස්තුවක් ඉල්ලා ඇත",
    fake_or_prepaid_ticket_pattern: "ටිකට් පෙළ සැක සහිතයි",
    route_matched: "මාර්ගය දන්නා කොළඹ ගුවන් ගමනකට ගැලපේ",
    ticket_job_order_country_mismatch: "ටිකට් රට රැකියා ඇණවුමට නොගැලපේ",
    agency_not_found: "ආයතනය නිල වාර්තාවල හමු නොවීය",
    clone_agency_phone_mismatch: "දුරකථනය හෝ ලිපිනය නිල ආයතනයට නොගැලපේ",
    agency_suspended_or_cancelled: "ආයතන බලපත්‍රය අත්හිටුවා හෝ අවලංගු කර ඇත",
    agency_license_expired: "ආයතන බලපත්‍රය කල් ඉකුත් වී ඇත",
    cancelled_owner_overlap: "හිමිකරු අවලංගු කළ ආයතනයකට සම්බන්ධයි",
    vacancy_not_found: "රැකියා පුරප්පාඩුව නිල වාර්තාවල හමු නොවීය",
    fee_above_limit: "ගාස්තුව ප්‍රකාශිත සීමාවට වඩා වැඩිය",
    unreadable_contract_pages: "ගිවිසුමේ සමහර පිටු කියවිය නොහැකි විය",
    salary_missing: "වැටුප සඳහන් නැත",
    passport_holding_clause: "ගිවිසුම සේවායෝජකයාට ගමන් බලපත්‍රය තබා ගැනීමට ඉඩ දේ",
    illegal_salary_deduction: "ගිවිසුමේ නීති විරෝධී වැටුප් අඩු කිරීමක් ඇත",
    excessive_working_hours: "වැඩ කරන පැය ගණන දිගු වැඩිය",
    ad_contract_job_mismatch: "දැන්වීමේ සහ ගිවිසුමේ රැකියා නාමය නොගැලපේ",
    ad_contract_salary_mismatch: "දැන්වීමේ සහ ගිවිසුමේ වැටුප නොගැලපේ",
    job_order_vacancies_filled: "නිල රැකියා පුරප්පාඩු දැනටමත් පිරී ඇත",
    fee_exceeds_job_order_maximum: "ගාස්තුව රැකියා ඇණවුමේ උපරිමයට වඩා වැඩිය",
    salary_below_slbfe_minimum: "වැටුප SLBFE අවමයට වඩා අඩුය",
    missing_agency_and_license: "දැන්වීමේ ආයතනයක් හෝ බලපත්‍රයක් සඳහන් නැත",
    inbox_only_no_license: "සම්බන්ධතාව පණිවිඩයෙන් පමණි. බලපත්‍රයක් පෙන්වා නැත",
    payment_before_job_order: "නිල රැකියා ඇණවුමට පෙර මුදල් ඉල්ලයි",
    personal_bank_or_wallet: "පුද්ගලික ගිණුමකට හෝ පසුම්බියකට ගෙවීම ඉල්ලයි",
    no_experience_high_salary: "පළපුරුද්දක් නැතුව ඉහළ වැටුපක් පොරොන්දු වේ",
    urgency_pressure: "වහාම තීරණය කිරීමට හෝ ගෙවීමට බල කරයි",
    passport_request: "ගමන් බලපත්‍රය භාර දෙන ලෙස ඉල්ලයි",
    jev_upfront_payment_pressure: "රැකියාව තහවුරු කිරීමට පෙර මුදල් ඉල්ලයි",
    jev_unrealistic_promise: "වැටුප හෝ වීසා පොරොන්දුව යථාර්ථවාදී නොවේ",
    jev_passport_retention_request: "ගමන් බලපත්‍රය භාර දීම හෝ රඳවා තබා ගැනීම ඉල්ලා ඇත",
    unspecified_finding: "මෙම කරුණ පරීක්ෂා කරන්න",
    suspended: "ආයතන බලපත්‍රය අත්හිටුවා ඇත",
  },
  ta: {
    unreadable_ticket: "டிக்கெட் விவரங்களைப் படிக்க முடியவில்லை",
    unexpected_origin_airport: "விமானம் கொழும்பிலிருந்து புறப்படவில்லை",
    unknown_flight_route: "இது அறியப்பட்ட கொழும்பு விமானப் பாதை அல்ல",
    destination_country_mismatch: "டிக்கெட் சேரும் இடம் வேலை நாட்டுடன் பொருந்தவில்லை",
    missing_return_ticket: "திரும்பும் டிக்கெட் வாக்களிக்கப்பட்டது, ஆனால் காட்டப்படவில்லை",
    return_ticket_unconfirmed: "திரும்பும் டிக்கெட்டை உறுதிப்படுத்த முடியவில்லை",
    extra_ticket_fee: "கூடுதல் டிக்கெட் கட்டணம் கேட்கப்பட்டது",
    fake_or_prepaid_ticket_pattern: "டிக்கெட் உரை சந்தேகத்திற்குரியதாக உள்ளது",
    route_matched: "பாதை அறியப்பட்ட கொழும்பு விமானத்துடன் பொருந்துகிறது",
    ticket_job_order_country_mismatch: "டிக்கெட் நாடு வேலை ஆணையுடன் பொருந்தவில்லை",
    agency_not_found: "முகவர் அதிகாரப்பூர்வ பதிவுகளில் கிடைக்கவில்லை",
    clone_agency_phone_mismatch: "தொலைபேசி அல்லது முகவரி அதிகாரப்பூர்வ முகவருடன் பொருந்தவில்லை",
    agency_suspended_or_cancelled: "முகவர் உரிமம் இடைநிறுத்தப்பட்டது அல்லது ரத்து செய்யப்பட்டது",
    agency_license_expired: "முகவர் உரிமம் காலாவதியாகிவிட்டது",
    cancelled_owner_overlap: "உரிமையாளர் ரத்து செய்யப்பட்ட முகவருடன் தொடர்புடையவர்",
    vacancy_not_found: "வேலை காலியிடம் அதிகாரப்பூர்வ பதிவுகளில் கிடைக்கவில்லை",
    fee_above_limit: "கட்டணம் வெளியிடப்பட்ட வரம்பை விட அதிகம்",
    unreadable_contract_pages: "ஒப்பந்தத்தின் சில பக்கங்களைப் படிக்க முடியவில்லை",
    salary_missing: "சம்பளம் குறிப்பிடப்படவில்லை",
    passport_holding_clause: "ஒப்பந்தம் முதலாளி கடவுச்சீட்டை வைத்திருக்க அனுமதிக்கிறது",
    illegal_salary_deduction: "ஒப்பந்தத்தில் சட்டவிரோத சம்பளக் குறைப்பு உள்ளது",
    excessive_working_hours: "வேலை நேரம் மிக நீளமாகத் தெரிகிறது",
    ad_contract_job_mismatch: "விளம்பரத்திலும் ஒப்பந்தத்திலும் உள்ள வேலைப் பெயர் பொருந்தவில்லை",
    ad_contract_salary_mismatch: "விளம்பரத்திலும் ஒப்பந்தத்திலும் உள்ள சம்பளம் பொருந்தவில்லை",
    job_order_vacancies_filled: "அதிகாரப்பூர்வ வேலை காலியிடங்கள் ஏற்கனவே நிரப்பப்பட்டுள்ளன",
    fee_exceeds_job_order_maximum: "கட்டணம் வேலை ஆணையின் அதிகபட்சத்தை விட அதிகம்",
    salary_below_slbfe_minimum: "சம்பளம் SLBFE குறைந்தபட்சத்தை விடக் குறைவு",
    missing_agency_and_license: "விளம்பரத்தில் முகவர் அல்லது உரிமம் குறிப்பிடப்படவில்லை",
    inbox_only_no_license: "தொடர்பு செய்தி மூலம் மட்டும். உரிமம் காட்டப்படவில்லை",
    payment_before_job_order: "அதிகாரப்பூர்வ வேலை ஆணைக்கு முன் பணம் கேட்கப்படுகிறது",
    personal_bank_or_wallet: "தனிப்பட்ட கணக்கு அல்லது பணப்பைக்கு பணம் கேட்கப்படுகிறது",
    no_experience_high_salary: "அனுபவம் இல்லாமல் அதிக சம்பளம் வாக்களிக்கப்படுகிறது",
    urgency_pressure: "உடனே முடிவு செய்ய அல்லது பணம் செலுத்த அழுத்தம் கொடுக்கப்படுகிறது",
    passport_request: "கடவுச்சீட்டை ஒப்படைக்கக் கேட்கப்படுகிறது",
    jev_upfront_payment_pressure: "வேலை உறுதிப்படுத்தப்படுவதற்கு முன் பணம் கேட்கப்படுகிறது",
    jev_unrealistic_promise: "சம்பளம் அல்லது விசா வாக்குறுதி நம்பகமற்றதாக உள்ளது",
    jev_passport_retention_request: "கடவுச்சீட்டை ஒப்படைக்க அல்லது வைத்திருக்கக் கேட்கப்பட்டது",
    unspecified_finding: "இந்த புள்ளியைச் சரிபார்க்கவும்",
    suspended: "முகவர் உரிமம் இடைநிறுத்தப்பட்டுள்ளது",
  },
};

const SEVERITY_TEXT: Record<LanguageCode, Record<SeverityLevel, string>> = {
  en: { info: "Note", warning: "Check this", high: "Serious", critical: "Urgent" },
  si: { info: "සටහන", warning: "මෙය පරීක්ෂා කරන්න", high: "බරපතළ", critical: "හදිසි" },
  ta: { info: "குறிப்பு", warning: "இதைச் சரிபார்க்கவும்", high: "கடுமையானது", critical: "அவசரம்" },
};

const LICENSE_TEXT: Record<LanguageCode, Record<AgencyStatus, string>> = {
  en: {
    active: "Current license",
    expired: "License expired",
    suspended: "License suspended",
    cancelled: "License cancelled",
  },
  si: {
    active: "වලංගු බලපත්‍රය",
    expired: "බලපත්‍රය කල් ඉකුත් වී ඇත",
    suspended: "බලපත්‍රය අත්හිටුවා ඇත",
    cancelled: "බලපත්‍රය අවලංගු කර ඇත",
  },
  ta: {
    active: "நடப்பு உரிமம்",
    expired: "உரிமம் காலாவதியாகிவிட்டது",
    suspended: "உரிமம் இடைநிறுத்தப்பட்டுள்ளது",
    cancelled: "உரிமம் ரத்து செய்யப்பட்டுள்ளது",
  },
};

const FLIGHT_STATUS_TEXT: Record<LanguageCode, Record<FlightCheckResult["status"], string>> = {
  en: {
    matched: "This is a known Colombo flight.",
    mismatch: "The ticket destination does not match the job country.",
    could_not_verify: "This ticket could not be confirmed.",
  },
  si: {
    matched: "මෙය දන්නා කොළඹ ගුවන් ගමනකි.",
    mismatch: "ටිකට් ගමනාන්තය රැකියා රටට නොගැලපේ.",
    could_not_verify: "මෙම ටිකට් පත තහවුරු කළ නොහැකි විය.",
  },
  ta: {
    matched: "இது அறியப்பட்ட கொழும்பு விமானம்.",
    mismatch: "டிக்கெட் சேரும் இடம் வேலை நாட்டுடன் பொருந்தவில்லை.",
    could_not_verify: "இந்த டிக்கெட்டை உறுதிப்படுத்த முடியவில்லை.",
  },
};

const TRIP_TYPE_TEXT: Record<LanguageCode, Record<"one_way" | "return", string>> = {
  en: { one_way: "One way", return: "Return" },
  si: { one_way: "එක් දිශාවකට", return: "ආපසු සහිත" },
  ta: { one_way: "ஒரு வழி", return: "திரும்பும் பயணம்" },
};

export function humanizeLabel(value: string): string {
  return value.replaceAll("_", " ");
}

export function findingTitle(label: string, language: LanguageCode): string {
  return FINDING_TITLES[language][label] ?? humanizeLabel(label);
}

export function severityText(severity: SeverityLevel, language: LanguageCode): string {
  return SEVERITY_TEXT[language][severity] ?? severity;
}

export function licenseStatusText(status: AgencyStatus, language: LanguageCode): string {
  return LICENSE_TEXT[language][status] ?? status;
}

export function flightStatusText(
  status: FlightCheckResult["status"],
  language: LanguageCode,
): string {
  return FLIGHT_STATUS_TEXT[language][status];
}

export function tripTypeText(
  tripType: "one_way" | "return" | null | undefined,
  language: LanguageCode,
): string | null {
  if (!tripType) return null;
  return TRIP_TYPE_TEXT[language][tripType];
}

export function airportPlace(code?: string | null): string | null {
  if (!code) return null;
  return AIRPORT_CITIES[code] ?? code;
}

export function workerEvidence(text: string): string {
  let next = text
    .replace(/^Jev System-1 detected /i, "")
    .replace(/\s*\(confidence: [^)]+\)/gi, "")
    .replace(/\s*\(matched: [^)]+\)/gi, "")
    .replace(/\brt-cmb-[a-z0-9-]+\b/gi, "")
    .replaceAll("→", " to ");
  for (const [code, city] of Object.entries(AIRPORT_CITIES)) {
    next = next.replace(new RegExp(`\\b${code}\\b`, "g"), city);
  }
  return next.replace(/\s{2,}/g, " ").trim();
}

export function workerHandoff(text: string): string {
  return workerEvidence(text.replace(/\s*\(Risk Score: \d+\)/g, ""));
}

export function agencyMatchText(
  status: AgencyLookupResult["match_status"],
  labels: {
    matchExact: string;
    matchFuzzy: string;
    matchClone: string;
    matchNotFound: string;
  },
): string {
  if (status === "exact") return labels.matchExact;
  if (status === "fuzzy") return labels.matchFuzzy;
  if (status === "clone_suspected") return labels.matchClone;
  return labels.matchNotFound;
}
