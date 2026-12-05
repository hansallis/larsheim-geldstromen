// Inkomende geldstromen bij Larsheim
// Elke regel is één route; "bedrag" is een indicatief bedrag in € per jaar.
// Gebruik null om een kolom over te slaan. Gelijke namen in een kolom worden samengevoegd.
// De volgorde van de blokken (van boven naar beneden) volgt de volgorde waarin ze hier voor het eerst voorkomen.

window.KOLOMMEN = ["Product / dienst", "Systeem", "Betaalwijze", "Betaaldienstverlener (PSP)", "Bankrekening"];
window.KLEURKOLOM = 1;
// Vaste kleur per systeem (CSS-variabelen uit index.html); ontbrekende krijgen automatisch een kleur
window.KLEUREN = {
  "KNLTB.Club / LISA": "--c0",
  "Clubtoegang":       "--c1",
  "Twelve (kassa)":    "--c2",
  "SumUp (mobiel)":    "--c3",
  "Toernooi.nl":       "--c4",
  "Creditfactuur": "--c6",
};

const LISA = "KNLTB.Club / LISA";
const BANK = "Rabobank";
const MOLLIE = [LISA, "iDEAL / Wero", "Mollie", BANK];
const OVERM  = [LISA, "Bankoverschrijving", null, BANK];
const TWELVE = ["Twelve (kassa)", "Pin – vaste terminal", "SmartPay", BANK];
const SUMUP  = ["SumUp (mobiel)", "Pin – mobiele terminal", "SumUp", BANK];

const CREDIT = ["Creditfactuur", "Bankoverschrijving", null, BANK];

const ALLE = [
  // Creditfacturen van leveranciers, uitbetaald per bankoverschrijving
  { route: ["Statiegeld", ...CREDIT],         bedrag: 1500, toelichting: "Creditfactuur, uitbetaald per bankoverschrijving" },
  { route: ["Heineken kickback", ...CREDIT],  bedrag: 1000, toelichting: "Creditfactuur, uitbetaald per bankoverschrijving" },

  // KNLTB.Club / LISA – facturen
  { route: ["Contributie", ...OVERM],         bedrag: 10000 },
  { route: ["Contributie", ...MOLLIE],        bedrag: 63000 },
  { route: ["Sponsoring", ...OVERM],          bedrag: 5000 },
  { route: ["Sponsoring", ...MOLLIE],         bedrag: 10000 },
  { route: ["Afkoop bardienst", ...MOLLIE],   bedrag: 5000 },
  { route: ["Afkoop bardienst", ...OVERM],    bedrag: 1000 },
  { route: ["Competitie", ...MOLLIE],         bedrag: 2000 },
  { route: ["Competitie", ...OVERM],          bedrag: 400 },
  { route: ["Meet & Play baanhuur", ...MOLLIE], bedrag: 2000 },
  { route: ["Baanhuur", ...MOLLIE],           bedrag: 100 },
  { route: ["Baanhuur", ...OVERM],            bedrag: 30 },

  // KNLTB.Club / LISA – direct online
  { route: ["Introducés", ...MOLLIE],           bedrag: 125 },

  // Clubtoegang
  { route: ["Gebruik ballenkanon", "Clubtoegang", "iDEAL / Wero", "Mollie", BANK], bedrag: 170 },

  // Toernooi.nl
  { route: ["Inschrijfgeld toernooien", "Toernooi.nl", "iDEAL / Wero", "Toernooi.nl", BANK], bedrag: 10000 },

  // Twelve kassa
  { route: ["Consumpties", ...TWELVE],          bedrag: 60000 },
  { route: ["Baanhuur", ...TWELVE],             bedrag: 200 },
  { route: ["Introducés", ...TWELVE],           bedrag: 30 },
  { route: ["Blikken ballen", ...TWELVE],       bedrag: 300 },
  { route: ["Loterij", ...TWELVE],              bedrag: 1000 },
  { route: ["Gebruik ballenkanon", ...TWELVE],  bedrag: 70 },

  // SumUp
  { route: ["Consumpties buitenkeuken", ...SUMUP], bedrag: 2500 },
  { route: ["Loterij", ...SUMUP],                  bedrag: 1000 },
];

window.STROMEN = ALLE;
