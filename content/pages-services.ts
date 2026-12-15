import type { Pages } from "./types";

const OFFERT = { label: "Kontakta oss för offert", href: "/contact" };
const TAG = "Långvarig, transparent beläggning som är lätt att rengöra och underhålla.";

export const servicePages: Pages = {
  "7-micron-ceramic-coating": {
    title: "Hybrid Graphene Ceramic Coating | Skydd och glans",
    description:
      "Cerashield Hybrid Graphene Pro: professionell keramisk grafenbeläggning som skyddar lack, metall och glas på yachter.",
    blocks: [
      {
        t: "text",
        theme: "dark",
        center: true,
        h: "HYBRID GRAPHENE CERAMIC COATING",
        hl: 2,
        body: [
          "## Vår senaste professionella hybridbeläggning med keramik och grafen, utvecklad för att skydda och förbättra flera olika yachtytor med ett enda avancerat system.",
        ],
      },
      {
        t: "img",
        theme: "white",
        narrow: true,
        src: "~/5be33992-9504-47d6-8a33-4fcf9e77cba7/Untitled+design+%2811%29.png",
        alt: "Cerashield Hybrid Graphene Pro",
      },
      {
        t: "acc",
        theme: "white",
        h: "INFORMATION",
        img: "~/4f49dd98-a815-4a16-b1eb-6edb14680651/Screenshot+2024-03-05+at+06.44.13.png",
        items: [
          {
            title: "Produktinformation",
            body: [
              "Cerashield Hybrid Graphene Pro är toppen av vårt sortiment av skyddande beläggningar. Den är framtagen med avancerad keramisk grafenteknik och ger enastående glans och hållbart skydd. Graphene Pro är utformad för alla ytor på en yacht, från lackerade överbyggnader till metalldetaljer och glas, och ger ett heltäckande och långvarigt skydd även i de tuffaste marina miljöerna.",
            ],
          },
          {
            title: "Egenskaper",
            body: [
              "• Din yacht behåller sin lyster i många år framöver.",
              "• En och samma produkt skyddar lack, lister och glas med samma starka vidhäftning.",
              "• Stå emot väder och vind med en beläggning utformad för lång livslängd och tålighet.",
              "• Lita på kolets hårdaste form för att skydda din yacht mot repor och yttre påverkan.",
            ],
          },
          {
            title: "Användning",
            body: [
              "Graphene Pro lämpar sig särskilt väl för släta, icke-absorberande ytor som en- eller tvåkomponentslacker (polyuretan- eller epoxisystem), polyesterlacker, GRP-ytor samt ytor av aluminium och rostfritt stål.",
            ],
          },
        ],
      },
      {
        t: "acc",
        theme: "light",
        h: "APPLICERING",
        img: "~/d402080c-9118-426a-9956-63ceae11b1a6/gloss+readings.jpg",
        items: [
          {
            title: "Applicering och verktyg",
            body: [
              "Beroende på underlaget kan Graphene Pro appliceras med metoden torka på, torka av. Fartyget behöver inte tältas in och appliceringen kan göras både på land (på varvet) och vid kaj i en marina.",
              "Produkten ska endast appliceras av utbildade Cerashield-applikatörer.",
            ],
          },
          {
            title: "Tekniska data",
            body: [
              "• Utseende: svart, genomskinlig",
              "• Bärare: låg VOC-halt",
              "• Kontaktvinkel: 98° (beroende på underlag)",
              "• Flera lager: kan läggas i lager vid behov",
              "• Fullt härdad: 7 dagar efter applicering",
              "• Bindemedel: organisk silazan",
              "• Tjocklek: cirka 1 till 3 µm",
              "• Hårdhet: 9H",
              "• Brukstid: 4 timmar",
            ],
          },
          {
            title: "Appliceringsanvisningar",
            body: ["Produkten ska endast appliceras av utbildade CeraShield-applikatörer."],
          },
        ],
      },
      {
        t: "acc",
        theme: "white",
        h: "UNDERHÅLL",
        img: "~/c7ac38af-e33f-4553-8fa3-857e931a8d8a/70m+MY+7+micron+Spain.jpg",
        items: [
          {
            title: "Rengöring",
            body: [
              "Ytor belagda med Graphene Pro ska rengöras med rengöringsmedel i pH-intervallet 3 till 12. Starka (mineral)syror och alkalier ska undvikas och är dessutom onödiga, eftersom neutrala rengöringsmedel räcker för att rengöra ytor belagda med Graphene Pro.",
            ],
          },
          {
            title: "Borttagning",
            body: [
              "Graphene Pro är utformad för att ge långvarigt skydd och samtidigt vara hanterbar att arbeta med. Den kan poleras bort på ett säkert sätt när det är dags för ny applicering eller ny ytbehandling. Det ger yachtägare och kaptener flexibilitet, samtidigt som den premiumfinish Cerashield är känt för bevaras.",
            ],
          },
        ],
        btn: OFFERT,
      },
    ],
  },

  "10-micron-ceramic-coating": {
    title: "CS10 Micron Ceramic Coating | Förstärkt ytskydd",
    description:
      "CS10 Micron Ceramic Coating bildar ett permanent barriärskikt som skyddar lack och gelcoat mot sot, avgaser och UV.",
    blocks: [
      {
        t: "text",
        theme: "dark",
        center: true,
        h: "CS10 MICRON CERAMIC COATING",
        hl: 2,
        body: ["## " + TAG],
      },
      {
        t: "acc",
        theme: "white",
        h: "INFORMATION",
        img: "~/8d1d94c7-be47-4a69-8791-e0439d2dfd53/IMG-20250529-WA0006.jpg",
        items: [
          {
            title: "Produktinformation",
            body: [
              "10 Micron Ceramic Coating skyddar icke-absorberande ytor och bygger på patenterad teknik. Beläggningen bildar ett permanent barriärskikt som binder kemiskt till underlaget och härdar vid omgivningstemperatur. En yta skyddad med 10 Micron Ceramic Coating kan rengöras gång på gång utan att produkten behöver appliceras på nytt.",
            ],
          },
          {
            title: "Egenskaper",
            body: [
              "• Återställer och förseglar blekt lack och gelcoat",
              "• Bildar en gasbarriär som skyddar mot sot och avgasutsläpp",
              "• Hög glans",
              "• Utmärkt vidhäftning mot de flesta underlag",
              "• Hög UV- och kemikalieresistens",
              "• Ekonomisk",
              "• Lätt att applicera",
              "• 1 års garanti",
              "• Tas vid behov enkelt bort med vår specialutvecklade borttagningsgel",
            ],
          },
          {
            title: "Användning",
            body: [
              "10 Micron Ceramic Coating lämpar sig särskilt väl för släta, icke-absorberande ytor som en- eller tvåkomponentslacker (polyuretan- eller epoxisystem), polyesterlacker, GRP-ytor samt ytor av aluminium och rostfritt stål.",
            ],
          },
        ],
      },
      {
        t: "acc",
        theme: "light",
        h: "APPLICERING",
        img: "~/737d5435-9cd2-4871-9b1d-658e14af0a1f/CeraShield+Delta+Marine+66m+Monaco.png",
        items: [
          {
            title: "Applicering",
            body: [
              "10 Micron Ceramic Coating levereras färdig att använda och appliceras med West System-roller och mikrofiberapplikatorer. Fartyget behöver inte tältas in och appliceringen kan göras både på land och vid kaj i en marina.",
            ],
          },
          {
            title: "Tekniska data",
            body: [
              "• Utseende: färglös, klar vätska",
              "• Densitet: cirka 0,97 g/cm³",
              "• Torrhalt: 60 % till 90 %",
            ],
          },
          {
            title: "Appliceringsanvisningar",
            body: [
              "Produkten ska endast appliceras av utbildade CeraShield-applikatörer. Testa på en liten yta eller lägg ett provskikt före applicering.",
            ],
          },
        ],
      },
      {
        t: "acc",
        theme: "white",
        h: "UNDERHÅLL",
        img: "~/4fb33ba1-5546-4df2-8734-8e92e721f831/Boat+Cleaner+-+Wash+down.jpg",
        items: [
          {
            title: "Underhåll",
            body: [
              "Ytor belagda med 10 Micron Ceramic Coating kan rengöras med vanligt båtschampo i pH-intervallet 3 till 12. Starka (mineral)syror och alkalier ska undvikas och är dessutom onödiga, eftersom neutrala rengöringsmedel räcker för att rengöra ytor belagda med 10 Micron Ceramic Coating.",
            ],
          },
          {
            title: "Borttagning",
            body: [
              "10 Micron Ceramic Coating tas enkelt bort med vår specialutvecklade borttagningsgel. Gelen påverkar inte lack eller gelcoat. Den bryter varsamt ned det keramiska hartset i klarlacken och lämnar den underliggande ytan redo att slipas som vanligt inför en omlackering. Processen är snabb och enkel.",
            ],
          },
        ],
        btn: OFFERT,
      },
    ],
  },

  "glass-coating-service": {
    title: "Glasbeläggning | Förbättra och skydda",
    description:
      "Glass Coat är en transparent, tunn och mycket tålig beläggning som ger bättre sikt, enklare rengöring och skydd mot saltmärken.",
    blocks: [
      { t: "text", theme: "dark", center: true, h: "GLASBELÄGGNING", hl: 2, body: ["## " + TAG] },
      {
        t: "acc",
        theme: "white",
        h: "INFORMATION",
        img: "~/6bb31b46-c4e4-495d-80cb-9434615abc64/1000035993.jpg",
        items: [
          {
            title: "Produktinformation",
            body: [
              "Glass Coat är transparent, tunn och mycket tålig, med en SiO2-matris. Tack vare de hydrofoba egenskaperna pärlar vattnet av från behandlade ytor, vilket förhindrar fläckar och oxidation.",
            ],
          },
          {
            title: "Egenskaper",
            body: [
              "• Bättre sikt",
              "• Enkel rengöring",
              "• Mindre underhåll",
              "• Kortare rengöringstider",
              "## Skydd mot:",
              "• Saltmärken",
              "• Kalkfläckar",
              "• UV och väderpåverkan",
              "• Surt regn",
              "• Fågelspillning",
              "• Diesel och föroreningar",
              "## Övrigt:",
              "• Hydrofoba egenskaper: vattnet rinner av behandlade ytor",
              "• Motståndskraftig mot allmän fläckbildning och oxidation",
              "• Glas och metall kan beläggas på plats",
            ],
          },
          {
            title: "Användning",
            body: [
              "Glass Coat passar alla utvändiga glasytor samt invändiga ytor, inklusive glas i badrum och duschar.",
            ],
          },
        ],
      },
      {
        t: "acc",
        theme: "light",
        h: "APPLICERING",
        img: "~/bbb88b1c-8132-43d2-8125-a4d49d562e22/M.Y.+Batello_windows_stbd+side.jpg",
        items: [
          {
            title: "Applicering och verktyg",
            body: [
              "Glaset förbereds med en specialcompound av ceriumoxid. När glaset är förberett appliceras Glass Coat-skyddet.",
              "## Rekommenderade härdningsförhållanden (tills ytan är vattenbeständig):",
              "• Omgivningstemperatur: 8 till 12 timmar",
              "• 80 °C: två timmar",
              "• 130 °C till 180 °C: en timme",
            ],
          },
          {
            title: "Tekniska data",
            body: [
              "• Utseende: färglös, transparent vätska",
              "• Bindemedelsbas: SiO2",
              "• Härdad tjocklek: cirka 0,5 µm nominellt",
              "• UV: stabil",
            ],
          },
          {
            title: "Appliceringsanvisningar",
            body: [
              "Den första appliceringen ska göras av en specialutbildad CeraShield-applikatör. Därefter kan besättningen utbildas i att applicera produkten själva.",
            ],
          },
        ],
      },
      {
        t: "img",
        theme: "white",
        narrow: true,
        src: "~/a6cb3ce1-393f-4bc2-94ec-ce99749b4a3d/Glass+Coating.19.png",
        alt: "Glasbeläggning på yachtfönster",
      },
      { t: "cta", theme: "light", h: "Vill du veta mer om glasbeläggning?", btn: OFFERT },
    ],
  },

  "metal-coatings-service": {
    title: "Metallbeläggning | Skydda och stärk metallens hållbarhet",
    description:
      "CeraShield Metal Coat skyddar alla typer av metall mot saltstänk och oxidation med ett permanent barriärskikt.",
    blocks: [
      { t: "text", theme: "dark", center: true, h: "METALLBELÄGGNING", hl: 2, body: ["## " + TAG] },
      {
        t: "acc",
        theme: "white",
        h: "INFORMATION",
        img: "~/0e742474-3eec-43af-8f78-a00cdc0dc9d4/Metal+Coat+May+2024+-+2+%281%29.jpg",
        items: [
          {
            title: "Beskrivning",
            body: [
              "CeraShield Metal Coat skyddar alla typer av metall mot saltstänk och oxidation. Metal Coat bildar ett permanent barriärskikt som binder kemiskt till underlaget.",
            ],
          },
          {
            title: "Egenskaper",
            body: [
              "• Hög glans",
              "• Enkel rengöring",
              "• Mindre underhåll",
              "## Skydd mot:",
              "• UV och väderpåverkan",
              "• Surt regn",
              "• Fågelspillning",
              "• Dieselfläckar",
              "• Gropfrätning",
            ],
          },
          { title: "Användning", body: ["Metal Coat passar alla typer av metall, inklusive krom."] },
        ],
      },
      {
        t: "acc",
        theme: "light",
        h: "APPLICERING",
        img: "~/e7ede096-0603-4fdd-9e6e-a68052fef4c1/Metal+Coat+Funnel+May+2024.png",
        items: [
          {
            title: "Tekniska data",
            body: [
              "• UV: stabil",
              "• Bindemedelsbas: organisk silan/SiO2",
              "• Härdad tjocklek: cirka 2 till 5 µm nominellt",
              "• Kompatibilitet: matta och blanka ytor (gör alltid ett test på en liten yta)",
              "• Hårdhet: 6 till 9H",
              "• Utseende: klar, färglös vätska",
              "• Lösningsmedelsbas: låg VOC-halt",
              "• Glansnivå: hög på blanka ytor",
              "• Flera lager: ja",
              "• Förpackningsstorlekar: 50 ml, 250 ml",
            ],
          },
          {
            title: "Appliceringsanvisningar",
            body: [
              "Produkten ska endast appliceras av utbildade CeraShield-applikatörer. Testa på en liten yta eller lägg ett provskikt före applicering.",
              "Applicering: torka på, torka av.",
            ],
          },
        ],
      },
      {
        t: "acc",
        theme: "white",
        h: "UNDERHÅLL",
        img: "~/3d13deb2-da64-41cc-9119-7a00160d6635/RoMa+2024+%285%29.jpg",
        items: [
          {
            title: "Rengöring",
            body: [
              "En yta skyddad med CeraShield Metal Coat kan rengöras gång på gång utan att beläggningen bryts ned.",
            ],
          },
        ],
        btn: OFFERT,
      },
    ],
  },

  "polymer-non-ceramic-coating": {
    title: "Polymerbeläggning (icke-keramisk) | Förbättra och skydda",
    description:
      "Polymer Non-Ceramic Coating återställer och förseglar blekt lack och gelcoat och skyddar mot sot, avgaser och UV.",
    blocks: [
      {
        t: "text",
        theme: "dark",
        center: true,
        h: "POLYMERBELÄGGNING (ICKE-KERAMISK)",
        hl: 2,
        body: ["## " + TAG],
      },
      {
        t: "acc",
        theme: "white",
        h: "INFORMATION",
        img: "~/c681c583-47d8-4589-9ccf-9fa7370802a1/M.Y.+Thumper+March+2024+b.jpg",
        items: [
          {
            title: "Beskrivning",
            body: [
              "Polymer Non-Ceramic Coating skyddar icke-absorberande ytor och bygger på patenterad teknik. Beläggningen bildar ett permanent barriärskikt som binder kemiskt till underlaget och härdar vid omgivningstemperatur. En yta skyddad med Polymer Non-Ceramic Coating kan rengöras gång på gång utan att produkten behöver appliceras på nytt.",
            ],
          },
          {
            title: "Egenskaper",
            body: [
              "• Återställer och förseglar blekt lack och gelcoat",
              "• Bildar en gasbarriär som skyddar mot sot och avgasutsläpp",
              "• Hög glans",
              "• Utmärkt vidhäftning mot de flesta underlag",
              "• Hög UV- och kemikalieresistens",
              "• Ekonomisk",
              "• Lätt att applicera",
              "• Tas enkelt bort vid behov",
            ],
          },
          {
            title: "Användning",
            body: [
              "Polymer Non-Ceramic Coating lämpar sig särskilt väl för släta, icke-absorberande ytor som en- eller tvåkomponentslacker (polyuretan- eller epoxisystem), polyesterlacker, GRP-ytor samt ytor av aluminium och rostfritt stål.",
            ],
          },
        ],
      },
      {
        t: "acc",
        theme: "light",
        h: "APPLICERING",
        img: "~/58191d52-7575-4ea8-b997-ac920fa7970c/IMG_7770.JPG",
        items: [
          {
            title: "Applicering och verktyg",
            body: [
              "Beroende på underlaget kan Polymer Non-Ceramic Coating appliceras med metoden torka på, torka av. Fartyget behöver inte tältas in och appliceringen kan göras både på land (på varvet) och vid kaj i en marina.",
            ],
          },
          {
            title: "Tekniska data",
            body: [
              "• Utseende: färglös, klar vätska",
              "• Densitet: cirka 0,93 g/cm³",
              "• Torrhalt: 20 % till 60 %",
            ],
          },
          {
            title: "Appliceringsanvisningar",
            body: [
              "Produkten ska endast appliceras av utbildade CeraShield-applikatörer. Testa på en liten yta eller lägg ett provskikt före applicering.",
            ],
          },
        ],
      },
      {
        t: "acc",
        theme: "white",
        h: "UNDERHÅLL",
        img: "~/e33f0523-f5f9-4675-95f5-6e4ea83bae30/Screenshot+2024-10-23+at+11.39.16.png",
        items: [
          {
            title: "Rengöring",
            body: [
              "Ytor belagda med Polymer Non-Ceramic Coating ska rengöras med rengöringsmedel i pH-intervallet 3 till 12. Starka (mineral)syror och alkalier ska undvikas och är dessutom onödiga, eftersom neutrala rengöringsmedel räcker för att rengöra ytor belagda med Polymer Non-Ceramic Coating.",
            ],
          },
          {
            title: "Borttagning",
            body: [
              "Beläggningen är utformad för att ge långvarigt skydd och samtidigt vara hanterbar att arbeta med. Den kan poleras bort på ett säkert sätt när det är dags för ny applicering eller ny ytbehandling. Det ger yachtägare och kaptener flexibilitet, samtidigt som den premiumfinish Cerashield är känt för bevaras.",
            ],
          },
        ],
        btn: OFFERT,
      },
    ],
  },

  "removal-service": {
    title: "Borttagning | Certifierad borttagning av keramiska beläggningar",
    description:
      "CS Removal Gel tar bort keramiska beläggningar effektivt inför omlackering, utan att påverka den underliggande lacken.",
    blocks: [
      {
        t: "text",
        theme: "dark",
        center: true,
        h: "BORTTAGNING",
        hl: 2,
        body: ["## Beprövad och certifierad borttagning av keramiska beläggningar inför omlackering."],
      },
      {
        t: "acc",
        theme: "white",
        h: "INFORMATION",
        img: "~/aa639593-c584-40ad-b01c-a628110232b5/IMG_3126.JPG",
        items: [
          {
            title: "Produktbeskrivning",
            body: [
              "Vår CS Removal Gel är en specialiserad kemisk gel som innehåller 5 % fluorvätesyra och är framtagen för effektiv borttagning av keramiska beläggningar. Gelen måste dock hanteras med försiktighet, eftersom kontakt med glas eller rostfritt stål kan orsaka bestående etsning som kräver att materialet byts ut.",
            ],
          },
          {
            title: "Egenskaper",
            body: [
              "• Vattenbaserad",
              "• Fri från VOC",
              "• Påverkar inte den lackerade ytan under",
              "• Eliminerar behovet av slipning",
              "• Ej brandfarlig",
              "• Underlättar reparationer av skadade paneler",
            ],
          },
          {
            title: "Skyddsåtgärder",
            body: [
              "**Skydd av glas:** Före applicering ska alla glasytor inspekteras för befintliga skador. Alla upptäckta skador markeras, numreras och fotograferas, och bilderna laddas upp i Pinpoint Works som dokumentation. Därefter skyddas glaset av vårt team.",
              "**Skydd av rostfritt stål:** På samma sätt som glaset ska alla ytor av rostfritt stål inspekteras, dokumenteras och skyddas.",
              "Att skydda fartyget är en noggrann process som kräver betydande arbetsinsats och tid. Att alla ytor av glas och rostfritt stål är tillräckligt skyddade är avgörande för att undvika skador under borttagningen.",
              "Genom att följa dessa strikta skyddsåtgärder säkerställer vi din superyachts säkerhet och skick under borttagningen av keramiken och den efterföljande omlackeringen.",
            ],
          },
        ],
      },
      {
        t: "acc",
        theme: "light",
        h: "APPLICERING",
        img: "~/68f54333-11d1-47dd-a704-b56ee79881e4/IMG_3166.JPG",
        items: [
          {
            title: "Applicering och verktyg",
            body: [
              "Följ riktlinjerna för personlig skyddsutrustning och se till att rätt skyddsutrustning alltid bärs. Se till att alla ytor som inte ska behandlas är helt täckta med vinylfolie. Det är särskilt viktigt för glas- och metallytor, eftersom gelen kan orsaka gropar i glaset och förändra metallytors utseende. För bästa resultat appliceras gelen generöst med pensel eller roller så att alla ytor som ska behandlas täcks. Låt gelen verka i 2 till 4 timmar och se till att den förblir våt på ytan.",
            ],
          },
          {
            title: "Tekniska data",
            body: [
              "• Utseende: grön/blå",
              "• Applicering: pensel eller roller",
              "• Artikelnummer: G4CCRG20",
              "• Konsistens: gel",
              "• Kompatibilitet: lackerade ytor och vinyl (gör alltid ett test på en liten yta)",
              "• Förpackningsstorlek: 5 kg",
            ],
          },
        ],
        btn: OFFERT,
      },
    ],
  },

  "application-on-old/new-paint": {
    title: "Applicering på gammal och ny lack | Långvarigt lackskydd",
    description:
      "Cerashields Duplex System ger ny lack ett hållbart offerskikt och skyddar topplacken mot förtida nedbrytning.",
    blocks: [
      {
        t: "hero",
        img: "~/45bc23c1-d0e4-4d3b-ad32-d827ca05b1dc/PHOTO-2019-03-19-14-25-30.jpg",
        title: "APPLICERING PÅ GAMMAL OCH NY LACK",
      },
      {
        t: "text",
        theme: "dark",
        h: "Cerashields Duplex System ger ny utvändig lack ett hållbart offerskikt och skyddar topplacken mot förtida nedbrytning.",
        hl: 4,
        body: [
          "Systemet används redan vid nybygge för att skydda ny lack, och för nylackerade ytor efter en refit. Det är billigt att applicera och används som en förebyggande och förhöjande åtgärd.",
          "Systemet skyddar nylackerade ytor så att glansen och utseendet består längre, och yachten ser lika bra ut som den dag hon lackerades. Det kan enkelt bättras på vid behov utan höga kringkostnader.",
        ],
        btn: OFFERT,
      },
    ],
  },
};
