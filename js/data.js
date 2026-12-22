/* Khan Estate — property list. Edit titles, prices, areas and photos here.
   price is in rupees. deal is "Buy" or "Rent" (rent price is per month). */
var AGENCY = {
  name: "Khan Estate",
  email: "info@example.com",      // TODO: replace with your email
  phone: "+00 000 0000000",       // TODO: replace with your phone number
  address: "Your office address"  // TODO: replace with your office address
};
var PROPERTIES = [
  { id: "margalla-villa", title: "Margalla View Villa", type: "House", deal: "Buy", price: 185000000, area: "Sector F-7", beds: 5, baths: 6, size: "1 Kanal", image: "images/villa.jpg", tag: "Featured",
    description: "A modern five-bedroom villa with double-height living, a private lawn and uninterrupted hill views. Finished with imported fittings throughout.",
    features: ["Private lawn", "Servant quarters", "Double garage", "Solar ready", "Home office", "Hill views"] },
  { id: "skyline-apartment", title: "Skyline Apartment", type: "Apartment", deal: "Buy", price: 42000000, area: "Downtown", beds: 3, baths: 3, size: "2,100 sq ft", image: "images/apartment.jpg", tag: "New",
    description: "Bright corner apartment on the 14th floor with floor-to-ceiling glass, an open kitchen and two secure parking bays.",
    features: ["City views", "Gym and pool", "24/7 security", "2 parking bays", "Backup power", "Lift access"] },
  { id: "crown-penthouse", title: "The Crown Penthouse", type: "Apartment", deal: "Buy", price: 96000000, area: "Sector E-11", beds: 4, baths: 5, size: "4,300 sq ft", image: "images/penthouse.jpg", tag: "Featured",
    description: "A full-floor penthouse wrapped by a private terrace. Entertain at sunset with the whole city at your feet.",
    features: ["Private terrace", "Private lift lobby", "Smart home", "3 parking bays", "Concierge", "Panoramic views"] },
  { id: "garden-family-home", title: "Garden Family Home", type: "House", deal: "Buy", price: 58000000, area: "Sector G-11", beds: 4, baths: 4, size: "10 Marla", image: "images/family-home.jpg", tag: "",
    description: "A well-kept family home on a quiet, tree-lined street, minutes from schools, parks and the main market.",
    features: ["Front garden", "Car porch", "Store room", "Near schools", "Gas and water", "Quiet street"] },
  { id: "orchard-farmhouse", title: "Orchard Farmhouse", type: "House", deal: "Buy", price: 240000000, area: "Green Valley", beds: 6, baths: 7, size: "8 Kanal", image: "images/farmhouse.jpg", tag: "Rare",
    description: "A private estate among fruit orchards, with a swimming pool, wide verandas and room for the whole family.",
    features: ["Swimming pool", "Fruit orchard", "Guest wing", "Staff housing", "Tube well", "Gated entrance"] },
  { id: "central-office", title: "Central Business Office", type: "Commercial", deal: "Rent", price: 450000, area: "Blue District", beds: 0, baths: 2, size: "3,500 sq ft", image: "images/office.jpg", tag: "",
    description: "A ready-to-move office floor with glass partitions, meeting rooms and reserved parking in the heart of the business district.",
    features: ["Meeting rooms", "Reserved parking", "Backup power", "Reception area", "Fibre internet", "Central cooling"] },
  { id: "city-studio", title: "City Studio", type: "Apartment", deal: "Rent", price: 85000, area: "Downtown", beds: 1, baths: 1, size: "620 sq ft", image: "images/studio.jpg", tag: "New",
    description: "A furnished studio with a balcony and kitchenette, ideal for a young professional who wants to walk to work.",
    features: ["Fully furnished", "Balcony", "Kitchenette", "Security", "Lift access", "Covered parking"] },
  { id: "park-plot", title: "Park Avenue Plot", type: "Plot", deal: "Buy", price: 27500000, area: "New Garden City", beds: 0, baths: 0, size: "1 Kanal", image: "images/plot.jpg", tag: "",
    description: "A levelled, park-facing residential plot in a planned community with paved roads and all utilities in place.",
    features: ["Park facing", "Possession ready", "Paved road", "All utilities", "Gated community", "Corner option"] },
  { id: "grove-townhouse", title: "Grove Townhouse", type: "House", deal: "Rent", price: 220000, area: "Sector E-11", beds: 3, baths: 4, size: "7 Marla", image: "images/townhouse.jpg", tag: "",
    description: "A contemporary three-storey townhouse in a gated community with a rooftop terrace and shared clubhouse.",
    features: ["Rooftop terrace", "Gated community", "Clubhouse", "Car porch", "Play area", "Mosque nearby"] }
];
