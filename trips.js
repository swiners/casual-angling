// Three two-night trips around Bright (Buckland, upper Ovens, Kiewa), researched Dec 2026 from public sources.
// Loaded after spots-research.js: adds the three waters (with their camps, access spots and videos) and window.TRIPS.
// OSRM badly underrates Buckland Valley Road (about 7 km/h), so Buckland spots carry road-km estimates (driveFixed).
// Camps are spots tagged 'free camp' so they show in the list and on the map like any other spot.
// Drive times for the trips are OSRM estimates before stops; the mate's leg is camp to Khancoban (OSRM)
// plus the Alpine Way to Thredbo (77 km, about 1 h 20, Australian Traveller) because OSRM can't route it.
(() => {
  window.SOURCES.trips = 'Trip research around Bright (DataVic, Parks Victoria, VFA, The Flyfisher), checked Dec 2026';
  const yt = (title, id, note = '') => ({ title, url: `https://www.youtube.com/watch?v=${id}`, note });

  window.WATERS.push(
    {
      id: 'buckland', name: 'Buckland River', region: 'Buckland Valley, south of Porepunkah', type: 'trout', colour: '#0f766e',
      blurb: 'Small freestone river in a state-forest valley with a string of free camps along the East Branch. Mostly small wild browns: about 3.5 fish of 20 cm or more per 100 m (VFA 2018 survey), with the bigger browns in the deeper middle reach around Ah Youngs. Buckland Valley Road is sealed, then 14 to 19 km of dry-weather gravel to the upper camps, with no fords. One road in and out, and no phone signal up the valley.',
      sources: [
        'http://web.archive.org/web/20250410142314/https://vfa.vic.gov.au/__data/assets/pdf_file/0003/431085/Health-card-Buckland-River.pdf',
        'https://opendata.maps.vic.gov.au/geoserver/wfs?service=WFS&version=2.0.0&request=GetFeature&typeNames=open-data-platform:recweb_site&outputFormat=application/json&CQL_FILTER=serial_no=%27205362%27',
      ],
      videos: [
        yt('Buckland River Trout on Fly', '89paAAUcXRM', 'Fly fishing near Bright, then clearer water up the valley'),
        yt("Fly Fishing Australia's Historic Buckland Valley", 'lHmvYTk9iGk', 'A rainbow trout weekend in the valley'),
        yt('Trout fishing Buckland Valley', 'D_QJVA_otBI'),
        yt('Ah Youngs Campground', '7aYMSbaQJSE', 'The dawn spot on trip 1'),
        yt('Camp Flat campground', 'ILKBZOhZZnQ', '4WD only, with a river crossing: walk in, don’t drive'),
        yt('Riverside solo camping in the Buckland Valley', 'Q27Mk6ZzteQ'),
      ],
      spots: [
        { id: 'buckland-new-chum-flat', drive: 270, driveFixed: true, name: 'New Chum Flat (free camp)', lat: -36.92553, lng: 146.92028, conf: 'high', src: 'trips',
          note: 'Free state forest camp, no booking, first come first served. Private pockets for single parties and 3 fire pits. A toilet is disputed: the nearest sure one is at Leinster Flat, 500 m south. Wade the East Branch upstream from camp at dusk, about 1.2 km to the Good Hope bend. About 30 km up Buckland Valley Road.',
          tags: ['free camp', 'camping', 'wade', 'walk upstream', 'dry weather'] },
        { id: 'buckland-leinster-flat', drive: 272, driveFixed: true, name: 'Leinster Flat (free camp)', lat: -36.92933, lng: 146.92412, conf: 'high', src: 'trips',
          note: 'Backup camp 0.6 km on from New Chum, on the East Branch. Gravel road, 2WD in the dry. About 32 km up Buckland Valley Road.',
          tags: ['free camp', 'camping', 'dry weather'] },
        { id: 'buckland-good-hope-flat', drive: 273, driveFixed: true, name: 'Good Hope Flat (free camp)', lat: -36.9335, lng: 146.92568, conf: 'high', src: 'trips',
          note: 'Backup camp 1.1 km on from New Chum. The entrance needs high clearance and is slippery after rain, so fine when dry only. Park here at dusk and wade up toward Headrace.',
          tags: ['free camp', 'camping', 'wade', 'dry weather'] },
        { id: 'buckland-headrace-flat', drive: 276, driveFixed: true, name: 'Headrace Flat (free camp)', lat: -36.94648, lng: 146.93036, conf: 'high', src: 'trips',
          note: 'Backup camp 2.7 km on from New Chum, on the East Branch. Gravel road, 2WD in the dry. About 34 km up Buckland Valley Road.',
          tags: ['free camp', 'camping', 'dry weather'] },
        { id: 'buckland-shippens-flat', drive: 266, driveFixed: true, name: 'Shippens Flat (free camp)', lat: -36.92274, lng: 146.90554, conf: 'high', src: 'trips',
          note: 'Backup camp 1.5 km back down the valley from New Chum, on the East Branch. Gravel road, 2WD in the dry. About 29 km up Buckland Valley Road.',
          tags: ['free camp', 'camping', 'dry weather'] },
        { id: 'buckland-ah-youngs', drive: 255, driveFixed: true, name: 'Ah Youngs (free camp)', lat: -36.84125, lng: 146.8516, conf: 'high', src: 'trips',
          note: 'Dawn water on the middle Buckland, the deeper reach where VFA puts the bigger browns. Park here and wade upstream toward the Camp Flat ford, about 1.8 km, then walk back on the road. The most popular Buckland camp; about 170 m walk to the water. Gravel road, 2WD in the dry.',
          tags: ['free camp', 'camping', 'wade', 'walk upstream', 'dry weather'] },
        { id: 'buckland-camp-flat', drive: 258, driveFixed: true, name: 'Camp Flat (free camp, 4WD)', lat: -36.8552, lng: 146.86001, conf: 'high', src: 'trips',
          note: 'Free state forest camp about 20 km up Buckland Valley Road, but the entrance has a river crossing. Don’t drive in: wade up to the ford from Ah Youngs instead.',
          tags: ['free camp', '4WD'] },
      ],
    },
    {
      id: 'ovens-upper', name: 'Ovens River', region: 'Porepunkah → Bright → Harrietville', type: 'trout', colour: '#e11d48',
      blurb: 'Clear trout river along the Great Alpine Road, with easy bridge and park access from Porepunkah up to the East and West Branches at Harrietville. On a mid-December trip (likely 2025) The Flyfisher reported rainbows of 1 to 2 lb near Bright and Porepunkah, and a brown on a dry in Morses Creek. Upstream of the Porepunkah bridge: 25 cm minimum, 3 a day.',
      sources: [
        'https://theflyfisher.com.au/a/blog/post/improved-ovens-river-habitat-better-fishing',
        'http://web.archive.org/web/20260124121758/https://vfa.vic.gov.au/recreational-fishing/fishing-locations/northern-victoria-inland-fishing-maps/ovens',
        'https://www.visitharrietville.com.au/fishing/',
        'https://www.anycamp.com.au/campsite/smoko-campground',
      ],
      videos: [
        yt('Smoko Campground review', 'WP8L5QWy9Xc', 'The camp on trip 2'),
        yt('Fly fishing at Bright: an Ovens River walk', 'EHbFrOzD1Ds'),
        yt('Ovens River fishing in Bright', 'MpTCd-aOwyg'),
        yt('Trout fishing Bright, Victoria', '7gJp7QxH8o4'),
        yt('Trout fishing Bright with soft plastics', 'RJk8XZ1lTcs', 'Lures, not fly, but it shows the water'),
        yt('Hidden spots on the Great Alpine Road', 'YVwNC5HqyOs', 'Free-camping series'),
      ],
      spots: [
        { id: 'ovens-hoopers-bridge', name: 'Hoopers Bridge, Porepunkah', lat: -36.69893, lng: 146.90914, conf: 'high', src: 'trips',
          note: 'Riffles of 20 to 50 cm and pools to about 1 m. A good dawn stop on the drive home from the Buckland. Upstream of the Porepunkah bridge the limit is 25 cm minimum, 3 a day.',
          tags: ['bridge', 'wade', 'fly'] },
        { id: 'ovens-centenary-park-bright', name: 'Centenary Park, Bright', lat: -36.72611, lng: 146.96017, conf: 'high', src: 'trips',
          note: 'Streamside reserve in town, 45 m from the river. Easy access and parking.',
          tags: ['parking', 'easy access', 'fly'] },
        { id: 'ovens-morses-creek-wandiligong', name: 'Morses Creek at Wandiligong', lat: -36.77091, lng: 146.97952, conf: 'medium', src: 'trips',
          note: 'A small tributary by the Wandiligong swing bridge. A brown took a dry fly here on a mid-December trip (The Flyfisher).',
          tags: ['small stream', 'fly', 'dry fly'] },
        { id: 'ovens-snowy-creek-picnic-area', name: 'Snowy Creek Picnic Area', lat: -36.7488, lng: 147.02, conf: 'low', src: 'trips',
          note: 'About 300 m along Old Harrietville Road (pin approximate). VFA: good to moderate bank access, shade, and a large hole for fishing and swimming.',
          tags: ['picnic area', 'fly'] },
        { id: 'ovens-smoko-camp', name: 'Smoko (free camp)', lat: -36.82767, lng: 147.07652, conf: 'high', src: 'trips',
          note: 'Free state forest camp off the Great Alpine Road: informal sites, 2 fire pits, a table and a toilet. Small and often full in the holidays; the next free camp is 45 min away. Steep banks at camp, so fish from the Bibby Lane or Howards bridges. Sealed except the last 500 m.',
          tags: ['free camp', 'camping', 'steep bank'] },
        { id: 'ovens-bibby-lane-bridge', name: 'Bibby Lane bridge', lat: -36.84293, lng: 147.07879, conf: 'high', src: 'trips',
          note: '1.7 km south of Smoko. Walk in and fish the Ovens upstream from the bridge.',
          tags: ['bridge', 'walk upstream', 'fly'] },
        { id: 'ovens-howards-bridge', name: 'Howards Bridge', lat: -36.87258, lng: 147.06325, conf: 'high', src: 'trips',
          note: 'Road bridge just below Harrietville. Fish the Ovens up or down from here.',
          tags: ['bridge', 'fly'] },
        { id: 'ovens-harrietville-branches', name: 'Ovens at Harrietville (East and West Branches)', lat: -36.88909, lng: 147.06447, conf: 'medium', src: 'trips',
          note: 'Great Alpine Road bridge next to Tavare Park. Wade up into the East and West Branches: gentle flow, small and quick water.',
          tags: ['bridge', 'wade', 'walk upstream', 'small stream'] },
      ],
    },
    {
      id: 'kiewa', name: 'Kiewa River', region: 'Mount Beauty → Tawonga → Mongans Bridge', type: 'trout', colour: '#4338ca',
      blurb: 'Bigger valley river below the Mount Beauty pondage. VFA (about 2009) rated it for browns to 1.5 kg, about 1 kg on average, kept cool by releases from the pondage, so it holds up in a heatwave; the figures are old. The hydro scheme sets the flow, so check it before you wade. Late-November 2026 storms left the West Kiewa high and dirty (The Flyfisher).',
      sources: [
        'http://web.archive.org/web/20260122081302/https://vfa.vic.gov.au/recreational-fishing/fishing-locations/inland-angling-guide/areas/kiewa/kiewa-angling-waters',
        'http://web.archive.org/web/20260122062345/https://vfa.vic.gov.au/recreational-fishing/fishing-locations/northern-victoria-inland-fishing-maps/kiewa-river',
        'https://theflyfisher.com.au/a/blog/post/fishing-around-mt-beauty',
        'https://www.parks.vic.gov.au/places-to-see/sites/mountain-creek-camping-area',
        'https://www.exploroz.com/places/102150/vic+mountain-creek-campground',
      ],
      videos: [
        yt('Fly fishing for brown and rainbow trout on the Kiewa, Mount Beauty', 'qTUi7MU1YVU'),
        yt('Catching amazing quality trout fly fishing the Kiewa', 'ZD1mXF01yg4'),
        yt('Fly fishing the Kiewa River in Mt Beauty', '61ZLrdtrhtM'),
        yt('Camping and trout fishing on the Kiewa (GoPro)', 'FQJFZ6n7K8M'),
        yt('West Kiewa trout fly fishing and hiking', '_IpdNs2KQCk', 'Remote water, a hike in'),
      ],
      spots: [
        { id: 'kiewa-mountain-creek-camp', name: 'Mountain Creek (free camp)', lat: -36.69981, lng: 147.2525, conf: 'high', src: 'trips',
          note: 'Alpine National Park camp with sites along Mountain Creek, pit toilets and built fireplaces. No dogs. Free with no booking per ExplorOz; the Parks Victoria page doesn’t say, and the number of sites isn’t published. A hiker reported it full over Christmas. Sealed all the way. Also the start of the Mt Bogong walk.',
          tags: ['free camp', 'camping', 'check-access'] },
        { id: 'kiewa-ryders-bridge', name: 'Ryders Bridge, Tawonga', lat: -36.69633, lng: 147.15843, conf: 'medium', src: 'trips',
          note: 'Mountain Creek Road, next to Tawonga Tourist Park. VFA: steep bank, moderate access.',
          tags: ['bridge', 'steep bank'] },
        { id: 'kiewa-briggs-bridge', name: 'Briggs Bridge', lat: -36.64003, lng: 147.11792, conf: 'low', src: 'trips',
          note: 'Off Redbank Mongans Road (pin approximate). VFA: moderate bank, good access to the water.',
          tags: ['bridge', 'wade'] },
        { id: 'kiewa-mongans-bridge', name: 'Mongans Bridge', lat: -36.59393, lng: 147.10322, conf: 'low', src: 'trips',
          note: 'Bay Creek Road (pin approximate). VFA: flat bank, good access, and many access points along the road.',
          tags: ['bridge', 'wade', 'easy access'] },
        { id: 'kiewa-below-the-pondage', name: 'Kiewa below the pondage, Mount Beauty', lat: -36.73995, lng: 147.16289, conf: 'medium', src: 'trips',
          note: 'Kiewa Valley Highway bridge below the Mount Beauty pondage, where the cold pondage water starts. Check the release flow before you wade.',
          tags: ['bridge', 'check-rules'] },
        { id: 'kiewa-cricket-pitch', name: 'The Cricket Pitch (camp, not checked)', lat: -36.57471, lng: 147.20853, conf: 'medium', src: 'trips',
          note: 'Backup DEECA campground on Little Snowy Creek Road (gravel). Fee and access not checked. Sachse campground is just north on the same road.',
          tags: ['camping', 'check-access'] },
      ],
    },
  );

  // Facts every trip shares, shown under each one.
  window.TRIP_COMMON = [
    'Buy the $10 3-day fishing licence before you go; three days covers Thursday to Saturday.',
    'Check the fire danger forecast a few days out. On a Total Fire Ban or Extreme day, no campfires, and pick a trip with an easy way out.',
    'Drive times are routing estimates before stops. Your mate’s drive is camp to Khancoban, plus the Alpine Way to Thredbo: 77 km and about 1 h 20. NSW National Parks calls that road steep, narrow and winding, and park entry fees apply. Some apps route the long way via Cabramurra, so check the Alpine Way on NSW Live Traffic first.',
  ];
  window.TRIP_LINKS = [
    'https://www.nationalparks.nsw.gov.au/things-to-do/driving-routes/kosciuszko-alpine-way-drive',
    'https://australiantraveller.com/nsw/the-great-road-trips-of-nsw-kosciuszko-alpine-way-itinerary',
    'https://www.livetraffic.com/',
  ];

  // nights: [when, what, spot id to jump to]. you: [min, max] minutes from Flemington; mate: minutes camp to Thredbo.
  window.TRIPS = [
    { id: 'trip-buckland', n: 1, pick: true, title: 'The bush camp', sub: 'New Chum Flat, upper Buckland', water: 'buckland', camp: 'buckland-new-chum-flat',
      best: 'The quietest free camp, with a small river from your tent.',
      facts: [
        ['Getting a site', 'Good odds: 4 more free camps within 3 km.'],
        ['Fish', 'Mostly small wild browns: 3.5 fish of 20 cm or more per 100 m (2018 survey).'],
        ['Road', 'Sealed, then 14 to 19 km of dry-weather gravel. No fords.'],
      ],
      you: [230, 270], mate: 290,
      nights: [
        ['Thu dusk', 'Wade the East Branch upstream from your tent.', 'buckland-new-chum-flat'],
        ['Fri dawn', 'The middle Buckland at Ah Youngs, 20 min down the valley.', 'buckland-ah-youngs'],
        ['Fri dusk', 'New water above Good Hope.', 'buckland-good-hope-flat'],
        ['Sat dawn', 'The Ovens at Hoopers Bridge on the way out.', 'ovens-hoopers-bridge'],
      ],
      watch: 'One road in and out, and no phone signal up the valley. On a Total Fire Ban or Extreme day, pick another trip.' },
    { id: 'trip-ovens', n: 2, title: 'The fishing trip', sub: 'Smoko, upper Ovens', water: 'ovens-upper', camp: 'ovens-smoko-camp',
      best: 'The best recent fishing reports and the easiest road.',
      facts: [
        ['Getting a site', 'Hard: one small camp, often full in the holidays. The next free camp is 45 min away.'],
        ['Fish', 'Rainbows of 1 to 2 lb near Bright and Porepunkah, and a brown on a dry in Morses Creek (mid-December, likely 2025). 25 cm minimum, 3 a day.'],
        ['Road', 'Sealed except the last 500 m.'],
      ],
      you: [220, 255], mate: 265,
      nights: [
        ['Thu dusk', 'The Ovens upstream from Bibby Lane bridge, 1.7 km south of camp.', 'ovens-bibby-lane-bridge'],
        ['Fri dawn', 'The Harrietville branches, upstream from the Great Alpine Road bridge.', 'ovens-harrietville-branches'],
        ['Fri dusk', 'The Ovens from Howards Bridge.', 'ovens-howards-bridge'],
        ['Sat dawn', 'Morses Creek at Wandiligong, then home.', 'ovens-morses-creek-wandiligong'],
      ],
      watch: 'The banks at camp are steep, so you drive 5 to 15 min to each spot. If you arrive at 4:30 pm on a holiday Thursday, the camp may be full.' },
    { id: 'trip-kiewa', n: 3, title: 'Halfway to Kosciuszko', sub: 'Mountain Creek, Kiewa Valley', water: 'kiewa', camp: 'kiewa-mountain-creek-camp',
      best: 'Cool water in a heatwave, bigger fish on paper, and the shortest drive on for your mate.',
      facts: [
        ['Getting a site', 'Unknown: the number of sites isn’t published, and a hiker reported it full over Christmas.'],
        ['Fish', 'Browns to 1.5 kg, about 1 kg on average, kept cool by pondage releases (VFA, about 2009). The figures are old.'],
        ['Road', 'Sealed all the way to the camp.'],
      ],
      you: [230, 270], mate: 240,
      nights: [
        ['Thu dusk', 'Mountain Creek from camp, or the Kiewa at Ryders Bridge in Tawonga.', 'kiewa-ryders-bridge'],
        ['Fri dawn', 'The Kiewa at Mongans or Briggs Bridge: flat banks, good access.', 'kiewa-mongans-bridge'],
        ['Fri dusk', 'The Kiewa just below the pondage in Mount Beauty.', 'kiewa-below-the-pondage'],
        ['Sat dawn', 'One more session. Then you head home and your mate heads north to the Alpine Way.', 'kiewa-briggs-bridge'],
      ],
      watch: 'The fish numbers are old, and the hydro scheme sets the flow: check it before you wade. Late-November storms left the West Kiewa high and dirty.' },
  ];
})();
