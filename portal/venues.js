// Impactus Learning: the ONE list of class venues (24 Dec 2026).
// Used by the admin portal (class form dropdown + {venue} in emails) and the student Classroom.
// To add a venue: copy a block, change the text. The first one is the standing default.
//   match       words that identify this venue inside a saved address
//   directions  shown under the address in emails, optional
window.IL_VENUES = [
  { key: 'beach', label: 'Beach Road (Straits Interactive)', match: /beach road/i,
    address: '43A Beach Road, Evershine & Century Complex, 2nd floor (Straits Interactive), Singapore 189681',
    map: 'https://maps.google.com/?cid=13011370814015216630',
    directions: "6 minutes' walk from Esplanade MRT (CC3)." },
  { key: 'staytion', label: 'Staytion (Paya Lebar MRT)', match: /staytion/i,
    address: 'Staytion, 15 Paya Lebar Rd, Paya Lebar MRT Station #B1-03, Singapore 409049',
    map: 'https://www.google.com/maps/search/?api=1&query=Staytion+Paya+Lebar+MRT&query_place_id=ChIJXWZ-1bQZ2jER9WiYeRzj1Qg',
    directions: 'Inside Paya Lebar MRT station, Circle Line side, between Exits B and C.' },
  { key: 'plsquare', label: 'Paya Lebar Square #07-16', match: /paya lebar square/i,
    address: 'Paya Lebar Square #07-16, Office Lobby 1, Singapore 409051',
    map: 'https://www.google.com/maps/search/?api=1&query=Paya+Lebar+Square&query_place_id=ChIJzxwZERgY2jER2FX37qmG49Q',
    directions: 'Next to Paya Lebar MRT station. Enter by Office Lobby 1.' },
];
window.IL_DEFAULT_VENUE = window.IL_VENUES[0].address;
window.ilVenue = (addr) => window.IL_VENUES.find(v => v.match.test(String(addr || ''))) || null;
// Address, then the map link and directions when the venue is on the list.
window.ilVenueText = (addr) => {
  const v = window.ilVenue(addr);
  return [addr, v && v.map ? 'Google Maps: ' + v.map : '', v ? v.directions : ''].filter(Boolean).join('\n');
};
