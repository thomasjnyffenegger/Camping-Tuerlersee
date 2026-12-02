/*
 * Jahresprogramm – alle Veranstaltungen des Vereins.
 *
 * Neue Veranstaltung hinzufügen: einen Block { ... } kopieren, anpassen, speichern.
 * Die Seite «Aktivitäten» sortiert automatisch und zeigt kommende Anlässe oben,
 * vergangene im Archiv.
 *
 *   start / ende : "JJJJ-MM-TTTHH:MM" (ende ist freiwillig)
 *   bilder       : Dateinamen aus assets/img/ (freiwillig)
 */
window.EVENTS = [
  {
    titel: "Freies Ping-Pong-Turnier am Türlersee",
    start: "2027-08-21T10:00",
    ort: "An der Steinplatte in der Badi Türlersee",
    kurz: "Einschreiben vor Ort ab 10:00 Uhr, Start um 11:00 Uhr.\nAngeborenes Talent? Absolutes Glück? Egal - Hauptsache du spielst mit!",
    text: "Bei jedem Wetter, keine Voranmeldung nötig. Es hat nur einen Tisch - bringt also etwas Geduld und gute Laune mit!\n\nKategorien:\nDie Ambitionierten - für alle, die den Spin im Blut haben.\nRundlauf-Champions - für die wahren Legenden des Badi-Ping-Pongs.\n\nZu gewinnen gibt es den Titel «Türlersee Ping-Pong Champion»!",
    bilder: ["event-pingpong-2027.jpg"]
  },
  {
    titel: "6. Jassturnier Türlersee",
    start: "2027-06-18T18:00",
    ort: "Campingplatz Restaurant Türlersee",
    kurz: "Check-in 18:00 Uhr, Turnierstart 18:30 Uhr\nSchieber - Einzelwertung\nTeampartner werden ausgelost",
    text: "Kosten: 20.- (Vereinsmitglieder Gratis)\n\nEs gibt viele Preise zu gewinnen.\nDer Jasskönig erhält den legendären Türlersee Jasskönig Wanderpokal.\n\nAnmeldeschluss ist der 06.06.2027",
    bilder: ["event-jass-flyer-2027.jpg"]
  },
  {
    titel: "Mitgliederversammlung 2027",
    start: "2027-07-23T18:30",
    ort: "Camping Türlersee, Türlen 1, 8915 Hausen am Albis",
    kurz: "Zur Mitgliederversammlung 2027 vom Freitag, 23. Juli 2027 in der Schüür am Türlersee laden wir alle Mitglieder ganz herzlich ein.\nDie Versammlung beginnt um 18:30 Uhr.",
    bilder: ["event-mv-2027.jpg"]
  },
  {
    titel: "Schüür Fäscht Türlersee",
    start: "2027-07-24T18:00", ende: "2027-07-24T23:59",
    ort: "Camping Türlersee, Türlen 1, 8915 Hausen am Albis",
    kurz: "Apéro für Mitglieder ab 17:00 Uhr",
    bilder: ["event-schuurfascht-2027.jpg"]
  },
  {
    titel: "Seeputzete",
    start: "2027-10-02T09:00", ende: "2027-10-02T12:00",
    ort: "Camping Türlersee, Türlen 1, 8915 Hausen am Albis",
    bilder: ["event-seeputzete-2027.jpg"]
  },
  {
    titel: "Kids - Mission Türlersee",
    start: "2027-08-14T13:30", ende: "2027-08-14T15:30",
    ort: "Camping Türlersee, Türlen 1, 8915 Hausen am Albis",
    kurz: "Detektiv Mission - Für Kinder 4 bis 14 Jahre\nTreffpunkt: Hauptquartier in der Kurve",
    bilder: ["event-kids-mission-2027.jpg"]
  },
  {
    titel: "Bingo",
    start: "2027-08-21T19:00", ende: "2027-08-21T21:00",
    ort: "Camping Türlersee, Türlen 1, 8915 Hausen am Albis",
    kurz: "Türlersee Bingo - Im Restaurant nur bei schönem Wetter.\nCHF 2.- pro Karte. Geschenkkörbe zu gewinnen.",
    bilder: ["event-bingo-2027.jpg"]
  },
  {
    titel: "5. Jassturnier Türlersee",
    start: "2026-06-19T18:00",
    ort: "Campingplatz Restaurant Türlersee",
    kurz: "Schieber - Einzelwertung\nTeampartner werden ausgelost",
    text: "Kosten: 20.- (Vereinsmitglieder Gratis)\n\nEs gibt viele Preise zu gewinnen.\nDer Jasskönig erhält den legendären Türlersee Jasskönig Wanderpokal.\n\nAnmeldeschluss ist der 07.06.2026",
    bilder: ["event-jasskoenig.jpg", "event-jass-flyer-2026.jpg"]
  },
  {
    titel: "Mitgliederversammlung 2026",
    start: "2026-07-10T18:00", ende: "2026-07-10T21:00",
    ort: "Camping Türlersee, Türlen 1, 8915 Hausen am Albis",
    kurz: "Zur Mitgliederversammlung 2026 vom Freitag 10. Juli 2026 in der Schüür am Türlersee laden wir alle Mitglieder ganz herzlich ein.\nTüröffnung 18:00.\nDie Versammlung beginnt um 18.30 Uhr; anschliessend wird das Abendessen serviert.\nDurch die Versammlung führt unser Präsident Thomas Nyffenegger.",
    bilder: ["event-mv-2026.jpg"]
  },
  {
    titel: "Schüür Fäscht Türlersee",
    start: "2026-07-11T18:00", ende: "2026-07-11T23:50",
    ort: "Camping Türlersee, Türlen 1, 8915 Hausen am Albis",
    bilder: ["event-schuurfascht.jpg"]
  },
  {
    titel: "Kids - Mission Türlersee",
    start: "2026-07-18T13:30", ende: "2026-07-18T15:30",
    ort: "Camping Türlersee, Türlen 1, 8915 Hausen am Albis",
    kurz: "Detektiv Mission - Für Kinder 4 bis 14 Jahre",
    bilder: ["event-kids-mission.jpg"]
  },
  {
    titel: "Bingo",
    start: "2026-08-22T19:00", ende: "2026-08-22T21:00",
    ort: "Camping Türlersee, Türlen 1, 8915 Hausen am Albis",
    kurz: "Türlersee Bingo - Im Restaurant nur bei schönem Wetter.\nCHF 2.- pro Karte. Geschenkkörbe zu gewinnen.",
    bilder: ["event-bingo.jpg"]
  },
  {
    titel: "Seeputzete",
    start: "2026-10-03T09:00", ende: "2026-10-03T11:00",
    ort: "Camping Türlersee, Türlen 1, 8915 Hausen am Albis",
    bilder: ["event-seeputzete-2026.jpg"]
  },
  {
    titel: "4. Jassturnier Türlersee",
    start: "2025-05-23T18:30",
    ort: "Campingplatz Restaurant Türlersee",
    kurz: "Schieber - Einzelwertung\nTeampartner werden ausgelost",
    text: "Kosten: 20.- (Vereinsmitglieder Gratis)\n\nEs gibt viele Preise zu gewinnen.\nDer Jasskönig erhält den legendären Türlersee Jasskönig Wanderpokal.\n\nAnmeldeschluss ist der 11.05.2025",
    bilder: ["event-jasskoenig.jpg", "event-jass-flyer-2025.jpg"]
  },
  {
    titel: "Mitgliederversammlung 2025",
    start: "2025-07-11T18:30", ende: "2025-07-11T21:00",
    ort: "Camping Türlersee, Türlen 1, 8915 Hausen am Albis",
    kurz: "Zur Mitgliederversammlung 2025 vom Freitag 11. Juli 2025 in der Event Location am Türlersee laden wir alle Mitglieder ganz herzlich ein.\nTüröffnung 18:00.\nDie Versammlung beginnt um 18.30 Uhr; anschliessend wird das Abendessen serviert.\nDurch die Versammlung führt unser Präsident Thomas Nyffenegger.",
    bilder: ["event-mv.jpg"]
  },
  {
    titel: "3. Jassturnier Türlersee",
    start: "2024-05-16T18:00",
    ort: "Campingplatz Restaurant Türlersee",
    kurz: "Schieber - Einzelwertung\nTeampartner werden ausgelost",
    text: "Kosten: 20.- (Vereinsmitglieder Gratis)\n\nEs gibt viele Preise zu gewinnen.\nDer Jasskönig erhält den legendären Türlersee Jasskönig Wanderpokal.\n\nAnmeldeschluss ist der 30.04.2024",
    bilder: ["event-jasskoenig.jpg"]
  },
  {
    titel: "Beach Party",
    start: "2024-06-15T14:00", ende: "2024-06-15T23:50",
    ort: "Türlen, 8915 Hausen am Albis",
    kurz: "Drinks & Musik ab 14:00\nApéro: 17:00\nEssen 18:00\nLive Musik 19:00 - 24:00 von den Lucky Boys\nFür die Kinder gibt es eine Hüpfburg und Schminken",
    bilder: ["event-beachparty.jpg"]
  },
  {
    titel: "Seeputzete",
    start: "2024-10-05T09:00", ende: "2024-10-05T12:00",
    ort: "Türlen 1, 8915 Hausen am Albis",
    kurz: "Zusammen mit dem Fischer Verein putzen wir auf und neben dem See.\nAls Belohnung gibt es Wurst & Dessert.",
    bilder: ["event-seeputzete-2024.jpg"]
  },
  {
    titel: "Mitgliederversammlung 2024",
    start: "2024-11-15T18:30", ende: "2024-11-15T21:00",
    ort: "Event & Werken, Türlen 8, 8915 Hausen am Albis",
    kurz: "Zur Mitgliederversammlung 2024 vom Freitag 15. November 2024 in der Event Location am Türlersee laden wir alle Mitglieder ganz herzlich ein.\nDie Versammlung beginnt um 18.30 Uhr; anschliessend wird das Abendessen serviert.\nDurch die Versammlung führt unser Präsident Thomas Nyffenegger.",
    bilder: ["event-mv.jpg"]
  },
  {
    titel: "2. Jassturnier Türlersee",
    start: "2023-05-24T18:00",
    ort: "Campingplatz Restaurant Türlersee",
    kurz: "Schieber - Einzelwertung\nTeampartner werden ausgelost",
    text: "Kosten: 20.- (Vereinsmitglieder Gratis)\n\nEs gibt viele Preise zu gewinnen.\nDer Jasskönig erhält den legendären Türlersee Jasskönig Wanderpokal.",
    bilder: ["event-jasskoenig.jpg"]
  },
  {
    titel: "Mitgliederversammlung 2023",
    start: "2023-11-17T18:30",
    ort: "Event & Werken, Türlen 8, 8915 Hausen am Albis",
    kurz: "Zur Mitgliederversammlung 2023 vom Freitag 17. November 2023 in der Event Location am Türlersee laden wir alle Mitglieder ganz herzlich ein.\nDie Versammlung beginnt um 18.30 Uhr; anschliessend wird das Abendessen serviert.\nDurch die Versammlung führt unser Präsident Thomas Nyffenegger."
  },
  {
    titel: "Jassturnier Türlersee",
    start: "2022-05-18T18:00",
    ort: "Campingplatz Restaurant Türlersee",
    kurz: "Schieber - Einzelwertung\nTeampartner werden ausgelost",
    text: "Kosten: 20.- (Vereinsmitglieder Gratis)\n\nEs gibt viele Preise zu gewinnen.\nDer Jasskönig erhält den legendären Türlersee Jasskönig Wanderpokal.",
    bilder: ["event-jasskoenig.jpg"]
  },
  {
    titel: "Mitgliederversammlung 2022",
    start: "2022-11-18T18:30",
    ort: "Restaurant Löwen, Albisstrasse 2, 8915 Hausen am Albis",
    kurz: "Zur Mitgliederversammlung 2022 vom Freitag 18. November 2022 im Restaurant Löwen, Hausen am Albis laden wir alle Mitglieder ganz herzlich ein.\nDie Versammlung beginnt um 18.30 Uhr; anschliessend wird das Abendessen serviert.\nDurch die Versammlung führt unser Präsident Thomas Nyffenegger."
  }
];
