const names = [
  ["Grand Palace Hotel", "Chennai", 13.0827, 80.2707, 2500],
  ["Marina Beach Resort", "Chennai", 13.05, 80.2824, 4200],
  ["Hill View Residency", "Ooty", 11.4102, 76.695, 3100],
  ["Lake Side Inn", "Kodaikanal", 10.2381, 77.4892, 2800],
  ["Royal Orchid Suites", "Bangalore", 12.9716, 77.5946, 5200],
  ["Sea Breeze Hotel", "Pondicherry", 11.9416, 79.8083, 3600],
  ["Grand Heritage Stay", "Madurai", 9.9252, 78.1198, 1900],
  ["Palm Grove Resort", "Kochi", 9.9312, 76.2673, 4500],
  ["City Center Lodge", "Coimbatore", 11.0168, 76.9558, 1500],
  ["Sunrise Residency", "Mysore", 12.2958, 76.6394, 2200],
  ["Blue Lagoon Hotel", "Goa", 15.2993, 74.124, 6000],
  ["Green Valley Cottage", "Munnar", 10.0889, 77.0595, 3300],
];

const dummyHotels = names.map((h, i) => ({
  id: i + 1,
  title: h[0],
  description: `A comfortable hotel in ${h[1]} with modern rooms, free breakfast, wifi and friendly staff. Perfect for family trips and business stays.`,
  image: `https://picsum.photos/seed/hotel${i + 1}/800/500`,
  latitude: h[2],
  longitude: h[3],
  price: h[4],
}));

export default dummyHotels;
