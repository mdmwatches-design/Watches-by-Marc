const portraits={
  "ad060a7c-1947-4e49-9751-5ca3e235e0fa": {
    "reference": "210.30.42.20.03.001",
    "model": "Seamaster Diver 300M",
    "note": "",
    "links": [
      [
        "European Watch Company",
        "https://www.europeanwatch.com/watch/omega-21030422003001-seamaster-diver-300m-42-ss-blue-dial-73080"
      ],
      [
        "Omega · Datenblatt",
        "https://inglessis.gr/images/files/21030422003001-en-gb.pdf"
      ],
      [
        "Modellübersicht",
        "https://www.dialtone.app/references/omega-210-30-42-20-03-001"
      ]
    ]
  },
  "watch-classic": {
    "reference": "IW503605",
    "model": "Big Pilot’s Perpetual Calendar",
    "note": "IWC nennt zur Einführung 2021 das Kaliber 52615 und im aktuellen Datenblatt das Kaliber 52616. Die Zuordnung zum abgebildeten Exemplar ist offen.",
    "links": [
      [
        "European Watch Company",
        "https://www.europeanwatch.com/watch/iwc-iw503605-big-pilot-perpetual-iw503605-calendar-unworn-51508"
      ],
      [
        "IWC · Datenblatt",
        "https://www.iwc.com/eu-de/watches/pilot-watches/iw503605-big-pilots-watch-perpetual-calendar"
      ],
      [
        "IWC · Einführung 2021",
        "https://press.iwc.com/de/iwc-introduces-new-big-pilots-watch-with-perpetual-calendar-de/"
      ]
    ]
  },
  "watch-daily": {
    "reference": "116508-0013",
    "model": "Daytona „John Mayer“",
    "note": "",
    "links": [
      [
        "European Watch Company",
        "https://www.europeanwatch.com/watch/rolex-116508-daytona-116508-18k-yellow-gold-green-dial-47269"
      ],
      [
        "Ineichen · Referenz",
        "https://ineichen.com/auctions/timed-69/19/"
      ],
      [
        "Sotheby’s · Modell",
        "https://www.sothebys.com/en/buy/_rolex-daytona-john-mayer-reference-116508-fbb4"
      ]
    ]
  },
  "watch-nos": {
    "reference": "16202ST.OO.1240ST.02",
    "model": "Royal Oak „Jumbo“ Extra-Thin",
    "note": "",
    "links": [
      [
        "European Watch Company",
        "https://www.europeanwatch.com/watch/audemars-piguet-16202stoo1240st02-16202st-royal-oak-jumbo-extra-t-73976"
      ],
      [
        "Audemars Piguet · Datenblatt",
        "https://www.audemarspiguet.com/us/en/watch-collection/royal-oak/16202ST.OO.1240ST.02"
      ]
    ]
  }
};
export function portrait(w){
 const record=portraits[w.id];
 return w.demo && record && w.reference===record.reference ? record : null;
}
