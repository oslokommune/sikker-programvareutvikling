# Oppgaver (HUKI – samlet oversikt)

> Tabellen under hver fase viser hvem som er **Hovedansvarlig (H)**, **Utførende (U)**, **Konsulteres (K)** og **Informeres (I)** for de enkelte oppgavene.

---

## Planlegge

I planleggingsfasen identifiseres sikkerhetskrav, risiko vurderes, og kost-nyttevurderinger av sikkerhetstiltak gjennomføres. Dette sikrer at sikkerhet integreres fra start og at tiltakene er både effektive og kostnadsmessig forsvarlige. Systemeier vurderer risiko opp mot kostnader for å finne en balansert løsning. Resultatet er en plan som legger til rette for trygg utvikling og effektiv ressursbruk. Oppgavene nedenfor støtter dette målet.

| Oppgave                                                             | Systemeier | Teamlead | Techlead | Utvikler |
|---------------------------------------------------------------------|------------|----------|----------|----------|
| [Fastsette akseptabel risikonivå](mer-info/fastsette-akseptniva.md) | K          | **H**    | I        | I        |
| Gjennomføre innledende risikoanalyse                                | K          | **H**    | U        | U        |
| Akseptere restrisiko                                                | K          | **H**    |          |          |
| Planlegge og iverksette tiltak                                      |            | I        | **H**    | U        |
| Etablere rutiner for utviklingsfasene                               |            | **H**    | U        | U        |
| Etablere plan for kompetanseheving                                  |            | **H**    |          |          |
| Sikre finansiering for utviklingsfasene                             | **H**      | I        |          |          |
| Sikre tilstrekkelige ressurser                                      |            | **H**    | I        | I        |

---

## Programmere

I programmeringsfasen utvikles kildekode som følger beste sikkerhetspraksis og som avdekker og utbedrer sårbarheter så tidlig som mulig.
Alle i utviklingsteamet har et ansvar for i fellesskap å sikre at det som programmeres følger avtalte standarder for sikkerhet og holder seg oppdatert på trusler og sårbarheter. Dette krever at det settes av nok tid til dette arbeidet og at det ses på som en integrert og helt nødvendig del av utviklingsarbeidet. De andre rollene i teamet skal støtte og legge til rette for at programmererne kan gjennomføre sikker utvikling.

| Oppgave                             | Systemeier | Teamlead | Techlead | Utvikler |
|-------------------------------------|------------|----------|----------|----------|
| Kompetanse                          |            | **H**    | KU       | U        |
| Tredjepartsbiblioteker og rammeverk |            |          | **H**    | U        |
| Begrensede rettigheter              |            | **H**    | K        | I        |
| Kildekodekontroll                   |            |          | **H**    | U        |
| Manuell kodegjennomgang             |            |          | **H**    | U        |
| Enhetstester                        |            |          | **H**    | U        |


---

## Bygge programvare

I byggefasen omdannes kildekode til kjørbar og sikker programvare, der sårbarheter håndteres tidlig. Byggefasen automatiserer sikkerhetstesting og sårbarhetsskanning for å sikre at programvaren oppfyller alle sikkerhetskrav før videre testing og distribusjon. Gjennom kontinuerlig systemovervåkning av sikkerhetstester sørger byggefasen for en stabil og sikker applikasjon som er klar til neste steg.

| Oppgave                               | Systemeier | Teamlead | Techlead | Utvikler |
|---------------------------------------|------------|----------|----------|----------|
| Kompetanseheving i sikker utvikling   |            | **H**    | KU       | U        |
| Konfigurere sikkerhetsverktøy         |            |          | **H**    | U        |
| Kjøre automatiserte sikkerhetstester  |            |          | **H**    | U        |
| Loggføre automatiserte testresultater |            |          | **H**    | U        |
| Oppfølging av avvik                   |            | **H**    | KU       | U        |

---

## Teste programvare

I testfasen identifiseres og håndteres sikkerhetsrisikoer før programvaren rulles ut. Her brukes avanserte tester som sårbarhetsskanninger, kodeanalyse og funksjonelle tester for å validere sikkerhet, ytelse og funksjonalitet. Testing verifiserer også at sikkerhetstiltak som kryptering og tilgangskontroller fungerer som forventet. Dette sikrer at programvaren er stabil og trygg, slik at eventuelle problemer kan utbedres før publisering.

| Oppgave                        | Systemeier | Teamlead | Techlead | Utvikler |
|--------------------------------|------------|----------|----------|----------|
| Kompetanse                     |            | **H**    | KU       | U        |
| Sikkerhetstester               |            | K        | **H**    | U        |
| Ytterligere sikkerhetstester   | I          | **H**    | K        | U        |
| Dokumentasjon                  |            |          | **H**    | U        |
| Oppfølging                     |            | **H**    | U        | U        |

---

## Rulle ut programvare

I utrullingsfasen fremheves viktigheten av integrerte sikkerhetstiltak som signering for integritetsbekreftelse, autentisering for identitetskontroll og tilgangsbegrensning. Dette sikrer trygg overføring mellom utviklings-, test- og produksjonsmiljøer. Ved å kombinere grundig dokumentasjon, kontinuerlig overvåking og beredskap for hendelseshåndtering reduseres risikoen for feil og sikkerhetsproblemer.  

| Oppgave        | Systemeier | Teamlead | Techlead | Utvikler |
|----------------|------------|----------|----------|----------|
| Rutiner        |            |          | **H**    | U        |
| Automatisering |            | I        | **H**    | U        |
| Verifikasjon   |            |          | **H**    | U        |
| Dokumentasjon  |            | **H**    | U        | I        |

---

## Drift

I driftsfasen opprettholdes høy ytelse og sikkerhet mens systemene er i produksjon. Dette skaper et sikkert og stabilt miljø der applikasjonene alltid er tilgjengelige for sluttbrukere, og der trusler håndteres forebyggende. Ved å implementere automatiserte prosesser for overvåking, logging og oppdateringer identifiseres og håndteres potensielle trusler raskt og effektivt, uten forsinkelser som kan påvirke systemets stabilitet.   

| Oppgave                                             | Systemeier | Teamlead | Techlead | Utvikler |
|-----------------------------------------------------|------------|----------|----------|----------|
| Sikre tjenestekvalitet                              | K          | **H**    | U        | U        |
| Revidere og justere tilganger                       |            | **H**    | KU       | U        |
| Håndtere endringer i produksjonsmiljø               |            | I        | **H**    | U        |
| Automatiserte sikkerhetskopiering og gjenoppretting |            |          | **H**    | U        |
| Håndtere sikkerhetsoppdateringer                    |            |          | **H**    | U        |
| Sårbarhetsanalyse og validering av tiltak           |            | K        | **H**    | U        |

---

## Systemovervåkning og hendelseshåndtering

I systemovervåknings- og hendelseshåndteringsfasen sikres kontinuerlig beskyttelse, og uforutsette hendelser håndteres. Dette gjør det mulig å oppdage og håndtere sikkerhetstrusler og så raskt som mulig komme tilbake til en normal driftsituasjon. Kontinuerlig systemovervåkning vil hjelpe teamet med å finne avvik og sårbarheter tidlig. Fokus i denne fasen er forebyggende sikkerhet. Dette reduserer skade og gjør systemet mer robust.

| Oppgave      | Systemeier | Teamlead | Techlead | Utvikler |
|--------------|------------|----------|----------|----------|
| Kompetanse   |            | **H**    | KU       | U        |
| Planverk     | I          | **H**    | U        | I        |
| Verktøy      |            | I        | **H**    | U        |
| Eskalering   | K          | **H**    | I        |          |
| Informasjon  | **H**      | U        | I        |          |
| Logging      |            |          | **H**    | U        |
| Evaluering   | I          | **H**    | U        | I        |

---

## Avvikle programvare

I avviklingsfasen sikres det at programvaren fjernes fra drift på en sikker og kontrollert måte, der sensitiv informasjon håndteres forsvarlig og ressurser frigis trygt. I denne fasen er det viktig å gjennomføre sanering av data, deaktivere tilgang og dokumentere avvikling, for å redusere risiko for uautorisert tilgang eller dataeksponering etter at systemet er tatt ut av bruk.

| Oppgave                      | Systemeier | Teamlead | Techlead | Utvikler |
|------------------------------|------------|----------|----------|----------|
| Beslutning om avvikling      | K          | **H**    | I        | I        |
| Arkivering & dataoverføring  | K          | **H**    | U        | U        |
| Sletting & teknisk sanering  | I          | K        | **H**    | U        |
| Fjerning av tilganger        | I          | K        | **H**    | U        |


1. Akseptabelt risikonivå er fastsatt for løsningen, slik at beslutninger om sikkerhetstiltak kan forankres og prioriteres ut fra virksomhetens risikotoleranse.
