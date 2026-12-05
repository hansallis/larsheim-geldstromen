// Inkomende geldstromen bij Larsheim
// Elke regel is één route; "bedrag" is een indicatief bedrag in € per jaar.
// Gebruik null om een kolom over te slaan. Gelijke namen in een kolom worden samengevoegd.

window.KOLOMMEN = ["Product / dienst", "Systeem", "Betaalwijze", "Betaaldienstverlener (PSP)", "Bankrekening"];
window.KLEURKOLOM = 1;

const LISA = "KNLTB.Club / LISA";
const BANK = "Rabobank";
const MOLLIE = [LISA, "iDEAL / Wero", "Mollie", BANK];
const OVERM  = [LISA, "Bankoverschrijving", null, BANK];
const TWELVE = ["Twelve (kassa)", "Pin – vaste terminal", "SmartPay", BANK];
const SUMUP  = ["SumUp (mobiel)", "Pin – mobiele terminal", "SumUp", BANK];

const ALLE = [
  // KNLTB.Club / LISA – facturen
  { route: ["Contributie", ...MOLLIE],        bedrag: 63000 },
  { route: ["Contributie", ...OVERM],         bedrag: 10000 },
  { route: ["Afkoop bardienst", ...MOLLIE],   bedrag: 5000 },
  { route: ["Afkoop bardienst", ...OVERM],    bedrag: 1000 },
  { route: ["Competitie", ...MOLLIE],         bedrag: 2000 },
  { route: ["Competitie", ...OVERM],          bedrag: 400 },
  { route: ["Baanhuur", ...MOLLIE],           bedrag: 100 },
  { route: ["Baanhuur", ...OVERM],            bedrag: 30 },

  // KNLTB.Club / LISA – direct online
  { route: ["Meet & Play baanhuur", ...MOLLIE], bedrag: 2000 },
  { route: ["Introducés", ...MOLLIE],           bedrag: 125 },

  // Clubtoegang
  { route: ["Gebruik ballenkanon", "Clubtoegang", "iDEAL / Wero", "Mollie", BANK], bedrag: 170 },

  // Twelve kassa
  { route: ["Consumpties", ...TWELVE],          bedrag: 60000 },
  { route: ["Baanhuur", ...TWELVE],             bedrag: 200 },
  { route: ["Introducés", ...TWELVE],           bedrag: 30 },
  { route: ["Loterij", ...TWELVE],              bedrag: 1000 },
  { route: ["Blikken ballen", ...TWELVE],       bedrag: 300 },
  { route: ["Gebruik ballenkanon", ...TWELVE],  bedrag: 70 },

  // SumUp
  { route: ["Consumpties buitenkeuken", ...SUMUP], bedrag: 2500 },
  { route: ["Loterij", ...SUMUP],                  bedrag: 1000 },
];

window.STROMEN = ALLE;
