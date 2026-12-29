// Notes du voyage. Horaires locaux, sauf mention contraire.
const trip = {
  "days": [
    {
      "date": "Jeu. 31 déc.",
      "title": "Réveillon",
      "weather": "3–8 °C · averses possibles",
      "sub": "Westminster · Covent Garden · Holborn",
      "items": [
        [
          "10:30",
          "Westminster & St James’s Park",
          "DLR puis Jubilee vers Westminster. Big Ben, abbaye de Westminster extérieure, puis traversée du joli parc jusqu’à Buckingham Palace.",
          [
            "Big Ben",
            "St James’s Park"
          ]
        ],
        [
          "13:00",
          "Déjeuner à Covent Garden",
          "Street food ou Flat Iron. Profiter des rues et de l’ambiance festive.",
          [
            "Covent Garden"
          ]
        ],
        [
          "14:00",
          "Magasin BLOCH",
          "33 Endell Street, WC2H 9BA. Ouvert 11h–17h ce jour. Pour essayage de pointes, rendez-vous obligatoire.",
          [
            "BLOCH 33 Endell Street"
          ],
          "https://blochlondon.setmore.com/"
        ],
        [
          "15:00",
          "Covent Garden ou National Gallery",
          "Musée gratuit ouvert jusqu’à 18h. Option Harry Potter : House of MinaLima, 157 Wardour St, jusqu’à 16h (dernière entrée 15:45).",
          [
            "National Gallery",
            "House of MinaLima"
          ]
        ],
        [
          "17:30",
          "Dîner tôt",
          "Seven Dials Market : fermeture à 19h notée, à revérifier pour le réveillon. Dîner tôt possible avant Holborn ; autre option, les stands dans la zone rouge. Voir la note repas ci-dessous.",
          [
            "Seven Dials Market"
          ]
        ],
        [
          "19:15",
          "Rejoindre Holborn",
          "Zone rouge : Gate 4. Suivre la signalisation et entrer entre 20h et 22h30, idéalement vers 20h. Billets téléchargés, pièce d’identité, batterie chargée.",
          [
            "Holborn Station"
          ],
          null,
          true
        ],
        [
          "00:00",
          "Feu d’artifice",
          "Feu d’artifice réservé, zone rouge, Gate 4 Holborn. Retour à l’hôtel détaillé juste après.",
          [],
          null,
          true
        ]
      ],
      "rain": "National Gallery et boutiques couvertes. Vêtements imperméables pour le feu ; accès réservé inchangé.",
      "warning": "Stations et rues susceptibles de fermer temporairement le 31. Ne pas traverser le fleuve après le feu ; suivre les indications du personnel."
    },
    {
      "date": "Ven. 1 jan.",
      "title": "Parade et Soho",
      "weather": "2–6 °C · pluie probable",
      "sub": "Tate en option · Piccadilly · Soho · King’s Cross",
      "items": [
        [
          "10:00",
          "Option : Tate Modern",
          "Si lever tôt : départ de l’hôtel vers 09:00, DLR jusqu’à Stratford puis Jubilee vers Southwark et marche jusqu’à Tate Modern. Collections permanentes gratuites ; musée ouvert le 1er janvier dès 10h. Visite courte jusqu’à 11h15, départ du musée vers 11h30 au plus tard. Reprendre Jubilee à Southwark vers Green Park et rejoindre Piccadilly vers 12h15–12h30. Sinon, garder le départ hôtel de 11h ci-dessous.",
          ["Tate Modern", "Southwark Station"],
          "https://www.tate.org.uk/visit/tate-modern",
          false,
          "Tate Modern · visite"
        ],
        [
          "11:00",
          "Départ de l’hôtel",
          "Si matinée tranquille, sans Tate Modern : DLR → Stratford → Jubilee → Green Park. Rejoindre Piccadilly vers 12h–12h30. Ce départ remplace l’option musée du matin.",
          [
            "Green Park"
          ]
        ],
        [
          "13:00",
          "London New Year’s Day Parade",
          "Parade le 1er janvier 2027, départ à 13h de Piccadilly côté Green Park / Ritz, puis Regent Street St James’s, Pall Mall, Trafalgar Square et Whitehall. Fin annoncée vers 16h30. Spectateurs debout gratuitement le long du parcours ; tribunes payantes. Arriver vers 12h–12h30. Rester environ une heure si la pluie est forte, puis rejoindre Soho.",
          [
            "Piccadilly London"
          ],
          "https://londonparade.com/parade-location-timing/",
          false,
          "Parade · événement et parcours"
        ],
        [
          "15:00",
          "Chinatown, Soho, Carnaby",
          "Déjeuner tardif et promenade dans les rues commerçantes. Lumières de Regent Street en soirée.",
          [
            "Chinatown",
            "Carnaby Street"
          ]
        ],
        [
          "17:00",
          "Option : quai 9¾",
          "King’s Cross : boutique officielle et photo au quai 9¾. Horaires de jour férié annoncés 9h–20h. Piccadilly line depuis Leicester Square.",
          [
            "Harry Potter Shop at Platform 9 3/4"
          ]
        ],
        [
          "17:45",
          "St Pancras",
          "Juste à côté de King’s Cross : façade néogothique de St Pancras, puis hall de la gare si accessible. Compter 20–30 min, sans visite payante ni détour par l’hôtel.",
          ["St Pancras International"]
        ],
        [
          "18:15",
          "Granary Square et Coal Drops Yard",
          "Rejoindre King’s Boulevard puis Granary Square, à environ 10 min à pied de King’s Cross. Petite boucle dans Coal Drops Yard et le long de Regent’s Canal si le temps le permet. Balade gratuite ; ne pas compter sur l’ouverture des boutiques un jour férié. Rester sur les espaces éclairés si pluie ou sol glissant.",
          ["Granary Square", "Coal Drops Yard"],
          "https://www.kingscross.co.uk/visit",
          false,
          "Quartier de King’s Cross"
        ],
        [
          "19:15",
          "Dîner à King’s Cross",
          "Choisir un restaurant ouvert autour de King’s Cross ou de Granary Square selon le budget et la file. Si la météo est mauvaise, écourter la balade et passer directement au dîner. Garder le créneau du quai 9¾ avant la fermeture annoncée à 20h.",
          ["Restaurants Kings Cross London"]
        ],
        [
          "20:30",
          "Retour au Snoozebox",
          "King’s Cross St Pancras → Piccadilly line jusqu’à Holborn → Central line vers Stratford → DLR direction Canary Wharf, arrêt Pudding Mill Lane. Dernière marche d’environ 100 m. Vérifier les perturbations TfL du jour férié ; retour plus tôt possible selon la fatigue.",
          ["Kings Cross St Pancras Underground Station"],
          "https://tfl.gov.uk/plan-a-journey/",
          false,
          "Vérifier le trajet TfL"
        ]
      ],
      "rain": "Tate Modern le matin en option, ou Science Museum / Natural History Museum : gratuits et ouverts le 1er janvier. Si réveil tardif, garder la parade puis Soho et le quai 9¾ ; écourter Coal Drops Yard. National Gallery, Bloch et MinaLima sont fermés ce jour-là."
    },
    {
      "date": "Sam. 2 jan.",
      "title": "Camden et Hyde Park",
      "weather": "1–6 °C · averses",
      "sub": "Primrose Hill · Camden · Oxford Street",
      "items": [
        [
          "09:30",
          "Primrose Hill & Regent’s Park",
          "Grimper jusqu’au belvédère, à 63 m, pour voir la skyline de Londres et repérer le Shard et le London Eye. DLR jusqu’à Stratford, Central line jusqu’à Tottenham Court Road puis Northern line vers Chalk Farm (branche Edgware). Depuis Chalk Farm : environ 900 m / 10–15 min à pied jusqu’au point de vue. Gratuit. Réouverture le 1er janvier à 6h après fermeture du réveillon. À privilégier uniquement si la visibilité est bonne.",
          [
            "Primrose Hill viewpoint",
            "The Regent’s Park"
          ]
        ],
        [
          "11:00",
          "Camden Market & Regent’s Canal",
          "Rejoindre Camden Lock à pied depuis la colline, environ 1 km / 15–20 min. Façades insolites, canal, boutiques indépendantes et street food. Marché ouvert dès 10h ; déjeuner tôt vers 11h30 et reprendre le métro vers midi.",
          [
            "Camden Market",
            "Camden Lock"
          ]
        ],
        [
          "12:45",
          "Harry Potter Shop Oxford Street",
          "Flagship officiel ouvert en novembre 2026. 134–140 Oxford Street : Diagon Alley, Magicobus et Butterbeer. Northern line depuis Camden Town direction Charing Cross, descendre à Tottenham Court Road puis marcher 300–400 m / 4–6 min. Samedi 10h–21h ; garder du temps pour la file. Quitter la boutique vers 14h45–15h pour Hyde Park.",
          [
            "Harry Potter Shop 134 Oxford Street"
          ]
        ],
        [
          "15:45",
          "Hyde Park Corner",
          "Blue Gate : environ 600 m / 5 min à pied du métro. Arriver un peu avant le créneau.",
          [
            "Hyde Park Winter Wonderland Blue Gate"
          ]
        ],
        [
          "16:00",
          "Winter Wonderland",
          "Entrée réservée. Attractions, marché de Noël, lumières et dîner sur place. Les manèges sont en supplément. Fermeture annoncée à 22h.",
          [
            "Hyde Park Winter Wonderland"
          ],
          null,
          true
        ],
        [
          "Soir",
          "Retour à Stratford",
          "Depuis Gold/Red Gate, Marble Arch (environ 900–1200 m, 8–10 min selon la sortie), Central line vers Stratford puis retour hôtel.",
          [
            "Marble Arch Station"
          ]
        ]
      ],
      "rain": "Si mauvaise visibilité, éviter le détour à Primrose Hill. Harry Potter Shop dès 10h, puis Natural History Museum ou Science Museum (réservation gratuite conseillée). Départ vers Hyde Park vers 14h45–15h. Winter Wonderland en extérieur avec quelques zones couvertes : garder le créneau réservé et prévoir un poncho."
    },
    {
      "date": "Dim. 3 jan.",
      "title": "Tower Bridge et retour",
      "weather": "2–6 °C · plus sec",
      "sub": "Tower Bridge · Borough Market · Stansted",
      "items": [
        [
          "09:30",
          "Check-out et Tower Bridge",
          "Quitter le Snoozebox avant 11h. DLR puis Jubilee vers London Bridge ; promenade le long de la Tamise vers Tower Bridge puis rive nord.",
          [
            "Tower Bridge"
          ]
        ],
        [
          "10:50",
          "Tour de Londres & Tamise",
          "Tour de Londres de l’extérieur et quais côté City. Option rapide en passant : St Dunstan in the East, gratuit, église en ruine transformée en jardin. Puis traverser London Bridge.",
          [
            "Tower of London",
            "London Bridge"
          ]
        ],
        [
          "11:30",
          "Borough Market",
          "Traverser London Bridge et déjeuner au marché (ouvert 10h–16h). Pas besoin de repasser à l’hôtel.",
          [
            "Borough Market"
          ]
        ],
        [
          "13:15",
          "Départ vers Liverpool Street",
          "Marche depuis le marché : 2 km, 25 min. Prévoir de rejoindre Stop G sur Bishopsgate vers 14:05–14:10.",
          [
            "Bishopsgate Stop G Liverpool Street"
          ]
        ],
        [
          "14:25",
          "National Express → Stansted",
          "Autocar réservé. Arrivée estimée 15:45 selon le billet. Vol FR295 à 19:05. Garder une marge à l’aéroport.",
          [],
          null,
          true
        ]
      ],
      "rain": "Borough Market (zones couvertes) et courte promenade entre les averses. Balade facultative ; priorité au bus.",
      "warning": "Pas de détour par l’hôtel : aucun bagage à récupérer."
    }
  ],
  "checklist": [
    "Passeports et ETA confirmées pour les deux",
    "Billets Ryanair et check-in",
    "Billets National Express aller / retour téléchargés",
    "Billets feu d’artifice, zone rouge Gate 4",
    "Billets Winter Wonderland, samedi 16h",
    "Deux supports de paiement sans contact distincts",
    "Chargeur, batterie externe et adaptateur UK",
    "Veste imperméable, chaussures adaptées et forfait roaming"
  ],
  "arrival": {
    "title": "Stansted → Snoozebox",
    "text": "FR296 : départ Toulouse 21:50 (heure française) le 30, arrivée Stansted 22:45. Bus à 00:45 le lendemain. Stop X, Montfichet Road. À pied 1,6 km / environ 19 min jusqu’au Snoozebox, réception 24h/24. Taxi si pluie ou fatigue. Arrivée prévue à Stratford à 01:30.",
    "route": "<div class=\"route\">\n<span>STN</span> › <span>A9 00:45</span> ›\n              <span>Westfield</span> › <span>Hôtel</span>\n</div>",
    "links": [
      {
        "label": "Carte arrêt → hôtel",
        "url": "https://www.google.com/maps/dir/?api=1&origin=51.543160%2C-0.003620&destination=Snoozebox+Olympic+Park%2C+Pudding+Mill+Lane%2C+London&travelmode=walking"
      }
    ]
  },
  "hotel": {
    "title": "Hôtel → centre",
    "text": "Pour Westminster et London Bridge : Jubilee line. Pour Oxford Street : Central line. Pudding Mill Lane est à environ 100 m de l’hôtel.",
    "route": "<div class=\"route\">\n<span class=\"dlr\">Pudding Mill Lane</span> ›\n              <span>Stratford</span> ›\n              <span class=\"jubilee\">Jubilee ou Central</span>\n</div>",
    "links": [
      {
        "label": "Planificateur TfL",
        "url": "https://tfl.gov.uk/plan-a-journey/"
      }
    ]
  },
  "returnAfterFireworks": {
    "title": "Holborn → Snoozebox",
    "text": "Après le feu, suivre le personnel vers une station ouverte. Central line direction est (Epping/Hainault), puis DLR direction Canary Wharf, un arrêt. Dernière marche 100 m / 1–2 min. Si le DLR ne circule pas, marcher depuis Stratford : 1,8 km / 21 min. Compter 45–75 min ou davantage avec la foule.",
    "route": "<div class=\"route\">\n<span class=\"central\">Holborn → Stratford</span> ›\n              <span class=\"dlr\">Pudding Mill Lane</span>\n</div>",
    "links": [
      {
        "label": "TfL réveillon",
        "url": "https://tfl.gov.uk/status-updates/major-works-and-events/christmas-and-new-year-travel/31-december"
      },
      {
        "label": "Marche de secours",
        "url": "https://www.google.com/maps/dir/?api=1&origin=Stratford+Station+London&destination=Snoozebox+Olympic+Park&travelmode=walking"
      }
    ]
  },
  "airportReturn": {
    "title": "Borough Market → Liverpool Street",
    "text": "Stop G sur Bishopsgate, en face de Brushfield Street. Marche 2 km / 25 min. Partir vers 13:15, arriver 14:05–14:10. Bus 14:25 ; arrivée prévue vers 15:45 (vérifier le billet). Viser l'aéroport avant 16:05 pour le vol FR295 à 19:05.",
    "route": "<div class=\"route\">\n<span>Borough</span> › <span>London Bridge</span> ›\n              <span>Stop G</span> › <span>STN</span>\n</div>",
    "links": [
      {
        "label": "Carte jusqu’au bus",
        "url": "https://www.google.com/maps/dir/?api=1&origin=51.50556%2C-0.09083&destination=51.519470%2C-0.079330&travelmode=walking"
      }
    ]
  },
  "fireworksFood": {
    "title": "Manger dans la zone du feu",
    "text": "Restauration confirmée dans la zone rouge : pizzas, hot-dogs, frites, bao, poulet et boissons chaudes notamment. Pour un sandwich apporté : aucune interdiction explicite de la nourriture dans les conditions 2026 consultées, mais pas de confirmation explicite de son admission non plus. À confirmer avec l’organisateur ou dans les consignes du billet ; prévoir de le manger avant l’entrée si nécessaire. Sacs à dos et valises interdits, pas de verre ni de couteau ; contrôle à l’entrée. Une sortie de la zone ne permet pas de rentrer à nouveau.",
    "route": "",
    "links": [
      {
        "label": "Restauration · site officiel du feu",
        "url": "https://www.london.gov.uk/events/londons-new-years-eve-2026"
      },
      {
        "label": "Conditions d’entrée 2026",
        "url": "https://www.london.gov.uk/events/londons-new-years-eve-2026/london-new-years-eve-terms-and-conditions"
      }
    ]
  },
  "food": [
    {
      "title": "Seven Dials Market",
      "text": "Food court à Covent Garden. Idéal le 31, dîner vers 17:30 avant la fermeture à 19h. Budget indicatif £10–18/personne.",
      "route": "",
      "links": [
        {
          "label": "Carte",
          "url": "https://www.google.com/maps/search/?api=1&query=Seven+Dials+Market+London"
        }
      ]
    },
    {
      "title": "Flat Iron Covent Garden",
      "text": "Steak simple et frites (environ £15 + £4,50), alternative au marché le 31. Disponibilité non garantie.",
      "route": "",
      "links": [
        {
          "label": "Carte",
          "url": "https://www.google.com/maps/search/?api=1&query=Flat+Iron+Covent+Garden"
        }
      ]
    },
    {
      "title": "Chinatown & Soho",
      "text": "Nouilles, dim sum ou ramen à proximité de la parade. Choisir selon les restaurants ouverts et la file.",
      "route": "",
      "links": [
        {
          "label": "Carte",
          "url": "https://www.google.com/maps/search/?api=1&query=Chinatown+London"
        }
      ]
    },
    {
      "title": "Camden Market",
      "text": "Le samedi matin : street food dans le marché (stands dès 10h selon vendeur), halles couvertes, cuisine du monde. Budget indicatif £10–18.",
      "route": "",
      "links": [
        {
          "label": "Carte",
          "url": "https://www.google.com/maps/search/?api=1&query=Camden+Market+London"
        }
      ]
    },
    {
      "title": "Borough Market",
      "text": "Dimanche : marché 10h–16h. Street food avant le bus ; prévoir £10–20 par personne.",
      "route": "",
      "links": [
        {
          "label": "Carte",
          "url": "https://www.google.com/maps/search/?api=1&query=Borough+Market+London"
        }
      ]
    }
  ]
};
