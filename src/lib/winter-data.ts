export type ActivityTag =
  | "Booked"
  | "Not Booked"
  | "Vienna Pass"
  | "City Card"
  | "Free"
  | "Optional"
  | "Transport"
  | "Food"
  | "Rest";

export type Activity = {
  time: string;
  description: string;
  location?: string;
  url?: string;
  tags?: ActivityTag[];
  /** Include in the Calendar / Apple Watch reminder feed, with this short title */
  remind?: string;
  /** Photo id from activity-photos.ts */
  image?: string;
};

export type ItineraryDay = {
  dayNumber: number;
  date: string;
  title: string;
  city?: string;
  activities: Activity[];
  /** Planner tips shown at the bottom of the day */
  tips?: string[];
  /** Estimated walking and tiredness for the day (1 = easy, 5 = very hard) */
  effort?: DayEffort;
  notes?: string;
};

export type DayEffort = {
  level: 1 | 2 | 3 | 4 | 5;
  label: "Easy" | "Moderate" | "Hard" | "Very hard";
  /** Approximate distance on foot, e.g. "~8 km" */
  distance: string;
  note?: string;
};

export type GuideSection = {
  title: string;
  items: { name: string; detail?: string }[];
};

export const accommodations: {
  city: string;
  dates: string;
  name: string;
  url?: string;
}[] = [
  {
    city: "Vienna",
    dates: "Dec 17 – 22",
    name: "Wombat's City Hostel Vienna Naschmarkt",
    url: "https://www.wombats-hostels.com/vienna/naschmarkt",
  },
  {
    city: "Prague",
    dates: "Dec 22 – 26",
    name: "Czech Inn, Vinohrady",
    url: "https://czech-inn.com/",
  },
  {
    city: "Vienna",
    dates: "Dec 26 – 27",
    name: "ibis budget Wien Sankt Marx (Franzosengraben 15)",
  },
];

export const tripDetails = {
  title: "11-Day Winter Trip: Vienna & Prague",
  dates: "December 17 – December 27, 2026",
  budget: "RM 12,000",
  flight: "Emirates (Arrival in VIE 12:15 PM | Departure from VIE 9:40 PM)",
  startDate: "2026-12-17T12:15:00+01:00",
};

export const itineraryData: ItineraryDay[] = [
  {
    dayNumber: 1,
    date: "Thursday, Dec 17",
    title: "Arrival & MuseumsQuartier",
    city: "Vienna",
    effort: { level: 2, label: "Moderate", distance: "~5 km", note: "after a long-haul flight with jet lag; home by ~8 PM" },
    activities: [
      {
        time: "12:15 PM",
        description:
          "Land at Vienna International Airport (VIE). Allow ~45 min for passport control and bags.",
        location: "Vienna International Airport",
      },
      {
        time: "1:15 PM",
        remind: "CAT Bus to city",
        description:
          "CAT Bus from the airport's CAT Bus Station to the city centre. This is the first leg of your round-trip ticket, so show the Klook QR voucher. Then continue by U-Bahn to Kettenbrückengasse. Your 7-day Vienna City Card starts today and covers unlimited public transport.",
        location: "Vienna Airport CAT Bus Station",
        tags: ["Booked", "Transport"],
      },
      {
        time: "2:15 PM",
        description:
          "Check in or drop bags at Wombat's. Freshen up. Don't nap or the jet lag gets worse.",
        location: "Wombat's Naschmarkt",
        url: "https://www.wombats-hostels.com/vienna/naschmarkt",
      },
      {
        time: "2:45 PM",
        description: "Walk from Wombat's to your museum: Karlsplatz for Albertina Modern (~10 min along the Naschmarkt) or MuseumsQuartier for mumok (~12 min).",
      },
      {
        time: "3:00 PM",
        remind: "Albertina Modern",
        description:
          "Option A: Albertina Modern (Karlsplatz 5), modern and contemporary art, ~75 min. Not in the Flexi Pass: buy at the desk and show the City Card in the ivie app for €2 off (~€15.90 instead of €17.90). Open daily 10 AM–6 PM. If jet lag hits hard, skip it; it also fits on Dec 19 next to Karlskirche.",
        location: "Albertina Modern, Karlsplatz 5, 1010 Wien",
        url: "https://www.albertina.at/en/albertina-modern/",
        tags: ["City Card"],
      },
      {
        time: "3:00 PM",
        image: "museumsquartier-wien-sept-2020-1",
        description:
          "Option B: mumok (Museum of Modern Art, MuseumsQuartier), ~75 min. The dark basalt cube with Warhol, Pop Art and Viennese Actionism. 20% off with the City Card (~€14.40). It's also on the Flexi Pass list, so use a spare Flexi entry if you have one. Closer to Volksgarten afterwards.",
        location: "mumok, Museumsplatz 1, 1070 Wien",
        url: "https://www.mumok.at/en",
        tags: ["Optional", "City Card"],
      },
      {
        time: "4:15 PM",
        description: "Walk to Volksgarten: ~20 min from Albertina Modern past the State Opera and along the Ring, or ~5 min from mumok across the Ring.",
      },
      {
        time: "4:30 PM",
        image: "wien-volksgarten-b",
        description:
          "Walk through Volksgarten past the Theseus Temple as the light fades (sunset ~4 PM). The roses are dormant in winter, so it's a quick stroll through, not a stop.",
        location: "Volksgarten",
        tags: ["Free"],
      },
      {
        time: "5:00 PM",
        image: "wien-rathaus-hochauflosend",
        remind: "Rathausplatz Christmas Market",
        description:
          "Rathausplatz Christmas Market under the lit-up City Hall. Make it dinner: a Käsekrainer, Lángos and your first Glühwein.",
        location: "Rathausplatz",
        url: "https://www.wienerweihnachtstraum.at/en/",
        tags: ["Food"],
      },
      {
        time: "7:15 PM",
        description:
          "Café Landtmann (Universitätsring 4, 3 min across the Ring from Rathausplatz, next to the Burgtheater). Order the house apfelstrudel with whipped cream and a Melange as a set, ~€14.80 (Melange alone ~€6.90). City Card: 20% off food and drinks, once only, so show the ivie QR when you order, not when you pay (~€11.85 after discount). Open until midnight Mon–Sat.",
        location: "Café Landtmann, Universitätsring 4, 1010 Wien",
        url: "https://www.landtmann.at/en/",
        tags: ["Food", "City Card"],
      },
      {
        time: "8:30 PM",
        description: "U2 from Rathaus or Schottentor back to the hostel. Early night to reset your body clock.",
      },
    ],
    tips: [
      "Optional if you're not jet-lagged: St. Stephen's Cathedral hosts paid Advent concerts until Dec 23. Check stephanskirche.at for tonight's programme.",
      "Maria-Theresien-Platz market moved to Day 2. It sits right outside the Kunsthistorisches Museum, so it fits better after the museum.",
      "Buy a Spar/Billa bottle of water and snacks on the way back. Supermarkets close by ~7–8 PM and all day Sunday.",
      "Vienna City Card (7-day, from Dec 17) gives unlimited trams, U-Bahn and buses until Dec 23. That covers every Vienna ride through your Dec 22 trip to the Hauptbahnhof.",
    ],
  },
  {
    dayNumber: 2,
    date: "Friday, Dec 18",
    title: "Old Masters & Imperial Vienna",
    city: "Vienna",
    effort: { level: 4, label: "Hard", distance: "~7 km", note: "two big museums (~4.5 h on your feet inside), then two markets until ~8 PM" },
    activities: [
      {
        time: "9:00 AM",
        description: "Breakfast near the hostel, then walk to Maria-Theresien-Platz (12 min).",
        tags: ["Food"],
      },
      {
        time: "10:00 AM",
        image: "maria-theresien-platz-kunsthistorisches-museum-wie",
        remind: "Kunsthistorisches Museum",
        description:
          "Kunsthistorisches Museum at opening. Head straight to the Bruegel room and the Picture Gallery before the crowds. Allow 2.5 hours.",
        location: "Kunsthistorisches Museum",
        url: "https://www.khm.at/en/",
        tags: ["Vienna Pass"],
      },
      {
        time: "12:30 PM",
        description:
          "Lunch at the Cupola Café inside the museum, one of the most beautiful café rooms in Vienna.",
        location: "KHM Kuppelhalle Café",
        tags: ["Food"],
      },
      {
        time: "1:30 PM",
        image: "wien-01-burggarten-n",
        description:
          "Mozart Monument in the Burggarten (5 min walk). Peek into the Palmenhaus next to it.",
        location: "Burggarten",
        tags: ["Free"],
      },
      {
        time: "1:50 PM",
        image: "wien-neue-hofburg",
        description:
          "Hofburg walk: Heldenplatz → In der Burg courtyard → Michaelerplatz. Exteriors only, ~40 min.",
        location: "Hofburg",
        tags: ["Free"],
      },
      {
        time: "2:30 PM",
        description:
          "Option: Austrian National Library State Hall (Prunksaal) on Josefsplatz, at the end of your Hofburg walk. A soaring Baroque library hall with frescoed dome and 200,000 old volumes. ~45 min. Show your Vienna City Card for a reduced ticket. If you go, start the Albertina ~3:15 instead; it's open late on Fridays.",
        location: "Prunksaal, Austrian National Library, Josefsplatz 1, 1010 Wien",
        url: "https://www.onb.ac.at/en/museums/state-hall",
        tags: ["Optional", "City Card", "Not Booked"],
      },
      {
        time: "2:45 PM",
        image: "wien-albertina",
        remind: "Albertina",
        description:
          "Albertina: Monet to Picasso, plus the Habsburg State Rooms. Open late on Fridays, so no rush. Allow ~2 hours.",
        location: "Albertina",
        url: "https://www.albertina.at/en/",
        tags: ["Vienna Pass"],
      },
      {
        time: "5:00 PM",
        remind: "Maria-Theresien-Platz Market",
        description:
          "Walk back to Weihnachtsdorf Maria-Theresien-Platz (10 min), between the two museum facades lit up at night.",
        location: "Maria-Theresien-Platz",
        tags: ["Food"],
      },
      {
        time: "6:15 PM",
        remind: "Spittelberg Market",
        description:
          "Spittelberg Christmas Market (7 min walk). Narrow Biedermeier lanes and crafts. Dinner here.",
        location: "Spittelberg",
        tags: ["Food"],
      },
    ],
    tips: [
      "Optional free carol concert: St. Othmar (3rd district), 7 PM tonight. Traditional & contemporary Christmas songs. To go, do a quick Maria-Theresien-Platz lap at 5, eat early at Spittelberg, and take the U3 toward Landstraße by 6:20. Arrive early; check the church website first.",
      "Order: KHM at 10 AM opening, Albertina in the afternoon. It's open late on Fridays, so the evening markets are never squeezed.",
      "Vienna Flexi Pass (5 attractions) is booked from Dec 18, 9:00 AM: KHM, Albertina, Mozarthaus, Schönbrunn and Belvedere. Have the QR ready at each entrance.",
      "The Hofburg Imperial Apartments / Sisi Museum aren't on your Flexi Pass, so today is exteriors only.",
    ],
  },
  {
    dayNumber: 3,
    date: "Saturday, Dec 19",
    title: "Mozart, Stadtpark & Musikverein",
    city: "Vienna",
    effort: { level: 4, label: "Hard", distance: "~9 km", note: "every stop on foot; out 8:30 AM–10 PM, seated at the concert" },
    activities: [
      {
        time: "8:30 AM",
        image: "cafe-museum-strasse",
        description: "Breakfast at Café Museum (table reserved).",
        location: "Café Museum",
        tags: ["Booked", "Food"],
      },
      {
        time: "9:45 AM",
        image: "wien-stephansdom-1",
        description:
          "St. Stephen's Cathedral (walk 12 min from Café Museum). Entrance is free. Take your time inside, then walk around the outside to see the colourful tiled roof. Allow ~45–60 min.",
        location: "Stephansdom",
        url: "https://www.stephanskirche.at/",
        tags: ["Free"],
      },
      {
        time: "11:00 AM",
        image: "wien-peterskirche-1",
        description: "St. Peter's Church (5 min walk). Baroque dome, ~20 min.",
        location: "Peterskirche",
        tags: ["Free"],
      },
      {
        time: "11:20 AM",
        image: "wien-graben-2",
        description: "Gramola classical record shop on the Graben (next door).",
        location: "Gramola, Graben",
      },
      {
        time: "11:35 AM",
        remind: "Am Hof Market (get the mug)",
        description:
          "Weihnachtsmarkt Am Hof (5 min walk west of St. Peter's): a small, more local market on one of Vienna's oldest squares, known for crafts and antiques. Get a Glühwein or Punsch (≈ €5–7) and keep the mug as your souvenir instead of returning it for the deposit. Ask for a clean, dry one. Check its opening time; some stalls start late morning.",
        location: "Weihnachtsmarkt Am Hof, 1010 Wien",
        tags: ["Food"],
      },
      {
        time: "12:05 PM",
        image: "wien-mozarthouse02",
        remind: "Mozarthaus",
        description:
          "Mozarthaus Vienna, Mozart's apartment, directly behind the cathedral. Allow ~1 hour.",
        location: "Mozarthaus Vienna",
        url: "https://www.mozarthausvienna.at/en",
        tags: ["Vienna Pass"],
      },
      {
        time: "1:05 PM",
        image: "donaukanal-vom-ringturm-sued",
        description:
          "Down to the Danube Canal (8 min). Lunch / coffee: Fenster Café (Griechengasse) or cross the bridge to The Coffee Praterstraße.",
        location: "Schwedenplatz",
        tags: ["Food"],
      },
      {
        time: "1:50 PM",
        description:
          "Reminder: supermarket stop for tomorrow's Schönbrunn picnic and Monday's Hallstatt breakfast. Shops are closed on Sunday. Quick stop at any Billa or Spar on the way to Stadtpark (there are several around Schwedenplatz). Buy: Semmeln or Kornspitz rolls · sliced Extrawurst or Emmentaler · a tub of Liptauer (paprika cheese spread) · a Brezel · mandarins or apples · Manner wafers · water or Almdudler. Plus breakfast for Monday: a pastry or roll and a drink.",
        tags: ["Food"],
      },
      {
        time: "2:05 PM",
        description:
          "Stadtpark: golden Johann Strauss Monument. Beethoven statue on Beethovenplatz at the park's south edge.",
        location: "Stadtpark",
        tags: ["Free"],
      },
      {
        time: "2:45 PM",
        image: "wien-01-museum-fur-angewandte-kunst-a",
        remind: "MAK",
        description:
          "MAK, Museum of Applied Arts (across the Ring from Stadtpark). Closes 6 PM. Allow ~90 min. 20% off with City Card (€15).",
        location: "MAK",
        url: "https://www.mak.at/en",
        tags: ["City Card", "Not Booked"],
      },
      {
        time: "4:30 PM",
        image: "karlskirche-abendsonne-1",
        description:
          "Walk to Karlsplatz (15 min). St. Charles Church, best just after dusk, inside by ~5 PM. Show your Vienna City Card at the ticket desk for a discount.",
        location: "Karlskirche",
        url: "https://www.karlskirche.at/",
        tags: ["City Card", "Not Booked"],
      },
      {
        time: "5:30 PM",
        remind: "Art Advent Market, Karlsplatz",
        description:
          "ART ADVENT Christmas Market on Karlsplatz + Brahms Monument in Resselpark. Early market dinner here.",
        location: "Karlsplatz",
        tags: ["Food"],
      },
      {
        time: "7:30 PM",
        description: "Arrive Musikverein (3 min walk). Coat check, find seats.",
        location: "Musikverein",
      },
      {
        time: "8:00 PM",
        image: "wien-haus-des-wiener-musikvereins-1",
        remind: "Musikverein concert",
        description: "Camerata Clasica: Haydn, Mozart, Vivaldi (8–10 PM).",
        location: "Musikverein",
        url: "https://musikverein.at/konzert/?id=000e0b36",
        tags: ["Booked", "Not Booked"],
      },
    ],
    tips: [
      "The whole day flows west → east → back south with no backtracking. Every stop is walkable.",
    ],
  },
  {
    dayNumber: 4,
    date: "Sunday, Dec 20",
    title: "Schönbrunn & Belvedere",
    city: "Vienna",
    effort: { level: 4, label: "Hard", distance: "~8 km", note: "Gloriette hill climb, two palaces; 6 AM start tomorrow" },
    activities: [
      {
        time: "8:30 AM",
        description:
          "U4 from Kettenbrückengasse to Schönbrunn (~12 min). Grab breakfast on the way.",
        tags: ["Transport"],
      },
      {
        time: "9:00 AM",
        image: "gloriette-schonbrunn-wien",
        description:
          "Gardens while they're empty: walk up to the Gloriette for the palace-and-city view (~20 min uphill), then back down.",
        location: "Schönbrunn Gardens",
        tags: ["Free"],
      },
      {
        time: "10:30 AM",
        description: "Be at the palace entrance 15 min early for your slot.",
      },
      {
        time: "10:45 AM",
        image: "wien-schloss-schonbrunn",
        remind: "Schönbrunn Palace tour",
        description: "Schönbrunn Palace tour (~60 min).",
        location: "Schönbrunn Palace",
        url: "https://www.schoenbrunn.at/en/",
        tags: ["Booked", "Vienna Pass"],
      },
      {
        time: "12:00 PM",
        image: "wien-palmenhaus-schonbrunn-b",
        description: "Palm House (€7, ~40 min), then a lap of the palace forecourt Christmas market.",
        location: "Palmenhaus Schönbrunn",
        tags: ["Not Booked"],
      },
      {
        time: "12:45 PM",
        image: "liptauer",
        description:
          "Picnic lunch: your Saturday rolls, Extrawurst or cheese and Liptauer on a bench in the Schönbrunn gardens. Add one hot snack from the Schönbrunn Christmas market if you like (Käsekrainer or Lángos). Palace cafés are pricey. Forgot to shop? The Spar/Billa inside Wien Hauptbahnhof and Westbahnhof stations are open on Sundays.",
        location: "Schönbrunn Palace Gardens",
        tags: ["Food"],
      },
      {
        time: "1:30 PM",
        image: "strudel",
        description: "Coffee and Apfelstrudel at Aufzug Café.",
        location: "Aufzug Café",
        tags: ["Food"],
      },
      {
        time: "2:30 PM",
        description: "Transit to Belvedere (U4 → Karlsplatz → Tram D, ~30 min).",
        tags: ["Transport"],
      },
      {
        time: "3:00 PM",
        image: "palacio-belvedere-viena-austria-2020-02-01-dd-93-9",
        remind: "Upper Belvedere",
        description:
          "Upper Belvedere: Klimt's The Kiss. Bag storage €2. Allow ~2 hours.",
        location: "Upper Belvedere",
        url: "https://www.belvedere.at/en",
        tags: ["Vienna Pass"],
      },
      {
        time: "5:00 PM",
        remind: "Belvedere Christmas Market",
        description: "Belvedere Christmas market in front of the palace, lit up after dark.",
        location: "Belvedere",
        tags: ["Food"],
      },
      {
        time: "6:30 PM",
        description: "Dinner, then early night. Tomorrow starts at 6 AM. Lay out clothes and charge power banks.",
      },
    ],
    tips: [
      "Optional free concert: candlelit Advent music at the Augustinerkirche (by the Albertina), 5 PM. After the Belvedere, take tram D to the Opera by ~4:45. Alternative: choir concert at Peterskirche at 3 PM (would cut the Belvedere short). Check dates on the church websites.",
    ],
  },
  {
    dayNumber: 5,
    date: "Monday, Dec 21",
    title: "Hallstatt Day Trip",
    city: "Hallstatt",
    effort: { level: 3, label: "Moderate", distance: "~4 km", note: "6 AM wake-up, ~8 h on the bus, icy lakeside paths; back 8:30 PM" },
    activities: [
      {
        time: "6:00 AM",
        description: "Wake up. Eat the breakfast you bought on Saturday.",
      },
      {
        time: "6:40 AM",
        description: "Leave the hostel. Walk to the State Opera (~12 min).",
      },
      {
        time: "7:00 AM",
        image: "wiener-staatsoper-front",
        remind: "Hallstatt bus – State Opera (departs 7:15)",
        description:
          "Be at the Vienna State Opera meeting point. Klook asks you to arrive 15 min before departure.",
        location: "Wiener Staatsoper",
        url: "https://www.klook.com/en-MY/activity/20876-hallstatt-day-tour-vienna/",
        tags: ["Booked"],
      },
      {
        time: "7:15 AM",
        description: "Bus departs (~1 h 45 min). Good time to nap.",
        tags: ["Transport"],
      },
      {
        time: "~9:00 AM",
        description: "Rest stop (30 min). Coffee and toilets.",
      },
      {
        time: "~9:30 AM",
        description:
          "Scenic drive through the Salzkammergut lake district (~1 h), a UNESCO World Heritage region. Sit on the right-hand side for the lake views.",
        location: "Salzkammergut",
      },
      {
        time: "~10:30 AM",
        image: "hallstatt-zentrum",
        description:
          "Hallstatt guided walk (~1 h): the old alleys, the market square, and the 16th-century Alpine houses, led by your English-speaking guide.",
        location: "Hallstatt Marktplatz",
      },
      {
        time: "~11:30 AM",
        description:
          "Hallstatt Lake stop (~25 min). In winter the boat ride is replaced by the Beinhaus (ossuary) with its painted skulls, next to the Catholic church.",
        location: "Hallstatt Beinhaus",
      },
      {
        time: "~12:00 PM",
        image: "hallstatter-see-20210918",
        description:
          "Free time (~1 h 45 min). Have lunch first, then get the classic postcard view from the viewpoint at the north end of the village and browse the souvenir shops.",
        location: "Hallstatt Viewpoint",
        tags: ["Food"],
      },
      {
        time: "~1:45 PM",
        description: "Bus back toward Vienna (~2 h).",
        tags: ["Transport"],
      },
      {
        time: "~3:45 PM",
        description: "Rest stop (30 min).",
      },
      {
        time: "~4:15 PM",
        description: "Final leg to Vienna (~2 h 15 min).",
        tags: ["Transport"],
      },
      {
        time: "8:30 PM",
        description:
          "Scheduled return at the Vienna State Opera. Dinner nearby or at Naschmarkt, then pack for Prague.",
        location: "Wiener Staatsoper",
        tags: ["Food"],
      },
    ],
    tips: [
      "Times marked ~ are worked out from Klook's segment durations. The guide's actual timing may shift.",
      "Lakeside paths can be icy, so wear waterproof shoes with grip. Bring cash for the ossuary if it isn't covered, and for lunch.",
      "The return is late, so pack most of your Prague bag on Sunday night.",
    ],
  },
  {
    dayNumber: 6,
    date: "Tuesday, Dec 22",
    title: "Vienna → Prague",
    city: "Prague",
    effort: { level: 2, label: "Moderate", distance: "~4 km", note: "plus 4 h on the bus with luggage" },
    activities: [
      {
        time: "8:30 AM",
        image: "cafe-sperl-front-2006",
        description: "Breakfast at Café Sperl (classic Viennese, 8 min walk) or Phil.",
        location: "Café Sperl",
        tags: ["Food"],
      },
      {
        time: "9:45 AM",
        image: "wien-naschmarkt",
        description: "Check out of Wombat's and leave bags. Last stroll through the Naschmarkt.",
        location: "Naschmarkt",
      },
      {
        time: "11:45 AM",
        description:
          "Collect bags. U1 to Wien Hauptbahnhof (~15 min). Buy the 3-day (72 h) ticket in the PID Lítačka app now, but activate it only in Prague.",
        tags: ["Transport", "Not Booked"],
      },
      {
        time: "1:00 PM",
        image: "wien-hauptbahnhof-2019-01",
        remind: "FlixBus 260 to Prague · seat 17A",
        description:
          "FlixBus 260 (towards Berlin Alexanderplatz), seat 17A, platform B3+4 / A4. Vienna Central Station → Prague Main Station, arriving 5:20 PM. Be at the platform by 12:45.",
        location: "Südtiroler Platz 10, 1040 Wien",
        tags: ["Booked", "Transport"],
      },
      {
        time: "5:20 PM",
        image: "praha-hlavni-nadrazi-2022",
        description:
          "Arrive at Prague Main Station. Because of construction, the FlixBus stop has moved onto Opletalova Street. Activate the 72 h pass (+ a 23 CZK luggage ticket for a big suitcase). Tram to Czech Inn (~15 min).",
        location: "Opletalova 1683/41, 110 00 Praha",
        tags: ["Transport"],
      },
      {
        time: "6:00 PM",
        description: "Check in at Czech Inn.",
        location: "Czech Inn, Francouzská 240/76",
        url: "https://czech-inn.com/",
      },
      {
        time: "7:00 PM",
        description:
          "Krymská street bars, Lya Beer café. Dinner and Pilsner Urquell at Pivnice Na Tržišti.",
        location: "Krymská, Vršovice",
        tags: ["Food"],
      },
    ],
    tips: [
      "The 72 h pass activated at ~5:20 PM runs until ~5:20 PM on Dec 25. After that, buy single tickets in the app.",
      "Havlíčkovy sady (Grébovka) is dark and unlit at night in December. Go on a morning walk instead if you have time.",
      "Money: 50 CZK ≈ RM 9.20 · 100 CZK ≈ RM 18.40.",
      "Zubr: it's a Moravian beer (from Přerov) and rarely on tap in Prague. Grab a couple of bottles at Billa/Albert tonight or tomorrow to enjoy at Czech Inn. Shops are shut Dec 24–26.",
    ],
  },
  {
    dayNumber: 7,
    date: "Wednesday, Dec 23",
    title: "Charles Bridge, Petřín & Strahov Library",
    city: "Prague",
    effort: { level: 4, label: "Hard", distance: "~10 km", note: "Petřín hill, tower stairs; on your feet 8:30 AM–8 PM" },
    activities: [
      {
        time: "7:15 AM",
        description:
          "Tram from Czech Inn to Old Town (~25 min). Grab a small pastry or snack before you go; breakfast is at 9:30.",
        tags: ["Transport"],
      },
      {
        time: "7:45 AM",
        image: "prague-07-2016-view-from-lesser-town-tower-of-char",
        description:
          "Charles Bridge at sunrise (~7:55 AM): nearly empty, with soft light on Prague Castle. Walk out to the middle for photos, then back to the Old Town side.",
        location: "Charles Bridge, Prague",
        tags: ["Free"],
      },
      {
        time: "8:25 AM",
        description: "Walk ~15 min through Old Town to Quadrio.",
        tags: ["Transport"],
      },
      {
        time: "8:45 AM",
        image: "david-cerny-franz-kafka-opposite-orientation-2014",
        description:
          "David Černý #1: Franz Kafka's rotating head, the giant mirrored sculpture at Quadrio, 5 min from Café Louvre. It turns on the hour and every few minutes. Then walk toward Old Town via Husova street and look up at the corner of Husova & Skořepka for Černý #2, the Hanging Man (Sigmund Freud dangling from a pole).",
        location: "Franz Kafka Statue, Quadrio",
        tags: ["Free"],
      },
      {
        time: "9:00 AM",
        image: "mestska-knihovna-stare-mesto-praha-1-marianske-nam",
        description:
          "Municipal Library of Prague (Mariánské náměstí 1): see Idiom, Matej Krén's tower of 8,000 books with mirrors that make it look endless. Free. Peek inside the opening. Idiom opens 9 AM; at Christmas the queue can reach 2 hours, so be there at opening. Check holiday hours before going.",
        location: "Municipal Library of Prague, Mariánské náměstí 98/1, Praha",
        url: "https://microsite.mlp.cz/en/idiom",
        tags: ["Free"],
      },
      {
        time: "9:30 AM",
        description:
          "Breakfast at café 11: a buchta and coffee, sitting down. A small café behind the New Town Hall, 2 min from the library.",
        location: "café 11, Linhartská 134/2, Praha",
        tags: ["Food"],
      },
      {
        time: "10:00 AM",
        image: "klementinum-z-marianskeho-nam-4",
        description:
          "Walk through the Klementinum courtyards from Mariánské náměstí to Karlova Street (free), then cross Charles Bridge again into Malá Strana.",
        location: "Klementinum",
        tags: ["Free"],
      },
      {
        time: "10:00 AM",
        description:
          "Budget local stop: Bistro Quido on Platnéřská, 2 min from the Klementinum courtyards. A no-frills Czech bistro with chalkboard menus and a pastry counter, most items under 100 CZK. Grab a cheap snack or pastry to carry for the afternoon.",
        location: "Bistro Quido, Platnéřská, Praha 1",
        tags: ["Optional", "Food"],
      },
      {
        time: "10:25 AM",
        image: "kampa5",
        description:
          "Malá Strana lanes and Kampa Island along the river (~40 min). Find David Černý #3: the giant bronze crawling babies with barcode faces outside Museum Kampa. Then the John Lennon Wall on Velkopřevorské náměstí, a 2 min walk from Kampa: an ever-changing wall of graffiti, lyrics and peace messages. Free; snap a photo and add a message if you like.",
        location: "Kampa Island",
        tags: ["Free"],
      },
      {
        time: "10:25 AM",
        image: "kafka-museum-panoramio-1",
        description:
          "Option instead of Kampa: the Franz Kafka Museum, 3 min from Shakespeare and Sons. You'll still see David Černý's \"Piss\" sculpture in its courtyard either way.",
        location: "Franz Kafka Museum, Cihelná 2b, Praha",
        tags: ["Optional", "Not Booked"],
      },
      {
        time: "11:00 AM",
        description:
          "Shakespeare and Sons, Prague's best-loved English bookstore, with two floors of new and used books, by the river next to Charles Bridge. Opens 11 AM. On the way, pop into the Franz Kafka Museum courtyard (Cihelná 2b, 2 min) for David Černý #4: \"Piss\", two mechanical figures peeing on a map of Czechia.",
        location: "Shakespeare and Sons, U Lužického semináře 10, Praha",
      },
      {
        time: "11:45 AM",
        image: "svickova-na-smetane",
        description:
          "Lunch at Lokál U Bílé kuželky, 3 min from Shakespeare and Sons. Order the svíčková (beef sirloin in creamy vegetable sauce with bread dumplings, cranberries and whipped cream), the house signature, with a tank Pilsner Urquell. Opens 11 AM; go early, it gets busy.",
        location: "Lokál U Bílé kuželky, Míšeňská 12, Praha",
        tags: ["Food"],
      },
      {
        time: "12:45 PM",
        image: "petrinska-rozhledna-prague",
        description:
          "Up Petřín Hill (funicular from Újezd if running, or a 25 min walk). Petřín Tower for the city view.",
        location: "Petřín Tower",
        tags: ["Not Booked"],
      },
      {
        time: "1:45 PM",
        image: "praha-hradcany-strahovsky-klaster-pohled-z-ulice-u",
        remind: "Strahov Library",
        description:
          "Walk 10 min along the ridge to Strahov Monastery. Strahov Library: Theological and Philosophical Halls. Buy tickets at the door; no time slot needed. ~45 min. Quick look from the Strahov viewpoint on the way out.",
        location: "Strahov Library",
        url: "https://www.strahovskyklaster.cz/en",
        tags: ["Not Booked"],
      },
      {
        time: "2:45 PM",
        description: "Tram 22 from Pohořelec down to Old Town (~25 min).",
        tags: ["Transport"],
      },
      {
        time: "3:30 PM",
        image: "astronomical-clock-8341899828",
        remind: "Old Town Hall Tower",
        description:
          "Old Town Hall Tower & Astronomical Clock (Klook general ticket, Dec 23). Show your voucher at the \"priority\" checkout, then go to the 3rd floor of the tower. Rooftops and castle in daylight, then sunset (~4 PM) as the market lights come on. No re-entry.",
        location: "Old Town Hall Tower",
        tags: ["Booked"],
      },
      {
        time: "4:15 PM",
        description:
          "Walk 5 min to the Franz Kafka Bookshop: Kafka, Prague and Jewish history titles, many in English.",
        location: "Franz Kafka Bookshop, Prague",
      },
      {
        time: "4:30 PM",
        description:
          "Budget local option on the way to Můstek: Havelská Koruna (Havelská 23), an old-school self-service Czech canteen by the Havel Market. Take a tray and point at goulash, svíčková, fruit dumplings or soups, all cheap and filling. Good for an early dinner if you'd rather sit down than eat at the Náměstí Míru market later. Check its closing time.",
        location: "Havelská Koruna, Havelská 23, Praha 1",
        tags: ["Optional", "Food"],
      },
      {
        time: "4:40 PM",
        remind: "Rest at Czech Inn",
        description:
          "Rest at Czech Inn. Metro A from Můstek to Náměstí Míru (2 stops), then tram 22 two stops to Krymská (~20 min door to door). Feet up until 5:55 PM, then tram 22 back two stops to Náměstí Míru (or walk 10 min).",
        location: "Czech Inn, Francouzská 240/76",
        tags: ["Rest", "Transport"],
      },
      {
        time: "6:15 PM",
        image: "14-of-15-st-ludmilla-basilica-prague-czech-rep",
        remind: "Náměstí Míru Christmas Market",
        description:
          "Christmas market dinner at Náměstí Míru in front of the lit-up St. Ludmila Church. A local Vinohrady market with a more varied menu than Old Town. Stalls close at 8 PM. It's also close to Czech Inn, so the ride home is short.",
        location: "Náměstí Míru Christmas Market",
        tags: ["Food"],
      },
    ],
    tips: [
      "Klementinum tours are sold out. Strahov Library replaces it, and today is your only chance: it's closed on Dec 24 & 25.",
      "Strahov Library: last entry ~4:30 PM. Pay the small photo fee if you want pictures.",
      "Letná Park is in the opposite direction from Petřín. Skip it today, or swap it in instead of Petřín.",
      "Backup dinners if you'd rather sit down: Pivovar Národní, Havelská Koruna or Lokal.",
      "Bookstores: many shops close at noon on Dec 24 and stay shut Dec 25–26, so today is your bookstore day.",
      "Rest break: the 3:30 PM tower ticket leaves no room for a midday break, so the rest comes after it. You'll see the tree lights animate and the Astronomical Clock chime tomorrow (1 PM and from 4:30 PM).",
    ],
  },
  {
    dayNumber: 8,
    date: "Thursday, Dec 24",
    title: "Christmas Eve",
    city: "Prague",
    effort: { level: 4, label: "Hard", distance: "~9 km", note: "out until ~10 PM; 7:15 AM start tomorrow" },
    activities: [
      {
        time: "8:15 AM",
        image: "makovy-frgal",
        description:
          "Breakfast at Antonínovo pekařství, at the Náměstí Míru end of Francouzská, the same street as Czech Inn (~10–15 min walk or a short tram ride). Get a warm kynutá buchta (tvaroh or plum) and a couple of svatební koláčky with coffee. Opens 7 AM; Christmas Eve hours may be shorter. Then tram to Old Town for the Jewish Quarter walk.",
        location: "Antonínovo pekařství, Francouzská 585/1, Praha",
        tags: ["Food"],
      },
      {
        time: "9:30 AM",
        image: "spanish-synagogue",
        description:
          "Self-guided Jewish Quarter (Josefov) walk, no ticket needed: Spanish Synagogue facade and the Kafka statue beside it → Old-New Synagogue (Europe's oldest active synagogue) → Jewish Town Hall with its Hebrew clock that runs backwards → glimpse the Old Jewish Cemetery wall from Široká → Pařížská avenue. ~1.5 hours.",
        location: "Spanish Synagogue, Vězeňská 1, Praha",
        tags: ["Free"],
      },
      {
        time: "11:00 AM",
        image: "oblozene-chlebicky",
        description:
          "Chlebíčky lunch at Sisters (Dlouhá 39, 5 min from Josefov): modern takes on Czech open-faced sandwiches. Pick 3–4 with a soup. Christmas Eve hours may be short, so get there before noon. Backup: Sisters ve Spálené near the Kafka head on Dec 23. Buy 4–6 extra chlebíčky to take away (keep them in the hostel fridge) for tomorrow's Christmas breakfast and castle lunch.",
        location: "Sisters bistro, Dlouhá 39, Praha",
        tags: ["Food"],
      },
      {
        time: "11:00 AM",
        description:
          "Budget local option instead of a sit-down at Sisters: Krčma (Kostečná 925/4), a rustic vaulted basement pub in the Jewish Quarter, 2 min off Pařížská. Hearty Czech meat dishes and beer, about 200–600 CZK. Opens 11 AM; check its Christmas Eve hours. Still pick up the takeaway chlebíčky from Sisters for tomorrow's lunch.",
        location: "Krčma, Kostečná 925/4, Praha",
        tags: ["Optional", "Food"],
      },
      {
        time: "12:00 PM",
        image: "dum-u-cerne-matky-bozi-03",
        description:
          "Coffee and cake at Grand Café Orient, the world's only Cubist café, in Josef Gočár's House of the Black Madonna. Stick to coffee and cake to keep it budget-friendly; full meals add up. Bring some CZK just in case. Check Christmas Eve hours.",
        location: "Grand Café Orient, Ovocný trh 19, Praha",
        tags: ["Food"],
      },
      {
        time: "1:00 PM",
        image: "prague-07-2016-view-from-old-town-hall-tower-img3",
        remind: "Old Town Square Market",
        description:
          "Old Town Square market. Craft stalls close at 2 PM, so do souvenir shopping now. Catch the Astronomical Clock chiming at 1 PM.",
        location: "Old Town Square",
      },
      {
        time: "1:50 PM",
        remind: "Rest at Czech Inn",
        description:
          "Rest at Czech Inn before the long evening: tomorrow's tram is at 7:15 AM. Metro A from Můstek to Náměstí Míru, then tram 22 two stops to Krymská (~20 min). Put the takeaway chlebíčky in the fridge. Leave again at 3:00 PM.",
        location: "Czech Inn, Francouzská 240/76",
        tags: ["Rest", "Transport"],
      },
      {
        time: "3:00 PM",
        description:
          "Tram 22 to Náměstí Míru, Metro A to Muzeum, change to Metro C to Vyšehrad (~25 min), then a 10 min walk to the fortress. Reduced holiday service: check live departures.",
        tags: ["Transport"],
      },
      {
        time: "3:30 PM",
        image: "vysehrad-hrbitov-cemetery",
        description:
          "Vyšehrad Fortress: ramparts, Vyšehrad Cemetery (Mucha, Dvořák, writer Karel Čapek), river views at sunset (~4 PM). Check the cemetery's Christmas Eve hours. Leave by 4:45 PM: Metro C to Muzeum, A to Můstek, 5 min walk to Old Town Square. The tree lights animate hourly from 4:30 PM.",
        location: "Vyšehrad",
        tags: ["Free"],
      },
      {
        time: "6:00 PM",
        image: "trdelnik-basket-20101",
        remind: "Old Town Square market dinner",
        description:
          "Christmas market dinner on Old Town Square. Craft stalls are shut, but the food & drink stalls stay open until 10 PM. Try Prague ham carved off the spit, klobása sausage, potato pancakes (bramboráky) and trdelník, with a svařák (mulled wine) or hot apple cider under the tree.",
        location: "Old Town Square",
        tags: ["Food"],
      },
      {
        time: "8:30 PM",
        image: "gluhwein-weinnachtsmarkt-os",
        description: "Warm up with another svařák and soak in the lights before the open-air mass.",
        location: "Old Town Square",
        tags: ["Food"],
      },
      {
        time: "9:00 PM",
        image: "prague-07-2016-view-from-old-town-hall-tower-img2",
        description: "Open-air Christmas Mass and carols on the Old Town Square stage.",
        location: "Old Town Square",
        tags: ["Free"],
      },
      {
        time: "12:00 AM",
        description:
          "Optional: Midnight Mass at St. Vitus Cathedral or Strahov Basilica. Better skipped: tomorrow's tram leaves at 7:15 AM.",
        tags: ["Optional", "Free"],
      },
    ],
    tips: [
      "Most restaurants close on Christmas Eve afternoon. The market food stalls are your dinner. As a backup, buy snacks and water before noon, when shops close.",
      "Prague Castle's visitor buildings are fully closed today, so the castle stays on Dec 25.",
      "Trams run a reduced holiday timetable tonight. Check live departures in the PID Lítačka app.",
      "Rest break swaps: St. Nicholas Church on the square moves to Dec 25 evening, and the 4:30 PM Týn Church mass is dropped. The 9 PM open-air mass is still on.",
    ],
  },
  {
    dayNumber: 9,
    date: "Friday, Dec 25",
    title: "Christmas Day: Petřín Sunrise & Prague Castle",
    city: "Prague",
    effort: { level: 5, label: "Very hard", distance: "~10 km", note: "150 m climb, 5 h standing in the castle; out 7:15 AM–9 PM" },
    activities: [
      {
        time: "7:15 AM",
        description:
          "Tram to Švandovo divadlo (Kinského náměstí, the main Kinsky Garden entrance), ~25 min. Bring breakfast with you. Almost nothing is open this early on Christmas morning.",
        tags: ["Transport"],
      },
      {
        time: "7:55 AM",
        description: "Sunrise (~7:58 AM) in Kinsky Garden on Petřín's south slope.",
        location: "Kinského zahrada",
        tags: ["Free"],
      },
      {
        time: "8:30 AM",
        image: "praha-petrin-hladova-zed",
        description:
          "Walk up through Kinsky Garden, the Hunger Wall gate and the Petřín paths to Strahov (~25–30 min, uphill). Castle views on the way. Backup: walk 5 min down to Újezd and take tram 22 to Pohořelec.",
        location: "Hunger Wall, Petřín",
        tags: ["Free"],
      },
      {
        time: "9:00 AM",
        description:
          "Strahov Monastery courtyard and viewpoint. Free, no ticket needed. The library is closed today; you visited it on Dec 23.",
        location: "Strahov Monastery",
        tags: ["Free"],
      },
      {
        time: "10:00 AM",
        image: "praha-hradcanske-namesti",
        description: "Walk via Loreta and Hradčany Square to the castle (~10 min). Allow time for security.",
        location: "Hradčanské náměstí",
      },
      {
        time: "10:30 AM",
        image: "karluv-most-praha-stare-mesto-20170810-007",
        remind: "Prague Castle ticket pickup",
        description:
          "Pick up your ticket at the 3rd courtyard next to St. Vitus. Look for the guide with the blue & white umbrella. Pickup window 10:00–12:00.",
        location: "Prague Castle, 3rd courtyard",
        url: "https://www.hrad.cz/en/prague-castle-for-visitors",
        tags: ["Booked"],
      },
      {
        time: "10:40 AM",
        image: "de-grote-zaal-in-het-hradschin-te-praag-rijksmuseu",
        description:
          "Old Royal Palace (30–40 min): Vladislav Hall, Bohemian Chancellery (Defenestration site). Then St. George's Basilica (15–20 min).",
        location: "Old Royal Palace",
        tags: ["Booked"],
      },
      {
        time: "11:40 AM",
        description: "Walk to the 1st courtyard and get a front spot for the noon Changing of the Guard with fanfare.",
        location: "Prague Castle, 1st courtyard",
        tags: ["Free"],
      },
      {
        time: "12:20 PM",
        image: "prague-zlata-ulicka",
        description:
          "Golden Lane (30–45 min): tiny 16th-century houses, Kafka's No. 22, armour corridor upstairs.",
        location: "Golden Lane",
        tags: ["Booked"],
      },
      {
        time: "12:50 PM",
        description:
          "Budget local stop inside the castle: Vikárka Jídelna kafeteria on Vikářská lane, beside St. Vitus. A simple self-service canteen with Czech dishes for about 100–200 CZK, much cheaper than the castle cafés. Good for a warm soup before the cathedral. Check its Christmas Day hours; it may be closed.",
        location: "Vikárka Jídelna kafeteria, Vikářská, Prague Castle",
        tags: ["Optional", "Food"],
      },
      {
        time: "1:00 PM",
        image: "praguecathedral03",
        description:
          "St. Vitus Cathedral (45–60 min): Mucha window, St. John of Nepomuk's silver tomb, St. Wenceslas Chapel. On Christmas Day it opens only around 1 PM.",
        location: "St. Vitus Cathedral",
        tags: ["Booked"],
      },
      {
        time: "2:00 PM",
        image: "19-7-16-prague-castle-12-28395711206",
        description:
          "Eastern terrace overlook by the Old Castle Stairs in daylight, looking over Malá Strana and Old Town. Then walk down the stairs to Malostranská.",
        location: "Old Castle Stairs",
        tags: ["Free"],
      },
      {
        time: "2:40 PM",
        remind: "Rest at Czech Inn",
        description:
          "Rest at Czech Inn with your packed lunch (the chlebíčky from Sisters) — almost everything is shut on Christmas Day. Metro A from Malostranská to Náměstí Míru, then tram 22 two stops to Krymská (~25 min, covered by the 72 h pass). Leave again at 3:50 PM.",
        location: "Czech Inn, Francouzská 240/76",
        tags: ["Rest", "Food"],
      },
      {
        time: "3:50 PM",
        description:
          "Tram 22 from Krymská to Náměstí Míru, then walk 8 min to the National Museum. Your 72 h pass still covers this ride (it expires ~5:20 PM). Sunday holiday timetable: check live departures.",
        tags: ["Transport"],
      },
      {
        time: "4:15 PM",
        image: "museo-nacional-praga-republica-checa-2022-07-02-dd",
        remind: "National Museum",
        description:
          "National Museum (open 10 AM–6 PM today). Focus on the special exhibition \"The Jewish Museum in Prague: 120 Years\", then the grand staircase and the domed Pantheon hall. If time allows, see the Kinsky Library maps & old travel guides exhibition. E-ticket bought: \"The Museum complex\", 1 adult, 360 CZK (ticket no. 10586683004, valid until 14 Jan 2027). Show the e-ticket code on your phone at the entrance; no box office queue.",
        location: "National Museum, Václavské náměstí 68, Praha",
        url: "https://www.nm.cz/en",
        tags: ["Booked"],
      },
      {
        time: "6:00 PM",
        image: "prague-praha-2014-holmstad-vaclavplassen-i-nybyen-",
        remind: "Wenceslas Square Market",
        description:
          "Walk down Wenceslas Square to the Christmas market. Dinner at the stalls under the lights. Option if it's too cold to eat standing: Kavárna Lucerna, the 1920s café upstairs in Lucerna Palace (your next stop), for a warm sit-down with soup or a light meal and cake. Check its Christmas Day hours.",
        location: "Wenceslas Square",
        tags: ["Food"],
      },
      {
        time: "6:20 PM",
        image: "palac-lucerna-praha-02",
        description:
          "Quick look inside Lucerna Palace (~10 min): David Černý #5, St. Wenceslas riding an upside-down dead horse, hangs from the glass dome of the shopping passage. Enter from Vodičkova or Štěpánská, 2 min off Wenceslas Square. Free.",
        location: "Lucerna Palace, Vodičkova 36, Prague",
        tags: ["Free"],
      },
      {
        time: "6:35 PM",
        description: "Walk from Lucerna through Old Town to the Klementinum (~20 min). Doors open at 6:45; aim to arrive by ~6:55.",
        tags: ["Transport"],
      },
      {
        time: "7:00 PM",
        remind: "Mirror Chapel concert",
        description:
          "Christmas Classical Concert in the Baroque Mirror Chapel, Klementinum (7–8 PM). Doors open at 6:45 PM, 15 min before the start. 1 adult, Category C (rows 13–17), English booklet. Reserved for RM 152.91; your card is charged on Dec 22. Have the ticket ready.",
        location: "Mirror Chapel, Klementinum, Mariánské náměstí, Praha",
        tags: ["Booked"],
      },
      {
        time: "8:05 PM",
        description:
          "Option: Charles Bridge at night. The bridge starts 2–3 min from the Klementinum. Walk out to the middle for the lit-up Prague Castle and St. Vitus over the river, then back (~20–25 min round trip; the bridge is about 500 m long). Then walk ~15 min to U Pinkasů, arriving ~8:45.",
        location: "Charles Bridge, Prague",
        tags: ["Optional", "Free"],
      },
      {
        time: "8:15 PM",
        description:
          "Pilsner Urquell at U Pinkasů (since 1843), the first pub in Prague to pour it, at the bottom of Wenceslas Square (~12 min walk from the Klementinum). Christmas Day hours may be shorter, so check before going.",
        location: "U Pinkasů, Jungmannovo náměstí 16, Praha",
        tags: ["Food"],
      },
    ],
    tips: [
      "Reordered so you pick up the ticket before noon. That avoids the post-guard-change rush and backtracking from the 1st courtyard.",
      "St. Vitus opened only 1:00–3:30 PM on Christmas Day last year, so it's slotted at 1 PM. Check hrad.cz closer to the date.",
      "Your 72 h pass expires ~5:20 PM today. Buy single tickets in the PID Lítačka app after that.",
      "Rest break swaps: the castle sunset (3:30 PM) is traded for a midday rest; you still have the sunrise and the daylight view from the Old Castle Stairs.",
      "St. Nicholas Church on Old Town Square (moved from Dec 24): look in after the concert if it's open, 5 min from the Klementinum.",
    ],
  },
  {
    dayNumber: 10,
    date: "Saturday, Dec 26",
    title: "Prague → Vienna",
    city: "Vienna",
    effort: { level: 2, label: "Moderate", distance: "~3 km", note: "plus 4 h on the bus with luggage" },
    activities: [
      {
        time: "8:30 AM",
        description:
          "Breakfast near Czech Inn. U Glaubiců (good and cheap) is in Malá Strana, ~25 min each way, so only go if you're up by 7:30.",
        tags: ["Food"],
      },
      {
        time: "10:00 AM",
        description: "Check out of Czech Inn.",
      },
      {
        time: "10:45 AM",
        description:
          "Tram to the Prague Main Station FlixBus stop on Opletalova Street (moved there for construction). Single ticket + 23 CZK luggage ticket in the app. Be at the stop by ~11:15.",
        tags: ["Transport"],
      },
      {
        time: "11:35 AM",
        remind: "FlixBus 060 to Vienna · seat 20A",
        description:
          "FlixBus 060 (towards Vienna Erdberg VIB), seat 20A. Prague Main Station (Opletalova Street stop) → Vienna Erdberg, arriving 3:45 PM.",
        location: "Opletalova 1683/41, 110 00 Praha",
        tags: ["Booked", "Transport"],
      },
      {
        time: "3:45 PM",
        description:
          "Arrive at Vienna Erdberg (VIB) bus terminal. Check the link for gate info. Then U3 / short ride to the Ibis.",
        location: "Erdbergstraße 200A, 1030 Wien",
        url: "https://vib-wien.at/en/departures",
        tags: ["Transport"],
      },
      {
        time: "4:15 PM",
        description:
          "Check in at ibis budget Wien Sankt Marx (Franzosengraben 15), a short walk from the Erdberg bus terminal. Your City Card expired on Dec 23, so buy single Wiener Linien tickets in the WienMobil app for today and tomorrow.",
      },
      {
        time: "6:30 PM",
        description:
          "Last dinner in Vienna at Salm Bräu: a brewery restaurant in a former monastery next to the Belvedere. Wiener Schnitzel or pork knuckle with their house-brewed lager. Tram 71 from St. Marx runs straight along Rennweg (~10 min). Open daily 11 AM–11 PM, but Dec 26 is a public holiday (Stefanitag), so call ahead (+43 1 799 599 2) or go early. Closer backup: Marx bier und mehr (Franzosengraben 3), on your hotel's street. Check whether it's open on the holiday.",
        location: "Salm Bräu, Rennweg 8, 1030 Wien",
        tags: ["Food"],
      },
    ],
  },
  {
    dayNumber: 11,
    date: "Sunday, Dec 27",
    title: "Hundertwasser & Departure",
    city: "Vienna",
    effort: { level: 2, label: "Moderate", distance: "~4 km", note: "checkout and luggage, café-hopping by tram, then a long flight home" },
    activities: [
      {
        time: "8:30 AM",
        description: "Breakfast, then pack everything.",
        tags: ["Food"],
      },
      {
        time: "9:40 AM",
        image: "wien-hundertwasserhaus-03",
        description: "Hundertwasser House (exterior) and Hundertwasser Village. Quiet this early.",
        location: "Hundertwasserhaus",
        tags: ["Free"],
      },
      {
        time: "10:00 AM",
        image: "wien-kunsthauswien-a",
        remind: "Kunst Haus Wien",
        description: "Kunst Haus Wien – Museum Hundertwasser (5 min walk). ~90 min.",
        location: "Kunst Haus Wien",
        url: "https://www.kunsthauswien.com/en/",
        tags: ["Not Booked"],
      },
      {
        time: "11:45 AM",
        description: "Back to Ibis. Check out by 12 PM and leave luggage.",
      },
      {
        time: "12:00 PM",
        description:
          "Choose your afternoon on the day. It's a Sunday, so most shops and many cafés are closed. Option A stays near the hotel with a last schnitzel in the old town; Option B is a café route near Schottentor, further away. Be back at the Ibis by 4 PM either way. Buy single tram tickets in the WienMobil app.",
      },
      {
        time: "12:20 PM",
        description:
          "Option A (near the hotel): coffee and a bag of beans to take home at Jonas Reindl Landstraße, the two-floor branch near Wien Mitte (~15 min by tram/bus from the Ibis). Open Sundays 9 AM–5 PM, card only.",
        location: "Jonas Reindl Coffee Roasters, Landstraßer Hauptstraße 21, 1030 Wien",
        tags: ["Optional", "Food"],
      },
      {
        time: "1:15 PM",
        image: "wiener-schnitzel02",
        description:
          "Option A: walk ~17 min through Stadtpark into the old town for a last Wiener Schnitzel at Kaffee Alt Wien (Bäckerstraße 9), 5 min from Stephansplatz. Open Sundays from 10 AM; their apfelstrudel with vanilla sauce is also a favourite. Afterwards, a short last look at Stephansplatz, then U3 back toward the Ibis around 3:20.",
        location: "Kaffee Alt Wien, Bäckerstraße 9, 1010 Wien",
        tags: ["Optional", "Food"],
      },
      {
        time: "12:30 PM",
        description:
          "Option B (Schottentor, further away): tram 71 from St. Marx to Börse/Schottentor (~25 min), then coffee and beans at Jonas Reindl Schottentor (open Sundays 9 AM–5 PM).",
        location: "Jonas Reindl Coffee Roasters, Währinger Straße 2-4, 1090 Wien",
        tags: ["Optional", "Food"],
      },
      {
        time: "1:00 PM",
        description:
          "Option B: lunch at Alser Cafe (Alser Straße 29, ~12 min walk), open Sundays with cheap brunch and lunch plates. Or a last schnitzel at Zum Leupold (Schottengasse 7), 2 min from Jonas Reindl, open daily from 10:30 AM.",
        location: "Alser Cafe, Alser Straße 29, 1080 Wien",
        tags: ["Optional", "Food"],
      },
      {
        time: "2:15 PM",
        description:
          "Option B: last coffee and a cinnamon bun at CoffeePirates (Spitalgasse 17), open Sundays 9 AM–5 PM. Then tram 43/44 to Schottentor and tram 71 back to St. Marx (~40 min), leaving by ~3:15.",
        location: "CoffeePirates, Spitalgasse 17, 1090 Wien",
        tags: ["Optional", "Food"],
      },
      {
        time: "4:00 PM",
        description: "Back to Ibis to collect luggage.",
      },
      {
        time: "4:30 PM",
        remind: "CAT Bus to airport",
        description:
          "Depart for the airport on the CAT Bus. This is the return leg of your round-trip ticket, so show the same Klook QR voucher.",
        tags: ["Booked", "Transport"],
      },
    ],
  },
];

export const travelGuide: GuideSection[] = [
  {
    title: "Cafés & Food (Vienna)",
    items: [
      { name: "Café Museum", detail: "Historic café, breakfast reserved Dec 19" },
      { name: "Café Central", detail: "Stunning architecture, long queue" },
      { name: "Café Demel", detail: "Wiener Melange & Kaiserschmarrn" },
      { name: "Aufzug Café", detail: "Vintage, Apfelstrudel" },
      { name: "Kaffee Alt Wien", detail: "Schnitzel" },
      { name: "Café Landtmann" },
      { name: "Phil" },
      { name: "GOTA Coffee Experts", detail: "Filter coffee" },
      { name: "Jonas Reindl Coffee Roasters", detail: "Filter coffee; Schottentor and Landstraße branches, both open Sundays" },
      { name: "CoffeePirates", detail: "Spitalgasse 17, big space, cinnamon buns; open Sundays" },
      { name: "People on Caffeine", detail: "Schlösselgasse 21, tiny specialty bar; closed Sundays" },
      { name: "The Pelican Coffee Company", detail: "Pelikangasse 4, cardamom swirls; closed Sundays" },
      { name: "Kaffee Kultur", detail: "Spitalgasse 1a, saffron latte; closed Sundays" },
    ],
  },
  {
    title: "Cafés & Food (Prague)",
    items: [
      { name: "Café Louvre" },
      { name: "Café Slavia" },
      { name: "The Miners Coffee Old Town" },
      { name: "Grounds Coffee – L4" },
      { name: "Kafe DAMU" },
      { name: "Pivovar Národní · Havelská Koruna · Lokal", detail: "Local restaurants" },
      { name: "U Glaubiců", detail: "Good & cheap, Malá Strana" },
      { name: "Antonínovo pekařství", detail: "Buchty & koláčky, near Czech Inn, go at 7 AM" },
      { name: "Pekárna Kabát", detail: "Pražský koláč, outlets everywhere incl. metro" },
      { name: "Myšák", detail: "Větrník, historic since 1911, near Wenceslas Sq." },
      { name: "Kolacherie", detail: "Modern koláče & specialty coffee, Hybernská 4" },
      { name: "café 11", detail: "Buchta, by the Astronomical Clock, opens 9 AM" },
    ],
  },
  {
    title: "Christmas Market Food (Vienna)",
    items: [
      { name: "Kaiserschmarrn", detail: "Shredded caramelised pancake with plum compote" },
      { name: "Käsekrainer & Bratwurst", detail: "Cheese-filled sausage in a roll with mustard & horseradish" },
      { name: "Lángos", detail: "Fried flatbread with garlic, sour cream & cheese" },
      { name: "Kartoffelpuffer", detail: "Crispy potato pancakes" },
      { name: "Maroni & Schaumbecher", detail: "Roasted chestnuts; chocolate marshmallow cones" },
      { name: "Glühwein & Punsch", detail: "Mug deposit is refundable, or keep the mug" },
      { name: "Buchteln mit Vanillesauce", detail: "Fluffy jam-filled yeast buns drowned in vanilla sauce. Look for the Vollpension stall at Rathausplatz" },
      { name: "Bauernkrapfen", detail: "Flat fried farmer's doughnut with apricot jam or sugar" },
      { name: "Lebkuchen & Stollen", detail: "Spiced gingerbread and fruit-studded Christmas Stollen. Easy to take away for the hostel" },
      { name: "Baumstriezel", detail: "Chimney cake spun over coals, rolled in cinnamon sugar or nuts" },
      { name: "Kinderpunsch & Eierlikörpunsch", detail: "Alcohol-free fruit punch, or the rich egg-liqueur punch if you want something different" },
      { name: "Fair prices: drinks", detail: "Glühwein/Punsch ~€5–6.50, plus a €3–5 mug deposit. Spittelberg is cheapest (from ~€4.80, €3 deposit). Rathausplatz and Maria-Theresien-Platz average ~€6–6.50. Kinderpunsch ~€3–5" },
      { name: "Fair prices: food (approx.)", detail: "Käsekrainer €5–7, Lángos €6–8, Kartoffelpuffer €5–7, Maroni €4–6 per bag, Kaiserschmarrn €8–11, Buchteln €6–8. Anything well above this is a tourist markup" },
    ],
  },
  {
    title: "Christmas Market Food (Prague)",
    items: [
      { name: "Pražská šunka", detail: "Prague ham roasted on a spit, sliced and sold by weight with bread & mustard. Check the price per 100 g before ordering" },
      { name: "Klobása", detail: "Grilled Czech sausage with mustard and a slice of rye bread" },
      { name: "Bramboráky", detail: "Crispy garlic-and-marjoram potato pancakes" },
      { name: "Trdelník", detail: "Sugar-and-cinnamon chimney cake, plain or filled" },
      { name: "Langoš", detail: "Fried dough with garlic, ketchup & cheese" },
      { name: "Svařák", detail: "Czech mulled red wine with cinnamon, clove and orange. ≈ 80–110 CZK (around 100 on Old Town Square, cheaper at smaller markets)" },
      { name: "Punč", detail: "Hot rum or fruit punch, sweeter and stronger than svařák. ≈ 90–130 CZK" },
      { name: "Medovina", detail: "Warm honey mead; hot apple cider (jablečný punč) if you want it alcohol-free" },
      { name: "Grilovaný hermelín", detail: "Grilled Czech camembert-style cheese, served with bread and cranberry" },
      { name: "Medovník", detail: "Layered Czech honey cake, often sold by the slice" },
      { name: "Vánočka & cukroví", detail: "Braided Christmas sweet bread and little Czech Christmas cookies, sold by weight (check the per-100 g price)" },
      { name: "Pražené mandle", detail: "Warm candied roasted almonds in a paper cone" },
      { name: "Fair prices (Old Town Square)", detail: "Svařák ~100 CZK, trdelník 100–180 CZK, langoš ~180 CZK, large sausage ~160 CZK. Smaller markets like Náměstí Míru are cheaper (sausage ~115 CZK, svařák 80–85 CZK). Ham is sold by weight, so check the per-100 g price" },
    ],
  },
  {
    title: "Souvenirs to Bring Home (Vienna)",
    items: [
      { name: "Letterpress & paper goods", detail: "Spittelberg: hand-printed linocut cards, architectural Vienna prints, small-batch stationery. Flat and light to pack. ≈ €3–6 per card, €15–40 per print" },
      { name: "Original Wiener Schneekugeln", detail: "Viennese snow globes, invented here by Erwin Perzy in 1900. Look for St. Stephen's or winter scenes. Liquid, so pack in checked luggage. ≈ €10–20 small, €25–45 medium (genuine Perzy)" },
      { name: "Altwiener Christbaumschmuck", detail: "Gold-filigree and pressed-tin ornaments in 19th-century Biedermeier style. ≈ €8–25 per ornament" },
      { name: "Kürbiskernöl & Marillen treats", detail: "Styrian pumpkin seed oil (look for the g.g.A. seal) or Wachau apricot jam/chocolate. Buy 100 ml bottles or pack in checked luggage. ≈ €4–7 per 100 ml or €8–14 per 250 ml oil; €5–8 per jam jar" },
      { name: "Market mug (Häferl)", detail: "Keep the dated 2026 mug instead of returning it for the €4–5 deposit. Ask for a clean, dry one. ≈ €4–5 (the deposit you'd forfeit)" },
      { name: "Also consider", detail: "Manner wafers & Mozartkugeln (supermarket prices, not the gift shops), a bag of Jonas Reindl beans (Dec 27), Demel's candied violets. ≈ Manner €2–3, Mozartkugeln 10-pack €6–9 at Billa/Spar, Demel violets €15–25" },
      { name: "Fridge magnets", detail: "St. Stephen's, Schönbrunn, Belvedere, Klimt's Kiss designs. ≈ €3–6 at market stalls and souvenir shops; skip anything over €8 unless it's handmade ceramic" },
      { name: "Prices", detail: "Typical ranges, approximate. Markets near Rathausplatz and Stephansplatz charge the most; compare 2–3 stalls before buying" },
      { name: "Timing", detail: "Spittelberg is Dec 18 and Maria-Theresien-Platz Dec 18 too. Shops close Sunday Dec 20; markets stay open" },
    ],
  },
  {
    title: "Souvenirs to Bring Home (Prague)",
    items: [
      { name: "Blown-glass ornaments & perličky", detail: "Heirloom hand-painted baubles and UNESCO-listed glass-bead stars and snowflakes from the Krkonoše mountains. Choose stalls using wooden boxes and tissue, not plastic clamshells. Carry on, don't check. ≈ 150–400 CZK per bauble (400–800 for premium hand-painted), 100–300 CZK per perličky piece" },
      { name: "Modrotisk (blue-print) textiles", detail: "Indigo block-printed tablecloths, tea towels, aprons and pouches, another UNESCO craft. Packs flat. ≈ 150–300 CZK pouch, 250–500 CZK tea towel, 1,000–2,500 CZK tablecloth" },
      { name: "Wooden marionettes & toys", detail: "Hand-carved limewood marionettes (jesters, devils, folk characters) or Ore Mountains (Krušné hory) mechanical toys. Skip the plastic-faced ones. ≈ 800–2,000 CZK small hand-carved marionette, 3,000–8,000+ CZK large; 300–1,500 CZK wooden toys" },
      { name: "Beeswax & honey", detail: "Hand-rolled beeswax candles, propolis lip balm, Czech forest honey or a bottle of medovina (honey mead). Liquids in checked luggage. ≈ 80–300 CZK candle, 60–120 CZK lip balm, 150–300 CZK honey jar, 150–350 CZK medovina (0.5 l)" },
      { name: "Štramberské uši & perníčky", detail: "Cone-shaped honey-anise gingerbread \"ears\" and iced folk gingerbread hearts. Pack in a tin in your carry-on. ≈ 100–250 CZK per pack of ears, 30–250 CZK per iced gingerbread" },
      { name: "Also consider", detail: "A small bottle of Becherovka (herbal liqueur), Czech wafer tubes (Kolonáda spa wafers) from any supermarket, and books from Shakespeare and Sons. ≈ Becherovka 250–350 CZK (0.5 l, supermarket), Kolonáda wafers 30–60 CZK" },
      { name: "Fridge magnets", detail: "Astronomical Clock, Charles Bridge, Prague Castle, Mucha designs. ≈ 50–150 CZK (RM 9–28); skip anything over 200 CZK unless it's handmade ceramic or glass" },
      { name: "Prices", detail: "Typical ranges, approximate (100 CZK ≈ RM 18.40). Old Town Square stalls are pricier than Náměstí Míru or Wenceslas Square; compare before buying" },
      { name: "Timing", detail: "Do your souvenir shopping Dec 23 or by 2 PM on Dec 24, when the Old Town Square craft stalls close. Shops stay shut Dec 25–26" },
    ],
  },
  {
    title: "Getting Around Prague",
    items: [
      {
        name: "PID Lítačka app",
        detail:
          "Cheapest fares, store tickets in advance, live departures. A ticket is valid 1 minute after you tap Activate, so do it before boarding.",
      },
      {
        name: "Contactless backup",
        detail:
          "Every tram has an orange tap terminal by the middle doors. Valid immediately, no app or Wi-Fi needed.",
      },
      {
        name: "Luggage ticket",
        detail:
          "Suitcase over 25 × 45 × 70 cm needs a 23 CZK luggage ticket. Needed on Dec 22 and Dec 26.",
      },
      { name: "Money", detail: "50 CZK ≈ RM 9.20 · 100 CZK ≈ RM 18.40" },
    ],
  },
  {
    title: "Supermarkets",
    items: [
      { name: "Spar · Billa · Okay Markt", detail: "Closed Sundays and holidays in Austria" },
    ],
  },
];
