// lib/cannedResponses.js
export function cannedResponseFor(type) {
  switch (type) {
    case "flood":
      return `Flood — immediate first-aid & safety:
1) Get to higher ground — move away from standing/flowing water.
2) If someone is wet and cold, remove wet clothes, wrap them in dry blankets, and get them to shelter to prevent hypothermia.
3) For injuries: stop bleeding with direct pressure, clean minor wounds with clean water if available, cover with sterile dressing.
4) If someone swallowed contaminated water or shows severe vomiting/diarrhea, seek medical care (risk of infection).
5) Do NOT walk or drive through floodwater; it can hide hazards and strong currents.`;
    case "earthquake":
      return `Earthquake — first-aid & safety:
1) Drop, Cover, Hold On during shaking. After shaking stops, move to an open area away from buildings.
2) For injured: check breathing and bleeding. If not breathing, call emergency services and start CPR.
3) Treat bleeding by applying pressure; immobilize suspected fractures.
4) Beware of aftershocks — move to safer ground before moving critically injured people.`;
    case "fire":
      return `Fire — immediate steps:
1) Evacuate immediately; do not attempt to retrieve belongings.
2) If someone has burns: cool with running water (20 min) if available; do not apply ice. Cover with sterile, non-stick dressing.
3) If smoke inhalation suspected, get them to fresh air and call emergency services.`;
    case "cyclone":
      return `Cyclone/storm — safety & first-aid:
1) Seek shelter indoors away from windows; avoid coastal areas if surge is possible.
2) Treat injuries as you would in other disasters: stop bleeding; immobilize fractures; prevent hypothermia if wet.
3) After the storm, avoid flooded or live electrical areas.`;
    default:
      return `I couldn't reach the live assistant — please call emergency services if urgent.`;
  }
}
