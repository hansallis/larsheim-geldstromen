// Inkomende geldstromen bij Larsheim
// Elke regel is één route van links naar rechts, één naam per kolom.
// Gebruik null om een kolom over te slaan (bijv. bankoverschrijving zonder PSP).
// Gelijk benoemde stappen in dezelfde kolom worden samengevoegd tot één blok.
// Optioneel: "toelichting" verschijnt bij hover over de lijn.

window.KOLOMMEN = ["Product / dienst", "Systeem", "Betaalwijze", "Betaaldienstverlener (PSP)", "Bankrekening"];

// Kolom waarop de lijnen worden ingekleurd (1 = Systeem)
window.KLEURKOLOM = 1;

const LISA = "KNLTB.Club / LISA";
const BANK = "Rabobank";

window.STROMEN = [
  // KNLTB.Club / LISA – facturen aan leden: betaald via Mollie óf rechtstreeks per bank
  ...["Contributie", "Afkoop bardienst", "Competitie", "Baanhuur"].flatMap(p => [
    { route: [p, LISA, "iDEAL / Wero", "Mollie", BANK], toelichting: "Factuur aan lid, betaald via iDEAL / Wero" },
    { route: [p, LISA, "Bankoverschrijving", null, BANK], toelichting: "Factuur aan lid, rechtstreeks overgemaakt" },
  ]),

  // KNLTB.Club / LISA – altijd direct online betaald
  { route: ["Meet & Play baanhuur", LISA, "iDEAL / Wero", "Mollie", BANK] },
  { route: ["Introducés", LISA, "iDEAL / Wero", "Mollie", BANK] },

  // Clubtoegang
  { route: ["Gebruik ballenkanon", "Clubtoegang", "iDEAL / Wero", "Mollie", BANK] },

  // Twelve kassa met SmartPay-pinterminal
  ...["Consumpties", "Baanhuur", "Introducés", "Loterij", "Blikken ballen", "Gebruik ballenkanon"].map(p =>
    ({ route: [p, "Twelve (kassa)", "Pin – vaste terminal", "SmartPay", BANK] })),

  // Mobiele SumUp-pinterminal
  ...["Consumpties buitenkeuken", "Loterij"].map(p =>
    ({ route: [p, "SumUp (mobiel)", "Pin – mobiele terminal", "SumUp", BANK] })),
];
