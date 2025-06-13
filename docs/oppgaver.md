---
title: Sikker programvareutvikling i Oslo kommune
---

# Oppgaver i sikker programvareutvikling

Dette kapitlet beskriver de ulike fasene i utviklings- og driftsprosessen, og hvilke oppgaver som bidrar til at informasjonssikkerhet er en integrert del av programvareutviklingen. 
Hver enkelt fase med de tilhørende oppgavene kan leses som frittstående kapitler.

> Tabellen under hver fase viser hvem som er **Hovedansvarlig (H)**, **Utførende (U)**, **Konsulteres (K)** og **Informeres (I)** for de enkelte oppgavene.

---

## Planlegge utviklingen

I planleggingsfasen identifiseres sikkerhetskrav, risiko vurderes, og kost-nyttevurderinger av sikkerhetstiltak gjennomføres. Dette sikrer at sikkerhet integreres fra start og at tiltakene er både effektive og kostnadsmessig forsvarlige. Systemeier vurderer risiko opp mot kostnader for å finne en balansert løsning. Resultatet er en plan som legger til rette for trygg utvikling og effektiv ressursbruk. Oppgavene nedenfor støtter dette målet.

<div class="raci_table"></div>

| Oppgave                                                                                                                                                                                                                                                         | Systemeier  | Teamlead |  Techlead  | Utvikler |
|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|:-----------:|:--------:|:----------:|:--------:|
| <details><summary>Fastsette akseptabel risikonivå</summary>Akseptabelt risikonivå er fastsatt for løsningen, slik at beslutninger om sikkerhetstiltak kan forankres og prioriteres ut fra virksomhetens risikotoleranse.</details>                              |      K      |  **H**   |     I      |    I     |
| <details><summary>Gjennomføre innledende risikoanalyse</summary>Gjennomføre en innledende risikoanalyse for å identifisere risikoer og nødvendige tiltak tidlig i prosjektet.</details>                                                                         |      K      |  **H**   |     U      |    U     |
| <details><summary>Akseptere restrisiko</summary> Akseptere restrisiko etter gjennomført risikoanalyse og evaluering av tiltak, slik at videre håndtering baseres på bevisste og informerte beslutninger.</details>                                              |      K      |  **H**   |            |          |
| <details><summary>Planlegge og iverksette tiltak</summary> Planlegge og iverksette tiltak identifisert gjennom risikoanalyse, slik at risikoen reduseres til akseptabelt nivå.</details>                                                                        |             |    I     |   **H**    |    U     |
| <details><summary>Etablere rutiner for utviklingsfasene</summary> Etablere rutiner for sikker utvikling i alle faser, slik at arbeidet gjennomføres strukturert og risiko reduseres.</details>                                                                  |             |  **H**   |     U      |    U     |
| <details><summary>Etablere plan for kompetanseheving</summary> Etablere og iverksette opplæringsplan innen sikker programvareutvikling, slik at teamet har nødvendig kompetanse for å ivareta sikkerhet gjennom samtlige faser i utviklingsprosessen.</details> |             |  **H**   |            |          |
| <details><summary>Sikre finansiering for utviklingsfasene</summary> Allokere økonomiske midler til sikkerhetstiltak og aktiviteter gjennom alle utviklingsfaser, slik at nødvendige tiltak kan gjennomføres uten økonomiske hindringer.</details>               |    **H**    |    I     |            |          |                                                                                                                                                                   
| <details><summary>Sikre tilstrekkelige ressurser</summary> Sikre tilstrekkelig bemanning og ressurser i alle faser av programvareutviklingen, slik at sikkerhetsarbeidet utføres effektivt og grundig.</details>                                                |             |  **H**   |     I      |    I     |                                                                                                                                           

---

## Programmere

I programmeringsfasen utvikles kildekode som følger beste sikkerhetspraksis og som avdekker og utbedrer sårbarheter så tidlig som mulig.
Alle i utviklingsteamet har et ansvar for i fellesskap å sikre at det som programmeres følger avtalte standarder for sikkerhet og holder seg oppdatert på trusler og sårbarheter. Dette krever at det settes av nok tid til dette arbeidet og at det ses på som en integrert og helt nødvendig del av utviklingsarbeidet. De andre rollene i teamet skal støtte og legge til rette for at programmererne kan gjennomføre sikker utvikling.

<div class="raci_table"></div>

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

<div class="raci_table"></div>

| Oppgave                                                                                                                                                                                                                                        | Systemeier | Teamlead | Techlead | Utvikler |
|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|------------|----------|----------|----------|
| <details><summary>Kompetanseheving i sikker utvikling</summary>Etablere kompetanse i å konfigurere automatiserte sikkerhetstester, sårbarhetsskanning og statisk kodeanalyse for å sikre korrekt bruk og tidlig håndtering av funn. </details> |            | **H**    | KU       | U        |
| <details><summary>Konfigurere sikkerhetsverktøy</summary>Sikkerhetsverktøy konfigureres for automatiserte sikkerhetstester, sårbarhetsskanning og statisk kodeanalyse, slik at sårbarheter avdekkes tidlig. </details>                         |            |          | **H**    | U        |
| <details><summary>Kjøre automatiserte sikkerhetstester</summary>Sikkerhetstester kjøres automatisk i bygg for å avdekke sårbarheter tidlig og sikre kontinuerlig verifisering av sikkerhetskrav. </details>                                    |            |          | **H**    | U        |
| <details><summary>Loggføre automatiserte testresultater</summary>Loggføre og tilgjengeliggjøre resultater fra automatiserte sikkerhetstester for videre analyse og oppfølging.</details>                                                       |            |          | **H**    | U        |
| <details><summary>Oppfølging av avvik</summary>Følge opp avvik funnet i analyser ved å iverksette nødvendige tiltak for å redusere risiko og forbedre sikkerheten.</details>                                                                   |            | **H**    | KU       | U        |

---

## Teste programvare

I testfasen identifiseres og håndteres sikkerhetsrisikoer før programvaren rulles ut. Her brukes avanserte tester som sårbarhetsskanninger, kodeanalyse og funksjonelle tester for å validere sikkerhet, ytelse og funksjonalitet. Testing verifiserer også at sikkerhetstiltak som kryptering og tilgangskontroller fungerer som forventet. Dette sikrer at programvaren er stabil og trygg, slik at eventuelle problemer kan utbedres før publisering.

<div class="raci_table"></div>

| Oppgave                                                                                                                                                                                                     | Systemeier | Teamlead | Techlead | Utvikler |
|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|------------|----------|----------|----------|
| <details><summary>Kompetanseheving i sikkerhetstesting</summary>Teamet foretar løpende opplæring i testverktøy og testmetoder for å sikre korrekt gjennomføring og tolkning av sikkerhetstester.</details>  |            | **H**    | KU       | U        |
| <details><summary>Kontinuerlig sikkerhetstesting</summary>Sikkerhetstesting gjøres som del av testprosessen, både for automatiserte og manuelle tester. </details>                                          |            | K        | **H**    | U        |
| <details><summary>Vurdere ytterligere sikkerhetstester</summary>Ytterlig sikkerhetstester vurderes, inkludert penetrasjonstesting.</details>                                                                | I          | **H**    | K        | U        |
| <details><summary>Dokumentasjon av testresultatene</summary>Resultatene fra sikkerhetstestene dokumenteres og gjennomgås.</details>                                                                         |            |          | **H**    | U        |
| <details><summary>Oppfølging av testresultatene</summary>Risikovurdering oppdateres basert på testresultatene og nye risikoreduserende tiltak vurderes.</details>                                           |            | **H**    | U        | U        |

---

## Rulle ut programvare

I utrullingsfasen fremheves viktigheten av integrerte sikkerhetstiltak som signering for integritetsbekreftelse, autentisering for identitetskontroll og tilgangsbegrensning. Dette sikrer trygg overføring mellom utviklings-, test- og produksjonsmiljøer. Ved å kombinere grundig dokumentasjon, kontinuerlig overvåking og beredskap for hendelseshåndtering reduseres risikoen for feil og sikkerhetsproblemer.  

<div class="raci_table"></div>

| Oppgave        | Systemeier | Teamlead | Techlead | Utvikler |
|----------------|------------|----------|----------|----------|
| Rutiner        |            |          | **H**    | U        |
| Automatisering |            | I        | **H**    | U        |
| Verifikasjon   |            |          | **H**    | U        |
| Dokumentasjon  |            | **H**    | U        | I        |

---

## Drift

I driftsfasen opprettholdes høy ytelse og sikkerhet mens systemene er i produksjon. Dette skaper et sikkert og stabilt miljø der applikasjonene alltid er tilgjengelige for sluttbrukere, og der trusler håndteres forebyggende. Ved å implementere automatiserte prosesser for overvåking, logging og oppdateringer identifiseres og håndteres potensielle trusler raskt og effektivt, uten forsinkelser som kan påvirke systemets stabilitet.   

<div class="raci_table"></div>

| Oppgave                                                                                                                                                                                                                         | Systemeier | Teamlead | Techlead | Utvikler |
|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|------------|----------|----------|----------|
| <details><summary>Sikre tjenestekvalitet</summary>Sikre at forventet tjenestetilgjengelighet og -ytelse er i tråd med avtaler og krav (SLA), slik at eventuelle avvik raskt kan oppdages og håndteres. </details>               | K          | **H**    | U        | U        |
| <details><summary>Revidere og justere tilganger</summary>Gjennomgå og justere bruker- og systemtilganger jevnlig, slik at tilgangsstyring alltid samsvarer med gjeldende retningslinjer. </details>                             |            | **H**    | KU       | U        |
| <details><summary>Håndtere endringer i produksjonsmiljø</summary>Gjennomføre, dokumentere og loggføre endringer systematisk, slik at endringshistorikk og sikker drift ivaretas. </details>                                     |            | I        | **H**    | U        |
| <details><summary>Automatiserte sikkerhetskopiering og gjenoppretting</summary>Automatisere sikkerhetskopiering, samt jevnlig teste og dokumentere gjenoppretting for å sikre tilgjengelighet og integritet av data. </details> |            |          | **H**    | U        |
| <details><summary>Håndtere sikkerhetsoppdateringer</summary>Identifisere, gjennomføre og kontrollere sikkerhetsoppdateringer i henhold til etablerte rutiner for å beskytte systemet mot sårbarheter. </details>                |            |          | **H**    | U        |
| <details><summary>Sårbarhetsanalyse og validering av tiltak</summary>Driftssystemet er jevnlig analysert for nye sårbarheter. Sikkerhetstiltakene er testet og validert for å sikre at de fungerer som forutsatt. </details>    |            | K        | **H**    | U        |

---

## Systemovervåkning og hendelseshåndtering

I systemovervåknings- og hendelseshåndteringsfasen sikres kontinuerlig beskyttelse, og uforutsette hendelser håndteres. Dette gjør det mulig å oppdage og håndtere sikkerhetstrusler og så raskt som mulig komme tilbake til en normal driftsituasjon. Kontinuerlig systemovervåkning vil hjelpe teamet med å finne avvik og sårbarheter tidlig. Fokus i denne fasen er forebyggende sikkerhet. Dette reduserer skade og gjør systemet mer robust.

<div class="raci_table"></div>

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

<div class="raci_table"></div>

| Oppgave                                                                                                                                                                                                                                     | Systemeier | Teamlead | Techlead | Utvikler |
|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|------------|----------|----------|----------|
| <details><summary>Foreta beslutning om avvikling </summary>Organisatoriske og tekniske avhengigheter og konsekvenser dokumenteres og vurderes. Avvikling risikovurderes, besluttes og planlegges. </details>                                | K          | **H**    | I        | I        |
| <details><summary>Arkivering og dataoverføring</summary>Data som skal bevares overføres eller arkiveres iht. regulatoriske krav og beslutninger. </details>                                                                                 | K          | **H**    | U        | U        |
| <details><summary>Sletting og teknisk sanering</summary>Teknisk sanering av database, programvare, servere, nettverksåpninger osv. utføres og sensitive data slettes. </details>                                                            | I          | K        | **H**    | U        |
| <details><summary>Håndtering og fjerning av tilganger</summary>Alle fysiske og digitale tilganger som var nødvendig for drift av programvaren, inkludert til eksterne API-er, servere, databaser, nøkler og sertifikater fjernes.</details> | I          | K        | **H**    | U        |
