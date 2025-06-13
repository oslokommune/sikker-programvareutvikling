---
title: Sikker programvareutvikling i Oslo kommune
---

# Sikker programvareutvikling

Sikkerhet må være en integrert del av utvikling og drift for å beskytte brukere og data. 
Veilederen bygger på prinsippene for innebygd personvern (GDPR art. 25) og informasjonssikkerhet (GDPR art. 32), 
som begge vektlegger tidlig planlegging og implementering av sikkerhetstiltak.

Veilederen er strukturert etter faser i programvareutvikling og drift, men krever ikke en bestemt metodikk eller teknologi. 
Faseinndelingen bygger på DevOps og viser til hvilken kontekst man befinner seg i – som planlegging, programmering eller testing (se begrepsoversikt Vedlegg A).

Utvikling skjer ofte iterativt, og det er normalt å gå tilbake til tidligere faser. 
For eksempel kan bruk av sensitive data i testfasen kreve ny risikovurdering i planleggingsfasen for å sikre konfidensialitet, 
integritet og tilgjengelighet (GDPR art. 5.1.f). 

## Hva er sikker programvareutvikling? 

Sikker programvareutvikling betyr å bygge inn sikkerhet fra start. Løsninger må altså oppfylle både funksjonelle krav og samtidig beskytte data.
Det settes krav til dette av GDPR. Dette gjøres i artikkel 25 om innebygd personvern og artikkel 32 om tekniske og organisatoriske tiltakene for å hindre uautorisert tilgang og tap av data.
Sikkerhet må være en del av hele prosessen, fra planlegging til drift.
Dette reduserer risikoen for sårbarheter og vellykkede angrep.
Samtidig sikrer det robuste og pålitelige digitale tjenester som ivaretar brukernes tillit og oppfyller Oslo kommunes sikkerhetskrav. 

## Hvordan få til sikker programvareutvikling? 

For å oppnå sikker programvareutvikling i Oslo kommune, må sikkerhet være en integrert del av hele utviklingsprosessen. 
Alle i teamet, fra utviklere til ledere, bør ha grunnleggende sikkerhetskunnskap og følge beste praksis. 
Regelmessig sikkerhetsopplæring og faglig kompetanseutvikling er avgjørende for å holde seg oppdatert. 

Sikkerhet kan integreres i utviklingen uten at det går på bekostning av effektiviteten ved for eksempel ved å bruke relevante verktøy fra skyplattformer. 
Gode rutiner for risikostyring er viktig, inkludert riktig prioritering av ressurser til sikkerhetsverktøy og tydelige retningslinjer for å oppdage og håndtere trusler.

Samarbeid mellom beslutningstagere, utviklingsteam og IT-sikkerhetseksperter er avgjørende for å sikre at en oppfyller sikkerhetskravene. 
Videre gjør systemovervåkning og varsling i sanntid det mulig å identifisere og håndtere trusler. Dette bidrar til kontinuerlig forbedring av sikkerheten. 

## Hva er DevOps? 

DevOps er en tilnærming til programvareutvikling og IT-drift som fremmer samarbeid ved å slå sammen utvikling (Dev) og drift (Ops) i samme team. 
Målet er å forbedre hastighet, effektivitet og kvalitet på leveranser av programvare ved å bryte ned siloene mellom programvareutvikling og -drift.

![DevOps-figur](./assets/images/DevOpsfigur.png)

I en DevOps-kultur jobber ressurser med utviklings- og driftskompetanse tett sammen gjennom hele programvarelivssyklusen, 
fra planlegging og utvikling til testing, distribusjon, drift og vedlikehold.

«DevSecOps» er et begrep som ofte brukes om sikkerhet (Sec) som integrert del av programvareutvikling basert på DevOps-tilnærmingen. 
I denne temaveilederen har vi valgt å bare bruke «DevOps»-begrepet og at det også omfatter sikkerhet i alle faser. 

## Roller i programvareutvikling 

Nedenfor beskrives ulike roller i utviklingsprosjekter, med ansvar fordelt for økonomiske rammer, sikkerhet og risikohåndtering. Denne rollefordelingen legger et solid grunnlag for å ivareta sikkerhet i alle deler av utviklingsprosessen.

| Rolle                  | Ansvar                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
|------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| **🧑‍💼 Systemeier**   | Ansvarlig for beslutning av risiko, samt allokering av budsjett til sikkerhetstiltak og risikoreduserende tiltak. Sørger for at sikkerhetsinvesteringer er innenfor budsjett. I denne veilederen har vi valgt å avgrense systemeierbegrepet til kun å omfatte budsjett-, ressurs- og risikoeierskap. Det er også et bevisst valg å tydeliggjøre at denne rollen er ansvarlig for risiko, har budsjettansvar, gjør prioriteringer og sørger for at ressurser brukes på en fornuftig måte. |
| **👥 Teamleder**       | Koordinerer teamets arbeid, sørger for at prosesser følger sikkerhetsprinsipper og at risikohåndtering er integrert. Fjerner hindringer og sørger for kontinuerlig forbedring og kompetanseutvikling.                                                                                                                                                                                                                                                                                    |
| **💻 Techleder**       | Ansvarlig for teknisk arkitektur og kodekvalitet med fokus på sikkerhet. Utfører risikoanalyser, anbefaler tiltak og sørger for at sikkerhet er integrert i utviklingsprosessen og bygge-/utrullingsprosessen.                                                                                                                                                                                                                                                                           |
| **🧑‍💻 Utvikler**     | Implementerer sikker kode basert på beste praksis og utfører sikkerhetstesting. Rapporterer risikoer, oppdaterer tredjepartsavhengigheter og overvåker applikasjonens sikkerhet i produksjon.                                                                                                                                                                                                                                                                                            |
