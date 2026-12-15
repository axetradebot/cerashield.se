import type { Pages } from "./types";

const QUOTE: { label: string; href: string } = { label: "KONTAKTA OSS NU", href: "/contact" };

export const mainPages: Pages = {
  "": {
    title: "Cerashield | Keramiska beläggningar för superyachter",
    description:
      "Cerashield skyddar superyachter med keramiska beläggningar i premiumklass som ökar hållbarheten, minskar underhållet och presterar över hela världen.",
    blocks: [
      {
        t: "hero",
        img: "~/3efe9f0d-c09c-419d-a0ae-f78351d516c8/Screenshot+2024-03-05+at+10.39.54.png",
        title: "MARINA SKYDDSLÖSNINGAR",
        alt: "Superyacht speglad i stilla vatten",
        eyebrow: "Keramiska beläggningar för superyachter",
        lead: "Premiumskydd för lack, glas och rostfritt stål. Applicerat av branschens mest erfarna team, var i världen din yacht än ligger.",
        btns: [
          { label: "Begär offert", href: "/contact" },
          { label: "Våra tjänster", href: "/services" },
        ],
        stats: [
          { value: "150+", label: "superyachter" },
          { value: "10+", label: "års erfarenhet" },
          { value: "ISO", label: "9001 · 14001 · 45001" },
        ],
      },
      {
        t: "text",
        theme: "dark",
        center: true,
        h: "Upptäck Cerashield",
        hl: 2,
        body: [
          "På CeraShield levererar vi keramiska beläggningar i toppklass för superyachter och förbättrar deras prestanda, skydd och hållbarhet. Företaget har sitt säte i Palma de Mallorca och är specialiserat på applicering och borttagning av keramiska premiumbeläggningar för lack, glas och rostfritt stål.",
          "Med över ett decennium av erfarenhet är vårt team av skickliga applikatörer ledande i branschen inom kunskap och teknik för keramiska beläggningar. Vår ledning har djupa rötter i yachtlackeringsbranschen, vilket säkerställer en projektledning utöver det vanliga. Vi är stolta över den skräddarsydda service och det stöd vi ger våra kunder.",
          "Vårt huvudkontor ligger i Palma de Mallorca, men vi arbetar globalt och har representanter i alla större superyachtnav, redo att hjälpa dig var ditt fartyg än befinner sig.",
        ],
      },
      {
        t: "text",
        theme: "light",
        center: true,
        h: "Varken tid eller budget för omlackering? Ingen intältning krävs. Vi har lösningen.",
        hl: 4,
      },
      {
        t: "text",
        theme: "white",
        center: true,
        bgImg: "~/f65c3fa1-b881-4b7d-a785-5b4bae026cd3/Cerashield_arc_deep_bluetransparent.png",
        h: "Varför välja CeraShield?",
        hl: 3,
      },
      {
        t: "text",
        theme: "dark",
        body: [
          "CeraShield, med säte i Palma de Mallorca, är mycket erfarna applikatörer av denna avancerade teknik. Vi är helt mobila och kan genomföra projekt över hela världen. Vi har applicerat keramiska beläggningar på över 150 superyachter, och våra appliceringsteam, vår projektledning och vår företagsledning är fortsatt de mest erfarna inom området.",
          "• **Certifierad kvalitet:** De enda keramapplikatörerna med ett beprövat och certifierat borttagningssystem.",
          "• **Effektivt:** Ingen upptagning krävs.",
          "• **Hållbart:** Förlänger livslängden på din befintliga lack.",
          "• **Kostnadseffektivt:** Bara en tredjedel av kostnaden för en omlackering.",
          "• **Tidsbesparande:** Kortare stilleståndstid.",
          "• **Kvalitetssäkring:** De enda keramapplikatörerna som arbetar enligt ISO-standarder.",
          "• **Mångsidigt:** Kan appliceras på fartyg i vattnet eller på land.",
          "• **Bekvämt:** Varken ställning eller intältning krävs.",
          "• **Underhåll:** Hög glans och enkel rengöring.",
          "• **Skyddande:** Skyddar mot sot, avgasutsläpp och skadlig UV-strålning.",
        ],
      },
      {
        t: "cta",
        theme: "light",
        h: "Framtidens lackskydd",
        btn: { label: "Kontakta oss för offert", href: "mailto:sales@cerashield.net" },
      },
      {
        t: "quotes",
        theme: "dark",
        h: "Vad våra kunder säger",
        items: [
          {
            q: "Vi har arbetat med Claire och CeraShield-teamet de senaste åren. Gång på gång har de visat sig vara ett av de mest professionella och engagerade företag jag någonsin anlitat, och jag kan inte rekommendera dem nog.",
            by: "Adam Bateman, SY Unfurled (46m)",
          },
          {
            q: "Som återkommande kund visste jag hur väl systemet fungerar. Vi är glada över att vara tillbaka i drift efter att arbetet slutfördes på mindre än en månad. Det ger ägaren en god besparing om en omlackering kan skjutas upp ett eller två år.",
            by: "Kapten Gerard Bartle, M.Y. Philosophy (45m)",
          },
          {
            q: "Produkten är inte bara fantastisk, den är den bästa jag hittills stött på. Företaget är mycket lätt och professionellt att arbeta med. Teamet var vänligt, professionellt och levererade det de åtagit sig inom utsatt tid. Jag kan varmt rekommendera dem.",
            by: "Kapten, S.Y. Aquijo (86m)",
          },
          {
            q: "Claire och Cerashield-teamet i Palma har underhållit och skyddat Archelons lack (ursprungligen gelcoat) de senaste fem åren. Vi började med vattenlinjen och avgasområdena och blev så nöjda med resultatet att vi varje år förnyar och utökar ytorna, som nu även omfattar rigg, bom, rufftak och akterspegel. Vi ser kortare rengöringstider och mildare rengöringsmedel, och vi känner oss trygga med att lackens livslängd förbättras avsevärt.",
            by: "Kapten, S.Y. Archelon (38m)",
          },
          {
            q: "Jag har arbetat med CeraShield i över 11 år och har bara den allra bästa erfarenheten. Lacksystemet är 15 år gammalt och tack vare CeraShields fortsatta engagemang är hon fortfarande glänsande och intakt.",
            by: "Kapten, 62m MY",
          },
          {
            q: "Beläggningen har hållit riktigt bra och vi är mycket nöjda med den. Vi har rest mycket. Avgassot går lätt bort med bara tvål och vatten.",
            by: "Kapten, 100m MY",
          },
          {
            q: "Först och främst vill jag, å alla som arbetade med ert team, framföra ett uppriktigt tack. Genom hela projektet, från början till slut, var ert team konsekvent professionellt, levererade utmärkt service och var ett nöje att arbeta med. Särskilt Maria var enastående i den dagliga ledningen av teamet.",
            by: "Överstyrman, M.Y (95m)",
          },
          {
            q: "I början visste vi inte särskilt mycket om keramiska beläggningar, så vår största fråga var om det verkligen skulle lösa problemet med avgasfläckar. Efter en Atlantöverfart kan mängden sot bli extrem. Ibland ser det ut som om avgasröret har exploderat med tanke på alla rester på skrovet. Men efter en Atlantöverfart, 14 dagar utan att tvätta båten, kom vi tillbaka och sotet gick att torka av direkt. Hon såg normal ut igen på en gång, vilket var riktigt imponerande.",
            by: "Överstyrman Ben Lazell, M.Y Shemara (65m)",
          },
          {
            q: "Till sist vill jag nämna hur nöjda vi är med beslutet att keramikbehandla båten med Cerashield. Överlag håller beläggningen mycket bra och den har gett Batellos exteriör ett helt nytt utseende. Vi får ständigt komplimanger för lacken från andra yachter. När vi ligger i hamn är skillnaden mellan vår finish och andras tydlig och anmärkningsvärd med tanke på lackens ålder.",
            by: "Överstyrman, M.Y Batello (80m)",
          },
          {
            q: "Vi har varit kunder hos Cerashield i många år och tycker att deras service och produkt är överlägsna allt vi använt tidigare. Claire och hennes team är alltid beredda att göra det lilla extra, svarar snabbt och är mycket bra på att kommunicera. Vi lät belägga hela skrovet med deras 10 Micron 2023 och först nu, efter mer än tre år, börjar den visa tecken på slitage. Vi har också låtit belägga flera andra ytor med 10 och 7 Micron genom åren, med utmärkt resultat varje gång. Jag kan inte rekommendera Cerashield nog.",
            by: "Överstyrman Raynard van Zyl, M.Y Yalla (73m)",
          },
        ],
      },
      {
        t: "img",
        theme: "black",
        src: "~/1709618535308-AE8PGTFXR87UQ6NRTTLM/image-asset.jpeg",
        alt: "Cerashield i arbete på en superyacht",
      },
      {
        t: "text",
        theme: "white",
        center: true,
        h: "CERASHIELD ÄR STOLTA ÖVER ATT VARA BRANSCHENS ENDA CERTIFIERADE FÖRETAG INOM KERAMISKA BELÄGGNINGAR",
        hl: 4,
        body: [
          "Vi firar högsta nivå inom kvalitet, miljö och säkerhet.",
          "På Cerashield nöjer vi oss inte med att uppfylla standarder, vi sätter dem. Vårt engagemang har erkänts genom de respekterade certifieringarna ISO 9001, ISO 14001 och ISO 45001, ett bevis på vårt fokus på kvalitet, miljöansvar samt arbetsmiljö och säkerhet.",
        ],
        img: "~/b773e5c3-944f-4b2e-8dc4-2b5ef757eea2/Screenshot+2024-03-05+at+07.06.06.png",
        imgAlt: "SGS-certifieringsmärken för ISO 9001, ISO 14001 och ISO 45001",
        imgHref: "/iso",
      },
      {
        t: "logos",
        theme: "white",
        h: "PARTNER",
        items: [
          {
            name: "Cerashield Australia",
            img: "~/296d6a74-4789-4752-b9d1-f35687d7f8ca/Cerashield_shield_pos.jpg",
            href: "https://www.cerashield.com.au/",
          },
          {
            name: "Medasia",
            img: "~/e6b310a7-c6ae-43d7-862d-e39127a2b352/Screenshot+2026-02-18+123056.png",
            href: "https://www.medasia-group.com/",
          },
          {
            name: "Charlie Detailing",
            img: "~/a9ce5644-7fd9-4ecd-b755-775e977a0139/Image+%285%29.png",
            href: "https://www.charliedetailing.nl/en",
          },
          {
            name: "Nautafix",
            img: "~/405f637f-9a77-46cd-a8d5-3f8daf395077/Nautafix+-+black.png",
          },
        ],
      },
    ],
  },

  "the-cs-way": {
    title: "CS-metoden | Keramiska yachtbeläggningar i premiumklass",
    description:
      "Läs om CeraShields arbetssätt för keramiska yachtbeläggningar, våra kvalitetsstandarder och vårt engagemang för skydd och glansåterställning.",
    blocks: [
      {
        t: "hero",
        img: "~/ed5d3fab-5189-488d-a328-caa7c6f852db/20250204_140102.jpg",
        title: "CS-METODEN",
        alt: "Yachthamn med flera båtar vid kajen, stadsbebyggelse och palmer i bakgrunden",
      },
      {
        t: "acc",
        theme: "dark",
        items: [
          {
            title: "Förberedelser",
            body: [
              "Innan vi applicerar CS10 eller CS 7 Micron Ceramic Coating förbereder vi ytan noggrant för bästa möjliga resultat. Det innebär att vi avlägsnar alla föroreningar och rengör ytan grundligt. Vi mäter glansen både före och efter förberedelserna. Glans mäts i glansenheter (GU) på en skala från 0 till 100, där ny lack normalt uppnår omkring 85 GU. Våra interna standarder garanterar att även den mattaste lacken når en glansnivå över 85 GU, vilket ger en jämn finish av hög kvalitet.",
            ],
          },
          {
            title: "Testytor",
            body: [
              "Innan ett projekt påbörjas genomför vi noggranna tester på lacken för att säkerställa att våra produkter presterar felfritt. Med en kalibrerad Elcometer-glansmätare i 60 graders vinkel förbereder vi en testyta för att mäta ytans glansnivåer.",
              "Testerna hjälper oss att fastställa de polersteg och metoder som passar varje projekt, eftersom det bästa tillvägagångssättet varierar med lacktillverkare och skicket på yachtens lack eller gelcoat.",
              "Vi kan dessutom utföra tester ombord för att se hur CeraShields produkter klarar normal användning. Då kan besättningen utvärdera beläggningarnas skydd och livslängd innan vi går vidare med hela projektet.",
            ],
          },
          {
            title: "Applicering av keramiska beläggningar",
            body: [
              "Det finns i regel två typer av keramiska beläggningar som används på yachter: CS 7 Micron och CS 10 Micron (som appliceras med roller och pensel och måste tas bort före lackering).",
              "På CeraShield ser vi till att våra tekniker är grundligt utbildade i att applicera keramiska yachtbeläggningar med precision och professionalism. Processen omfattar flera nyckelsteg som garanterar högsta standard, och genom att följa dem säkerställer CeraShield en professionell applicering av hög kvalitet, så att din yacht får bästa möjliga omsorg och skydd.",
            ],
          },
          {
            title: "Glansmätningar före och efter",
            body: [
              "Glansenheter (GU) mäts på en skala från 0 till 100. 85 GU eller högre är acceptanskriteriet för ny lack. Våra tekniker arbetar efter den specifikationen för att uppnå en jämn finish i nivå med ny lack. När maximal glansåterställning har uppnåtts förseglar vi ytan med någon av våra beläggningar. Mätvärdena dokumenteras på yachtens GA-ritning, med glansvärden både före och efter polering.",
              "Som en del av CeraShields garanti återkommer vi till våra kunder så regelbundet som möjligt för att säkerställa att beläggningen presterar och att glansen förblir hög. Vi erbjuder glansmätningar ombord var 6:e till 12:e månad, så att vi har en komplett historik över fartygets glansnivåer och kan följa förändringarna.",
            ],
          },
          {
            title: "Kvalitet och ISO",
            body: [
              "**ISO 9001, 14001 och 45001.** CeraShield är stolta över att vara branschens enda certifierade företag inom keramiska beläggningar.",
              "På CeraShield nöjer vi oss inte med att uppfylla standarder, vi sätter dem. Vårt engagemang har erkänts genom de ansedda certifieringarna ISO 9001, ISO 14001 och ISO 45001, ett bevis på vår orubbliga hängivenhet för kvalitet, miljö samt arbetsmiljö och säkerhet.",
              "**ISO 9001, ledningssystem för kvalitet.** Varje steg i våra rutiner, från offert till eftermarknad, uppfyller standarderna för kvalitets- och kontrollstyrning och garanterar våra kunder högsta servicenivå. Alla steg rapporteras och är tillgängliga för våra kunder, så att de kan känna sig trygga med våra arbetsprocesser och vår garanti.",
              "**ISO 14001, miljöledningssystem.** På CeraShield har vi åtagit oss att skydda miljön genom att förebygga eller begränsa negativ miljöpåverkan, följa processer och rutiner för ansvarsfull återvinning och undvika kemisk förorening.",
              "**ISO 45001, ledningssystem för arbetsmiljö.** Vårt erfarna och mycket kompetenta team är kärnan i företaget. Vi utbildar teamet regelbundet i hälsa och säkerhet så att de arbetar tryggt och följer yachters och varvs regler och föreskrifter.",
            ],
          },
          {
            title: "ICOMIA-standarder",
            body: [
              "International Council of Marine Industry Associations, ICOMIA, är en ideell medlemsorganisation som samlar en rad nationella branschorganisationer inom marinindustrin i en global organisation och företräder dem internationellt, med en stark och enad röst i de frågor som utmanar branschen.",
              "ICOMIA har varit en aktiv förespråkare för den internationella marinindustrin sedan 1966 och arbetar med myndigheter, tillsynsorgan och närliggande organisationer för att underlätta och främja tillväxten i den globala fritidsbåtsindustrin, samtidigt som man bevakar policyer och riktlinjer som främjar, skyddar och utvecklar branschen.",
              "Med hänsyn till superyachtmarknadens föränderliga behov har ICOMIA tagit fram riktlinjen [Ceramic Coating Treatment: Yacht Industry Guideline](https://www.icomia.org/product/ceramic-coating-treatment-yacht-industry-guideline/). Claire Steel, CeraShields vd, ingick 2020 i den expertgrupp som diskuterade, debatterade och sedan skrev denna omfattande riktlinje. Den ger viktig information och vägledning kring användning av keramiska beläggningar och behandlingar på stora yachter och sätter en hög standard för kvalitet och prestanda i branschen. Läs mer på [www.icomia.org](http://www.icomia.org).",
            ],
          },
          {
            title: "Pinpoint Works",
            body: [
              "CeraShield använder systemet [Pinpoint Works](https://www.pinpointworks.com/) för att hantera flera fartyg och följa arbete och framsteg. Pinpoint Works förbättrar kommunikationen redan från start och gör det enkelt för oss att samarbeta med kapten och besättning och anpassa oss till pågående arbeten. Systemet ger vårt team och våra kunder överblick över framsteg och uppdateringar, och bygger gång på gång goda relationer med projektledare.",
            ],
          },
          {
            title: "Slutrapporter",
            body: [
              "Pinpoint Works gör det dessutom möjligt att ta fram utförliga slutrapporter som redovisar allt utfört arbete. Rapporterna innehåller detaljerade bilder och kommentarer och ger en tydlig visuell bild av projektets förlopp och resultat. Med Pinpoint Works säkerställs transparens och ansvarstagande, och det blir enkelt att granska och presentera de arbeten CeraShield har utfört. Det är särskilt viktigt när ett fartyg ska lackeras om, eftersom både kunden och lackerarna då kan identifiera vilka ytor på yachten som har belagts med keramik.",
            ],
          },
          {
            title: "Borttagning",
            body: [
              "Vår CS Removal Gel tar effektivt bort inte bara våra egna keramiska beläggningar utan även andra företags. Vi är det enda företaget i världen som har genomfört omfattande laboratorietester av borttagning av keramiska beläggningar. Vårt beprövade borttagningssystem säkerställer att keramiken avlägsnas helt, och vi kan testa och certifiera detta före omlackering.",
            ],
          },
          {
            title: "Optimiza Yacht",
            body: [
              "Efter grundlig marknadsundersökning och samråd med lackapplikatörer valde CeraShield [Optimiza](https://optimiza.es/), ett oberoende och välrenommerat laboratorium, för att undersöka borttagning av keramiska beläggningar och ta fram ett beprövat system för att certifiera vår borttagning.",
              "Efter vår borttagningsprocess testas lacken före omlackering. Då upptäcks problem innan de uppstår, och varje lackskikt kan prestera optimalt. Det förbättrar inte bara utseendet utan förebygger också kostsamma reparationer i framtiden.",
            ],
          },
          {
            title: "Samarbeten",
            body: [
              "Framgångsrika partnerskap och samarbeten bygger på varandras kärnstyrkor och gör att vi kan leverera enastående service till våra kunder. Vi har valts av välrenommerade varv eftersom de litar på att vi värnar deras rykte och utför våra tjänster enligt samma höga och professionella standard.",
              "CeraShield följer ISO. Det gynnar alla, eftersom vi arbetar tydligt och strukturerat från projektplanering ända till färdigställande, då arbetena godkänns och eftervårdsprodukter överlämnas till kunden.",
              "Kommunikation är nyckeln till ett smidigt samarbete med projektledare och kunder och gör att projekt kan styras i tid och enligt högsta standard. All information som rör arbetena, inklusive tidsplanering, förberedelser och planering, kommuniceras tillsammans med Pinpoint Works, vilket ger transparens för alla.",
            ],
          },
          {
            title: "FoU: hjärtat i CeraShields innovation",
            body: [
              "På Cerashield driver vår strävan efter högsta kvalitet oss att ständigt forska kring och utveckla både befintliga och nya produkter. Det säkerställer att våra projekt och vårt produktsortiment ligger i branschens framkant.",
              "Med över 18 års erfarenhet av keramiska beläggningar för yachter har vår vd Claire och vår verksamhetschef Tatiana en avgörande roll i vår FoU-process. Genom att ta tillvara värdefull återkoppling från våra tekniker och kunder kan vi förbättra vårt produktsortiment. Resultatet av detta rigorösa FoU-arbete blir snart synligt i och med lanseringen av ett spännande nytt produktsortiment nästa år.",
            ],
          },
        ],
      },
      {
        t: "img",
        theme: "white",
        narrow: true,
        src: "~/52d2df58-cef0-444f-b012-9eaaddc4d392/Uncoated+v+coated+info+graphic.png",
        alt: "Jämförelse mellan obehandlad och belagd lack: smuts och föroreningar kan sätta sig i lackens porer när den är obehandlad men kan inte angripa belagd lack",
      },
    ],
  },

  team: {
    title: "Teamet | Möt vårt expertteam",
    description:
      "Möt det erfarna CeraShield-teamet, specialiserat på keramiska premiumbeläggningar för superyachter med applicering, underhåll och global service.",
    blocks: [
      {
        t: "hero",
        img: "~/3150f161-90a3-47b4-a5c7-9e83584f8232/Screenshot+2024-03-05+at+07.54.42.png",
        title: "MÖT TEAMET",
      },
      {
        t: "text",
        theme: "white",
        body: [
          "CeraShield är ett växande företag som erbjuder förstklassig applicering och borttagning av keramiska premiumbeläggningar för lack, glas och rostfritt stål, med prestanda, skydd och hållbarhet för superyachters exteriör och interiör.",
          "Vårt erfarna team av applikatörer är pionjärer inom denna avancerade teknik, med över 10 års erfarenhet av att applicera keramiska beläggningar på superyachter. Vår företagsledning och projektledning har sina rötter i lackeringsbranschen. Vi är stolta över den skräddarsydda service och det stöd vi ger våra kunder.",
          "Våra kontor ligger i Palma de Mallorca, men vi är helt mobila, utför arbeten över hela världen och har representation i alla stora superyachtnav.",
        ],
        img: "~/a038e25a-1902-4b78-824e-bf5db24b178e/image00056.jpeg",
        imgAlt: "Teamet samlat framför en stor vit yacht i en marina",
      },
      {
        t: "team",
        theme: "light",
        h: "Möt Cerashield-teamet",
        items: [
          {
            name: "Claire Steel",
            role: "Grundare och vd",
            img: "~/93c5ae03-85e9-4616-9703-bbeda276f054/2.png",
            link: { label: "Ring Claire", href: "tel:+34620393033" },
          },
          {
            name: "Andie Grimm",
            role: "Driftchef",
            img: "~/f9943cff-e05f-4427-8528-fbea86e759f2/6.png",
            link: { label: "Mejla Andrea", href: "mailto:andrea@cerashield.net?subject=Website%20Enquiry" },
          },
          {
            name: "Charlotte Painter",
            role: "Försäljningschef, Europa",
            img: "~/7e5340e4-5e78-4bab-a257-1a297868270d/7.png",
            link: { label: "Mejla Charlotte", href: "mailto:charlotte@cerashield.net?subject=Website%20Enquiry" },
          },
          {
            name: "Sergio Huertas",
            role: "Projektkoordinator, säljstöd",
            img: "~/a65685eb-9d98-4ef7-a4be-3702c610d3ea/20260811_062128853_iOS.jpg",
            link: { label: "Mejla Sergio", href: "mailto:sergio@cerashield.net?subject=Website%20Enquiry" },
          },
          {
            name: "Julia Bentley",
            role: "Redovisningsekonom",
            img: "~/441cb433-215d-4817-bd09-1dee4b44e82b/Julia+Bentley.JPG",
            link: { label: "Mejla Julia", href: "mailto:julia@cerashield.net?subject=Website%20Enquiry" },
          },
          {
            name: "Josephine Kinnear",
            role: "Marknadsförare",
            img: "~/4f7eba65-e6cf-40f7-ba34-140ddd6a7897/Josephine.jpg",
            link: { label: "Mejla Jo", href: "mailto:josephine@cerashield.net" },
          },
          {
            name: "Hazel Richards",
            role: "Projektlogistik och administration",
            img: "~/a576c590-4d57-419b-af56-ffc67cce690e/Profile+image.png",
            link: { label: "Mejla Hazel", href: "mailto:hazel@cerashield.net" },
          },
          {
            name: "Sohayla Schtickzelle",
            role: "Kontorsassistent",
            img: "~/75e15381-0d48-41b4-80de-f159eade44a0/WhatsApp+Image+2026-10-27+at+12.27.49.jpeg",
            link: { label: "Mejla Sohayla", href: "mailto:sohayla@cerashield.net" },
          },
          {
            name: "Olga Cuadrado",
            role: "Marmordivisionen",
            img: "~/e6d9a464-2093-4c03-9a9f-81f0e1e4aa87/20260811_061947297_iOS.jpg",
            link: { label: "Mejla Olga", href: "mailto:olga@cerashield.net" },
          },
        ],
      },
      {
        t: "team",
        theme: "white",
        items: [
          {
            name: "James Kent",
            role: "Platschef Barcelona",
            img: "~/0075fec3-f520-4190-83c4-74d3d1618ba3/James+Kent.jpeg",
          },
          {
            name: "Ruben Mendoza",
            role: "Arbetsledare",
            img: "~/eb69022b-c3a2-4790-a550-cf9c707032cf/Jose+Ruben+Mendoza+Fernandez.JPG",
          },
          {
            name: "Enzo Parma Sebastian",
            role: "Arbetsledare",
            img: "~/084e1d25-b824-44c5-8a10-ae06585030c5/image00103.jpg",
          },
          {
            name: "Maria Lujan Isla",
            role: "Arbetsledare",
            img: "~/667aa2b0-96b5-440e-a87b-5afc7f6e384c/20231218135444_IMG_5521.JPG",
          },
        ],
      },
    ],
  },

  careers: {
    title: "Karriär | Bli en del av vårt team",
    description:
      "Upptäck karriärmöjligheter hos CeraShield. Vi värdesätter positivitet, integritet och passion. Hitta din roll och väx med oss.",
    blocks: [
      {
        t: "text",
        theme: "dark",
        center: true,
        h: "KARRIÄR HOS CERASHIELD",
        hl: 2,
        body: [
          "## BLI EN DEL AV TEAMET",
          "På Cerashield söker vi nyfikna, motiverade, påhittiga och proaktiva personer. Vi strävar efter att omge oss med genuin talang och skapa en företagskultur som hela teamet känner sig hemma i.",
        ],
        img: "~/7cbfb59c-c404-4151-96ef-3d6176e72f15/Photoshop+Team+Photo.png",
        imgAlt: "Teamet samlat vid en marina med båtar och stadssilhuett i bakgrunden",
      },
      {
        t: "text",
        theme: "white",
        h: "Vill du bli en del av vårt team?",
        hl: 3,
        body: [
          "## INNAN DU SÖKER FINNS DET NÅGOT DU BÖR VETA...",
          "Vi anställer inte bara kompetens, vi söker människor som delar våra värderingar. Värderingarna är grunden för vilka vi är, hur vi arbetar och hur vi växer tillsammans. De vägleder våra beslut, formar vår kultur och avgör hur vi bemöter kollegor, partner och kunder.",
          "Känner du igen dig i dem kan du vara precis rätt person.",
          "**Positivitet.** Vi tror att en positiv inställning driver utvecklingen framåt, motiverar andra och hjälper oss att vända utmaningar till möjligheter.",
          "**Passion.** Vår passion driver allt vi gör. Den ger en stark arbetsmoral och inspirerar oss att göra det lilla extra, hålla motivationen uppe och ständigt sträva efter att bli bättre. Vi tar oss an utmaningar med energi och engagemang och pressar oss alltid att leverera bästa möjliga resultat.",
          "**Integritet.** Integritet är grunden för vårt arbete. Det innebär att vara ärlig och ta ansvar för sina handlingar, visa verkligt engagemang för våra mål och vara pålitlig i alla lägen. Vi värdesätter äkthet i hur vi kommunicerar och arbetar, och bygger varaktig trovärdighet genom förtroende och öppenhet.",
          "**Kvalitet.** För oss är kvalitet ett förhållningssätt som driver oss mot högsta nivå, säkerställer hälsa och säkerhet, uppmuntrar ständigt lärande och inspirerar till briljans i allt vi gör. Det är så vi förtjänar förtroende, levererar värde och växer som team.",
        ],
        img: "~/4ea39403-88d4-4cd3-9459-475a3e374443/WhatsApp+Image+2025-12-10+at+11.04.04_71055808.jpg",
        imgAlt: "Tekniker med hjälm och säkerhetsutrustning arbetar från en lift på en yachts glasytor",
      },
      {
        t: "buttons",
        theme: "light",
        h: "BLI EN DEL AV VÅRA TEKNISKA ELLER ADMINISTRATIVA TEAM",
        items: [
          {
            label: "Lediga tjänster: Administrativ assistent",
            href: "https://es.indeed.com/viewjob?jk=553dc2faea88d9e7&from=shareddesktop_copy",
          },
          { label: "ANSÖK: skicka ditt CV", href: "mailto:admin@cerashield.net?subject=CV%20APPLICATION" },
        ],
      },
    ],
  },

  services: {
    title: "Tjänster | Expertbeläggningar för yachter",
    description:
      "Utforska CeraShields marina premiumbeläggningar och tjänster, utformade för stora yachter och hårt belastade varv.",
    blocks: [
      {
        t: "text",
        theme: "dark",
        center: true,
        h: "TJÄNSTER",
        hl: 2,
        body: [
          "Våra stora och erfarna team har arbetat med många projekt på yachter över 100 meter. Vi är vana vid att arbeta på stora och hårt belastade varv i hela Europa, USA och Australien samt på megayachtvarven i norra Europa.",
          "Arbetena kan enkelt utföras medan yachten ligger i vattnet, från flytande plattformar och torn, på land eller i torrdocka, utan att någon intältning krävs. Våra team är utbildade och erfarna i arbete från skylift och även i sele för svåråtkomliga ytor som överbyggnad och glas.",
        ],
      },
      {
        t: "cards",
        theme: "white",
        items: [
          {
            title: "Hybrid Graphene Pro Ceramic Coating",
            img: "~/4f49dd98-a815-4a16-b1eb-6edb14680651/Screenshot+2024-03-05+at+06.44.13.png",
            href: "/7-micron-ceramic-coating",
            cta: "Mer info",
          },
          {
            title: "CS10 Micron Ceramic Coating",
            img: "~/96199f9b-ce60-4ada-8832-8111009fc9c8/IMG-20250529-WA0006.jpg",
            href: "/10-micron-ceramic-coating",
            cta: "Mer info",
          },
          {
            title: "Glasbeläggning",
            img: "~/17f3ce34-1a42-472c-a785-602b01712b98/Bartello+May+2025.jpg",
            href: "/glass-coating-service",
            cta: "Mer info",
          },
          {
            title: "Metallbeläggning",
            img: "~/20e9a92e-d4bd-42fe-bfa5-1166798be679/IMG-20251112-WA0013.jpg",
            href: "/metal-coatings-service",
            cta: "Mer info",
          },
          {
            title: "Polymerbeläggning (icke-keramisk)",
            img: "~/58191d52-7575-4ea8-b997-ac920fa7970c/IMG_7770.JPG",
            href: "/polymer-non-ceramic-coating",
            cta: "Mer info",
          },
          {
            title: "Borttagning",
            img: "~/b5d11c4a-bd39-4b8c-8365-49c8c8da5a1b/IMG_3226.JPG",
            href: "/removal-service",
            cta: "Mer info",
          },
          {
            title: "Applicering på gammal och ny lack",
            img: "~/45bc23c1-d0e4-4d3b-ad32-d827ca05b1dc/PHOTO-2019-03-19-14-25-30.jpg",
            href: "/application-on-old/new-paint",
            cta: "Mer info",
          },
          {
            title: "Marmor- och stendivisionen",
            img: "~/fcae30ed-531f-4c34-987b-c64747250975/CERASH%7E2.PNG",
            href: "/marble-and-stone",
            cta: "Klicka här",
          },
        ],
      },
      { t: "cta", theme: "light", h: "Varken tid eller budget för omlackering?", btn: QUOTE },
    ],
  },

  "marble-and-stone": {
    title: "Marmor och sten",
    description:
      "Specialisttjänster för marmor och sten i yachtinteriörer: restaurering, reparation, ytbehandling och skydd.",
    blocks: [
      {
        t: "hero",
        img: "~/6bc6ad21-f97a-4cdd-9679-579330442b6f/ChatGPT+Image+Sep+4%2C+2026%2C+11_18_34+AM.png",
        title: "NY DIVISION",
        sub: "Utforska vår",
      },
      {
        t: "img",
        theme: "white",
        narrow: true,
        src: "~/3212320f-09a5-4734-82e2-2ffe347e3e60/marble+%26+stone.png",
        alt: "Cerashield Marble & Stone",
      },
      {
        t: "text",
        theme: "white",
        center: true,
        h: "Utforska våra specialisttjänster för marmor och sten, från restaurering och reparation till ytbehandling och skydd. Våra lösningar är utformade för yachtinteriörer och hjälper till att återställa den naturliga skönheten hos ytor som marmor, granit, kvarts och Corian.",
        hl: 4,
        btn: { label: "Skicka förfrågan", href: "/contact" },
      },
      {
        t: "img",
        theme: "white",
        src: "~/ad376c04-28ab-4f1a-8a92-20be843fab13/ChatGPT+Image+Sep+4%2C+2026%2C+11_43_40+AM.png",
        alt: "Marmoryta i yachtinteriör",
      },
      {
        t: "text",
        theme: "light",
        h: "Vad vi erbjuder",
        hl: 2,
        img: "~/9fd1df48-1f98-4516-ab85-a3252657b2a4/ChatGPT+Image+Aug+26%2C+2026%2C+01_38_12+PM.png",
        imgAlt: "Reparation av stenyta",
        body: [
          "Vi erbjuder en rad tjänster som möter varje kunds behov.",
          "Från mindre stenskott och repor till fullständig ytrestaurering och polering ligger vårt fokus på att återställa befintliga ytor till högsta möjliga standard, så att behovet av kostsamma utbyten minskar och störningarna ombord blir så små som möjligt.",
          "• Reparation av stenskott, sprickor och slagskador",
          "• Borttagning av repor och ytskador",
          "• Borttagning av fläckar och etsmärken",
          "• Färg- och mönstermatchade reparationer",
          "• Reparation av kanter och hörn",
          "• Ytrestaurering och ny ytbehandling",
          "• Diamantslipning och polering",
          "• Glansåterställning",
          "• Försegling och impregnering av sten",
          "• Ytskydd och löpande underhåll",
          "• Silikonreparationer",
        ],
      },
      {
        t: "text",
        theme: "white",
        center: true,
        h: "Vårt sortiment",
        hl: 2,
        body: [
          "Våra tekniker arbetar med ett brett urval av naturliga och konstruerade ytor, däribland marmor, granit, kvarts, Corian, terrazzo, kalksten och travertin. Vi arbetar efter filosofin Reparera, Restaurera, Skydda.",
        ],
      },
      {
        t: "tiles",
        theme: "white",
        items: [
          {
            label: "MARMOR",
            img: "~/bbe4c8e3-afd9-4e7e-923b-b3e4a83c5a7e/ChatGPT+Image+Sep+4%2C+2026%2C+12_47_46+PM+%281%29.png",
          },
          {
            label: "GRANIT",
            img: "~/65add2b0-8dda-457a-a9cf-69bd6bacb63e/ChatGPT+Image+Sep+10%2C+2026%2C+01_48_14+PM+%284%29.png",
          },
          {
            label: "KVARTS",
            img: "~/bf7a5c68-e782-44ae-8a6d-4320d52b4246/ChatGPT+Image+Sep+10%2C+2026%2C+01_48_14+PM+%281%29.png",
          },
          {
            label: "CORIAN",
            img: "~/9b37784b-e327-42b2-8253-b1f016f94415/ChatGPT+Image+Sep+4%2C+2026%2C+12_47_48+PM+%285%29.png",
          },
          {
            label: "TERRAZZO",
            img: "~/5329f8f9-021d-420c-bf86-3a1d38c9193d/ChatGPT+Image+Sep+10%2C+2026%2C+01_48_14+PM+%282%29.png",
          },
          {
            label: "KALKSTEN",
            img: "~/3ef85d7c-b476-4d65-829b-5353929800c5/ChatGPT+Image+Sep+4%2C+2026%2C+12_47_48+PM+%286%29.png",
          },
          {
            label: "TRAVERTIN",
            img: "~/666540f3-2241-4604-9592-68e028d658ee/ChatGPT+Image+Sep+4%2C+2026%2C+12_47_46+PM+%282%29.png",
          },
        ],
      },
      {
        t: "text",
        theme: "dark",
        center: true,
        h: "Där det är möjligt reparerar vi hellre än byter ut. Då bevaras originalytan samtidigt som kostnad, stilleståndstid och onödigt avfall minskar.",
        hl: 3,
      },
      {
        t: "cta",
        theme: "light",
        h: "Har du en yta som behöver åtgärdas?",
        btn: { label: "KOM IGÅNG", href: "mailto:olga@cerashield.net" },
      },
      {
        t: "quotes",
        theme: "white",
        items: [
          {
            q: "Kreativa, pålitliga och genuint passionerade för det de gör.",
            by: "Kapten på en 80m MY",
          },
        ],
      },
    ],
  },
};
