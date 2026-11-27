// =====================================================================
//  INDICRAFT – Rezepte
//  Hier kannst du alles anpassen: Wörter, Emojis und Kombinationen.
//  Die Reihenfolge bei einer Kombination ist egal (A + B = B + A).
// =====================================================================

// Wörter, mit denen man startet
const START = [
  "Feuer", "Wasser", "Erde", "Wind",
  "Tanisch", "Santosh", "Hema", "Chanteia", "Bandi", "Theo Sabbioni",
  "Frau Allan", "Andrea Vieli",
  "Lettewiesen", "Opfikon", "Seebach", "Oerlikon",
];

// Emoji für jedes Wort (Wörter ohne Eintrag bekommen ✨)
const EMOJI = {
  // Start
  "Feuer": "🔥", "Wasser": "💧", "Erde": "🌍", "Wind": "🌬️",
  "Tanisch": "😎", "Santosh": "🧢", "Hema": "🌸", "Chanteia": "💅",
  "Bandi": "🎸", "Theo Sabbioni": "🦁",
  "Frau Allan": "👩‍🏫", "Andrea Vieli": "📚",
  "Lettewiesen": "🏫", "Opfikon": "✈️", "Seebach": "🦆", "Oerlikon": "🚉",

  // Natur
  "Dampf": "♨️", "Schlamm": "🟤", "Lava": "🌋", "Welle": "🌊", "Rauch": "🌫️",
  "Staub": "💨", "See": "🏞️", "Berg": "⛰️", "Sturm": "🌪️", "Stein": "🪨",
  "Metall": "⚙️", "Wolke": "☁️", "Regen": "🌧️", "Pflanze": "🌱", "Baum": "🌳",
  "Grossbrand": "🚒", "Blitz": "⚡", "Energie": "🔋", "Sand": "🏖️", "Glas": "🪟",

  // Zivilisation
  "Haus": "🏠", "Dorf": "🏘️", "Stadt": "🏙️", "Zürich": "🇨🇭", "Schiene": "🛤️",
  "Zug": "🚆", "Flugzeug": "🛫", "Flughafen": "🛬", "Handy": "📱", "Computer": "💻",

  // Schule
  "Schule": "🏫", "Unterricht": "📖", "Lehrerzimmer": "☕", "Lehrerkonferenz": "🗣️",
  "Prüfung": "📝", "Prüfungsstress": "😰", "Feueralarm": "🚨", "Hausaufgaben": "📓",
  "Ausrede": "🙃", "Zu spät": "⏰", "Pause": "🥨", "Pausenhof": "⚽",
  "Gruppenarbeit": "👥", "Insider": "🤫", "Klasse": "🎒", "Schulfrei": "🎉",
  "Schulreise": "🚌", "Klassenchat": "💬", "Zeugnis": "📜", "Sommerferien": "☀️",

  // Orte-Kombis
  "Bahnhof Oerlikon": "🚉", "Seebach ohne See": "🤷", "Endlich ein See in Seebach": "🏝️",
  "Glattbrugg-Vibes": "🌆", "Zürich Nord": "🧭",

  // Klassen-Kombis (Platzhalter – hier eure Insider eintragen!)
  "Duo Tanisch & Santosh": "🤝", "Drama": "🎭", "Mega-Theo": "🦁👑",
  "Theo on Fire": "🔥🦁", "Bandi-Konzert": "🎤", "Glitzer": "✨",
  "Lachflash": "🤣", "Legende": "🏆", "INDICRAFT": "👑",
};

// Kombinationen: [Wort A, Wort B, Ergebnis]
const RECIPES = [
  // ---- Natur ----
  ["Feuer", "Wasser", "Dampf"],
  ["Erde", "Wasser", "Schlamm"],
  ["Feuer", "Erde", "Lava"],
  ["Wind", "Wasser", "Welle"],
  ["Wind", "Feuer", "Rauch"],
  ["Wind", "Erde", "Staub"],
  ["Wasser", "Wasser", "See"],
  ["Erde", "Erde", "Berg"],
  ["Wind", "Wind", "Sturm"],
  ["Feuer", "Feuer", "Grossbrand"],
  ["Lava", "Wasser", "Stein"],
  ["Stein", "Feuer", "Metall"],
  ["Dampf", "Wind", "Wolke"],
  ["Wolke", "Wasser", "Regen"],
  ["Wolke", "Feuer", "Blitz"],
  ["Sturm", "Wolke", "Blitz"],
  ["Blitz", "Metall", "Energie"],
  ["Erde", "Regen", "Pflanze"],
  ["Pflanze", "Erde", "Baum"],
  ["Stein", "Wind", "Sand"],
  ["Sand", "Feuer", "Glas"],

  // ---- Zivilisation ----
  ["Stein", "Stein", "Haus"],
  ["Haus", "Haus", "Dorf"],
  ["Dorf", "Dorf", "Stadt"],
  ["Stadt", "See", "Zürich"],
  ["Metall", "Erde", "Schiene"],
  ["Schiene", "Metall", "Zug"],
  ["Metall", "Wind", "Flugzeug"],
  ["Glas", "Energie", "Handy"],
  ["Handy", "Energie", "Computer"],

  // ---- Orte ----
  ["Oerlikon", "Zug", "Bahnhof Oerlikon"],
  ["Opfikon", "Flugzeug", "Flughafen"],
  ["Opfikon", "Stadt", "Glattbrugg-Vibes"],
  ["Seebach", "See", "Seebach ohne See"],
  ["Seebach", "Wasser", "Endlich ein See in Seebach"],
  ["Oerlikon", "Seebach", "Zürich Nord"],
  ["Opfikon", "Lettewiesen", "Schule"],
  ["Lettewiesen", "Haus", "Schule"],

  // ---- Schule ----
  ["Schule", "Frau Allan", "Unterricht"],
  ["Schule", "Andrea Vieli", "Unterricht"],
  ["Frau Allan", "Andrea Vieli", "Lehrerkonferenz"],
  ["Lehrerkonferenz", "Schule", "Lehrerzimmer"],
  ["Unterricht", "Frau Allan", "Prüfung"],
  ["Unterricht", "Andrea Vieli", "Hausaufgaben"],
  ["Prüfung", "Dampf", "Prüfungsstress"],
  ["Prüfung", "Feuer", "Prüfungsstress"],
  ["Schule", "Feuer", "Feueralarm"],
  ["Schule", "Zug", "Ausrede"],
  ["Ausrede", "Unterricht", "Zu spät"],
  ["Hausaufgaben", "Wind", "Ausrede"],
  ["Schule", "Erde", "Pausenhof"],
  ["Unterricht", "Wind", "Pause"],

  // ---- Klasse (Platzhalter – ersetzt die durch eure Insider!) ----
  ["Tanisch", "Santosh", "Duo Tanisch & Santosh"],
  ["Hema", "Chanteia", "Drama"],
  ["Chanteia", "Glas", "Glitzer"],
  ["Hema", "Pflanze", "Glitzer"],
  ["Theo Sabbioni", "Theo Sabbioni", "Mega-Theo"],
  ["Theo Sabbioni", "Feuer", "Theo on Fire"],
  ["Bandi", "Wind", "Bandi-Konzert"],
  ["Bandi", "Energie", "Bandi-Konzert"],
  ["Duo Tanisch & Santosh", "Bandi", "Gruppenarbeit"],
  ["Drama", "Theo Sabbioni", "Lachflash"],
  ["Mega-Theo", "Lachflash", "Legende"],
  ["Gruppenarbeit", "Pausenhof", "Insider"],
  ["Lachflash", "Unterricht", "Insider"],
  ["Gruppenarbeit", "Lettewiesen", "Klasse"],
  ["Pausenhof", "Drama", "Klasse"],
  ["Klasse", "Feueralarm", "Schulfrei"],
  ["Klasse", "Zug", "Schulreise"],
  ["Klasse", "Handy", "Klassenchat"],
  ["Prüfung", "Klasse", "Zeugnis"],
  ["Zeugnis", "Feuer", "Sommerferien"],
  ["Klassenchat", "Insider", "INDICRAFT"],
  ["Legende", "Klasse", "INDICRAFT"],
];
