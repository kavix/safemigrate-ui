export type FlightRouteOption = {
  airport: string;
  country: string;
  city: string;
};

export const CMB_ROUTE_OPTIONS: FlightRouteOption[] = [
  { airport: "DXB", country: "UAE", city: "Dubai" },
  { airport: "AUH", country: "UAE", city: "Abu Dhabi" },
  { airport: "SHJ", country: "UAE", city: "Sharjah" },
  { airport: "DOH", country: "Qatar", city: "Doha" },
  { airport: "RUH", country: "Saudi Arabia", city: "Riyadh" },
  { airport: "JED", country: "Saudi Arabia", city: "Jeddah" },
  { airport: "KWI", country: "Kuwait", city: "Kuwait City" },
  { airport: "MCT", country: "Oman", city: "Muscat" },
  { airport: "KUL", country: "Malaysia", city: "Kuala Lumpur" },
  { airport: "SIN", country: "Singapore", city: "Singapore" },
  { airport: "ICN", country: "South Korea", city: "Seoul" },
  { airport: "NRT", country: "Japan", city: "Tokyo" },
];

export function routeForAirport(airport: string): FlightRouteOption | undefined {
  return CMB_ROUTE_OPTIONS.find((route) => route.airport === airport);
}

export function buildItineraryText(input: {
  destinationAirport: string;
  departureDate: string;
  returnDate?: string;
  returnPromised: boolean;
}): string {
  const route = routeForAirport(input.destinationAirport);
  const city = route ? `${route.city} ${route.airport}` : input.destinationAirport;
  const trip = input.returnPromised || input.returnDate ? "return" : "one-way";
  const parts = [
    `Promised flight itinerary CMB Colombo to ${city}`,
    `departure ${input.departureDate}`,
    trip,
  ];
  if (input.returnDate) parts.push(`return ${input.returnDate}`);
  if (route) parts.push(`destination country ${route.country}`);
  return parts.join(". ");
}
