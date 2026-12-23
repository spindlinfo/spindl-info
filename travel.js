// Shared destination catalogue. Stop IDs refer to bus/data.json.
const Travel=(()=>{
  const {sites,map,routes,stops}={
 "sites": {
  "bridge": {
   "stop": 23377,
   "point": "50.725342,15.606009"
  },
  "hut": {
   "stop": 21337,
   "point": "50.761831,15.634800",
   "name": "Špindlerova bouda"
  },
  "miller": {
   "stop": 23377,
   "point": "50.726622,15.605910"
  },
  "fit": {
   "stop": 21332,
   "point": "50.7410506,15.6051175"
  },
  "knee": {
   "stop": 21333,
   "point": "50.747854,15.600627"
  },
  "town": {
   "stop": 23377,
   "point": "50.725360,15.606557"
  },
  "p1": {
   "stop": 2151,
   "point": "50.7231928,15.5917897",
   "name": "P1 · Terminál"
  },
  "p2": {
   "stop": 2153,
   "point": "50.7245506,15.6018539",
   "name": "P2 · Hromovka"
  },
  "p3": {
   "stop": 2155,
   "point": "50.7339056,15.6080061",
   "name": "P3 · Medvědín"
  },
  "central": {
   "stop": 23377,
   "point": "50.72524548,15.60727033",
   "name": "Centrál"
  },
  "atrakce0": {
   "stop": 23377,
   "point": "50.7260364,15.6068953",
   "name": [
    "Sáňkařská dráha",
    "Rodelbahn",
    "Trasa saneczkowa",
    "Sledge run"
   ],
   "note": "sled"
  },
  "atrakce1": {
   "stop": 23376,
   "point": "50.7258114,15.5940322",
   "name": [
    "Městské kluziště Špindlerův Mlýn",
    "Städtische Eisbahn Špindlerův Mlýn",
    "Lodowisko miejskie w Szpindlu",
    "Municipal ice rink Špindlerův Mlýn"
   ]
  },
  "atrakce2": {
   "stop": 3594,
   "point": "50.6236222,15.6110267",
   "name": [
    "Zimní stadion Vrchlabí",
    "Eishalle Vrchlabí",
    "Lodowisko kryte Vrchlabí",
    "Vrchlabí ice arena"
   ]
  },
  "atrakce3": {
   "stop": 23374,
   "point": "50.7272364,15.6006281",
   "name": [
    "Snowtubing / Tubing Park",
    "Snowtubing / Tubing Park",
    "Snowtubing / Tubing Park",
    "Snowtubing / Tubing Park"
   ]
  },
  "atrakce4": {
   "stop": 23373,
   "point": "50.7305950,15.6046575",
   "name": [
    "Bobová dráha",
    "Sommerrodelbahn",
    "Tor saneczkowy",
    "Bobsleigh Track"
   ]
  },
  "atrakce5": {
   "stop": 23378,
   "point": "50.7205353,15.6123506",
   "name": [
    "Lanová dráha Svatý Petr - Pláň",
    "Seilbahn Svatý Petr - Pláň",
    "Kolejka Svatý Petr - Pláň",
    "Svatý Petr - Pláň Chairlift"
   ]
  },
  "atrakce6": {
   "stop": 2155,
   "point": "50.7336161,15.6070492",
   "name": [
    "Lanová dráha Medvědín",
    "Seilbahn Medvědín",
    "Kolejka Medvědín",
    "Medvědín Chairlift"
   ]
  },
  "atrakce7": {
   "stop": 2154,
   "point": "50.7297133,15.6075486",
   "name": [
    "Adventure Park",
    "Adventure Park",
    "Adventure Park",
    "Adventure Park"
   ]
  },
  "atrakce8": {
   "stop": 23373,
   "point": "50.7296714,15.6044864",
   "name": [
    "Monkey Park",
    "Monkey Park",
    "Monkey Park",
    "Monkey Park"
   ]
  },
  "atrakce9": {
   "stop": 2150,
   "point": "50.711659,15.5839237",
   "name": [
    "ZIP LINE",
    "ZIP LINE",
    "ZIP LINE",
    "ZIP LINE"
   ]
  },
  "pujcovny10": {
   "stop": 2155,
   "point": "50.7341033,15.6081353",
   "name": [
    "Colorado Ski Rental",
    "Colorado Ski Rental",
    "Colorado Ski Rental",
    "Colorado Ski Rental"
   ]
  },
  "pujcovny11": {
   "stop": 3603,
   "point": "50.7241350,15.6041056",
   "name": [
    "Felicity Ski Rent",
    "Felicity Ski Rent",
    "Felicity Ski Rent",
    "Felicity Ski Rent"
   ]
  },
  "pujcovny12": {
   "stop": 23377,
   "point": "50.7261808,15.6100583",
   "name": [
    "M SPORT",
    "M SPORT",
    "M SPORT",
    "M SPORT"
   ]
  },
  "pujcovny13": {
   "stop": 2155,
   "point": "50.7333394,15.6087825",
   "name": [
    "MAJA SPORT · Medvědín",
    "MAJA SPORT · Medvědín",
    "MAJA SPORT · Medvědín",
    "MAJA SPORT · Medvědín"
   ]
  },
  "pujcovny14": {
   "stop": 23378,
   "point": "50.7209736,15.6109375",
   "name": [
    "MAJA SPORT · Svatý Petr",
    "MAJA SPORT · Svatý Petr",
    "MAJA SPORT · Svatý Petr",
    "MAJA SPORT · Svatý Petr"
   ]
  },
  "pujcovny15": {
   "stop": 2150,
   "point": "50.7137811,15.5801219",
   "name": [
    "MAJA SPORT · Labská",
    "MAJA SPORT · Labská",
    "MAJA SPORT · Labská",
    "MAJA SPORT · Labská"
   ]
  },
  "pujcovny16": {
   "stop": 23377,
   "point": "50.7250656,15.6090753",
   "name": [
    "ROSSI SPORT",
    "ROSSI SPORT",
    "ROSSI SPORT",
    "ROSSI SPORT"
   ]
  },
  "pujcovny17": {
   "stop": 23372,
   "point": "50.7282803,15.6046753",
   "name": [
    "Ski Krakonoš / SportMixer",
    "Ski Krakonoš / SportMixer",
    "Ski Krakonoš / SportMixer",
    "Ski Krakonoš / SportMixer"
   ]
  },
  "pujcovny18": {
   "stop": 23375,
   "point": "50.7264300,15.5894078",
   "name": [
    "Ski school V.I.P.",
    "Ski school V.I.P.",
    "Ski school V.I.P.",
    "Ski school V.I.P."
   ]
  },
  "pujcovny19": {
   "stop": 23374,
   "point": "50.7280108,15.5950919",
   "name": [
    "Skirent Monika",
    "Skirent Monika",
    "Skirent Monika",
    "Skirent Monika"
   ]
  },
  "pujcovny20": {
   "stop": 23377,
   "point": "50.7272853,15.6073686",
   "name": [
    "Snowmonkey",
    "Snowmonkey",
    "Snowmonkey",
    "Snowmonkey"
   ]
  },
  "pujcovny21": {
   "stop": 2155,
   "point": "50.7333294,15.6069158",
   "name": [
    "Spindl Motion (Skiareál) · Medvědín",
    "Spindl Motion (Skiareál) · Medvědín",
    "Spindl Motion (Skiareál) · Medvědín",
    "Spindl Motion (Skiareál) · Medvědín"
   ]
  },
  "pujcovny22": {
   "stop": 23378,
   "point": "50.7207094,15.6126569",
   "name": [
    "Spindl Motion (Skiareál) · Svatý Petr",
    "Spindl Motion (Skiareál) · Svatý Petr",
    "Spindl Motion (Skiareál) · Svatý Petr",
    "Spindl Motion (Skiareál) · Svatý Petr"
   ]
  },
  "pujcovny23": {
   "stop": 2153,
   "point": "50.7245133,15.6004956",
   "name": [
    "Spindl Motion (Skiareál) · Hromovka",
    "Spindl Motion (Skiareál) · Hromovka",
    "Spindl Motion (Skiareál) · Hromovka",
    "Spindl Motion (Skiareál) · Hromovka"
   ]
  },
  "pujcovny24": {
   "stop": 2150,
   "point": "50.7147269,15.5779417",
   "name": [
    "Spindl Motion (Skiareál) · Pinia",
    "Spindl Motion (Skiareál) · Pinia",
    "Spindl Motion (Skiareál) · Pinia",
    "Spindl Motion (Skiareál) · Pinia"
   ]
  },
  "pujcovny25": {
   "stop": 23377,
   "point": "50.7249983,15.6076564",
   "name": [
    "Yellow Point · Lomnice",
    "Yellow Point · Lomnice",
    "Yellow Point · Lomnice",
    "Yellow Point · Lomnice"
   ]
  },
  "pujcovny26": {
   "stop": 2155,
   "point": "50.7340556,15.6093550",
   "name": [
    "Yellow Point · Aquapark",
    "Yellow Point · Aquapark",
    "Yellow Point · Aquapark",
    "Yellow Point · Aquapark"
   ]
  },
  "skoly27": {
   "stop": 23377,
   "point": "50.7248169,15.6081411",
   "name": [
    "DEMOTEAM.cz",
    "DEMOTEAM.cz",
    "DEMOTEAM.cz",
    "DEMOTEAM.cz"
   ]
  },
  "skoly28": {
   "stop": 2150,
   "point": "50.7137811,15.5801219",
   "name": [
    "MAJA SPORT",
    "MAJA SPORT",
    "MAJA SPORT",
    "MAJA SPORT"
   ]
  },
  "skoly29": {
   "stop": 23372,
   "point": "50.7282803,15.6046753",
   "name": [
    "Ski Krakonoš / SportMixer",
    "Ski Krakonoš / SportMixer",
    "Ski Krakonoš / SportMixer",
    "Ski Krakonoš / SportMixer"
   ]
  },
  "skoly30": {
   "stop": 23375,
   "point": "50.7264300,15.5894078",
   "name": [
    "Ski school V.I.P.",
    "Ski school V.I.P.",
    "Ski school V.I.P.",
    "Ski school V.I.P."
   ]
  },
  "skoly31": {
   "stop": 23377,
   "point": "50.7272853,15.6073686",
   "name": [
    "Snowmonkey",
    "Snowmonkey",
    "Snowmonkey",
    "Snowmonkey"
   ]
  },
  "skoly32": {
   "stop": 23377,
   "point": "50.7249983,15.6076564",
   "name": [
    "Yellow Point",
    "Yellow Point",
    "Yellow Point",
    "Yellow Point"
   ]
  }
 },
 "map": {
  "atrakce-50.7260364,15.6068953": "atrakce0",
  "atrakce-50.7258114,15.5940322": "atrakce1",
  "atrakce-50.6236222,15.6110267": "atrakce2",
  "atrakce-50.7272364,15.6006281": "atrakce3",
  "atrakce-50.7305950,15.6046575": "atrakce4",
  "atrakce-50.7205353,15.6123506": "atrakce5",
  "atrakce-50.7336161,15.6070492": "atrakce6",
  "atrakce-50.7297133,15.6075486": "atrakce7",
  "atrakce-50.7296714,15.6044864": "atrakce8",
  "atrakce-50.711659,15.5839237": "atrakce9",
  "pujcovny-50.7341033,15.6081353": "pujcovny10",
  "pujcovny-50.7241350,15.6041056": "pujcovny11",
  "pujcovny-50.7261808,15.6100583": "pujcovny12",
  "pujcovny-50.7333394,15.6087825": "pujcovny13",
  "pujcovny-50.7209736,15.6109375": "pujcovny14",
  "pujcovny-50.7137811,15.5801219": "pujcovny15",
  "pujcovny-50.7250656,15.6090753": "pujcovny16",
  "pujcovny-50.7282803,15.6046753": "pujcovny17",
  "pujcovny-50.7264300,15.5894078": "pujcovny18",
  "pujcovny-50.7280108,15.5950919": "pujcovny19",
  "pujcovny-50.7272853,15.6073686": "pujcovny20",
  "pujcovny-50.7333294,15.6069158": "pujcovny21",
  "pujcovny-50.7207094,15.6126569": "pujcovny22",
  "pujcovny-50.7245133,15.6004956": "pujcovny23",
  "pujcovny-50.7147269,15.5779417": "pujcovny24",
  "pujcovny-50.7249983,15.6076564": "pujcovny25",
  "pujcovny-50.7340556,15.6093550": "pujcovny26",
  "skoly-50.7248169,15.6081411": "skoly27",
  "skoly-50.7137811,15.5801219": "skoly28",
  "skoly-50.7282803,15.6046753": "skoly29",
  "skoly-50.7264300,15.5894078": "skoly30",
  "skoly-50.7272853,15.6073686": "skoly31",
  "skoly-50.7249983,15.6076564": "skoly32"
 },
 "routes": {
  "skialpy": [
   {
    "site": "atrakce5",
    "note": "trail",
    "name": [
     "Svatý Petr – Stoh – Výrovka",
     "Svatý Petr – Stoh – Výrovka",
     "Svatý Petr – Stoh – Výrovka",
     "Svatý Petr – Stoh – Výrovka"
    ]
   },
   null,
   {
    "site": "town",
    "note": "trail",
    "name": [
     "Bílé Labe – Luční bouda",
     "Bílé Labe – Luční bouda",
     "Bílé Labe – Luční bouda",
     "Bílé Labe – Luční bouda"
    ]
   },
   {
    "site": "knee",
    "note": "trail",
    "name": [
     "Medvědí koleno – Brádlerovy Boudy",
     "Medvědí koleno – Brádlerovy Boudy",
     "Medvědí koleno – Brádlerovy Boudy",
     "Medvědí koleno – Brádlerovy Boudy"
    ]
   }
  ],
  "bezky": [
   {
    "site": "fit",
    "note": "trail",
    "name": [
     "Buď FIT – Labský důl",
     "Buď FIT – Labský důl",
     "Buď FIT – Labský důl",
     "Buď FIT – Labský důl"
    ]
   },
   null,
   null,
   null,
   {
    "site": "bridge",
    "note": "trail",
    "name": [
     "Špindlerův Mlýn – Horní Mísečky",
     "Špindlerův Mlýn – Horní Mísečky",
     "Špindlerův Mlýn – Horní Mísečky",
     "Špindlerův Mlýn – Horní Mísečky"
    ]
   },
   {
    "site": "atrakce5",
    "note": "lift",
    "name": [
     "Svatý Petr – Pláň – Krásná Pláň",
     "Svatý Petr – Pláň – Krásná Pláň",
     "Svatý Petr – Pláň – Krásná Pláň",
     "Svatý Petr – Pláň – Krásná Pláň"
    ]
   },
   null
  ],
  "zimnipesi": [
   {
    "site": "p3",
    "note": "trail",
    "name": [
     "Údolí Bílého Labe a zpět",
     "Tal der Weißen Elbe und zurück",
     "Dolina Białej Łaby i z powrotem",
     "White Elbe valley and back"
    ]
   },
   {
    "site": "hut",
    "note": "trail",
    "name": [
     "Špindlerova bouda – Moravská bouda",
     "Spindlerbaude – Moravská bouda",
     "Špindlerova bouda – Moravská bouda",
     "Špindlerova Bouda – Moravská bouda"
    ]
   },
   {
    "site": "hut",
    "note": "morava",
    "name": [
     "Moravská bouda – Dívčí lávky: vlastní sáňky",
     "Moravská bouda – Dívčí lávky: eigener Schlitten",
     "Moravská bouda – Dívčí lávky: własne sanki",
     "Moravská bouda – Dívčí lávky: bring your own sledge"
    ]
   },
   {
    "site": "bridge",
    "note": "trail",
    "name": [
     "Procházka k Dívčím lávkám",
     "Spaziergang zu Dívčí lávky",
     "Spacer do Dívčích lávek",
     "Walk to Dívčí lávky"
    ]
   }
  ],
  "cyklo": [
   {
    "site": "town",
    "note": "bike",
    "name": [
     "Údolí Bílého Labe a zpět do Špindlu",
     "Tal der Weißen Elbe und zurück nach Špindl",
     "Dolina Białej Łaby i powrót do Szpindla",
     "White Elbe Valley and back to Špindl"
    ]
   },
   {
    "site": "town",
    "note": "bike",
    "name": [
     "Labský důl a zpět do Špindlu",
     "Elbgrund und zurück nach Špindl",
     "Labský důl i powrót do Szpindla",
     "Labský důl valley and back to Špindl"
    ]
   },
   {
    "site": "atrakce6",
    "note": "bikeLift",
    "name": [
     "Medvědín, Labská bouda a zpět do Špindlu",
     "Medvědín, Labská bouda und zurück nach Špindl",
     "Medvědín, Labská bouda i powrót do Szpindla",
     "Medvědín, Labská bouda and back to Špindl"
    ]
   },
   {
    "site": "atrakce6",
    "note": "bikeLift",
    "name": [
     "Medvědín, Rovinka a zpět do Špindlu",
     "Medvědín, Rovinka und zurück nach Špindl",
     "Medvědín, Rovinka i powrót do Szpindla",
     "Medvědín, Rovinka and back to Špindl"
    ]
   },
   {
    "site": "atrakce6",
    "note": "bikeLift",
    "name": [
     "Medvědín, Rovinka (alternativa) a zpět do Špindlu",
     "Medvědín, Rovinka (Alternative) und zurück nach Špindl",
     "Medvědín, Rovinka (wariant) i powrót do Szpindla",
     "Medvědín, Rovinka alternative and back to Špindl"
    ]
   },
   {
    "site": "town",
    "note": "bike",
    "name": [
     "Špindl, Luční bouda a zpět",
     "Špindl, Luční bouda und zurück",
     "Szpindl, Luční bouda i powrót",
     "Špindl, Luční bouda and back"
    ]
   },
   {
    "site": "atrakce5",
    "note": "bikeLift",
    "name": [
     "Z Plání do Špindlu",
     "Von Pláň nach Špindl",
     "Z Plání do Szpindla",
     "From Pláň to Špindl"
    ]
   },
   {
    "site": "atrakce5",
    "note": "bikeLift",
    "name": [
     "Z Plání na Luční boudu a zpět do Špindlu",
     "Von Pláň zur Luční bouda und zurück nach Špindl",
     "Z Plání do Luční boudy i powrót do Szpindla",
     "From Pláň to Luční bouda and back to Špindl"
    ]
   },
   {
    "site": "town",
    "note": "bike",
    "name": [
     "Labská stezka - Špindl - Vrchlabí",
     "Elberadweg - Špindl - Vrchlabí",
     "Łabska trasa - Szpindl - Vrchlabí",
     "Elbe Trail - Špindl - Vrchlabí"
    ]
   },
   {
    "site": "atrakce6",
    "note": "bikeLift",
    "name": [
     "Labská stezka - Medvědín - Vrchlabí",
     "Elberadweg - Medvědín - Vrchlabí",
     "Łabska trasa - Medvědín - Vrchlabí",
     "Elbe Trail - Medvědín - Vrchlabí"
    ]
   },
   {
    "site": "atrakce5",
    "note": "bikeLift",
    "name": [
     "Labská stezka - Pláně - Vrchlabí",
     "Elberadweg - Pláň - Vrchlabí",
     "Łabska trasa - Pláně - Vrchlabí",
     "Elbe Trail - Pláň - Vrchlabí"
    ]
   }
  ],
  "infotrasy": [
   {
    "site": "town",
    "note": "trail",
    "name": [
     "Kolem přehrady",
     "Rund um die Talsperre",
     "Wokół zapory",
     "Around the dam"
    ]
   },
   {
    "site": "town",
    "note": "trail",
    "name": [
     "Hornická stezka",
     "Bergbau-Lehrpfad",
     "Ścieżka górnicza",
     "Mining trail"
    ]
   },
   {
    "site": "town",
    "note": "trail",
    "name": [
     "Kolem přehrady s Limobarem",
     "Rund um die Talsperre mit Limobar",
     "Wokół zapory z Limobarem",
     "Around the dam with Limobar"
    ]
   },
   {
    "site": "town",
    "note": "trail",
    "name": [
     "Harrachova skála",
     "Harrachova skála Aussichtspunkt",
     "Punkt widokowy Harrachova skála",
     "Harrachova skála viewpoint"
    ]
   },
   {
    "site": "town",
    "note": "trail",
    "name": [
     "Labský důl",
     "Elbgrund / Labský důl",
     "Dolina Łaby",
     "Labský důl valley"
    ]
   },
   {
    "site": "town",
    "note": "trail",
    "name": [
     "Bílé Labe",
     "Weißwasser / Bílé Labe",
     "Biała Łaba",
     "White Elbe valley"
    ]
   },
   {
    "site": "town",
    "note": "trail",
    "name": [
     "Bílé Labe + Čertova strouha",
     "Weiße Elbe + Čertova strouha",
     "Biała Łaba + Čertova strouha",
     "White Elbe + Čertova strouha"
    ]
   }
  ],
  "mlynar": [
   {
    "site": "miller",
    "note": "trail",
    "name": [
     "Zelený okruh (1,1 km)",
     "Grüner Rundgang (1,1 km)",
     "Zielona pętla (1,1 km)",
     "Green Loop (1.1 km)"
    ]
   },
   {
    "site": "miller",
    "note": "trail",
    "name": [
     "Červený okruh (2,8 km)",
     "Roter Rundgang (2,8 km)",
     "Czerwona pętla (2,8 km)",
     "Red Loop (2.8 km)"
    ]
   },
   {
    "site": "miller",
    "note": "trail",
    "name": [
     "Modrý okruh (3,1 km)",
     "Blauer Rundgang (3,1 km)",
     "Niebieska pętla (3,1 km)",
     "Blue Loop (3.1 km)"
    ]
   }
  ],
  "plan": [
   {
    "site": "atrakce5",
    "note": "lift",
    "name": [
     "Jelení Hravá NS",
     "Jelení Hravá NS · Naturlehrpfad",
     "Jelení Hravá NS · ścieżka edukacyjna",
     "Jelení Hravá NS · nature trail"
    ]
   },
   {
    "site": "atrakce5",
    "note": "lift",
    "name": [
     "Mechová Pěšinka",
     "Mechová Pěšinka · Moospfad",
     "Mechová Pěšinka · ścieżka wśród mchów",
     "Mechová Pěšinka · moss trail"
    ]
   },
   {
    "site": "atrakce5",
    "note": "lift",
    "name": [
     "Cesta za zvířátky",
     "Cesta za zvířátky · Tierpfad",
     "Cesta za zvířátky · szlak zwierząt",
     "Cesta za zvířátky · animal trail"
    ]
   },
   {
    "site": "atrakce5",
    "note": "lift",
    "name": [
     "Klínové boudy a přes Stoh do Špindlu",
     "Klínové boudy über Stoh nach Špindlerův Mlýn",
     "Klínové boudy przez Stoh do Szpindlerowego Młyna",
     "Klínové boudy via Stoh to Špindlerův Mlýn"
    ]
   },
   {
    "site": "atrakce5",
    "note": "lift",
    "name": [
     "Chalupa na rozcestí, Výrovka a zpět do Špindlu",
     "Chalupa na rozcestí, Výrovka und zurück nach Špindlerův Mlýn",
     "Chalupa na rozcestí, Výrovka i powrót do Szpindlerowego Młyna",
     "Chalupa na rozcestí, Výrovka and back to Špindlerův Mlýn"
    ]
   },
   {
    "site": "atrakce5",
    "note": "lift",
    "name": [
     "Chalupa na rozcestí, Výrovka, Luční bouda a zpět do Špindlu",
     "Chalupa na rozcestí, Výrovka, Luční bouda und zurück nach Špindlerův Mlýn",
     "Chalupa na rozcestí, Výrovka, Luční bouda i powrót do Szpindlerowego Młyna",
     "Chalupa na rozcestí, Výrovka, Luční bouda and back to Špindlerův Mlýn"
    ]
   },
   {
    "site": "atrakce5",
    "note": "lift",
    "name": [
     "Chalupa na rozcestí, Luční bouda, Sněžka, Špindlerova bouda",
     "Chalupa na rozcestí, Luční bouda, Sněžka, Špindlerova bouda",
     "Chalupa na rozcestí, Luční bouda, Sněžka, Špindlerova bouda",
     "Chalupa na rozcestí, Luční bouda, Sněžka, Špindlerova bouda"
    ]
   },
   {
    "site": "atrakce5",
    "note": "lift",
    "name": [
     "Luční bouda, Sněžka a zpět do Špindlu",
     "Luční bouda, Sněžka und zurück nach Špindlerův Mlýn",
     "Luční bouda, Sněžka i powrót do Szpindlerowego Młyna",
     "Luční bouda, Sněžka and back to Špindlerův Mlýn"
    ]
   }
  ],
  "medvedin": [
   {
    "site": "atrakce6",
    "note": "lift",
    "name": [
     "Horní Mísečky a sestup do Špindlu",
     "Horní Mísečky und Abstieg nach Špindl",
     "Horní Mísečky i zejście do Szpindla",
     "Horní Mísečky and descent to Špindl"
    ]
   },
   {
    "site": "atrakce6",
    "note": "lift",
    "name": [
     "Harrachova skála a Labská",
     "Harrachfelsen und Labská",
     "Harrachova skála i Labská",
     "Harrachova Rock and Labská"
    ]
   },
   {
    "site": "atrakce6",
    "note": "lift",
    "name": [
     "Harrachova skála a zpět do Špindlu",
     "Harrachfelsen und zurück nach Špindl",
     "Harrachova skála i powrót do Szpindla",
     "Harrachova Rock and back to Špindl"
    ]
   },
   {
    "site": "atrakce6",
    "note": "lift",
    "name": [
     "Medvědí stezka do Špindlu",
     "Bärenweg nach Špindl",
     "Niedźwiedzia ścieżka do Szpindla",
     "Bear Trail to Špindl"
    ]
   },
   {
    "site": "atrakce6",
    "note": "lift",
    "name": [
     "Špindlmanova mise",
     "Špindlmans Mission",
     "Misja Špindlmana",
     "Špindlman Mission"
    ]
   },
   {
    "site": "atrakce6",
    "note": "lift",
    "name": [
     "Vodopády, Pramen Labe a zpět",
     "Wasserfälle, Elbquelle und zurück",
     "Wodospady, Źródło Łaby i powrót",
     "Waterfalls, Elbe Spring and back"
    ]
   },
   {
    "site": "atrakce6",
    "note": "lift",
    "name": [
     "Harrachovy kameny, Dvoračky a Mísečky",
     "Harrachsteine, Dvoračky und Mísečky",
     "Harrachovy kameny, Dvoračky i Mísečky",
     "Harrach Rocks, Dvoračky and Mísečky"
    ]
   },
   {
    "site": "atrakce6",
    "note": "lift",
    "name": [
     "Vodopády, Pramen Labe a Špindlerovka",
     "Wasserfälle, Elbquelle und Spindlerbaude",
     "Wodospady, Źródło Łaby i Špindlerovka",
     "Waterfalls, Elbe Spring and Špindlerovka"
    ]
   },
   {
    "site": "atrakce6",
    "note": "lift",
    "name": [
     "Pramen Labe a Sněžné jámy zpět na Medvědín",
     "Elbquelle und Schneegruben zurück zum Medvědín",
     "Źródło Łaby i Śnieżne Kotły z powrotem na Medvědín",
     "Elbe Spring and Snow Pits back to Medvědín"
    ]
   },
   {
    "site": "atrakce6",
    "note": "lift",
    "name": [
     "Pramen Labe a Labským dolem do Špindlu",
     "Elbquelle und Elbgrund nach Špindl",
     "Źródło Łaby i doliną Łaby do Szpindla",
     "Elbe Spring and Elbe Valley to Špindl"
    ]
   }
  ],
  "spindlerovka": [
   {
    "site": "hut",
    "note": "trail",
    "name": [
     "Moravská bouda a zpět",
     "Moravská bouda und zurück",
     "Moravská bouda i z powrotem",
     "Moravská Bouda and back"
    ]
   },
   {
    "site": "hut",
    "note": "trail",
    "name": [
     "Přes Moravskou boudu do Špindlu",
     "Über Moravská bouda nach Špindl",
     "Przez Moravską boudę do Szpindla",
     "Via Moravská Bouda to Špindl"
    ]
   },
   {
    "site": "hut",
    "note": "trail",
    "name": [
     "Čertova strouha a Bílé Labe",
     "Teufelsgrund und Weißwasser",
     "Čertova strouha i Białe Łaby",
     "Devil’s Ditch and White Elbe"
    ]
   },
   {
    "site": "hut",
    "note": "trail",
    "name": [
     "Dívčí a Mužské kameny do Špindlu",
     "Mädelsteine und Mannsteine nach Špindl",
     "Dívčí i Mužské kameny do Szpindla",
     "Dívčí and Mužské Kameny to Špindl"
    ]
   },
   {
    "site": "hut",
    "note": "trail",
    "name": [
     "Dívčí kameny, Mužské kameny, Martinovka a zpět na Špindlerovku",
     "Mädelsteine, Mannsteine, Martinova bouda und zurück zur Špindlerovka",
     "Dívčí kameny, Mužské kameny, Martinovka i z powrotem na Špindlerovkę",
     "Dívčí Kameny, Mužské Kameny, Martinovka and back to Špindlerovka"
    ]
   },
   {
    "site": "hut",
    "note": "trail",
    "name": [
     "Luční bouda a Kozí hřbety do Špindlu",
     "Luční bouda und Kozí hřbety nach Špindl",
     "Luční bouda i Kozí hřbety do Szpindla",
     "Luční Bouda and Kozí Hřbety to Špindl"
    ]
   },
   {
    "site": "hut",
    "note": "trail",
    "name": [
     "Pramen Labe, Labská bouda a Pančava na Medvědín",
     "Elbquelle, Labská bouda und Pantschefall zum Medvědín",
     "Źródło Łaby, Labská bouda i Pančava na Medvědín",
     "Elbe Spring, Labská Bouda and Pančava to Medvědín"
    ]
   },
   {
    "site": "hut",
    "note": "trail",
    "name": [
     "Přes Luční boudu a Výrovku do Špindlu",
     "Über Luční bouda und Výrovka nach Špindl",
     "Przez Luční boudę i Výrovkę do Szpindla",
     "Via Luční Bouda and Výrovka to Špindl"
    ]
   },
   {
    "site": "hut",
    "note": "trail",
    "name": [
     "Pramen Labe, Labská bouda a Pančava do Špindlu",
     "Elbquelle, Labská bouda und Pantschefall nach Špindl",
     "Źródło Łaby, Labská bouda i Pančava do Szpindla",
     "Elbe Spring, Labská Bouda and Pančava to Špindl"
    ]
   },
   {
    "site": "hut",
    "note": "trail",
    "name": [
     "Pramen Labe a Labským dolem do Špindlu",
     "Elbquelle und Elbgrund nach Špindl",
     "Źródło Łaby i doliną Łaby do Szpindla",
     "Elbe Spring and Elbe Valley to Špindl"
    ]
   },
   {
    "site": "hut",
    "note": "trail",
    "name": [
     "Luční bouda, Výrovka, Rozcestí a Stoh",
     "Luční bouda, Výrovka, Rozcestí und Stoh",
     "Luční bouda, Výrovka, Rozcestí i Stoh",
     "Luční Bouda, Výrovka, Rozcestí and Stoh"
    ]
   },
   {
    "site": "hut",
    "note": "trail",
    "name": [
     "Sněžka a sestup do Špindlu",
     "Schneekoppe und Abstieg nach Špindl",
     "Śnieżka i zejście do Szpindla",
     "Sněžka and descent to Špindl"
    ]
   }
  ]
 },
 "stops": {
  "2150": "Labská",
  "2151": "parkovací terminál",
  "2152": "Bedřichov, Jánošík",
  "2153": "Parkoviště P2 - Hromovka a Sv.Petr",
  "2154": "zotavovna Grand",
  "2155": "Parkoviště P3 - Medvědín",
  "3592": "Vrchlabí, aut.st.",
  "3594": "Vrchlabí, nemocnice",
  "3601": "Bártlova lávka",
  "3603": "aut.st.",
  "21332": "Dívčí lávky",
  "21333": "Medvědí koleno",
  "21337": "Špindlerova bouda",
  "23372": "Bedřichov, Montana",
  "23373": "Bedřichov, Harmony",
  "23374": "Bedřichov, Bedřiška",
  "23375": "Bedřichov, bytovky",
  "23376": "Bedřichov, Artex",
  "23377": "centrum - Lomnice",
  "23378": "Sv.Petr, skiareál",
  "34852": "Sv.Petr, Zvon"
 }
}
  const langs=['cs','de','pl','en']
  const local=(v,l)=>Array.isArray(v)?v[Math.max(0,langs.indexOf(l))]:v
  const guidance={
   trail:['K nástupu na trasu. Dále pěšky nebo na lyžích.','Zum Ausgangspunkt. Weiter zu Fuß oder auf Skiern.','Do początku trasy. Dalej pieszo lub na nartach.','To the trailhead. Continue on foot or skis.'],
   lift:['K dolní stanici. Dále lanovkou, ověřte provoz.','Zur Talstation. Weiter mit dem Lift, Betrieb prüfen.','Do dolnej stacji. Dalej wyciągiem, sprawdź kursowanie.','To the base station. Check the lift for the onward trip.'],
   bike:['K nástupu. Přeprava kol není zaručena.','Zum Start. Radmitnahme nicht garantiert.','Do startu. Przewóz rowerów nie jest gwarantowany.','To the start. Bike carriage is not guaranteed.'],
   morava:['Pouze ke Špindlerově boudě. K Moravské boudě pokračujte pěšky po hřebeni, asi 2,6 km. Ověřte podmínky.','Nur zur Špindlerova bouda. Weiter etwa 2,6 km zu Fuß über den Kamm zur Moravská bouda. Bedingungen prüfen.','Tylko do Špindlerovej boudy. Dalej ok. 2,6 km pieszo grzbietem do Moravskiej boudy. Sprawdź warunki.','Only to Špindlerova bouda. Walk about 2.6 km along the ridge to Moravská bouda. Check conditions.'],
   sled:['Na náměstí. Na start jede zvláštní autobus dráhy.','Zum Marktplatz. Zum Start fährt ein gesonderter Rodelbus.','Na rynek. Do startu kursuje osobny autobus toru.','To the square. Take the separate sled run shuttle to the start.']
  }
  function note(k,l){
    if(k==='bikeLift')return local(guidance.lift,l)+' '+local(guidance.bike,l)
    return local(guidance[k],l)||''
  }
  const lookup=new Map(Object.entries(sites))
  for(const [page,list] of Object.entries(routes))list.forEach((v,i)=>{
    if(v)lookup.set(page+'-'+i,{...sites[v.site],...v})
  })
  if(typeof Directory!=='undefined'&&Directory.data){
    const rows=Object.values(Directory.data).flat()
    rows.push({...Directory.data.info.find(r=>r.web==='ic'),...Directory.exchange})
    for(const r of rows)if(r.trip)lookup.set(r.trip,r)
  }
  function get(id,l){
    const row=lookup.get(id)
    return row?{...row,name:local(row.name,l),hint:note(row.note,l)}:null
  }
  function button(id,l){
    const v=get(id,l)
    if(!v||!v.stop)return ''
    const a=document.createElement('a')
    a.className='button btn-main destination-bus'
    a.href='doprava.html?lang='+l+'&to='+v.stop+'&place='+id
    a.textContent='🚌 '+local(['Spojení','Verbindung','Połączenie','Bus connection'],l)+' · '+stops[v.stop]
    const b=document.createElement('p')
    b.className='route-desc'
    b.textContent=v.hint
    return a.outerHTML+(v.hint?b.outerHTML:'')
  }
  function install(){
    const page=location.pathname.split('/').pop().replace(/\.html$/,'')||'index'
    const lang=()=>document.documentElement.lang
    if(page==='index'){
      const parking=()=>document.querySelectorAll('.parking-card').forEach((el,i)=>{
        el.querySelector('.destination-bus')?.remove()
        el.insertAdjacentHTML('beforeend',button(['p1','p2','p3','central'][i],lang()))
      })
      parking()
      new MutationObserver(parking).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
    }
    function mapLinks(){
      for(const row of document.querySelectorAll('details .destination-maps')){
        if(row.nextElementSibling?.classList.contains('destination-bus'))continue
        const url=row.querySelector('a[href*="google.com/maps"]')
        if(!url)continue
        const key=page+'-'+new URL(url.href).searchParams.get('query')
        if(map[key])row.insertAdjacentHTML('afterend',button(map[key],lang()))
      }
    }
    if(['atrakce','pujcovny','skoly'].includes(page)){
      mapLinks()
      const box=document.querySelector('#rentals')
      if(box)new MutationObserver(mapLinks).observe(box,{childList:true})
    }
    if(routes[page]){
      for(const el of document.querySelectorAll('details.route-card')){
        const name=el.querySelector('.route-title,h2,h3')?.textContent.trim()
        const i=routes[page].findIndex(x=>x&&local(x.name,lang())===name)
        if(i<0)continue
        const holder=document.createElement('div')
        holder.style.padding='0 12px 12px'
        holder.innerHTML=button(page+'-'+i,lang())
        el.append(holder)
      }
    }
    const hut=document.getElementById('bus-trip')
    if(hut){hut.href+='&place=hut';hut.classList.add('destination-bus')}
  }
  document.addEventListener('DOMContentLoaded',install)
  return {get,button}
})()
