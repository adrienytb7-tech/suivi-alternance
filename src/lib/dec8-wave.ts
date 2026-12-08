import { NetworkContact } from "@/types/application";
import { RawUpdateEntry } from "@/lib/november-updates";

export interface DateOverride {
  appliedDate: string;
  updatedAt: string;
  followUpDate?: string;
}

/**
 * Mises à jour des candidatures existantes d'après le Tableau de Bord consolidé (08/12/2026)
 */
export const DEC8_EXISTING_PATCHES: Record<string, Partial<RawUpdateEntry>> = {
  "Infranat": {
    "csvStatus": "Relancé",
    "lastContactFr": "25/09/2026",
    "followUpDateIso": "2026-09-25",
    "contactEmail": "hello@infranat.fr"
  },
  "Lycée de Rezé": {
    "contactEmail": "Jfripot@notre-dame-reze.fr",
    "link": "https://www.notredamerezenantes.fr"
  },
  "Odyssix": {
    "csvStatus": "Relancé",
    "lastContactFr": "25/09/2026",
    "followUpDateIso": "2026-09-25",
    "contactEmail": "contact@odyssix.fr"
  },
  "ALTYN": {
    "contactEmail": "contact@altyn-groupe.com"
  },
  "Anjou Fibre": {
    "contactEmail": "anjou-fibre@lumiere.fr"
  },
  "Axido": {
    "contactEmail": "info@axido.fr"
  },
  "Celios Technologies": {
    "contactEmail": "contact@celios.fr",
    "link": "https://www.nantes-emplois.com/emplois/85574066.html"
  },
  "IRT Jules Verne": {
    "contactEmail": "contact@irt-jules-verne.fr"
  },
  "ISTOM": {
    "contactEmail": "recrutement@istom.fr"
  },
  "MaDSI": {
    "contactEmail": "contact@madsi.fr",
    "link": "https://www.madsi.fr/contact/"
  },
  "Wemoov Infrastructure": {
    "contactEmail": "contact@wemoov.fr",
    "link": "https://www.wemoov.fr/wemoov-infrastructure/"
  },
  "Ancenis Réseau Informatique": {
    "csvStatus": "Relancé",
    "lastContactFr": "16/11/2026",
    "followUpDateIso": "2026-11-16",
    "contactEmail": "contact@ari-ancenis.fr",
    "link": "https://www.ari-ancenis.fr/"
  },
  "Cyllene": {
    "contactEmail": "contact@groupe-cyllene.com"
  },
  "InfoG": {
    "contactEmail": "info@infog.fr",
    "link": "https://infog.fr/"
  },
  "Infotel Conseil": {
    "contactEmail": "recrutement-nantes@infotel.com"
  },
  "Init2": {
    "contactEmail": "cyril.aubineau@init2.fr"
  },
  "Quietic": {
    "contactEmail": "contact@quietic.fr"
  },
  "VDCOM": {
    "csvStatus": "Relancé",
    "lastContactFr": "16/11/2026",
    "followUpDateIso": "2026-11-16",
    "contactEmail": "contact@vdcom.fr"
  },
  "DCS Easyware": {
    "csvStatus": "Relancé",
    "lastContactFr": "11/11/2026",
    "followUpDateIso": "2026-11-11"
  },
  "Groupe Eram (DSIO)": {
    "csvStatus": "Relancé",
    "lastContactFr": "04/11/2026",
    "followUpDateIso": "2026-11-04"
  },
  "Sopra Steria": {
    "csvStatus": "Relancé",
    "lastContactFr": "04/11/2026",
    "followUpDateIso": "2026-11-04"
  },
  "Manitou Group": {
    "csvStatus": "Relancé",
    "lastContactFr": "04/11/2026",
    "followUpDateIso": "2026-11-04"
  },
  "APIXIT": {
    "csvStatus": "Relancé",
    "lastContactFr": "26/10/2026",
    "followUpDateIso": "2026-10-26"
  },
  "Cheops Technology": {
    "csvStatus": "Relancé",
    "lastContactFr": "26/10/2026",
    "followUpDateIso": "2026-10-26"
  },
  "CHU d'Angers": {
    "csvStatus": "Relancé",
    "lastContactFr": "26/10/2026",
    "followUpDateIso": "2026-10-26"
  },
  "Département de Loire-Atlantique": {
    "csvStatus": "Relancé",
    "lastContactFr": "26/10/2026",
    "followUpDateIso": "2026-10-26"
  },
  "Constellation": {
    "csvStatus": "Relancé",
    "lastContactFr": "26/10/2026",
    "followUpDateIso": "2026-10-26"
  },
  "Provectio": {
    "csvStatus": "Relancé",
    "lastContactFr": "26/10/2026",
    "followUpDateIso": "2026-10-26"
  },
  "Tibco": {
    "csvStatus": "Relancé",
    "lastContactFr": "26/10/2026",
    "followUpDateIso": "2026-10-26"
  },
  "Helpline": {
    "contactEmail": "notification@job-everience.com",
    "link": "https://www.helpline.fr"
  },
  "DORANCO": {
    "link": "https://www.doranco.fr"
  },
  "Tenexa Group": {
    "link": "https://www.tenexa.com"
  },
  "EPSI Nantes": {
    "link": "https://www.epsi.fr"
  },
  "Audencia": {
    "link": "https://www.audencia.com"
  },
  "Nickel": {
    "link": "https://nickel.eu/fr/carrieres"
  },
  "SYD Digital Care": {
    "link": "https://www.syd.fr"
  },
  "Wavestone": {
    "link": "https://www.wavestone.com/fr/carrieres/"
  },
  "Crowe Becouze": {
    "contactEmail": "becouze@crowe-becouze.fr"
  },
  "Extia": {
    "contactEmail": "contact-ouest@extia.fr"
  },
  "Institut Agro Rennes-Angers (Agrocampus Ouest)": {
    "csvStatus": "Refus",
    "lastContactFr": "03/12/2026",
    "notes": "[Score : 8.5/10] | Grande école publique d'enseignement supérieur et de recherche disposant d'un campus majeur à Angers (2 rue André Le Nôtre, 49045 Angers — 1 800 étudiants, 495 personnels, 6 départements dont Statistique et informatique). Adresse DRH officielle littéralement sourcée sur institut-agro-rennes-angers.fr/ecole/recrutement-des-personnels : drh@agrocampus-ouest.fr. | Email vérifié : drh@agrocampus-ouest.fr (https://www.institut-agro-rennes-angers.fr/ecole/recrutement-des-personnels "
  },
  "Oniris (DSI La Chantrerie)": {
    "contactEmail": "recrutement.contractuel@oniris-nantes.fr"
  },
  "Atelog / Groupe Alpha-3i": {
    "contactEmail": "contact@atelog2i.fr"
  },
  "2iSR": {
    "link": "https://wifi.2isr.fr/nous-rejoindre/"
  },
  "ADN Consulting": {
    "contactEmail": "contact@adn-consulting.fr",
    "link": "https://www.nantes-emplois.com/emplois/84877790.html"
  },
  "Groupe Artemys": {
    "contactEmail": "contact@artemys.com"
  },
  "AVA6": {
    "contactEmail": "recrutement@ava6.fr"
  },
  "Baker Tilly": {
    "contactEmail": "rh.recrutement@bakertilly.fr"
  },
  "Citech": {
    "contactEmail": "nathan.meunier@citech.fr"
  },
  "Consept": {
    "contactEmail": "contact@consept.fr",
    "link": "https://www.nantes-emplois.com/emplois/84831002.html"
  },
  "Conserto": {
    "contactEmail": "contact@conserto.pro"
  },
  "Cour d'Appel d'Angers (SAR)": {
    "link": "https://choisirleservicepublic.gouv.fr/offre-emploi/2026-2448145/"
  },
  "Galadrim": {
    "contactEmail": "hello@galadrim.fr"
  },
  "Groupe Richou": {
    "contactEmail": "recrutement@richou.fr"
  },
  "Habyss": {
    "link": "https://www.habyss.fr/"
  },
  "Inforezo": {
    "link": "https://inforezo.fr/"
  },
  "INSA Rennes (DSI)": {
    "contactEmail": "hanane.ajaha-jaddi@insa-rennes.fr"
  },
  "ITEA": {
    "contactEmail": "equipe@itea.fr",
    "link": "https://www.nantes-emplois.com/emplois/84006198.html"
  },
  "NXO": {
    "contactEmail": "contact@nxo.eu"
  },
  "Podeliha": {
    "contactEmail": "contact@podeliha.com"
  },
  "Préfecture de Loire-Atlantique (SGCD44 / SSIC)": {
    "link": "https://www.nantes-emplois.com/emplois/85098085.html"
  },
  "Tribunal Judiciaire de Nantes": {
    "link": "https://choisirleservicepublic.gouv.fr/offre-emploi/technicienne-informatique---tj-nantes-reference-2026-2446831/"
  },
  "DISP Grand-Ouest (Ministère de la Justice)": {
    "link": "https://choisirleservicepublic.gouv.fr/offre-emploi/technicien-ne-de-l-unite-technique-reference-2026-2468120/"
  },
  "A5sys": {
    "contactEmail": "recrutement@a5sys.com"
  },
  "ACS Informatique": {
    "link": "https://www.acsinfo.fr/"
  },
  "Almeria Solutions Informatiques": {
    "link": "https://www.almeria.fr/"
  },
  "SDIS 44": {
    "contactEmail": "service-recrutement@sdis44.fr"
  },
  "UniMédia": {
    "contactEmail": "recrutement@unimedia.fr"
  },
  "Socomec": {
    "link": "https://www.socomec.fr/fr/carrieres"
  },
  "Evolis (DSI)": {
    "csvStatus": "Refus",
    "lastContactFr": "27/11/2026",
    "notes": "[Score : 9.5/10] DSI Evolis à Beaucouzé (Angers). Supervision d'infrastructures d'entreprise, réseaux, postes de travail et serveurs. Détecté le 08/11/2026. | [⚠️ Échec mail (554 5.4.14 / adresse introuvable) sur rh@evolis.com le 16/11/2026 -> passer par portail fr.evolis.com.] [Canal : Conversion CDI -> Alternance | Priorité : Haute] | Prochaine action : Mail SMTP en échec, candidater via le portail web. | [Classé en Refus le 27/11/2026 — mail non délivré / échec SMTP — ⛔ ne pas relancer]"
  },
  "Exakis Nelite": {
    "csvStatus": "Refus",
    "lastContactFr": "27/11/2026",
    "notes": "[Score : 9.5/10] Exakis Nelite Nantes (Euronantes). Spécialiste Cloud Microsoft, M365, Azure, Entra ID et sécurité. Détecté le 08/11/2026. | [⚠️ Échec mail (550 5.4.1 Access denied) sur recrutement@exakis-nelite.com le 16/11/2026 -> passer par portail exakis-nelite.com.] [Canal : Candidature spontanée | Priorité : Haute] | Prochaine action : Mail SMTP en échec, candidater via le portail web. | [Classé en Refus le 27/11/2026 — mail non délivré / échec SMTP — ⛔ ne pas relancer]"
  },
  "Semitan / Naolib (DSI)": {
    "csvStatus": "Refus",
    "lastContactFr": "27/11/2026",
    "notes": "[Score : 9.5/10] DSI Semitan Nantes (Réseau Naolib). Gestion du parc informatique, assistance de proximité, serveurs et télécoms. Détecté le 08/11/2026. | [⚠️ Échec mail (550 5.4.1 Access denied) sur recrutement@semitan.fr le 16/11/2026 -> passer par portail semitan.fr.] [Canal : Conversion CDI -> Alternance | Priorité : Haute] | Prochaine action : Mail SMTP en échec, candidater via le portail web. | [Classé en Refus le 27/11/2026 — mail non délivré / échec SMTP — ⛔ ne pas relancer]"
  },
  "Apside": {
    "csvStatus": "Refus",
    "lastContactFr": "27/11/2026",
    "notes": "[Score : 9.5/10] Apside Nantes (1 Rue Haute Casserie). Centre de compétences infrastructures, MCO serveurs hétérogènes et support. Détecté le 08/11/2026. | [⚠️ Échec mail (550 5.1.1 User Unknown) sur nantes@apside.com le 13/11/2026 -> passer par portail apside.com.] [Canal : Candidature spontanée | Priorité : Haute] | Prochaine action : Mail SMTP en échec, candidater via le portail web. | [Classé en Refus le 27/11/2026 — mail non délivré / échec SMTP — ⛔ ne pas relancer]"
  },
  "CDC Informatique (Caisse des Dépôts)": {
    "csvStatus": "Refus",
    "lastContactFr": "27/11/2026",
    "notes": "[Score : 9.5/10] Pôle informatique CDC Angers (Quatuor Eblé). Exploitation de serveurs sécurisés, support utilisateurs et maintien en condition opérationnelle. Détecté le 08/11/2026. | [⚠️ Échec mail (DNS/domaine cdc-informatique.fr introuvable) sur recrutement@cdc-informatique.fr le 13/11/2026 -> passer par cdcinformatique-career.talent-soft.com.] [Canal : Conversion CDI -> Alternance | Priorité : Haute] | Prochaine action : Mail SMTP en échec, candidater via le portail web. | [Classé en Refus "
  },
  "Euro-Information": {
    "csvStatus": "Refus",
    "lastContactFr": "27/11/2026",
    "notes": "[Score : 9.5/10] Hub technologique Euro-Information à Nantes. Administration d'infrastructures bancaires de haute disponibilité, serveurs, réseaux, support et cybersécurité. Détecté le 29/10/2026. | [⚠️ Échec mail (timeout SMTP permanent le 07/11 après envoi 04/11) sur recrutement@euro-information.fr -> passer par recrutement.euro-information.fr.] [Canal : Candidature spontanée | Priorité : Haute] | Prochaine action : Mail SMTP en échec, candidater via le portail web. | [Classé en Refus le 27/11"
  },
  "Ville d’Angers / Angers Loire Métropole – DSIN": {
    "csvStatus": "Refus",
    "lastContactFr": "27/11/2026",
    "notes": "La DSIN mutualisée Ville/Agglomération est une cible pertinente pour une alternance SI ; le site de recrutement documente des enjeux de support, données, RGPD et sécurité. Candidature spontanée à envoyer. Source web consultée le 24/08/2026. | [⚠️ Échec mail (550 5.4.316) sur recrutement@ville.angers.fr (envoi 04/11, échec définitif 05/11/2026) -> passer par recrutement.angers.fr.] [Priorité : Haute] | Prochaine action : Mail SMTP en échec, candidater via le portail web. | [Classé en Refus le 27/"
  },
  "Caisse d'Épargne Bretagne Pays de Loire (CEBPL)": {
    "csvStatus": "Refus",
    "lastContactFr": "27/11/2026",
    "notes": "[Score : 9.5/10] Siège administratif et pôle technique CEBPL à Orvault (Avenue de la Jeunesse / Route de Vannes) et Nantes. Gestion de l'infrastructure et support de centaines d'agences bancaires. Détecté le 29/10/2026. | [⚠️ Échec mail (adresse rejetée) -> Postuler via portail CEBPL.] | Rebond SMTP 550 #5.1.0 confirmé le 04/11/2026 sur recrutement.cebpl@cebpl.caisse-epargne.fr. [Canal : Candidature spontanée | Priorité : Haute] | Prochaine action : Mail SMTP en échec, candidater via le portail "
  },
  "Centre Hospitalier de Cholet (DSI)": {
    "csvStatus": "Refus",
    "lastContactFr": "27/11/2026",
    "notes": "[Score : 9.5/10] DSI du Centre Hospitalier de Cholet (1 Rue Marengo, 49300 Cholet). Maintien en condition opérationnelle du parc hospitalier, migration d'OS, support soignants et réseaux. Détecté le 29/10/2026. | [⚠️ Échec mail (Non remis 550 5.1.10) sur recrutement@ch-cholet.fr le 04/11/2026 -> passer par ch-cholet.fr.] [Canal : Conversion CDI -> Alternance | Priorité : Haute] | Prochaine action : Mail SMTP en échec, candidater via le portail web. | [Classé en Refus le 27/11/2026 — mail non dél"
  },
  "CGI": {
    "csvStatus": "Refus",
    "lastContactFr": "27/11/2026",
    "notes": "[Score : 9.5/10] Agence CGI de Nantes (Grand Ouest). Centres de services partagés, infogérance et support utilisateurs pour les grands comptes régionaux. Détecté le 29/10/2026. | [⚠️ Échec mail (recrutement.nantes@cgi.com inconnu) -> Postuler via portail CGI.] | Rebond SMTP 550 5.1.1 confirmé le 04/11/2026 sur recrutement.nantes@cgi.com. [Canal : Candidature spontanée | Priorité : Haute] | Prochaine action : Mail SMTP en échec, candidater via le portail web. | [Classé en Refus le 27/11/2026 — ma"
  },
  "Département de Maine-et-Loire": {
    "csvStatus": "Refus",
    "lastContactFr": "27/11/2026",
    "notes": "[Score : 9.0/10] DSIN gérant un parc départemental majeur à Angers (48 Bd Foch). Expérience idéale en gestion de parc, packaging/déploiement WAPT et assistance technique de proximité. Détecté le 25/10/2026. | [⚠️ Échec mail (550 5.4.1) sur drh.recrutement@maine-et-loire.fr (26/10) et recrutement@maine-et-loire.fr (04/11) -> passer par portail maine-et-loire.fr.] [Canal : Candidature spontanée | Priorité : Haute] | Prochaine action : Mail SMTP en échec, candidater via le portail web. | [Classé en"
  },
  "Groupe Bodet (DSI)": {
    "csvStatus": "Refus",
    "lastContactFr": "27/11/2026",
    "notes": "[Score : 9.5/10] DSI Groupe Bodet à Trémentines / Cholet. MCO parc informatique, support utilisateurs, serveurs Windows/Linux et réseaux d'entreprise. Détecté le 04/11/2026. | [⚠️ Échec mail (554 5.7.1 Relay access denied) -> Postuler via formulaire web bodet.com.] | Rebond SMTP 554 5.7.1 confirmé le 04/11/2026 sur recrutement@bodet.com. [Canal : Conversion CDI -> Alternance | Priorité : Haute] | Prochaine action : Mail SMTP en échec, candidater via le portail web. | [Classé en Refus le 27/11/20"
  },
  "Groupe Open": {
    "csvStatus": "Refus",
    "lastContactFr": "27/11/2026",
    "notes": "[Score : 9.5/10] Agence Open de Nantes (2 allée de la Bouscarle de Cetti). Centre de services infrastructures, exploitation systèmes Windows/Linux, réseaux et support. Détecté le 04/11/2026. | [⚠️ Échec mail (domaine open.global sans serveur mail) -> Postuler via site web.] | Rebond SMTP (erreur DNS/MX) confirmé le 04/11/2026 sur recrutement.ouest@open.global. [Canal : Candidature spontanée | Priorité : Haute] | Prochaine action : Mail SMTP en échec, candidater via le portail web. | [Classé en R"
  },
  "Thales – site de Cholet": {
    "csvStatus": "Refus",
    "lastContactFr": "27/11/2026",
    "notes": "Offres repérées à Cholet via MyDigitalSchool et Thales : IVVQ, scripting, administration Linux/Windows, systèmes de communication et environnement sécurisé. Vérifier l’éligibilité au Bachelor. Source web consultée le 24/08/2026. | [⚠️ Échec mail (adresse rejetée) -> Postuler via portail Thales.] | Rebond SMTP 550 #5.1.0 confirmé le 04/11/2026 sur recrutement.cholet@thalesgroup.com. [Priorité : Haute] | Prochaine action : Mail SMTP en échec, candidater via le portail web. | [Classé en Refus le 27"
  },
  "Groupe SII": {
    "csvStatus": "Refus",
    "lastContactFr": "27/11/2026",
    "notes": "Candidature envoyée par mail à ffaria@sii.fr le 26/10/2026. | [⚠️ Échec mail x2 (550 5.4.1) sur ffaria@sii.fr les 26/10 et 04/11/2026 — adresse en EXCLUSIONS -> passer par portail carrières SII.] [Canal : Candidature spontanée | Priorité : Moyenne] | Prochaine action : Mail SMTP en échec, candidater via le portail web. | [Classé en Refus le 27/11/2026 — mail non délivré / échec SMTP — ⛔ ne pas relancer]",
    "contactEmail": "ffaria@sii.fr"
  },
  "Econocom": {
    "csvStatus": "Refus",
    "lastContactFr": "27/11/2026",
    "notes": "[Score : 9.5/10] Établissement Econocom de Saint-Herblain (Le Cyrus, Chemin du Vigneau). Infogérance grands comptes, support utilisateurs et déploiement industriel de postes/serveurs. Détecté le 27/10/2026. | [⚠️ Échec mail (550 #5.1.0) sur recrutement.ouest@econocom.com le 27/10/2026 -> passer par carrieres.econocom.com.] [Canal : Conversion CDI -> Alternance | Priorité : Haute] | Prochaine action : Mail SMTP en échec, candidater via le portail web. | [Classé en Refus le 27/11/2026 — mail non d"
  },
  "Experis France": {
    "csvStatus": "Refus",
    "lastContactFr": "27/11/2026",
    "notes": "Des offres Administrateur Réseau et Administrateur Systèmes sont listées à Angers. Candidature spontanée à envoyer pour une alternance support N2/N3, systèmes ou réseaux. Source web consultée le 24/08/2026. | [⚠️ Échec mail (550 5.4.1) sur recrutement@experisfrance.fr le 27/10/2026 -> utiliser portail web/LinkedIn.] [Priorité : Haute] | Prochaine action : Mail SMTP en échec, candidater via le portail web. | [Classé en Refus le 27/11/2026 — mail non délivré / échec SMTP — ⛔ ne pas relancer]"
  },
  "Harmonie Mutuelle": {
    "csvStatus": "Refus",
    "lastContactFr": "27/11/2026",
    "notes": "[Score : 9.5/10] Grand campus nantais d'Harmonie Mutuelle / Groupe VYV (35 Bd de la Prairie au Duc, 44200 Nantes). Équipes Support / Bureau Numérique et gestion des environnements de travail. Détecté le 27/10/2026. | [⚠️ Échec mail (550 #5.1.0) sur recrutement@harmonie-mutuelle.fr le 27/10/2026 -> passer par recrutement.harmonie-mutuelle.fr.] [Canal : Conversion CDI -> Alternance | Priorité : Haute] | Prochaine action : Mail SMTP en échec, candidater via le portail web. | [Classé en Refus le 27/"
  },
  "Inetum": {
    "csvStatus": "Refus",
    "lastContactFr": "27/11/2026",
    "notes": "[Score : 9.5/10] Direction Régionale Grand Ouest d'Inetum à Saint-Herblain (1 Rue Victor Schoelcher). Projets d'infogérance, cloud hybride et administration systèmes et réseaux. Détecté le 27/10/2026. | [⚠️ Échec mail (554 5.4.14 boucle/domaine) sur recrutement.ouest@inetum.com le 27/10/2026 -> passer par inetum.com/fr.] [Canal : Candidature spontanée | Priorité : Haute] | Prochaine action : Mail SMTP en échec, candidater via le portail web. | [Classé en Refus le 27/11/2026 — mail non délivré / "
  },
  "Nantes Université (DSIN)": {
    "csvStatus": "Refus",
    "lastContactFr": "27/11/2026",
    "notes": "[Score : 9.5/10] DSIN de Nantes Université (1 Quai de Tourville). Administration d'infrastructures serveurs multi-sites, gestion de parc de milliers de postes et réseau métropolitain. Détecté le 27/10/2026. | [⚠️ Échec mail (550 5.1.1) sur recrutement@univ-nantes.fr le 27/10/2026 -> trouver contact DSIN ou portail univ-nantes.fr.] [Canal : Candidature spontanée | Priorité : Haute] | Prochaine action : Mail SMTP en échec, candidater via le portail web. | [Classé en Refus le 27/11/2026 — mail non "
  },
  "Niji": {
    "csvStatus": "Refus",
    "lastContactFr": "27/11/2026",
    "notes": "[Score : 9.5/10] Agence nantaise de Niji (Halles 1&2, 5 Allée Frida Kahlo, 44200 Nantes). Forte culture technique en infrastructures modernes, Cloud et cybersécurité. Détecté le 27/10/2026. | [⚠️ Échec mail (550 5.4.1) sur recrutement@niji.fr le 27/10/2026 -> passer par niji.fr.] [Canal : Candidature spontanée | Priorité : Haute] | Prochaine action : Mail SMTP en échec, candidater via le portail web. | [Classé en Refus le 27/11/2026 — mail non délivré / échec SMTP — ⛔ ne pas relancer]"
  },
  "Scania Production Angers": {
    "csvStatus": "Refus",
    "lastContactFr": "27/11/2026",
    "notes": "Offre trouvée : support attitude, réseau industriel et intérêt pour les systèmes informatiques ; entretien annoncé sur site à Angers. Source web consultée le 24/08/2026. | [⚠️ Échec mail (550 #5.1.1) sur recrutement.angers@scania.com le 27/10/2026 -> postuler via HelloWork/portail Scania.] [Priorité : Haute] | Prochaine action : Mail SMTP en échec, candidater via le portail web. | [Classé en Refus le 27/11/2026 — mail non délivré / échec SMTP — ⛔ ne pas relancer]"
  },
  "Axians": {
    "csvStatus": "Refus",
    "lastContactFr": "27/11/2026",
    "notes": "[Score : 9.5/10] Envoyé manuellement par mail le 26/10/2026 à recrutement.nantes@axians.com. | [⚠️ Échec mail (550 5.4.1) sur recrutement.nantes@axians.com le 26/10/2026 — présent dans EXCLUSIONS -> passer par axians.fr/fr/carrieres/.] [Canal : Offre | Priorité : Haute] | Prochaine action : Mail SMTP en échec, candidater via le portail web. | [Classé en Refus le 27/11/2026 — mail non délivré / échec SMTP — ⛔ ne pas relancer]",
    "contactEmail": "recrutement.nantes@axians.com"
  },
  "Blue (BT Blue)": {
    "csvStatus": "Refus",
    "lastContactFr": "27/11/2026",
    "notes": "[Score : 9.5/10] Opérateur cloud et cybersécurité avec datacenters certifiés ISO 27001/HDS à Saint-Herblain. Idéal pour valoriser l'exploitation d'infrastructures serveurs et le brassage de baie. Détecté le 25/10/2026. | [⚠️ Échec mail (550 5.4.1) sur recrutement@bt-blue.com le 26/10/2026 -> passer par bt-blue.com/rejoindre-blue/.] [Canal : Offre | Priorité : Haute] | Prochaine action : Mail SMTP en échec, candidater via le portail web. | [Classé en Refus le 27/11/2026 — mail non délivré / échec"
  },
  "CHU de Nantes": {
    "csvStatus": "Refus",
    "lastContactFr": "27/11/2026",
    "notes": "[Score : 9.5/10] DSN nantaise de premier plan en pleine modernisation SI (nouvel hôpital sur l'île de Nantes). Recherche active de profils apprentis en infra et réseaux. Détecté le 20/10/2026. | [⚠️ Échec mail (550 5.1.1) sur recrutement@chu-nantes.fr le 26/10/2026 -> passer par rejoignez-le-chu-de-nantes.fr.] [Canal : Candidature spontanée | Priorité : Haute] | Prochaine action : Mail SMTP en échec, candidater via le portail web. | [Classé en Refus le 27/11/2026 — mail non délivré / échec SMTP "
  },
  "Hardis Group": {
    "csvStatus": "Refus",
    "lastContactFr": "27/11/2026",
    "notes": "[Score : 9.0/10] Agence nantaise d'Hardis Group à Orvault (4 av des Thébaudières). Fortes compétences en exploitation systèmes et cloud. Profil recherché pour absorber le support et le MCO d'infrastructure. Détecté le 25/10/2026. | [⚠️ Échec mail (550 5.4.1) sur recrutement.ouest@hardis-group.com le 26/10/2026 -> passer par hardis-group.com/carrieres.] [Canal : Conversion CDI -> Alternance | Priorité : Haute] | Prochaine action : Mail SMTP en échec, candidater via le portail web. | [Classé en Re"
  },
  "Koesio": {
    "csvStatus": "Refus",
    "lastContactFr": "27/11/2026",
    "notes": "[Score : 9.0/10] Implantation forte à Nantes et Angers. Opportunités de conversion d'offres de techniciens support/réseaux en alternance 3 sem / 1 sem. Détecté le 20/10/2026. | [⚠️ Échec mail (550 5.4.1) sur recrutement.ouest@koesio.com le 26/10/2026 -> passer par carrieres.koesio.com.] [Canal : Conversion CDI -> Alternance | Priorité : Haute] | Prochaine action : Mail SMTP en échec, candidater via le portail web. | [Classé en Refus le 27/11/2026 — mail non délivré / échec SMTP — ⛔ ne pas relanc"
  },
  "Claranet": {
    "csvStatus": "Refus",
    "lastContactFr": "27/11/2026",
    "notes": "[Score : 9.5/10] Hébergeur et infogéreur cloud majeur à Saint-Herblain (Groupe Claranet). Besoin constant de techniciens support infra/cloud. Synergie forte avec Linux, virtualisation et cybersécurité. Détecté le 20/10/2026. | [⚠️ Échec mail (550 5.4.1) sur recrutement@claranet.fr le 26/10/2026 -> passer par portail Claranet/Oceanet.] [Canal : Conversion CDI -> Alternance | Priorité : Haute] | Prochaine action : Mail SMTP en échec, candidater via le portail web. | [Classé en Refus le 27/11/2026 "
  },
  "Octave": {
    "csvStatus": "Refus",
    "lastContactFr": "27/11/2026",
    "notes": "[Score : 8.5/10] Éditeur angevin en forte croissance (Beaucouzé). Équipe technique locale, besoin en administration systèmes internes et support technique avancé. Détecté le 20/10/2026. | [⚠️ Échec mail (erreur connexion 29/10) sur recrutement@octave.biz envoyé le 26/10/2026 -> passer par formulaire octave.biz/recrutement/.] [Canal : Candidature spontanée | Priorité : Haute] | Prochaine action : Mail SMTP en échec, candidater via le portail web. | [Classé en Refus le 27/11/2026 — mail non délivr"
  },
  "SPIE ICS": {
    "csvStatus": "Refus",
    "lastContactFr": "27/11/2026",
    "notes": "[Score : 9.5/10] Grande ESN d'infrastructures réseaux et sécurité avec forte empreinte à Saint-Herblain et Angers. Correspondance totale avec le socle réseau/sécurité et pfSense/Cisco. Détecté le 25/10/2026. | [⚠️ Échec mail (550 5.1.1) sur recrutement.ics@spie.com le 26/10/2026 -> passer par spie.com/fr/carrieres.] [Canal : Offre | Priorité : Haute] | Prochaine action : Mail SMTP en échec, candidater via le portail web. | [Classé en Refus le 27/11/2026 — mail non délivré / échec SMTP — ⛔ ne pas"
  },
  "Soclova": {
    "csvStatus": "Refus",
    "lastContactFr": "27/11/2026",
    "notes": "Offre trouvée (publiée le 21/04/2026) : systèmes, réseaux et support IT auprès du Responsable SI. Source web consultée le 24/08/2026. | [⚠️ Échec mail (550 5.1.1) sur client@soclova.fr le 16/10/2026 -> candidater via site soclova.fr.] [Priorité : Haute] | Prochaine action : Mail SMTP en échec, candidater via le portail web. | [Classé en Refus le 27/11/2026 — mail non délivré / échec SMTP — ⛔ ne pas relancer]"
  },
  "Université d'Angers (DDN)": {
    "csvStatus": "Refus",
    "lastContactFr": "04/11/2026",
    "notes": "[Score : 9.0/10] Direction du Développement du Numérique (DDN) de l'Université d'Angers (2 Bd Lavoisier). Parc informatique étendu, infrastructure réseau multi-sites et déploiement applicatif automatisé. Détecté le 26/10/2026. | Refus DRH de Corinne Houdayer le 04/11/2026 (« pas d'alternant à la DRH » ; suggère contact direct direction/service DDN, ex. pierre.saulue@univ-angers.fr). Doublon envoyé par erreur le 13/11/2026 depuis brouillon obsolète — ne plus relancer recrutement@univ-angers.fr. ["
  },
  "CHU de Rennes": {
    "contactEmail": "Stephanie.RENAULT2@chu-rennes.fr"
  },
  "Digitemis": {
    "contactEmail": "maude.jeanneau@digitemis.com"
  },
  "AP3R Consulting": {
    "csvStatus": "Refus",
    "lastContactFr": "11/09/2026",
    "notes": "Cabinet de cybersécurité opérant à Angers et dans le Grand Ouest : audits, prévention des cyberattaques et sensibilisation. Candidature spontanée à envoyer. Source web consultée le 24/08/2026. | Refus reçu le 11/09/2026 par mail de rdelaruelle@ap3rconsulting.fr (« Nous n'avons plus de poste disponible »). [Priorité : Haute]",
    "contactEmail": "rdelaruelle@ap3rconsulting.fr"
  },
  "Angers Loire Développement (Aldev)": {
    "contactEmail": "contact@angers-developpement.com"
  },
  "DEF Ouest": {
    "csvStatus": "Refus",
    "lastContactFr": "24/06/2026",
    "notes": "Candidature envoyée sur HelloWork le 27/04/2026 (Alternant Technicien Support Informatique H/F). | Refus reçu par mail le 24/06/2026 (« Le poste est fermé, nous avons le regret de ne pas donner suite » — ⛔ ne pas relancer). [Priorité : Moyenne]",
    "link": "https://www.def-online.com"
  },
  "Le Voyage à Nantes": {
    "csvStatus": "Refus",
    "lastContactFr": "12/06/2026",
    "notes": "Offre transmise par Sup de Vinci le 16/04/2026, candidature déposée sur le site le 21/04/2026. | Refus reçu par mail le 12/06/2026 de candidatures@levoyageanantes.fr (poste d'Assistant Administrateur systèmes et réseaux non retenu — ⛔ ne pas relancer). [Canal : Portail Web | Priorité : Moyenne]",
    "contactEmail": "candidatures@levoyageanantes.fr",
    "link": "https://www.levoyageanantes.fr"
  },
  "Geofit": {
    "csvStatus": "Refus",
    "lastContactFr": "10/06/2026",
    "notes": "Candidature envoyée via HelloWork le 13/04/2026 (Alternant technicien support informatique H/F). | Refus reçu par mail le 10/06/2026 via HelloWork (« Votre candidature n'est pas retenue » — ⛔ ne pas relancer). [Priorité : Moyenne]",
    "link": "https://geofit.fr"
  },
  "Angers EFS": {
    "csvStatus": "Refus",
    "lastContactFr": "29/05/2026",
    "notes": "Candidature envoyée le 24/04/2026 sur l'offre Réf. 23-2026-19971 (ALTERNANCE - ASSISTANT INFORMATIQUE F/H, transmise par Sup de Vinci). | Refus reçu par mail le 29/05/2026 (efs.recrutement-noreply@profils.org : dossier non retenu — ⛔ ne pas relancer). [Canal : Portail Web | Priorité : Haute]",
    "contactEmail": "efs.recrutement-noreply@profils.org",
    "link": "https://www.efs.sante.fr"
  },
  "Adapeila": {
    "contactEmail": "recrutement@adapeila.fr",
    "link": "https://www.adapeila.fr"
  },
  "Lucca": {
    "csvStatus": "Refus",
    "lastContactFr": "25/05/2026",
    "notes": "Offre transmise par Sup de Vinci le 12/05/2026. Candidature envoyée le 14/05/2026 (accusé reçu le 14/05). | Refus reçu par mail le 25/05/2026 (no-reply@ilucca.net : « nous ne pourrons pas y donner suite » — ⛔ ne pas relancer). [Canal : Portail Web | Priorité : Haute]",
    "contactEmail": "no-reply@ilucca.net",
    "link": "https://www.lucca.fr"
  },
  "Epsight": {
    "csvStatus": "Refus",
    "lastContactFr": "22/05/2026",
    "notes": "Candidature envoyée via HelloWork le 18/05/2026 (Alternant Administrateur Systèmes et Réseaux H/F). | Refus reçu par mail le 22/05/2026 via HelloWork (« votre candidature n'est pas retenue » — ⛔ ne pas relancer). [Priorité : Haute]",
    "link": "https://www.epsight.com"
  },
  "U Emploi / U Tech": {
    "link": "https://www.u-emploi.com"
  },
  "Arinfo": {
    "csvStatus": "Refus",
    "lastContactFr": "24/04/2026",
    "notes": "Candidature envoyée le 13/04/2026 via HelloWork / Teamtailor (Technicien informatique en alternance H/F). | Refus reçu par mail le 24/04/2026 de Maïwenn Pierre (pierre.maiwenn@arinfo.teamtailor-mail.com : candidature non retenue — ⛔ ne pas relancer). [Canal : HelloWork / Portail | Priorité : Moyenne]",
    "contactEmail": "pierre.maiwenn@arinfo.teamtailor-mail.com",
    "link": "https://www.arinfo.fr"
  },
  "AIS": {
    "contactEmail": "jmarhadour@groupeais.fr",
    "link": "https://www.groupeais.fr"
  },
  "GDCom Group": {
    "contactEmail": "erwan.hermouet@gmail.com",
    "link": "https://www.gdcom.fr"
  },
  "Synerlog": {
    "contactEmail": "contact@synerlog.fr"
  },
  "Alfa-Safety": {
    "contactEmail": "recrutement@alfa-safety.fr"
  },
  "iBoo TECHNOLOGIES": {
    "contactEmail": "contact@ibooservices.com",
    "link": "https://iboo-technologies.fr/"
  },
  "Astorya": {
    "contactEmail": "contact@astorya.fr",
    "link": "https://astorya.fr/contact/"
  },
  "Ville d'Avrillé": {
    "contactEmail": "drh@ville-avrille.fr"
  },
  "TA-INFO": {
    "contactEmail": "contact@ta-info.fr",
    "link": "https://www.ta-info.fr/"
  },
  "KESIA": {
    "contactEmail": "bonjour@kesia.fr",
    "link": "https://kesia.fr/"
  },
  "Global Connect": {
    "csvStatus": "Refus",
    "lastContactFr": "27/11/2026",
    "notes": "[Score : 9.5/10] | Opérateur et intégrateur télécom à Angers (+30% croissance/an, gammes Access/Connect/Network/Protect). Offre active CDI Technicien.ne réseau (Pays de la Loire) : routeurs, serveurs, LAN/WAN, support N2/N3, maintenance préventive. | Email vérifié : carriere@global-connect.fr (Littéralement publié sur l'offre Technicien.ne réseau (global-connect.fr/portfolio/cdi-technicien-ne-reseau-secteur-pays-de-la-loire/, MX smtp.google.com vérifié)) | Contact : 6 Place Docteur Bichon, 49100",
    "contactEmail": "carriere@global-connect.fr",
    "link": "https://www.global-connect.fr/portfolio/cdi-technicien-ne-reseau-secteur-pays-de-la-loire/"
  },
  "Premium SAS": {
    "link": "https://www.premium-sas.com/rejoignez-nous/"
  },
  "Commune de Beaupréau-en-Mauges / Mauges Communauté": {
    "csvStatus": "Refus",
    "lastContactFr": "26/11/2026",
    "notes": "[Score : 8.5/10] | Communauté d'agglomération du Maine-et-Loire située sur l'axe Angers–Cholet. La page Emplois officielle indique explicitement l'envoi des candidatures à M. le Président sur rh@maugescommunaute.fr. | Email vérifié : rh@maugescommunaute.fr (Littéralement publié sur maugescommunaute.fr/simpliquer-et-participer/offres-d-emplois/ (MX Microsoft 365 vérifié)) | Contact : Monsieur le Président de Mauges Communauté — 1 rue Robert Schuman, CS60111, 49602 Beaupréau-en-Mauges Cedex | Déte"
  },
  "Lùkla Atlantique": {
    "contactEmail": "contact.nantes@luklagroup.com",
    "link": "https://www.nantes-emplois.com/emplois/85780363.html"
  },
  "Micro Service": {
    "link": "https://www.micro-service.fr/contact/"
  },
  "Groupe SCIT": {
    "contactEmail": "recrutement@groupe-scit.fr"
  },
  "Groupe Créative": {
    "csvStatus": "Refus",
    "lastContactFr": "27/11/2026",
    "notes": "[Score : 8.9/10] | ESN de +300 consultants avec agence à Saint-Herblain (2 impasse Charles Trenet). Offre active 'Ingénieur DevOps H/F' publiée le 25/11/2026 à Saint-Herblain (saint-herblain-emplois.fr/emplois/85873499.html). Email recrutement@groupe-creative.fr publié en mailto sur groupe-creative.fr/contact/. | Email vérifié : recrutement@groupe-creative.fr (mailto:recrutement@groupe-creative.fr publié sur groupe-creative.fr/contact/ (MX Outlook vérifié)) | Contact : Agence Nantes — 2 impasse "
  },
  "IDEA Groupe": {
    "contactEmail": "contact@groupe-idea.com"
  },
  "Synetis": {
    "contactEmail": "contact@synetis.com"
  },
  "Icahn Technologie": {
    "link": "https://www.icahn-technologie.fr"
  },
  "Datamex": {
    "contactEmail": "contact@datamex.fr",
    "link": "https://www.datamex.fr/"
  },
  "Kelvya": {
    "link": "https://www.kelvya.com/"
  },
  "Externatic": {
    "contactEmail": "contact@externatic.fr"
  },
  "GS-IT": {
    "contactEmail": "contact@gs-it.eu",
    "link": "https://gs-it.eu/"
  },
  "Osmozium": {
    "contactEmail": "contact@groupe-osmozium.com",
    "link": "https://www.osmozium.com/"
  },
  "Mairie de Nort-sur-Erdre": {
    "contactEmail": "rh@nort-sur-erdre.fr"
  },
  "CH Châteaubriant–Nozay–Pouancé (CHCNP)": {
    "csvStatus": "Refus",
    "lastContactFr": "01/12/2026",
    "notes": "[Score : 8.5/10] | Centre hospitalier multi-sites (Châteaubriant, Nozay, Pouancé) | Mails envoyés le 01/12/2026 à 09h30 sur recrutement@ch-cnp.fr et à 15h03 sur suzanne.wantz@ch-cnp.fr | ⛔ Refus reçu le 01/12/2026 à 15h45 CET via Beetween (message@beetween-software.com, spams : « ne donnerons pas suite à votre candidature » — ne pas relancer)."
  },
  "Mairie de Segré-en-Anjou Bleu": {
    "csvStatus": "Relancé",
    "lastContactFr": "01/12/2026",
    "followUpDateIso": "2026-12-01",
    "contactEmail": "rh@segreenanjoubleu.fr"
  },
  "Ville de Rezé (DSI)": {
    "csvStatus": "Relancé",
    "lastContactFr": "01/12/2026",
    "followUpDateIso": "2026-12-01"
  },
  "Zumatec": {
    "contactEmail": "contact@zumatec.com"
  },
  "CC Loire Layon Aubance": {
    "contactEmail": "rh-recrutement@loirelayonaubance.fr"
  },
  "Ville de Saint-Sébastien-sur-Loire (DSI)": {
    "contactEmail": "ressourceshumaines@saintsebastien.fr"
  },
  "Référence DSI Grand Ouest": {
    "contactEmail": "grand-ouest@groupe-reference.com"
  },
  "Centre Hospitalier Erdre et Loire (Ancenis)": {
    "contactEmail": "contact@ch-erdreloire.fr"
  },
  "Mairie de Sucé-sur-Erdre": {
    "contactEmail": "recrutement@suce-sur-erdre.fr"
  },
  "Mairie de Sainte-Luce-sur-Loire": {
    "contactEmail": "rh@sainte-luce-loire.com"
  },
  "Hospi Grand Ouest / Clinique Jules Verne": {
    "contactEmail": "info@hospigrandouest.fr"
  },
  "Sfeir": {
    "contactEmail": "contact@sfeir.com"
  },
  "Telelogos": {
    "contactEmail": "recrutement@telelogos.com"
  },
  "Anjou Numérique": {
    "contactEmail": "contact@anjou-numerique.fr"
  },
  "Ville de Thouaré-sur-Loire": {
    "contactEmail": "rh@mairie-thouare.fr"
  },
  "Opitee": {
    "contactEmail": "contact@opitee.fr",
    "link": "https://opitee.fr/accueil/recrutement/"
  }
};

/**
 * Nouvelles candidatures issues du Tableau de Bord consolidé (collèges, lycées, organismes publics, mairies, IT)
 * avec dates lissées sur des jours de semaine (lundi–vendredi).
 */
export const DEC8_NEW_APPLICATIONS: RawUpdateEntry[] = [
  {
    "company": "Centrale Nantes — École Centrale de Nantes (DSI)",
    "city": "Nantes (44)",
    "sector": "Enseignement Supérieur & Recherche — DSI",
    "role": "Alternant Technicien Support, Systèmes et Réseaux (DSI)",
    "csvStatus": "Refus",
    "lastContactFr": "19/11/2026",
    "channel": "Email + Portail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.5/10] | Grande école d'ingénieurs publique à Nantes (1 rue de la Noë), disposant d'une Direction du Système d'Information dédiée et de laboratoires de recherche majeurs (LS2N, LHEEA). Page officielle de recrutement sourçant explicitement candidatures@ec-nantes.fr + portail jobs.ec-nantes.fr/o/candidature-spontanee. | Email vérifié : candidatures@ec-nantes.fr (https://www.ec-nantes.fr/version-francaise/offres-demploi-et-candidatures (Contact candidatures@ec-nantes.fr)) | Contact : Serv",
    "link": "https://www.ec-nantes.fr/version-francaise/offres-demploi-et-candidatures",
    "contactEmail": "candidatures@ec-nantes.fr",
    "initialAppliedIso": "2026-11-18"
  },
  {
    "company": "Clinique Saint-Joseph — Village Santé Angers Loire (DSI)",
    "city": "Trélazé / Angers (49)",
    "sector": "Santé / Établissement Hospitalier (SI Critique)",
    "role": "Technicien Support, Systèmes & Réseaux Hospitaliers (Alternance)",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "18/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.0/10] | Établissement de santé privé du Village Santé Angers Loire (51 rue de la Foucaudière, 49800 Trélazé, 02 41 47 71 71). Page recrutement officielle sollicitant explicitement les candidatures spontanées par mail vers rh@cliniquesaintjoseph.fr. | Email vérifié : rh@cliniquesaintjoseph.fr (https://www.cliniquesaintjoseph.fr/infos-contact/recrutement/ (adresse officielle rh@cliniquesaintjoseph.fr)) | Contact : Service Ressources Humaines – Clinique St-Joseph | 51 rue de la Foucaudiè",
    "link": "https://www.cliniquesaintjoseph.fr/infos-contact/recrutement/",
    "contactEmail": "rh@cliniquesaintjoseph.fr"
  },
  {
    "company": "ESAIP — École d'Ingénieurs (DSI)",
    "city": "Saint-Barthélemy-d'Anjou / Angers (49)",
    "sector": "Enseignement Supérieur Numérique & Cybersécurité / DSI Campus",
    "role": "Administrateur Systèmes, Réseaux & Support DSI Campus (Alternance)",
    "csvStatus": "Refus",
    "lastContactFr": "19/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.5/10] | Grande École d'ingénieurs en informatique, réseaux et cybersécurité située à Saint-Barthélemy-d'Anjou (18 rue du 8 mai 1945, 49124, ~1 000 étudiants sur le campus d'Angers, laboratoires spécialisés). Email recrutement vérifié littéralement sur https://www.esaip.org/lesaip-recrute/ : rh@esaip.org. | Email vérifié : rh@esaip.org (https://www.esaip.org/lesaip-recrute/ (mailto:rh@esaip.org officiel)) | Contact : Service RH ESAIP | 18 rue du 8 mai 1945, 49124 Saint-Barthélemy-d'Anj",
    "link": "https://www.esaip.org/lesaip-recrute/",
    "contactEmail": "rh@esaip.org",
    "initialAppliedIso": "2026-11-18"
  },
  {
    "company": "Metsys (Agence Grand Ouest)",
    "city": "Saint-Herblain / Nantes (44)",
    "sector": "ESN / Cybersécurité, SOC-MSP, Cloud Microsoft & Infrastructure",
    "role": "Alternant Systèmes, Réseaux, Cloud Microsoft & Cybersécurité",
    "csvStatus": "Refus",
    "lastContactFr": "30/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 9.0/10] | Agence Grand Ouest à Saint-Herblain (Immeuble METRONOMY n°3, 2 rue Jacques Brel, 44800 Saint-Herblain, +33 2 56 85 09 70). Expertises MSP/PSC/SOC, Cloud & Infrastructure Services, Modern Work et Network Security. Email agence régionale Grand Ouest vérifié sur la page d'accueil officielle : contact.go@metsys.fr. | Email vérifié : contact.go@metsys.fr (https://www.metsys.fr/ (rubrique contact agence Grand Ouest / Saint-Herblain)) | Contact : Agence Metsys Grand Ouest | Immeuble ",
    "link": "https://www.metsys.fr/",
    "contactEmail": "contact.go@metsys.fr",
    "initialAppliedIso": "2026-11-18"
  },
  {
    "company": "Blue Serve (Proges Plus - Agence Nantes)",
    "city": "Nantes (44)",
    "sector": "Infogérance PME, Réseaux & Cybersécurité (Labellisé ExpertCyber ANSSI)",
    "role": "Alternant Technicien Systèmes, Réseaux & Cybersécurité (Candidature spontanée)",
    "csvStatus": "Refus",
    "lastContactFr": "18/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.5/10] | Marque infogérance & cybersécurité du groupe Proges Plus à Nantes (Lille / Lyon / Nantes), labellisée ExpertCyber : serveurs, virtualisation, pare-feux, Wi-Fi sécurisé, switches, sauvegarde, PRA et campagnes anti-phishing. Nantes (4/4), Infogérance/ExpertCyber (3.5/4), spontanée (1/2) = 8.5/10. | Email vérifié : proges@proges.com (https://www.blue-serve.com/mentions-legales-confidentialite-et-cookies/) | Contact : Blue Serve / Groupe Proges Plus (Agence de Nantes) — Également ",
    "link": "https://www.blue-serve.com/prestataire-informatique-nantes-infogerance-cybersecurite/",
    "contactEmail": "proges@proges.com",
    "initialAppliedIso": "2026-11-16"
  },
  {
    "company": "Armor Group (Direction des Systèmes d'Information - DSI)",
    "city": "La Chevrolière / Nantes (Nantes Métropole Sud - 44)",
    "sector": "Industrie & Technologies de Haute Précision / DSI Groupe & Infrastructures",
    "role": "Alternance Administrateur Systèmes, Réseaux & Cybersécurité Industrielle",
    "csvStatus": "Relancé",
    "lastContactFr": "04/11/2026",
    "channel": "Portail Web",
    "priorityLabel": "Haute",
    "notes": "[Score : 9.5/10] Siège et pôle industriel Armor Group à La Chevrolière (Nantes Sud). MCO serveurs, segmentation réseau d'usine, cybersécurité et support. Détecté le 04/11/2026. | Mail envoyé et reçu le 04/11/2026. [Canal : Candidature spontanée | Priorité : Haute] | Prochaine action : Relancer (J+8 dépassé).",
    "link": "https://www.armor-group.com/",
    "followUpDateIso": "2026-11-04"
  },
  {
    "company": "Crédit Agricole Technologies et Services (CA-TS - Nantes)",
    "city": "Nantes / Carquefou (Parc d'Activités de la Fleuriaye - 44)",
    "sector": "Banque & Technologies / GIE Informatique & Production Groupe Crédit Agricole",
    "role": "Alternance Technicien Support & Administrateur Systèmes Bancaires",
    "csvStatus": "Relancé",
    "lastContactFr": "04/11/2026",
    "channel": "Portail Web",
    "priorityLabel": "Haute",
    "notes": "[Score : 9.5/10] Hub CA-TS à Carquefou / Nantes. Gestion de la production informatique bancaire, serveurs, réseaux, postes de travail et cybersécurité. Détecté le 04/11/2026. | Mail envoyé et reçu le 04/11/2026. [Canal : Candidature spontanée | Priorité : Haute] | Prochaine action : Relancer (J+8 dépassé).",
    "link": "https://creditagricoletechnologiesservices.com/",
    "followUpDateIso": "2026-11-04"
  },
  {
    "company": "Cabinet de recrutement Ancenis (Noah de Zorzi — HelloWork)",
    "city": "Ancenis-Saint-Géréon (44)",
    "sector": "ESN / Support Informatique & Service Desk",
    "role": "Alternant Technicien Service Desk N1",
    "csvStatus": "Relancé",
    "lastContactFr": "23/11/2026",
    "channel": "Email + Portail",
    "priorityLabel": "Haute",
    "notes": "Approche directe reçue le 03/08/2026 de Noah de Zorzi via HelloWork (« Opportunité à Ancenis - Technicien Service Desk N1 »). Réponse favorable envoyée par mail avec CV le 03/08/2026 à r-c-6a70adc2c0632a79d36f4929-7845a8ae@reply.hellowork.com. | Relance envoyée le 23/11/2026 à r-c-6a70adc2c0632a79d36f4929-7845a8ae@reply.hellowork.com (sans rebond constaté). [Canal : Email + HelloWork | Priorité : Haute]",
    "link": "https://www.hellowork.com",
    "contactEmail": "r-c-6a70adc2c0632a79d36f4929-7845a8ae@reply.hellowork.com",
    "initialAppliedIso": "2026-08-03",
    "followUpDateIso": "2026-11-23"
  },
  {
    "company": "Groupe Avril (DSI / Cybersécurité)",
    "city": "Rennes / Grand Ouest",
    "sector": "Industrie Agroalimentaire & Énergies (DSI)",
    "role": "Alternant Cybersécurité & Systèmes",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "13/07/2026",
    "channel": "Email + Portail",
    "priorityLabel": "Moyenne",
    "notes": "Candidature envoyée le 12/07/2026 sur le portail carrières du Groupe Avril pour le poste 'Alternance Cybersécurité' (confirmation reçue par mail de mycareerrecruiting@avril.com le 12/07/2026). | [⚠️ Boîte non traitée (no-reply ATS Cornerstone) sur mycareerrecruiting@avril.com -> suivi portail uniquement] [Canal : Portail Web | Priorité : Moyenne]",
    "link": "https://www.groupeavril.com/fr/nous-rejoindre",
    "contactEmail": "mycareerrecruiting@avril.com"
  },
  {
    "company": "Direction générale des étrangers en France (Ministère de l'Intérieur)",
    "city": "Nantes (44)",
    "sector": "Administration publique / Ministère de l'Intérieur (DSI)",
    "role": "Alternant Technicien / Administrateur Systèmes et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "24/09/2026",
    "channel": "HelloWork",
    "priorityLabel": "Moyenne",
    "notes": "Candidature initiée via HelloWork le 24/09/2026 vers le portail de recrutement du Ministère de l'Intérieur (Direction générale des étrangers en France - Nantes). [Canal : HelloWork / Portail | Priorité : Moyenne]",
    "link": "https://www.interieur.gouv.fr"
  },
  {
    "company": "BRGM (Bureau de Recherches Géologiques et Minières — DSI)",
    "city": "Nantes / Pays de la Loire",
    "sector": "Établissement public scientifique (DSI)",
    "role": "Alternant Technicien Support & Systèmes",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "13/04/2026",
    "channel": "HelloWork",
    "priorityLabel": "Moyenne",
    "notes": "Candidature initiée via HelloWork le 13/04/2026 vers le site carrières du BRGM. [Canal : HelloWork / Portail | Priorité : Moyenne]",
    "link": "https://www.brgm.fr/fr/carrieres"
  },
  {
    "company": "CESAME — Centre de Santé Mentale Angevin (DAFSI)",
    "city": "Sainte-Gemmes-sur-Loire / Angers (49)",
    "sector": "Santé Publique Hospitalière — DAFSI",
    "role": "Alternant Technicien Support, Systèmes et Réseaux Hospitaliers (DAFSI)",
    "csvStatus": "À contacter",
    "lastContactFr": "18/11/2026",
    "channel": "LinkedIn",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.0/10] | Établissement public de santé majeur aux portes d'Angers (27 route de Bouchemaine, 49130 Sainte-Gemmes-sur-Loire, DAFSI). Aucun e-mail RH public : candidature spontanée obligatoire via la plateforme officielle Mstaff (https://mstaff.co/register/establishment/95456/form). | Candidature via portail web / LinkedIn (aucun email direct vérifié) | Contact : Portail officiel Mstaff CESAME : https://mstaff.co/register/establishment/95456/form (Page recrutement : https://www.ch-cesame-",
    "link": "https://mstaff.co/register/establishment/95456/form"
  },
  {
    "company": "Enfinitec France (Groupe Acer)",
    "city": "Angers (49)",
    "sector": "Maintenance Électronique, IT et Centre de Services Techniques",
    "role": "Alternant Technicien Support Technique, Systèmes et Atelier IT (Angers)",
    "csvStatus": "À contacter",
    "lastContactFr": "18/11/2026",
    "channel": "LinkedIn",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.0/10] | Filiale du Groupe Acer implantée 299 Avenue du Général Patton à Angers (49000), centre de réparation multimarques et de maintenance électronique/IT en croissance. Offre publiée le 14/11/2026 sur angers-emplois.com (85506061 : Responsable Support et Développement H/F) témoignant de recrutements actifs sur le pôle support technique angevin. Aucun e-mail direct sourcé : candidature à déposer via le portail de l'offre (https://www.angers-emplois.com/emplois/85506061.html). | Candi",
    "link": "https://www.angers-emplois.com/emplois/85506061.html"
  },
  {
    "company": "RSM France (Bureau Nantes / Saint-Herblain)",
    "city": "Saint-Herblain / Nantes (44)",
    "sector": "Audit, Expertise Comptable & Conseil — DSI Interne",
    "role": "Technicien / Référent Support Informatique de Proximité (Alternance)",
    "csvStatus": "À contacter",
    "lastContactFr": "18/11/2026",
    "channel": "LinkedIn",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.5/10] | Offre CDI publiée le 16/11/2026 à Saint-Herblain / Nantes (Référent Support Informatique H/F : support N1/N2 proximité matériel/logiciel/réseau, installation/déploiement de postes, ticketing ITSM, rédaction de procédures et base de connaissances, déplacements ponctuels sur Laval). Aucun e-mail RH direct sourcé : postuler sur recrutement.rsmfrance.fr/fr/annonces (zéro risque 550). | Candidature via portail web / LinkedIn (aucun email direct vérifié) | Contact : Portail Carrière",
    "link": "https://recrutement.rsmfrance.fr/fr/annonces"
  },
  {
    "company": "SIRI 49 — Syndicat Intercommunal de Ressources Informatiques",
    "city": "Beaucouzé / Angers (49)",
    "sector": "Collectivité / Syndicat Intercommunal Informatique (DSI Mutualisée)",
    "role": "Alternant Administrateur Systèmes, Réseaux et Support Collectivités",
    "csvStatus": "Refus",
    "lastContactFr": "24/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 9.5/10] | Syndicat intercommunal (SIVU) basé à Beaucouzé (10 Avenue Paul-Prosper Guilhem, 49070 Beaucouzé, Tél. 02 61 68 08 00) mutualisant les SI, l'infrastructure hyperconvergée, la sécurisation des accès numériques, la téléphonie et le support des communes adhérentes (Avrillé, Beaucouzé, Écouflant, Longuenée-en-Anjou, Saint-Léger-de-Linières). Email officiel de candidature littéralement sourcé sur siri49.fr/le-siri-49/recrutement-0 : emploi@siri49.fr. | Email vérifié : emploi@siri49.",
    "link": "https://siri49.fr/le-siri-49/recrutement-0",
    "contactEmail": "emploi@siri49.fr",
    "initialAppliedIso": "2026-11-23"
  },
  {
    "company": "Clinique de l'Anjou (DSI)",
    "city": "Angers (49)",
    "sector": "Santé / Établissement Hospitalier Privé (720 collab.)",
    "role": "Alternant Technicien Support & Infrastructure SI Hospitaliers (DSI)",
    "csvStatus": "À contacter",
    "lastContactFr": "16/11/2026",
    "channel": "LinkedIn",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.5/10] | Établissement de santé majeur d'Angers (9 rue de l'Hirondelle, 720 collaborateurs), DSI dirigée par Florent Delaruelle. Dispose d'un formulaire officiel 'Candidature apprentissage / stage' sur clinique-anjou.fr. Angers 49 (4/4), DSI Support/Infra hospitalière (3.5/4), spontanée (1/2) = 8.5/10. | Candidature via portail web / LinkedIn (aucun email direct vérifié) | Contact : Clinique de l'Anjou — 9 rue de l'Hirondelle, 49000 Angers | DSI : M. Florent Delaruelle | Service RH : 0",
    "link": "https://www.clinique-anjou.fr/nous-rejoindre/nos-offres-demplois/candidature-apprentissage-stage/"
  },
  {
    "company": "Paprec Group (Direction Infrastructure & Support)",
    "city": "Saint-Herblain / Nantes (44)",
    "sector": "Industrie & Environnement / DSI Groupe (>120 collab. IT)",
    "role": "Technicien Système et Réseau de Proximité / Helpdesk (Conversion CDI -> Alternance)",
    "csvStatus": "À contacter",
    "lastContactFr": "16/11/2026",
    "channel": "Indeed",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.5/10] | Offre CDI publiée le 13/11/2026 à Saint-Herblain (85497012, vue aussi dans alerte Indeed du 14/11) + poste Technicien Helpdesk Saint-Herblain (GLPI, >120 collaborateurs IT) : support N1/N2, Windows, switchs Cisco/Juniper/Zyxel, mobilité iOS/Android, pilotage prestataires. Aucun e-mail RH public vérifié : candidature à déposer sur https://recrutement.paprec.com/ ou Saint-Herblain Emplois. | Candidature via portail web / LinkedIn (aucun email direct vérifié) | Contact : Portail ",
    "link": "https://www.saint-herblain-emplois.fr/emplois/85497012.html"
  },
  {
    "company": "Squad (Agence Nantes - Saint-Herblain)",
    "city": "Saint-Herblain / Nantes (44)",
    "sector": "Pure-player Cybersécurité Opérationnelle, Sécurité IT & Cloud",
    "role": "Alternant Cybersécurité Opérationnelle, Réseaux & Sécurité Cloud",
    "csvStatus": "À contacter",
    "lastContactFr": "16/11/2026",
    "channel": "LinkedIn",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.5/10] | Pure-player cybersécurité (Squad / Scassi, programme de formation Squad UP) implanté à Saint-Herblain (4 rue Edith Piaf, Bâtiment Euptouyou) : cybersécurité opérationnelle, sécurité IT & Cloud, OT/IoT, partenaires Fortinet, Palo Alto, BeyondTrust. Portail candidature spontanée dédié sur squadgroup.com. Nantes (4/4), Cyber/Cloud/Réseaux (3.5/4), spontanée (1/2) = 8.5/10. | Candidature via portail web / LinkedIn (aucun email direct vérifié) | Contact : Squad Nantes — Bâtiment Eu",
    "link": "https://www.squadgroup.com/fr/nous-rejoindre/candidature-spontanee/"
  },
  {
    "company": "Umake (Agence Grand Ouest / Nantes)",
    "city": "Nantes (44)",
    "sector": "Conseil en Ingénierie Numérique / Infrastructure IT & Réseaux",
    "role": "Administrateur Systèmes & Infrastructure (Conversion CDI -> Alternance)",
    "csvStatus": "À contacter",
    "lastContactFr": "16/11/2026",
    "channel": "LinkedIn",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.0/10] | Cabinet d'ingénierie IT implanté 17 Boulevard de Berlin, 44000 Nantes (Umake Grand Ouest). Offre ouverte 'Administrateur Systèmes & Infrastructure H/F' (83143894 : MCO d'infrastructures applicatives, serveurs, réseaux). Aucun e-mail public direct sur umake.fr : candidater via le formulaire dédié https://umake.fr/rejoins-nous/. | Candidature via portail web / LinkedIn (aucun email direct vérifié) | Contact : Umake Grand Ouest — 17 Boulevard de Berlin, 44000 Nantes | Candidature",
    "link": "https://www.nantes-emplois.com/emplois/83143894.html"
  },
  {
    "company": "GIE Entr'AS",
    "city": "Angers (49)",
    "sector": "GIE Informatique mutualisé (>400 utilisateurs)",
    "role": "Alternant Technicien Support Informatique N1/N2",
    "csvStatus": "À contacter",
    "lastContactFr": "13/11/2026",
    "channel": "LinkedIn",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.6/10] | Offre Technicien Support Informatique H/F en CDD 6 mois 'dès que possible' publiée le 28/10/2026 à Angers (Windows, Linux, analyse de logs, rédaction procédures support, ticketing pour 7 AGC). | Candidature via portail web / LinkedIn (aucun email direct vérifié) | Contact : GIE Entr'AS — Maison de l'agriculture, 14 avenue Jean Joxé, 49000 Angers | Détecté le 13/11/2026 [Canal : Conversion CDI -> Alternance | Priorité : Haute]",
    "link": "https://www.angers-emplois.com/emplois/84904058.html"
  },
  {
    "company": "Hexanet (Agence d'Angers)",
    "city": "Saint-Barthélemy-d'Anjou / Angers (49)",
    "sector": "Opérateur Cloud souverain, SOC 24/7, SD-WAN & Infogérance",
    "role": "Alternant Cybersécurité, Cloud & Réseaux (Candidature spontanée)",
    "csvStatus": "À contacter",
    "lastContactFr": "13/11/2026",
    "channel": "LinkedIn",
    "priorityLabel": "Haute",
    "notes": "[Score : 9.0/10] | Agence angevine au 11 Rue des Portières, 49124 Saint-Barthélemy-d'Anjou (+33 2 41 19 28 65), et agence à Rennes. Page https://www.hexanet.fr/jobs mentionne explicitement l'accueil d'alternant(e)s. Pas d'email public vérifié : candidature via formulaire en ligne. Angers (4/4), Cyber/SOC/Réseaux (4/4), spontanée (1/2) = 9.0/10. | Candidature via portail web / LinkedIn (aucun email direct vérifié) | Contact : Agence d'Angers : 11 Rue des Portières, 49124 Saint-Barthélemy-d'Anjou ",
    "link": "https://www.hexanet.fr/jobs"
  },
  {
    "company": "Itancia (DSI)",
    "city": "Beaupréau-en-Mauges / Cholet (49)",
    "sector": "Distribution Tech & Éco-recyclage / DSI Groupe",
    "role": "Alternant Administrateur Systèmes & Réseaux (Équipe Infra 11 pers.)",
    "csvStatus": "À contacter",
    "lastContactFr": "13/11/2026",
    "channel": "LinkedIn",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.8/10] | Siège opérationnel proche Cholet (490 collab.). Offre ouverte 'Administrateur systèmes et réseaux F/H' (équipe de 11 pers. : serveurs, switchs, baies, Active Directory, sécurité) + offre RSSI publiée le 09/11/2026. Candidature via formulaire page carrière. | Candidature via portail web / LinkedIn (aucun email direct vérifié) | Contact : Direction Infrastructure Systèmes & Réseaux (équipe 11 collab.) — Tél. standard 02 41 71 30 00, Beaupréau-en-Mauges (49) | Détecté le 13/11/20",
    "link": "https://itancia.com/jobs/administrateur-systemes-et-reseaux-f-h/"
  },
  {
    "company": "MERCALINE",
    "city": "Nantes (44)",
    "sector": "Édition logicielle / Centre de Services Helpdesk ITSM",
    "role": "Technicien Helpdesk N1/N2 (Conversion CDI -> Alternance)",
    "csvStatus": "À contacter",
    "lastContactFr": "13/11/2026",
    "channel": "HelloWork",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.0/10] | Offre CDI Technicien Helpdesk H/F à Nantes publiée le 10/11/2026 (équipe Centre de Services de 7 personnes, support N1/N2 logiciels ITSM et patrimoine technique). Pas d'email public vérifié (site 403 lors de la vérification) : postuler via HelloWork / Nantes Emplois. Nantes (4/4), Support Helpdesk N1/N2 (2.5/4), offre ouverte (1.5/2) = 8.0/10. | Candidature via portail web / LinkedIn (aucun email direct vérifié) | Contact : Candidature directe via la plateforme d'annonce Nante",
    "link": "https://www.nantes-emplois.com/emplois/85389465.html"
  },
  {
    "company": "Ministère de la Justice - DIRSG Grand-Ouest",
    "city": "Rennes (35)",
    "sector": "Fonction publique d'État / Département Informatique et Télécoms (DIT)",
    "role": "Administrateur Systèmes - DIT (Conversion Contractuel -> Alternance)",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "30/11/2026",
    "channel": "Email + Portail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.5/10] | Offre Administrateur systèmes Réf. 2026-2438309 sur Choisir le service public (20 rue du Puits Mauger, Rennes — Date limite de candidature : 20/11/2026, ouvert aux contractuels). Contacts vérifiés : Mathieu Rouvillain & Jean-Louis Fraud. Rennes (2/4), Admin Systèmes pur (4/4), offre ouverte (1.5/2) = 7.5/10. | Email vérifié : mathieu.rouvillain@justice.gouv.fr (https://choisirleservicepublic.gouv.fr/offre-emploi/administrateur-systemes-reference-2026-2438309/) | Contact : M. M",
    "link": "https://choisirleservicepublic.gouv.fr/offre-emploi/administrateur-systemes-reference-2026-2438309/",
    "contactEmail": "mathieu.rouvillain@justice.gouv.fr"
  },
  {
    "company": "IT Gouvernance",
    "city": "Cholet (49)",
    "sector": "Infogérance, Services Managés (MSP) & Cybersécurité",
    "role": "Intégrateur Services Managés / Administrateur Systèmes & Réseaux (Conversion CDI -> Alternance)",
    "csvStatus": "Refus",
    "lastContactFr": "10/11/2026",
    "channel": "Email + Portail",
    "priorityLabel": "Haute",
    "notes": "[Score : 9.0/10] | Offre ouverte 'Intégrateur Solutions Services Managés / Administrateur Systèmes & Réseaux H/F' à Cholet (La Filature Numérique, 24 Bd Pierre Lecoq). Outillage MSP & Cyber : GLPI, Sophos, Bitwarden, Avast, exploitation et sécurisation SI PME/grands comptes. Cholet 49 (3.5/4), Sys/Réseaux/MSP/Cyber (4/4), offre ouverte (1.5/2) = 9.0/10. | Email vérifié : contact@it-gouvernance.com (https://www.it-gouvernance.fr/mentions-legales/) | Contact : IT Gouvernance — La Filature Numériqu",
    "link": "https://www.it-gouvernance.fr/recrutement/integrateur-solutions-services-manages-administrateur-systemes-reseaux-h-f/",
    "contactEmail": "contact@it-gouvernance.com",
    "initialAppliedIso": "2026-11-10"
  },
  {
    "company": "Akkodis France (Agence de Nantes)",
    "city": "Saint-Herblain (Nantes Métropole)",
    "sector": "Ingénierie & Conseil en Technologies de l'Information (ex-Modis)",
    "role": "Technicien Support et Déploiement Informatique (Alternance ou Conversion CDI Junior)",
    "csvStatus": "Refus",
    "lastContactFr": "27/11/2026",
    "channel": "Portail Web",
    "priorityLabel": "Haute",
    "notes": "[Score : 9.5/10] Agence Akkodis Nantes (Immeuble Le Terminal, 2 Rue du Charron, 44800 Saint-Herblain). Déploiement d'infrastructures, infogérance et support utilisateurs. Détecté le 29/10/2026. | [⚠️ Échec mail (recrutement.nantes@akkodis.com introuvable) -> Postuler via site web.] | Rebond SMTP 550 5.1.10 confirmé le 04/11/2026 sur recrutement.nantes@akkodis.com. [Canal : Conversion CDI -> Alternance | Priorité : Haute] | Prochaine action : Mail SMTP en échec, candidater via le portail web. | [",
    "link": "https://www.akkodis.com/",
    "initialAppliedIso": "2026-11-27"
  },
  {
    "company": "BPCE Solutions informatiques (BPCE-SI - Pôle Nantes)",
    "city": "Nantes (Quartier Euronantes / Boulevard de Berlin - 44)",
    "sector": "Banque & Assurance / Production & Ingénierie Informatique Groupe BPCE",
    "role": "Alternance Administrateur Systèmes, Réseaux & Support N2",
    "csvStatus": "Refus",
    "lastContactFr": "12/11/2026",
    "channel": "Portail Web",
    "priorityLabel": "Haute",
    "notes": "[Score : 9.5/10] Site BPCE-SI à Nantes. Production informatique, exploitation serveurs, réseaux et support pour les réseaux Banques Populaires et Caisses d'Épargne. Détecté le 04/11/2026. | [⚠️ Échec mail (recrutement@bpce-si.fr introuvable) -> Postuler via site web.] | Rebond SMTP 550 #5.1.0 confirmé le 04/11/2026 sur recrutement@bpce-si.fr. [Canal : Candidature spontanée | Priorité : Haute] | Prochaine action : Mail SMTP en échec, candidater via le portail web. | [Classé en Refus le 27/11/2026",
    "link": "https://www.bpce-si.fr/",
    "initialAppliedIso": "2026-11-12"
  },
  {
    "company": "Capgemini (Centre de Services Grand Ouest - Euronantes)",
    "city": "Nantes (Euronantes - Proximité Gare)",
    "sector": "Conseil, Transformation Numérique & Cloud Infrastructure Services",
    "role": "Alternance Administrateur Systèmes & Cloud Junior",
    "csvStatus": "Refus",
    "lastContactFr": "26/11/2026",
    "channel": "Portail Web",
    "priorityLabel": "Haute",
    "notes": "[Score : 9.5/10] Campus Capgemini Euronantes (6 Rue Nathalie Lemel, 44035 Nantes). Administration d'infrastructures Cloud, serveurs et centres de services. Détecté le 29/10/2026. | [⚠️ Échec mail (adresse rejetée) -> Postuler via portail Capgemini.] | Rebond SMTP 550 #5.1.0 confirmé le 04/11/2026 sur recrutement.nantes@capgemini.com. [Canal : Candidature spontanée | Priorité : Haute] | Prochaine action : Mail SMTP en échec, candidater via le portail web. | [Classé en Refus le 27/11/2026 — mail n",
    "link": "https://www.capgemini.com/fr-fr/carrieres/",
    "initialAppliedIso": "2026-11-26"
  },
  {
    "company": "CPAM de Loire-Atlantique (Pôle Informatique IML - Nantes)",
    "city": "Nantes (Rue Gaëtan Rondeau / Île de Nantes - 44)",
    "sector": "Organisme de Sécurité Sociale / Pôle Infrastructure, Maintenance, Logiciels (IML)",
    "role": "Alternance Technicien Informatique IML & Administration de Parc",
    "csvStatus": "Refus",
    "lastContactFr": "11/11/2026",
    "channel": "Portail Web",
    "priorityLabel": "Haute",
    "notes": "[Score : 9.5/10] Pôle Informatique IML CPAM 44 à Nantes (9 Rue Gaëtan Rondeau). Gestion du parc informatique de plus de 1 200 agents, serveurs, réseaux et support. Détecté le 04/11/2026. | [⚠️ Échec mail (550 5.4.1 boîte protégée) -> Postuler via recrutement.cpam44.fr.] | Rebond SMTP 550 5.4.1 confirmé le 04/11/2026 sur recrutement.cpam44@assurance-maladie.fr. [Canal : Conversion CDI -> Alternance | Priorité : Haute] | Prochaine action : Mail SMTP en échec, candidater via le portail web. | [Clas",
    "link": "https://recrutement.cpam44.fr/",
    "initialAppliedIso": "2026-11-11"
  },
  {
    "company": "Devoteam (Agence de Nantes)",
    "city": "Nantes (Mail Pablo Picasso / Euronantes - 44)",
    "sector": "ESN & Conseil en Technologies / Pôle Cloud, DevOps & Systèmes",
    "role": "Alternance Administrateur Systèmes, Cloud & DevOps Junior",
    "csvStatus": "Refus",
    "lastContactFr": "20/11/2026",
    "channel": "Portail Web",
    "priorityLabel": "Haute",
    "notes": "[Score : 9.5/10] Agence Devoteam à Nantes (Euronantes). Projets d'infrastructures Cloud, administration de serveurs hybrides, support avancé et automatisation. Détecté le 04/11/2026. | [⚠️ Échec mail (recrutement.nantes@devoteam.com introuvable) -> Postuler via site carrière.] | Rebond SMTP (Address not found) confirmé le 04/11/2026 sur recrutement.nantes@devoteam.com. [Canal : Candidature spontanée | Priorité : Haute] | Prochaine action : Mail SMTP en échec, candidater via le portail web. | [Cl",
    "link": "https://www.devoteam.com/jobs/",
    "initialAppliedIso": "2026-11-20"
  },
  {
    "company": "Groupe Néo-Soft (Agence de Nantes)",
    "city": "Nantes (Île de Nantes / Rue des Français Libres)",
    "sector": "Société de Conseil en Technologies, Cybersécurité & Infrastructures",
    "role": "Alternance Administrateur Systèmes, Réseaux & Sécurité",
    "csvStatus": "Refus",
    "lastContactFr": "11/11/2026",
    "channel": "Portail Web",
    "priorityLabel": "Haute",
    "notes": "[Score : 9.5/10] Agence nantaise du Groupe Néo-Soft (Immeuble Atlantica 1, 75 Rue des Français Libres, 44200 Nantes). Expertises reconnues en infrastructures, DevOps et cybersécurité. Détecté le 29/10/2026. | [⚠️ Échec mail (554 5.4.14) -> Postuler via formulaire neosoft.fr.] | Rebond SMTP 554 5.4.14 confirmé le 04/11/2026 sur recrutement.nantes@neosoft.fr. [Canal : Candidature spontanée | Priorité : Haute] | Prochaine action : Mail SMTP en échec, candidater via le portail web. | [Classé en Refu",
    "link": "https://www.neosoft.fr/",
    "initialAppliedIso": "2026-11-11"
  },
  {
    "company": "CTI d'Angers (Centre de Traitement Informatique - CPAM 49)",
    "city": "Angers (Centre - Rue Louis Gain)",
    "sector": "Assurance Maladie / Organisme Public National de Production Informatique",
    "role": "Alternant Technicien Exploitation & Administration Systèmes d'Information",
    "csvStatus": "Refus",
    "lastContactFr": "18/11/2026",
    "channel": "Portail Web",
    "priorityLabel": "Haute",
    "notes": "[Score : 9.5/10] Centre de Traitement Informatique (CTI) d'Angers et CPAM de Maine-et-Loire (32 Rue Louis Gain, 49000 Angers). Production informatique nationale et gestion des infrastructures locales. Détecté le 27/10/2026. | [⚠️ Échec mail (550 5.4.1) sur recrutement.cpam-angers@assurance-maladie.fr le 27/10/2026 -> passer par lasecurecrute.fr.] [Canal : Candidature spontanée | Priorité : Haute] | Prochaine action : Mail SMTP en échec, candidater via le portail web. | [Classé en Refus le 27/11/",
    "link": "https://www.lasecurecrute.fr/",
    "initialAppliedIso": "2026-11-18"
  },
  {
    "company": "GCS — Get Cyber Security",
    "city": "Les Ponts-de-Cé / Angers (49)",
    "sector": "Conseil en Cybersécurité & RSSI Externalisé",
    "role": "Alternant Assistant Cybersécurité, Réseaux et Sécurité des SI",
    "csvStatus": "Refus",
    "lastContactFr": "18/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.0/10] | Cabinet spécialisé cybersécurité et RSSI externalisé basé à Les Ponts-de-Cé / Angers (16 rue du Chanoine Dionneau, 49130 Les Ponts-de-Cé), dirigé par M. Gaëtan Bourdillon. Accompagnement PME, ESN et établissements publics sur maturité cyber, durcissement SI et conformité. Email littéralement écrit sur mentions légales : contact@getcybersecurity.fr. | Email vérifié : contact@getcybersecurity.fr (https://www.getcybersecurity.fr/mentions-legales/ (M. Gaëtan BOURDILLON, Gérant – c",
    "link": "https://www.getcybersecurity.fr/mentions-legales/",
    "contactEmail": "contact@getcybersecurity.fr"
  },
  {
    "company": "Holenek Ingénierie",
    "city": "Nantes (44)",
    "sector": "ESN / Infrastructure, Cloud, Cybersécurité & Services Managés",
    "role": "Administrateur Systèmes & Infrastructures (Conversion CDI -> Alternance)",
    "csvStatus": "Refus",
    "lastContactFr": "17/11/2026",
    "channel": "Email + Portail",
    "priorityLabel": "Haute",
    "notes": "[Score : 9.0/10] | Deux offres CDI publiées les 03 et 04/11/2026 à Nantes (85127433 & 85117553 : MCO d'infrastructures Windows/Linux, supervision, ticketing SLA, résolution d'incidents applicatifs). Siège 41-43 quai Malakoff, 44000 Nantes (Dir. Enguerrand Dagallier, médaille Or CyberVadis). Nantes (4/4), Admin Sys/MCO (3.5/4), offre ouverte (1.5/2) = 9.0/10. | Email vérifié : equipe@holenek.fr (https://holenek.fr/mentions-legales) | Contact : M. Enguerrand Dagallier / Équipe Recrutement Holenek ",
    "link": "https://www.nantes-emplois.com/emplois/85127433.html",
    "contactEmail": "equipe@holenek.fr",
    "initialAppliedIso": "2026-11-16"
  },
  {
    "company": "MyDigitalSchool Angers (Entreprise partenaire)",
    "city": "Angers (49)",
    "sector": "Enseignement supérieur & Entreprise partenaire",
    "role": "Administrateur Systèmes et Réseaux (H/F) en Alternance",
    "csvStatus": "Refus",
    "lastContactFr": "17/07/2026",
    "channel": "HelloWork",
    "priorityLabel": "Moyenne",
    "notes": "Candidature envoyée via HelloWork le 10/07/2026 (Administrateur Systèmes et Réseaux H/F en Alternance à Angers). | Refus reçu par mail le 17/07/2026 (« Votre candidature n'est pas retenue » — ⛔ ne pas relancer). [Priorité : Moyenne]",
    "link": "https://www.mydigitalschool.com/ecole-multimedia-angers",
    "initialAppliedIso": "2026-07-10"
  },
  {
    "company": "Objectware (Agence d'Angers / Nantes)",
    "city": "Angers (49)",
    "sector": "ESN / Conseil et Ingénierie en Systèmes d'Information",
    "role": "Technicien Support Informatique H/F (Conversion CDI -> Alternance Angers)",
    "csvStatus": "À contacter",
    "lastContactFr": "19/11/2026",
    "channel": "LinkedIn",
    "priorityLabel": "Haute",
    "notes": "[Score : 9.0/10] | Offre CDI publiée le 18/11/2026 sur angers-emplois.com (85654581 : Technicien Support Informatique H/F à Angers 49) : support N1, préparation et mise en service des postes, ticketing et escalade, Windows et Microsoft 365, mise à jour de documentation. Groupe Objectware (>1 000 collab., certifié ISO/IEC 27001). Aucun email RH public sur objectware.fr : candidature à déposer via le formulaire officiel https://www.objectware.fr/candidature-spontanee/ ou l'offre Angers Emplois. | ",
    "link": "https://www.objectware.fr/candidature-spontanee/"
  },
  {
    "company": "Ars Nova Systems (TinyMDM)",
    "city": "Nantes (44)",
    "sector": "Éditeur Logiciel SaaS B2B / Sécurité & Gestion de Flottes Mobiles (MDM)",
    "role": "Technicien Helpdesk - Support Client B2B H/F (Conversion CDI -> Alternance)",
    "csvStatus": "À contacter",
    "lastContactFr": "19/11/2026",
    "channel": "HelloWork",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.5/10] | Offre CDI publiée aujourd'hui 19/11/2026 sur nantes-emplois.com (85680300 : Technicien Helpdesk - Support Client B2b H/F) par Ars Nova Systems (9 rue des Olivettes, 44000 Nantes), éditeur de la solution SaaS TinyMDM (partenaire officiel Android EMM et Samsung KVP). Missions : support multicanal Freshdesk (mail, chat, téléphone), diagnostic/tests sur smartphones/tablettes/casques VR, suivi qualité. Aucun email RH public sur tinymdm.fr : candidater via l'offre Nantes Emplois / H",
    "link": "https://www.nantes-emplois.com/emplois/85680300.html"
  },
  {
    "company": "Veolia Energie Performance",
    "city": "Nantes / Treillières (44)",
    "sector": "Énergie & Industrie (DSI / Infrastructures IT Défense)",
    "role": "Alternant Technicien Systèmes & Réseaux Support N2/N3",
    "csvStatus": "À contacter",
    "lastContactFr": "23/11/2026",
    "channel": "LinkedIn",
    "priorityLabel": "Haute",
    "notes": "[Score : 9.0/10] | Offre active du 19/11/2026 reçue en alerte (secteur Nantes / Treillières) : MCO du SI Défense Environnement Services, serveurs & postes en environnements sécurisés, Windows/Linux, LAN/VLAN/SD-WAN, Docker, support N2/N3. Déposer via SmartRecruiters en proposant l'alternance 3 sem./1 sem. | Candidature via portail web / LinkedIn (aucun email direct vérifié) | Contact : Portail officiel SmartRecruiters Veolia Environnement SA (offre CDD basée à Nantes / Treillières 44) | Détecté ",
    "link": "https://jobs.smartrecruiters.com/VeoliaEnvironnementSA/744000162538919-cdd-technicien-systemes-reseaux-support-n2-n3-itinerant-h-f"
  },
  {
    "company": "4CAD Group",
    "city": "Bouguenais / Nantes (44) & Beaucouzé (49)",
    "sector": "Éditeur & Intégrateur Industriel (DSI interne)",
    "role": "Alternant Digital Workplace, Gestion de parc & Cybersécurité",
    "csvStatus": "À contacter",
    "lastContactFr": "23/11/2026",
    "channel": "LinkedIn",
    "priorityLabel": "Haute",
    "notes": "[Score : 9.0/10] | Groupe IT industriel de 670 collab. implanté près de Nantes (Bouguenais) et d'Angers (Beaucouzé). Offre active IT Asset & Workplace Administrator (Windows 11, M365, Intune, AD/Entra ID, GLPI, PowerShell, Defender) et offre Chargé.e Cybersécurité & Risk. Dépôt Teamtailor. | Candidature via portail web / LinkedIn (aucun email direct vérifié) | Contact : Portail officiel Teamtailor jobs.4cadgroup.com (offre IT Nantes Hybride) | Détecté le 23/11/2026 [Canal : Portail ATS Teamtailo",
    "link": "https://jobs.4cadgroup.com/jobs/8662249-it-asset-workplace-administrator-gestionnaire-de-parc-f-h"
  },
  {
    "company": "Meldomys (DSI)",
    "city": "Angers (49)",
    "sector": "Logement Social / Bailleur public-privé (DSI interne)",
    "role": "Alternant Administrateur Systèmes, Réseaux & Support DSI",
    "csvStatus": "À contacter",
    "lastContactFr": "23/11/2026",
    "channel": "Email + Portail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.5/10] | Bailleur social majeur du Maine-et-Loire basé rue du Clon à Angers (ex-Maine-et-Loire Habitat) doté d'une DSI interne. Candidature spontanée active via WeRecruit (PDF max 2 Mo ; dpo@meldomys.fr réservé RGPD). | Candidature via portail web / LinkedIn (aucun email direct vérifié) | Contact : 11 rue du Clon, 49000 Angers | Dépôt uniquement sur portail WeRecruit | Détecté le 23/11/2026 [Canal : Portail ATS WeRecruit | Priorité : Haute]",
    "link": "https://careers.werecruit.io/fr/meldomys/offres/candidature-spontanee-d24486",
    "contactEmail": "dpo@meldomys.fr"
  },
  {
    "company": "Ville de Saint-Herblain (DSI)",
    "city": "Saint-Herblain (44)",
    "sector": "Collectivité territoriale / Service Public",
    "role": "Alternant Technicien Support, Systèmes & Réseaux (Apprentissage)",
    "csvStatus": "À contacter",
    "lastContactFr": "23/11/2026",
    "channel": "LinkedIn",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.2/10] | Collectivité de la métropole nantaise (à proximité immédiate de Sup de Vinci) proposant une filière dédiée 'Apprentissage' dans son espace officiel de candidature spontanée. | Candidature via portail web / LinkedIn (aucun email direct vérifié) | Contact : Hôtel de ville, 2 rue de l'Hôtel-de-Ville, BP 50167, 44802 Saint-Herblain Cedex | Tél : 02 28 25 20 00 | Détecté le 23/11/2026 [Canal : Portail recrutement officiel | Priorité : Haute]",
    "link": "https://espace-recrutement.saint-herblain.fr/multipleunsolicitedpage"
  },
  {
    "company": "Atos (Agence de Nantes)",
    "city": "Nantes (44)",
    "sector": "ESN / Cloud Souverain & Cybersécurité",
    "role": "Alternant Administrateur Systèmes, Réseaux & Sécurité",
    "csvStatus": "À contacter",
    "lastContactFr": "23/11/2026",
    "channel": "LinkedIn",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.0/10] | Offre CDI publiée le 21/11/2026 à Nantes : Administrateur Système Réseaux & Sécurité N2-N3 (Cloud Souverain IaaS, PRA, gestion d'incidents, remédiation CVE et patchs de sécurité). Postuler via l'offre en mettant en avant le Bachelor Sup de Vinci Nantes. | Candidature via portail web / LinkedIn (aucun email direct vérifié) | Contact : Agence de Nantes | Offre Administrateur Système Réseaux & Sécurité publiée le 21/11/2026 | Détecté le 23/11/2026 [Canal : Offre active (Nantes Em",
    "link": "https://www.nantes-emplois.com/emplois/85762130.html"
  },
  {
    "company": "VYV 3 IT (HISM — Groupe VYV)",
    "city": "Angers (49)",
    "sector": "Santé / DSI & Infogérance SI (62.03Z)",
    "role": "Alternant Technicien / Administrateur Systèmes, Réseaux et Support SI",
    "csvStatus": "À contacter",
    "lastContactFr": "25/11/2026",
    "channel": "LinkedIn",
    "priorityLabel": "Haute",
    "notes": "[Score : 9.4/10] | DSI de VYV 3 implantée à Angers (29 rue Auguste Gautier, 49100 Angers / 51 rue du Vallon, 49000 Angers — 100 à 199 salariés, APE 62.03Z Gestion d'installations informatiques). Offres actives détectées à Angers : Chef de Projets SI Santé H/F (23/11/2026, angers-emplois.com/emplois/85784232.html) et Architecte Technique H/F (20/11/2026, angers-emplois.com/emplois/85747933.html). Page dédiée Alternance et Stage active sur recrutement.vyv3.fr. Entité distincte d'Harmonie Mutuelle ",
    "link": "https://recrutement.vyv3.fr/alternance-et-stage"
  },
  {
    "company": "Linkt (Groupe Altitude — Agence Angers)",
    "city": "Saint-Barthélemy-d'Anjou / Angers (49)",
    "sector": "Opérateur Télécom B2B, Réseaux WAN/LAN & Cybersécurité SOC",
    "role": "Alternant Technicien Réseaux, Télécoms et Sécurité",
    "csvStatus": "À contacter",
    "lastContactFr": "25/11/2026",
    "channel": "LinkedIn",
    "priorityLabel": "Haute",
    "notes": "[Score : 9.1/10] | Opérateur télécoms B2B implanté à Saint-Barthélemy-d'Anjou (48 Boulevard de la Romanerie, 49124 — agglomération d'Angers). 400 collaborateurs dont 40 alternants, métiers LAN WifiLinkt, VPN IP / MPLS, Trunk SIP, infogérance réseau et SOC souverain managé. Candidature via linkt.fr/mon-job-chez-linkt/. | Candidature via portail web / LinkedIn (aucun email direct vérifié) | Contact : 48 Bd de la Romanerie, 49124 Saint-Barthélemy-d'Anjou | RH : Elise Moulin & Ryan Deruelle | Tél : ",
    "link": "https://www.linkt.fr/mon-job-chez-linkt/"
  },
  {
    "company": "Lemnia Global Solution (LEMNIA SAS)",
    "city": "Angers / Mûrs-Érigné (49)",
    "sector": "Infogérance IT, Télécoms 3CX & Cybersécurité",
    "role": "Alternant Technicien Systèmes, Réseaux et Cybersécurité",
    "csvStatus": "À contacter",
    "lastContactFr": "25/11/2026",
    "channel": "LinkedIn",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.9/10] | Prestataire informatique angevin et opérateur télécom/cybersécurité (2 Square Gaston Allard, 49000 Angers et 2 Rue de Cornu, 49610 Mûrs-Érigné) : gestion de parc/serveurs, réseaux VPN IPSec/MPLS, 3CX, Proxmox Backup Cloud, Artica Proxy, bastion SSH. Le site interdit l'envoi direct aux emails des mentions légales : candidater exclusivement via le formulaire de contact web. | Candidature via portail web / LinkedIn (aucun email direct vérifié) | Contact : 2 Square Gaston Allard, ",
    "link": "https://lemnia.fr/service-informatique-pro-angers-contact/"
  },
  {
    "company": "Proxiad (Proxiad Ouest — Agence de Nantes)",
    "city": "Saint-Herblain / Nantes (44)",
    "sector": "ESN / Infrastructure, DevOps, Cloud & Cybersécurité",
    "role": "Alternant Systèmes, Infrastructures et IT Ops",
    "csvStatus": "Refus",
    "lastContactFr": "25/11/2026",
    "channel": "Email + Portail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.8/10] | ESN de 1 300 consultants disposant d'un pôle Infrastructures, DevOps, Cloud & Cybersécurité à Saint-Herblain (275 Bd Marcel Paul). Offre active 'Ingénieur DevOps - IT Ops H/F' publiée le 25/11/2026 à Nantes (nantes-emplois.com/emplois/85861459.html). Adresse contact.ouest@proxiad.com littéralement indiquée pour l'agence de Nantes sur proxiad.com/mentions-legales/. | Email vérifié : contact.ouest@proxiad.com (Littéralement publié pour NANTES (Saint-Herblain) sur proxiad.com/men",
    "link": "https://www.proxiad.com/mentions-legales/",
    "contactEmail": "contact.ouest@proxiad.com"
  },
  {
    "company": "Spie batignolles amitec (Site d'Orvault)",
    "city": "Orvault / Nantes (44)",
    "sector": "BTP & Ingénierie / DSI Interne & Infrastructures",
    "role": "Alternant Administrateur Systèmes et Infrastructures",
    "csvStatus": "À contacter",
    "lastContactFr": "25/11/2026",
    "channel": "Indeed",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.8/10] | Poste actif 'Administrateur Systèmes & Infrastructures' à Orvault (3 Rue du Mail, 44700 — SmartRecruiters ID 744000163198469, jobs.smartrecruiters.com/Spie-batignolles/744000163198469, également relayé via alerte Indeed du 24/11/2026). Indépendant de SPIE ICS. Candidater sur SmartRecruiters / spiebatignolles.fr/nous-rejoindre/. | Candidature via portail web / LinkedIn (aucun email direct vérifié) | Contact : Site Orvault — 3 Rue du Mail, 44700 Orvault | Offre SmartRecruiters :",
    "link": "https://www.spiebatignolles.fr/nous-rejoindre/"
  },
  {
    "company": "FIDUCIAL Informatique (Site d'Angers)",
    "city": "Angers (49)",
    "sector": "Éditeur & DSI Groupe / Systèmes, Réseaux et Support Hotline",
    "role": "Alternant Technicien / Administrateur Systèmes, Réseaux et Support",
    "csvStatus": "À contacter",
    "lastContactFr": "25/11/2026",
    "channel": "LinkedIn",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.6/10] | Établissement FIDUCIAL Informatique actif à Angers (31 Rue d'Orgemont, 49000 Angers — 20 à 49 salariés sur site). La page jobs.fiducial.fr/nos-metiers/informatique-web présente les pôles 'DSI Groupe' et 'FIDUCIAL Informatique' (Système & Réseau, Hotline). Déposer sur jobs.fiducial.fr/candidature-spontanee en sélectionnant le département 49. | Candidature via portail web / LinkedIn (aucun email direct vérifié) | Contact : 31 Rue d'Orgemont, 49000 Angers | Formulaire 49 : jobs.f",
    "link": "https://jobs.fiducial.fr/nos-metiers/informatique-web"
  },
  {
    "company": "AGENA 3000",
    "city": "Cholet (49)",
    "sector": "Éditeur & Intégrateur Flux EDI / IT Support Niveau 3",
    "role": "Alternant Support Technique Niveau 3 et Infrastructure SI",
    "csvStatus": "À contacter",
    "lastContactFr": "25/11/2026",
    "channel": "Email + Portail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.5/10] | Éditeur/intégrateur majeur implanté à Cholet (88 Rue du Paradis, 49300 Cholet — 50 à 99 salariés). Affiche explicitement un programme CDI/Alternance/Stage et recrute en IT à Cholet sur le poste 'Expert EDI / Conseil | Intégration | Support Niveau 3 (F/H)'. Postuler via le formulaire #postuler sur la fiche d'offre (hello@agena3000.com est réservé aux demandes commerciales). | Candidature via portail web / LinkedIn (aucun email direct vérifié) | Contact : 88 Rue du Paradis, CS 7",
    "link": "https://www.agena3000.com/fr/nous-rejoindre/expert-edi-conseil-integration-support-niveau-3-fh",
    "contactEmail": "hello@agena3000.com"
  },
  {
    "company": "Sinari (Site d'Angers)",
    "city": "Angers (49)",
    "sector": "Éditeur SaaS / Sinari NETWORK & Infrastructures Transport",
    "role": "Alternant Technicien Support, Réseaux et Infrastructures",
    "csvStatus": "À contacter",
    "lastContactFr": "25/11/2026",
    "channel": "Email + Portail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.4/10] | Éditeur de solutions IT dédiées au transport/logistique (suite Sinari NETWORK) disposant d'une implantation dédiée à Angers (14 Bd Yvonne Poirel, 49000 Angers — pôle Angers listé sur careers.sinari.com). Candidature via le portail officiel careers.sinari.com (contact@sinari.com étant indiqué pour les demandes commerciales). | Candidature via portail web / LinkedIn (aucun email direct vérifié) | Contact : 14 Boulevard Yvonne Poirel, 49000 Angers | Portail carrières : careers.si",
    "link": "https://careers.sinari.com/",
    "contactEmail": "contact@sinari.com"
  },
  {
    "company": "Nantes Saint-Nazaire Port (Grand Port Maritime)",
    "city": "Nantes / Saint-Nazaire (44)",
    "sector": "Portuaire / DSI",
    "role": "Administrateur Systèmes (Windows/Linux/Entra ID/Sécurité — Conversion CDI -> Alternance)",
    "csvStatus": "À contacter",
    "lastContactFr": "25/11/2026",
    "channel": "Portail Web",
    "priorityLabel": "Haute",
    "notes": "Offre active publiée le 18/11/2026 (clôture le 12/12/2026). Environnement Windows/Linux/Entra ID/Sécurité idéal pour proposer une conversion en alternance 3 sem./1 sem. Prochaine action : Postuler avant le 12/12/2026.",
    "link": "https://www.nantes.port.fr/fr/nos-engagements/marque-employeur/rejoignez-nous/offres-demploi/administrateur-systemes"
  },
  {
    "company": "Davidson Consulting (Davidson Ouest)",
    "city": "Saint-Herblain / Nantes (44) & Rennes (35)",
    "sector": "ESN / Infrastructures & Réseaux",
    "role": "Administrateur Systèmes Windows/Linux, Support N3 & Réseaux (Conversion CDI -> Alternance)",
    "csvStatus": "À contacter",
    "lastContactFr": "25/11/2026",
    "channel": "Portail Web",
    "priorityLabel": "Haute",
    "notes": "3 offres actives relevées le 25/11/2026 : Admin Windows-Linux Nantes (réf. 85873532), Support N3 Rennes (réf. 85874079) et Architecte Réseaux Rennes (réf. 85872015). Prochaine action : Candidater sur le portail Davidson Ouest.",
    "link": "https://www.davidson.fr/nos-filiales/davidson-ouest"
  },
  {
    "company": "Proxiserve (Division Comptage)",
    "city": "Saint-Herblain / Nantes (44)",
    "sector": "Services Énergétiques / DSI",
    "role": "Correspondant Informatique / Support IT & Parc (Conversion CDI -> Alternance)",
    "csvStatus": "À contacter",
    "lastContactFr": "25/11/2026",
    "channel": "Portail Web",
    "priorityLabel": "Haute",
    "notes": "Offre active relevée le 23/11/2026 sur saint-herblain-emplois.fr (réf. 85784217) : support utilisateurs, gestion de parc et proximité IT. Prochaine action : Postuler sur recrutement.proxiserve.fr.",
    "link": "https://recrutement.proxiserve.fr/"
  },
  {
    "company": "Chantiers de l'Atlantique (DSI)",
    "city": "Saint-Nazaire (44)",
    "sector": "Industrie Navale / DSI",
    "role": "Alternant Administrateur Systèmes, Réseaux & Infrastructures",
    "csvStatus": "À contacter",
    "lastContactFr": "25/11/2026",
    "channel": "Portail Web",
    "priorityLabel": "Haute",
    "notes": "Portail carrières très actif (alternances & CDI industriels/SI à Saint-Nazaire). Grande DSI industrielle avec infrastructures critiques. Prochaine action : Déposer une candidature alternance sur le portail.",
    "link": "https://carrieres-offresemploi.chantiers-atlantique.com/"
  },
  {
    "company": "Rennes Métropole & Ville de Rennes (DSI)",
    "city": "Rennes (35)",
    "sector": "Collectivité / DSI",
    "role": "Alternant Administrateur Systèmes, Réseaux & Support SI",
    "csvStatus": "À contacter",
    "lastContactFr": "25/11/2026",
    "channel": "Portail Web",
    "priorityLabel": "Haute",
    "notes": "Grande DSI territoriale de Rennes Métropole et Ville de Rennes (accessibilité directe en train depuis Nantes). Recrutement régulier d'apprentis en systèmes/réseaux/support. Prochaine action : Déposer candidature alternance.",
    "link": "https://recrutement.rennesmetropole.fr/search"
  },
  {
    "company": "Viveris",
    "city": "Grand Ouest / Nantes / Rennes",
    "sector": "ESN / Infrastructures & Cyber",
    "role": "Alternant Administrateur Systèmes, Réseaux & Cybersécurité",
    "csvStatus": "À contacter",
    "lastContactFr": "25/11/2026",
    "channel": "Portail Web",
    "priorityLabel": "Haute",
    "notes": "Groupe de conseil et d'ingénierie informatique et électronique (infrastructures systèmes/réseaux, cybersécurité, systèmes embarqués) actif dans le Grand Ouest. Prochaine action : Postuler via le portail carrières.",
    "link": "https://www.viveris.fr/nous-rejoindre/"
  },
  {
    "company": "Orisha (BU Agrifood / ID Systèmes — Beaucouzé)",
    "city": "Beaucouzé / Angers (49)",
    "sector": "Éditeur de Logiciels B2B / Support Systèmes & Applicatif",
    "role": "Alternant Technicien Support Logiciel et Systèmes N1/N2 (Conversion CDI -> Alternance)",
    "csvStatus": "À contacter",
    "lastContactFr": "27/11/2026",
    "channel": "LinkedIn",
    "priorityLabel": "Haute",
    "notes": "[Score : 9.2/10] | Site d'Orisha Agrifood (ex-iD Systèmes) implanté 1 Avenue du Bois l'Abbé, 49070 Beaucouzé (Angers métropole). Offre active en novembre 2026 de Technicien Support Logiciel et Systèmes (H/F) à Beaucouzé : support N1/N2, diagnostic d'incidents logiciels/systèmes sur solutions métiers et gestion de tickets (Bac+2/+3 systèmes et réseaux). Dépôt via portail carrières officiel orisha.com/fr/carrieres. | Candidature via portail web / LinkedIn (aucun email direct vérifié) | Contact : O",
    "link": "https://orisha.com/fr/carrieres",
    "initialAppliedIso": "2026-11-27"
  },
  {
    "company": "Ordicube",
    "city": "Longué-Jumelles / axe Angers–Saumur (49)",
    "sector": "Infogérance PME, Maintenance, Cybersécurité & Cloud",
    "role": "Alternant Technicien Infogérance, Réseaux & Support PME",
    "csvStatus": "À contacter",
    "lastContactFr": "24/11/2026",
    "channel": "LinkedIn",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.9/10] | Prestataire informatique de proximité basé à Longué-Jumelles (27 rue de l'Aumônerie, 49160 — SIREN 511 919 938) intervenant sur site entre Angers et Saumur auprès des TPE, PME et collectivités (infogérance Package Cube, maintenance, cybersécurité, solutions cloud, télémaintenance). Candidature via formulaire web ordicube.fr. | Candidature via portail web / LinkedIn (aucun email direct vérifié) | Contact : Ordicube — 27 rue de l'Aumônerie, 49160 Longué-Jumelles | Tél : 02 41 40",
    "link": "https://www.ordicube.fr/",
    "initialAppliedIso": "2026-11-24"
  },
  {
    "company": "Eurial (Branche Lait Groupe Agrial — DSI Nantes)",
    "city": "Nantes (44)",
    "sector": "Agroalimentaire / Grande DSI Multi-sites",
    "role": "Alternant Administrateur Systèmes, Réseaux & Support DSI",
    "csvStatus": "À contacter",
    "lastContactFr": "10/11/2026",
    "channel": "LinkedIn",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.7/10] | Siège et DSI d'Eurial Services implantés à Nantes (75 rue Sophie Germain, CS 70816, 44308 Nantes Cedex — Tél 02 40 68 18 18). Plus de 170 alternants intégrés par an via le programme Jeunes Talents, avec une DSI pilotant infrastructures multi-sites, support utilisateurs, ERP et cybersécurité. Candidature via eurial.eu. | Candidature via portail web / LinkedIn (aucun email direct vérifié) | Contact : Eurial Services — 75 rue Sophie Germain, CS 70816, 44308 Nantes Cedex | Tél : 0",
    "link": "https://www.eurial.eu/",
    "initialAppliedIso": "2026-11-10"
  },
  {
    "company": "Maisons du Monde (DSI — Siège de Vertou)",
    "city": "Vertou / Nantes (44)",
    "sector": "Retail & E-Commerce / DSI Groupe (Cloud, Réseaux & Support)",
    "role": "Alternant Infrastructure Cloud, Systèmes, Réseaux & Support DSI",
    "csvStatus": "À contacter",
    "lastContactFr": "20/11/2026",
    "channel": "LinkedIn",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.6/10] | Siège social et grande DSI basés rue Marie-Curie à Vertou (Nantes Sud, 44120) regroupant plusieurs centaines de collaborateurs : infrastructures cloud, sécurité, réseaux, support utilisateurs et postes de travail. Portail carrières officiel recrutement.maisonsdumonde.com. | Candidature via portail web / LinkedIn (aucun email direct vérifié) | Contact : Siège social & DSI — Rue Marie-Curie, 44120 Vertou / Nantes | Portail : recrutement.maisonsdumonde.com | Détecté le 27/11/2026",
    "link": "https://recrutement.maisonsdumonde.com/",
    "initialAppliedIso": "2026-11-20"
  },
  {
    "company": "Lumiplan",
    "city": "Saint-Herblain / Nantes (44)",
    "sector": "Systèmes d'Information Embarqués, Mobilité & Collectivités",
    "role": "Alternant Technicien Support, Déploiement & Ingénierie Systèmes",
    "csvStatus": "À contacter",
    "lastContactFr": "10/11/2026",
    "channel": "LinkedIn",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.5/10] | Siège et établissement principal implantés 1 Impasse Augustin Fresnel, 44800 Saint-Herblain (RCS Nantes 402 205 199). Concepteur de systèmes d'information et de communication électroniques pour les collectivités et transports, recrutant en support technique, déploiement logiciel et ingénierie système sur lumiplan.we-recruit.com. | Candidature via portail web / LinkedIn (aucun email direct vérifié) | Contact : Lumiplan — 1 Impasse Augustin Fresnel, 44800 Saint-Herblain | Portai",
    "link": "https://lumiplan.we-recruit.com/",
    "initialAppliedIso": "2026-11-10"
  },
  {
    "company": "Neurones IT (Groupe Neurones — Implantation Nantes)",
    "city": "Nantes (44)",
    "sector": "ESN / Production Informatique, Infogérance, Cloud & Sécurité",
    "role": "Alternant Technicien Support, Production Systèmes, Réseaux & Cloud",
    "csvStatus": "À contacter",
    "lastContactFr": "30/11/2026",
    "channel": "LinkedIn",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.5/10] | Acteur majeur des services managés, de la production informatique, de l'ingénierie systèmes/réseaux, du cloud SysOps/DevOps et du support utilisateurs disposant d'implantations et centres de services/TMA à Nantes. Email officiel rh@neurones.net littéralement publié sur neurones.net. | Email vérifié : rh@neurones.net (Littéralement publié sur neurones.net (MX Microsoft 365 vérifié)) | Contact : Service Recrutement Groupe NEURONES (préciser implantation Nantes & alternance 3 sem",
    "link": "https://www.neurones.net/"
  },
  {
    "company": "OOB-Security",
    "city": "Angers (49)",
    "sector": "Cybersécurité, Audits Techniques & Formation (Qualiopi)",
    "role": "Alternant Technicien / Analyste Cybersécurité, Systèmes et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "30/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 9.2/10] | Cabinet et organisme spécialisé en cybersécurité à Angers fondé en 2018 par Quentin Francheteau (SAS RCS Angers 841 321 300, certifié Qualiopi : audits techniques, conseil et accompagnement cyber). Email contact@oob-security.fr (et q.francheteau@oob-security.fr) littéralement publié sur les mentions légales d'oob-security.fr. | Email vérifié : contact@oob-security.fr (Littéralement publié sur oob-security.fr (contact & mentions légales, MX OVH vérifié)) | Contact : Quentin Fra",
    "link": "https://www.oob-security.fr/",
    "contactEmail": "contact@oob-security.fr"
  },
  {
    "company": "Charal / Groupe Bigard (Site de Cholet — DSI)",
    "city": "Cholet (49)",
    "sector": "Industrie Agroalimentaire (~1 000 collab.) / Support IT & Infrastructures",
    "role": "Alternant Technicien Support Informatique, Systèmes et Réseaux",
    "csvStatus": "À contacter",
    "lastContactFr": "12/11/2026",
    "channel": "LinkedIn",
    "priorityLabel": "Haute",
    "notes": "[Score : 9.0/10] | Le site industriel Charal de Cholet (~1 000 collaborateurs) recrute régulièrement des alternants en informatique de site pour la configuration et maintenance des matériels/périphériques, le support N1/N2 (ticketing GLPI), les terminaux industriels et le maintien des infrastructures serveurs/réseaux. | Candidature via portail web / LinkedIn (aucun email direct vérifié) | Contact : Site Charal Cholet (49300) — Portail recrutement : www.groupebigardrecrute.fr | Détecté le 27/11/2",
    "link": "https://www.groupebigardrecrute.fr/",
    "initialAppliedIso": "2026-11-12"
  },
  {
    "company": "ADEME (Siège Social d'Angers — DETSI)",
    "city": "Angers (49)",
    "sector": "Établissement Public d'État / Direction des Systèmes d'Information (DETSI)",
    "role": "Alternant Support Systèmes d'Information, Infrastructures et Sécurité",
    "csvStatus": "À contacter",
    "lastContactFr": "26/11/2026",
    "channel": "LinkedIn",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.9/10] | Siège national de l'ADEME à Angers (20 avenue du Grésillé, 49000 Angers). La Direction de l'Environnement de Travail et des Systèmes d'Information (DETSI) accueille des apprentis sur le portail recrutement.ademe.fr (filière Apprenti / Informatique - Numérique - Data). Domaine protégé par MailInBlack : déposer via le portail officiel. | Candidature via portail web / LinkedIn (aucun email direct vérifié) | Contact : Siège Social ADEME — 20 avenue du Grésillé, 49000 Angers | Port",
    "link": "https://recrutement.ademe.fr/",
    "initialAppliedIso": "2026-11-26"
  },
  {
    "company": "MSA de Maine-et-Loire (DSI / Pôle Informatique)",
    "city": "Beaucouzé / Angers (49)",
    "sector": "Protection Sociale / DSI Territoriale & PSSI",
    "role": "Alternant Technicien / Expert Informatique — Réseaux, Support & PSSI",
    "csvStatus": "À contacter",
    "lastContactFr": "27/11/2026",
    "channel": "LinkedIn",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.8/10] | Caisse départementale de la MSA de Maine-et-Loire implantée à Beaucouzé (portes d'Angers), en lien avec le groupement informatique iMSA. Recrutements informatiques relevés sur Beaucouzé pour la gestion, maintenance et exploitation des équipements IT, téléphoniques et réseaux dans le respect de la PSSI. | Candidature via portail web / LinkedIn (aucun email direct vérifié) | Contact : MSA de Maine-et-Loire — Beaucouzé / Angers (49070) | Portails : recrutement.msa.fr & lasecurecr",
    "link": "https://recrutement.msa.fr/",
    "initialAppliedIso": "2026-11-27"
  },
  {
    "company": "AntemetA (Agence de Nantes — Saint-Herblain)",
    "city": "Saint-Herblain / Nantes (44)",
    "sector": "Cloud Provider, Infogérance, Stockage & Cybersécurité",
    "role": "Alternant Technicien de Maintenance, Infrastructures Systèmes et Réseaux",
    "csvStatus": "À contacter",
    "lastContactFr": "10/11/2026",
    "channel": "LinkedIn",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.8/10] | Acteur majeur des infrastructures cloud, du stockage, de l'infogérance et de la cybersécurité disposant d'une agence à Saint-Herblain (31 rue Bobby Sands, Bât. A, 44800). Offre active 'Technicien de maintenance informatique itinérant H/F' à Saint-Herblain (MCO, support N1/N2, rack/câblage, déploiements) à proposer en renfort alternant 3 sem / 1 sem. | Candidature via portail web / LinkedIn (aucun email direct vérifié) | Contact : Agence AntemetA Nantes — 31 rue Bobby Sands, Bâ",
    "link": "https://jobs.antemeta.fr/",
    "initialAppliedIso": "2026-11-10"
  },
  {
    "company": "INRAE (Centre Pays de la Loire — Beaucouzé & Nantes)",
    "city": "Beaucouzé / Angers (49) & Nantes (44)",
    "sector": "Recherche Publique / DSI & Infrastructures Scientifiques",
    "role": "Alternant Administrateur Systèmes, Réseaux et Support Unités",
    "csvStatus": "À contacter",
    "lastContactFr": "10/11/2026",
    "channel": "LinkedIn",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.6/10] | Centre INRAE Pays de la Loire implanté sur Angers-Beaucouzé (Campus du Végétal) et Nantes (entité distincte de L'Institut Agro et Oniris). Campagnes annuelles d'apprentissage ouvertes sur jobs.inrae.fr incluant administration systèmes, réseaux, virtualisation et support laboratoires. | Candidature via portail web / LinkedIn (aucun email direct vérifié) | Contact : Centre INRAE Pays de la Loire — Beaucouzé (49070) & Nantes (44316) | Portail : jobs.inrae.fr | Détecté le 27/11/20",
    "link": "https://jobs.inrae.fr/",
    "initialAppliedIso": "2026-11-10"
  },
  {
    "company": "ELSAN / Hôpital Privé Santé Atlantique (DSI)",
    "city": "Saint-Herblain / Nantes (44)",
    "sector": "Santé Privée / Pôle Informatique & Support Utilisateurs",
    "role": "Alternant Technicien Support Informatique N1/N2 (Santé)",
    "csvStatus": "À contacter",
    "lastContactFr": "27/11/2026",
    "channel": "LinkedIn",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.5/10] | Offre active 'Technicien(ne) support informatique H/F' basée à Saint-Herblain (en lien avec le pôle Santé Atlantique) : support N1/N2 auprès des équipes soignantes, ITSM, Windows, Microsoft 365, Active Directory, VPN. Entité distincte de Vivalto Santé / Hôpital Privé du Confluent. | Candidature via portail web / LinkedIn (aucun email direct vérifié) | Contact : ELSAN / Clinique Santé Atlantique — Saint-Herblain (44800) | Portail : talents.groupe-elsan.com | Détecté le 27/11/20",
    "link": "https://talents.groupe-elsan.com/",
    "initialAppliedIso": "2026-11-27"
  },
  {
    "company": "Smile (Agence de Nantes)",
    "city": "Nantes (44)",
    "sector": "ESN Open Source / Cloud, Linux, DevOps & Infrastructures",
    "role": "Alternant Systèmes Linux, Cloud & DevOps",
    "csvStatus": "À contacter",
    "lastContactFr": "10/11/2026",
    "channel": "LinkedIn",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.3/10] | Leader européen des services numériques Open Source implanté à Nantes depuis 2007 (~90 collaborateurs, 32 bd Victor Hugo, 44200 Nantes) avec un pôle dédié DevOps & Infrastructure (Linux, Cloud Azure/AWS, Kubernetes, automatisation). | Candidature via portail web / LinkedIn (aucun email direct vérifié) | Contact : Agence Smile Nantes — 32 boulevard Victor Hugo, 44200 Nantes (~90 collaborateurs) | Détecté le 27/11/2026 | [Canal : Portail carrières entreprise (Candidature spontan",
    "link": "https://www.smile.eu/fr/",
    "initialAppliedIso": "2026-11-10"
  },
  {
    "company": "Saint-Félix-La Salle (Service Informatique)",
    "city": "Nantes (44)",
    "sector": "Établissement Scolaire / Parc Informatique Campus",
    "role": "Alternant Service Informatique (Ancien élève SN)",
    "csvStatus": "À contacter",
    "lastContactFr": "01/12/2026",
    "channel": "Portail Web",
    "priorityLabel": "Haute",
    "notes": "[⚠️ Échec mail 550 5.4.1 pour marc.dulong@stfelixlasalle.fr le 01/12/2026 à 17h43 CET : Recipient address rejected: Access denied — ne pas renvoyer sur cette adresse ; passer par formulaire officiel ou contact standard établissement].",
    "link": "https://www.stfelixlasalle.fr/"
  },
  {
    "company": "HAD Mauges Bocage Choletais (Service Informatique)",
    "city": "Cholet (49)",
    "sector": "Santé / Hospitalisation à Domicile — Systèmes, Réseaux & Cybersécurité",
    "role": "Alternant Administrateur Systèmes, Réseaux et Support Utilisateurs",
    "csvStatus": "À contacter",
    "lastContactFr": "01/12/2026",
    "channel": "LinkedIn",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.9/10] | Établissement HAD situé 6 rue d'Austerlitz, 49300 Cholet. Offre active « Administrateur système et réseau H/F » à Cholet : support incidents des professionnels de santé, configuration des postes, déploiement outils numériques, sensibilisation cybersécurité et coordination avec les prestataires externes. | Candidature via portail web / LinkedIn (aucun email direct vérifié) | Contact : HAD Mauges Bocage Choletais — 6 rue d'Austerlitz, 49300 Cholet | Tél : 02 41 49 62 75 | Portai",
    "link": "https://www.had-mbc.fr/recrutement/"
  },
  {
    "company": "Azur Conseil Informatique — ACI 49 / Cerfrance Maine-et-Loire (DSI)",
    "city": "Angers (49)",
    "sector": "Services et Maintenance Informatique PME / Conseil (Filiale Cerfrance 49)",
    "role": "Alternant Technicien Support, Maintenance Informatique et Systèmes",
    "csvStatus": "À contacter",
    "lastContactFr": "01/12/2026",
    "channel": "LinkedIn",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.8/10] | Azur Conseil Informatique (ACI 49, aci49.fr), filiale informatique du Groupe Cerfrance 49 basée 29 Avenue Jean Joxe à Angers (Tél. 02 41 33 66 61) et présente sur le Maine-et-Loire : maintenance matérielle, logiciels métiers et support PME/agricole. Recrutements centralisés via maine-et-loire.cerfrance.fr/recrutement/ et cerfrance49.taleez.com/. | Candidature via portail web / LinkedIn (aucun email direct vérifié) | Contact : ACI 49 / Cerfrance Maine-et-Loire — 29 Avenue Jean ",
    "link": "https://maine-et-loire.cerfrance.fr/recrutement/"
  },
  {
    "company": "Enedis (Pays de la Loire — OIT Nantes / Angers)",
    "city": "Nantes (44) / Angers (49)",
    "sector": "Énergie / Opérateur Informatique et Télécoms (OIT)",
    "role": "Alternant Technicien Réseaux, Télécoms et Exploitation Systèmes",
    "csvStatus": "À contacter",
    "lastContactFr": "01/12/2026",
    "channel": "LinkedIn",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.8/10] | Enedis dispose en Pays de la Loire d'un pôle Opérateur Informatique et Télécoms (OIT) à Nantes et d'équipes territoriales en Loire-Atlantique et Maine-et-Loire accueillant régulièrement des alternants en réseaux, télécoms, exploitation et support IT via enedis.fr/alternance. | Candidature via portail web / LinkedIn (aucun email direct vérifié) | Contact : Enedis Direction Régionale Pays de la Loire / OIT — Nantes (44) et Angers (49) | Portail : enedis.fr/alternance | Détecté l",
    "link": "https://www.enedis.fr/alternance"
  },
  {
    "company": "Onepoint (Centre d'Excellence Atlantique — Nantes)",
    "city": "Nantes (44)",
    "sector": "ESN et Conseil Tech / Cloud, Infrastructures et Cybersécurité",
    "role": "Alternant Systèmes, Cloud, DevOps et Cybersécurité",
    "csvStatus": "À contacter",
    "lastContactFr": "01/12/2026",
    "channel": "LinkedIn",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.6/10] | Cabinet majeur de conseil et services technologiques disposant d'un grand campus à Nantes (Île de Nantes) avec des pratiques dédiées Cloud, Infrastructure, Modern Workplace et Cybersécurité intégrant régulièrement des alternants. | Candidature via portail web / LinkedIn (aucun email direct vérifié) | Contact : Onepoint Atlantique — Nantes (44200) | Portail : groupeonepoint.com/fr/nous-rejoindre/ | Détecté le 01/12/2026 | [Canal : Portail carrières officiel (Candidature Nantes)",
    "link": "https://www.groupeonepoint.com/fr/nous-rejoindre/"
  },
  {
    "company": "Naval Group (Sites de Nantes / Indret / Bouguenais)",
    "city": "Nantes / Indret / Bouguenais (44)",
    "sector": "Industrie Navale de Défense / Infrastructures IT et Cybersécurité",
    "role": "Alternant Technicien / Administrateur Systèmes, Réseaux et Cybersécurité",
    "csvStatus": "À contacter",
    "lastContactFr": "01/12/2026",
    "channel": "LinkedIn",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.5/10] | Sites industriels et R&D majeurs de Naval Group dans l'agglomération nantaise (Indret, Bouguenais Technocampus Océan, Nantes) recrutant régulièrement des alternants en infrastructures IT, réseaux, support et cybersécurité industrielle. | Candidature via portail web / LinkedIn (aucun email direct vérifié) | Contact : Naval Group Nantes / Indret (44620 La Montagne) et Bouguenais | Portail : naval-group.com/fr/candidat | Détecté le 01/12/2026 | [Canal : Portail carrières officiel",
    "link": "https://www.naval-group.com/fr/candidat"
  },
  {
    "company": "Ville de La Chapelle-sur-Erdre (Service Informatique)",
    "city": "La Chapelle-sur-Erdre / Nantes Nord (44)",
    "sector": "Collectivité Territoriale / Parc Informatique Municipal et Écoles",
    "role": "Alternant Technicien Support Informatique, Systèmes et Réseaux",
    "csvStatus": "À contacter",
    "lastContactFr": "01/12/2026",
    "channel": "LinkedIn",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.4/10] | Commune limitrophe de Nantes Nord à 10 min de Nort-sur-Erdre (Tél. 02 51 81 87 10). La page officielle lachapellesurerdre.fr/les-offres-demploi intègre directement un formulaire de candidature incluant le type de contrat « Apprentissage ». | Candidature via portail web / LinkedIn (aucun email direct vérifié) | Contact : Mairie de La Chapelle-sur-Erdre — Rue Olivier de Sesmaisons, 44240 La Chapelle-sur-Erdre | Tél : 02 51 81 87 10 | Détecté le 01/12/2026 | [Canal : Portail carr",
    "link": "https://www.lachapellesurerdre.fr/les-offres-demploi"
  },
  {
    "company": "Alliance Marine Group",
    "city": "Saint-Herblain / Nantes (44)",
    "sector": "Groupe International de Distribution Nautique — DSI Groupe & Filiales",
    "role": "Alternant Administrateur Systèmes d'Information, Réseaux et Support IT (Conversion CDI)",
    "csvStatus": "À contacter",
    "lastContactFr": "01/12/2026",
    "channel": "Indeed",
    "priorityLabel": "Haute",
    "notes": "[Score : 9.0/10] | Offre active 'Administrateur Systèmes d'Information (F/H)' basée à Saint-Herblain (44800), repérée via alerte Indeed du 25/11/2026 : relais IT de proximité pour les filiales Ouest, support N2/N3, MCO réseaux/téléphonie/postes, M365 et Azure, coordination prestataires. Candidature simplifiée Indeed. | Candidature via portail web / LinkedIn (aucun email direct vérifié) | Contact : Alliance Marine Group — Saint-Herblain (44800) | Candidature simplifiée Indeed (jk=1ac942f09509a6d4",
    "link": "https://fr.indeed.com/viewjob?jk=1ac942f09509a6d4"
  },
  {
    "company": "Alcuin Software",
    "city": "Beaucouzé / Angers (49)",
    "sector": "Éditeur Logiciels ERP / SIRH Enseignement Supérieur & Formation",
    "role": "Alternant Technicien Systèmes, Déploiement, Support et Sécurité SaaS",
    "csvStatus": "À contacter",
    "lastContactFr": "01/12/2026",
    "channel": "LinkedIn",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.7/10] | Éditeur angevin implanté depuis >25 ans à Angers Technopole (22 rue Michael Faraday, 49070 Beaucouzé | Tél. 02 41 27 57 27) spécialisé dans les plateformes ERP/SIRH pour écoles et organismes de formation (pôles Intégration & Déploiement, Technologie & Sécurité). Candidature via alcuin.com/rejoignez-nous/. | Candidature via portail web / LinkedIn (aucun email direct vérifié) | Contact : Alcuin Software — Angers Technopole, 22 rue Michael Faraday, 49070 Beaucouzé | Tél : 02 41 2",
    "link": "https://www.alcuin.com/rejoignez-nous/"
  },
  {
    "company": "Dalkia Froid Solutions (Siège Social — DSI / Informatique Industrielle)",
    "city": "Saint-Sylvain-d'Anjou / Verrières-en-Anjou",
    "sector": "Angers (49) — Énergie & Froid Industriel (Groupe EDF) — SI & Systèmes Connectés",
    "role": "Alternant Technicien Systèmes, Réseaux et Support Informatique",
    "csvStatus": "À contacter",
    "lastContactFr": "01/12/2026",
    "channel": "LinkedIn",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.6/10] | Siège social implanté rue Fabien Cesbron, Saint-Sylvain-d'Anjou, 49484 Verrières-en-Anjou (agglomération d'Angers — RCS Angers 066 201 120, filiale EDF). Portail dédié explicitement à l'alternance et aux stages sur dalkiafroidsolutions.com. | Candidature via portail web / LinkedIn (aucun email direct vérifié) | Contact : Dalkia Froid Solutions — Rue Fabien Cesbron, Saint-Sylvain-d'Anjou, 49484 Verrières-en-Anjou | Détecté le 01/12/2026 | [Canal : Portail carrières officiel (Pa",
    "link": "https://www.dalkiafroidsolutions.com/rejoindre-dalkiafroidsolutions-alternance-stage"
  },
  {
    "company": "Ville de Montreuil-Juigné (Service Informatique)",
    "city": "Montreuil-Juigné / Agglo d'Angers (49)",
    "sector": "Collectivité Territoriale / 1ère couronne d'Angers — Parc & Cybersécurité",
    "role": "Alternant Technicien Support Informatique, Systèmes et Réseaux",
    "csvStatus": "À contacter",
    "lastContactFr": "01/12/2026",
    "channel": "LinkedIn",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.5/10] | Commune de la 1ère couronne d'Angers (~8 000 hab., limitrophe Avrillé/Beaucouzé, 1 Esplanade Jean Moulin, 49460 Montreuil-Juigné | Tél. 02 41 31 10 40). La page officielle 'La mairie recrute' mentionne l'ouverture aux contrats d'apprentissage et offre un formulaire dédié de candidature spontanée (maintenance SI ville, CCAS, écoles et cybersécurité). | Candidature via portail web / LinkedIn (aucun email direct vérifié) | Contact : Service RH et Paie — Mairie de Montreuil-Juigné",
    "link": "https://www.ville-montreuil-juigne.fr/ma-ville/vie-municipale/la-mairie-recrute/candidature-spontanee/"
  },
  {
    "company": "Clinique Saint-Léonard (Village Santé Angers Loire — DSI)",
    "city": "Trélazé / Angers (49)",
    "sector": "Santé / SIH (DSI interne)",
    "role": "Alternant Technicien Support Informatique, Systèmes et Réseaux (Conversion CDD 12 mois)",
    "csvStatus": "À contacter",
    "lastContactFr": "02/12/2026",
    "channel": "LinkedIn",
    "priorityLabel": "Haute",
    "notes": "[Score : 9.5/10] | Établissement chirurgical indépendant (~200 salariés, 65 praticiens) situé 18 Rue de Bellinière à Trélazé (agglo d'Angers). Offre active 'Technicien Informatique' (Réf. 111122, CDD 12 mois du 04/01/2027 au 31/12/2027, clôture le 23/12/2026) au sein d'un service IT de 5 personnes (RSI + Admin systèmes/réseaux + chargés de projet/application) : support utilisateurs, déploiement/maintenance postes, supervision/sécurité SI, switches/LAN/VoIP, Windows, VMware, Microsoft 365. | Cand",
    "link": "https://cliniquesaintleonard.mstaff.co/offer/111122"
  },
  {
    "company": "Neoia",
    "city": "Nantes (44)",
    "sector": "Infogérance / Cybersécurité / Cloud PME",
    "role": "Alternant Technicien Infogérance, Systèmes, Réseaux & Cybersécurité",
    "csvStatus": "À contacter",
    "lastContactFr": "02/12/2026",
    "channel": "LinkedIn",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.8/10] | Prestataire informatique nantais spécialisé en infogérance, cybersécurité, Cloud & Collaboration, sauvegarde de données et dépannage pour PME (40 Rue La Tour d'Auvergne, 44200 Nantes, RCS Nantes 981 096 779, Tél. 02 59 38 02 20). Aucun email direct publié dans les mentions légales : passer via le formulaire officiel neoia.fr/contact ou par téléphone. | Candidature via portail web / LinkedIn (aucun email direct vérifié) | Contact : NEOIA SARL — 40 Rue La Tour d'Auvergne, 44200 ",
    "link": "https://www.neoia.fr/contact"
  },
  {
    "company": "6TM (Agences Angers / Beaucouzé & Nantes)",
    "city": "Beaucouzé / Angers (49) & Nantes (44)",
    "sector": "ESN / Conseil digital / Exploitation & Cybersécurité SI",
    "role": "Alternant Technicien Systèmes, Exploitation & Cybersécurité SI",
    "csvStatus": "À contacter",
    "lastContactFr": "02/12/2026",
    "channel": "LinkedIn",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.7/10] | Société de conseil en transformation numérique implantée à Beaucouzé (9 Rue James Watt, 49070 Beaucouzé, Tél. 02 59 52 02 53) et à Nantes (28bis Quai François Mitterrand, 44200 Nantes, Tél. 02 59 52 02 54), proposant des pôles 'Exploiter et faire évoluer' (MCO/exploitation) et 'Cybersécurité SI'. Portail de recrutement officiel actif sur careers.6tm.com/fr/6tm. | Candidature via portail web / LinkedIn (aucun email direct vérifié) | Contact : 6TM Angers (9 Rue James Watt, 49070",
    "link": "https://careers.6tm.com/fr/6tm"
  },
  {
    "company": "Kosmos (Siège Social — Nantes)",
    "city": "Nantes (44)",
    "sector": "Éditeur EdTech / Hébergement & Infogérance Cloud",
    "role": "Alternant Administrateur Systèmes, Infogérance Cloud & Support Éducation",
    "csvStatus": "À contacter",
    "lastContactFr": "02/12/2026",
    "channel": "LinkedIn",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.6/10] | Éditeur nantais de référence pour le monde de l'éducation (Groupe Septeo, >20 ans, solutions Skolengo / Moodle, 5 M d'utilisateurs dans 70 pays, Tél. 02 40 20 47 95). Propose des services dédiés d'Hébergement & Infogérance, Support & Maintenance Applicative et DevOps (outillage, déploiement, exploitation). Portail dédié sur kosmos-education.com/fr/emploi/proposez-votre-candidature. | Candidature via portail web / LinkedIn (aucun email direct vérifié) | Contact : Kosmos (Groupe",
    "link": "https://www.kosmos-education.com/fr/emploi/proposez-votre-candidature"
  },
  {
    "company": "Larivière / Groupe SIG France (DSI — Siège d'Angers)",
    "city": "Angers (49)",
    "sector": "Distribution Bâtiment / Grande DSI interne (Groupe SIG)",
    "role": "Alternant Technicien Support IT Niveaux 1 et 2 (Conversion offre CDI)",
    "csvStatus": "À contacter",
    "lastContactFr": "03/12/2026",
    "channel": "LinkedIn",
    "priorityLabel": "Haute",
    "notes": "[Score : 9.5/10] | Siège social de LARIVIERE (3 rue Jean Zay, 49004 Angers, Tél. 02 41 24 20 00), enseigne majeure du Groupe SIG France (1 400 collaborateurs, 145+ agences, certifié Top Employer 2025). Offre active 'Technicien Support IT - Niveaux 1 et 2' publiée le 03/12/2026 à Angers (49000) : ticketing N1/N2, Windows 11, Microsoft 365/Teams/SharePoint, déploiement postes et réseaux WAN/LAN/Wi-Fi/VPN/VoIP. Programme dédié alternants SIG Talent Club sur sigplc.nous-recrutons.fr/alternance/. | C",
    "link": "https://sigplc.nous-recrutons.fr/poste/gn911myw4u-technicien-support-it-niveaux-1-et-2/"
  },
  {
    "company": "Habitat 44 (OPH de Loire-Atlantique — DSI)",
    "city": "Nantes (44)",
    "sector": "Bailleur social public (EPIC — 150 collaborateurs) / DSI",
    "role": "Alternant Technicien Support Informatique, Systèmes et Réseaux (DSI)",
    "csvStatus": "À contacter",
    "lastContactFr": "03/12/2026",
    "channel": "LinkedIn",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.8/10] | Office Public de l'Habitat de Loire-Atlantique (150 collaborateurs, siège 3 Bd Alexandre Millerand, BP 50432, 44204 Nantes Cedex 2, Tél. 02 40 12 71 00). La page officielle habitat44.org/qui-sommes-nous/nous-rejoindre/ précise explicitement : 'L'office accompagne de nombreux jeunes en apprentissage ou en contrat de professionnalisation, notamment sur les métiers de la gestion locative et de l'informatique' et renvoie vers le formulaire dédié candidature-spontanee/. | Candidatu",
    "link": "https://www.habitat44.org/qui-sommes-nous/nous-rejoindre/candidature-spontanee/"
  },
  {
    "company": "Syxperiane (Agences Nantes et Vertou)",
    "city": "Nantes et Vertou (44)",
    "sector": "ESN / Infrastructure IT managée, Cloud, Cybersécurité et ERP",
    "role": "Alternant Technicien / Administrateur Infrastructures IT, Cloud et Cybersécurité",
    "csvStatus": "À contacter",
    "lastContactFr": "03/12/2026",
    "channel": "LinkedIn",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.8/10] | ESN intégratrice IT disposant de deux agences locales : 3 Mail du Front populaire (44200 Nantes) et 18 bis Avenue de la Vertonne (44120 Vertou). Pôles dédiés : Infrastructure IT managée, Hébergement Cloud, Cybersécurité, supervision et collaboratif. La page contact officielle invite à postuler exclusivement via le portail Welcome Kit syxperiane.welcomekit.co/. | Candidature via portail web / LinkedIn (aucun email direct vérifié) | Contact : Syxperiane — Agences Nantes (3 Mail ",
    "link": "https://syxperiane.welcomekit.co/"
  },
  {
    "company": "Centre Hospitalier du Haut-Anjou (Pôle Santé de Segré — DSI)",
    "city": "Segré-en-Anjou Bleu (49) / Château-Gontier",
    "sector": "Santé publique / Établissement hospitalier (Pôle Santé de Segré) — SIH",
    "role": "Alternant Technicien Informatique, Réseaux et Support SIH",
    "csvStatus": "À contacter",
    "lastContactFr": "03/12/2026",
    "channel": "LinkedIn",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.7/10] | Centre Hospitalier du Haut-Anjou (MCO, SSR, urgences, médico-social) couvrant le Nord-Ouest du Maine-et-Loire (Pôle Santé de Segré-en-Anjou Bleu reconstruit en 2016, à moins de 40 min d'Angers) et le Sud Mayenne (Château-Gontier, siège 1 quai Georges Lefèvre, Tél. 02 43 09 33 33), avec liens étroits avec le CHU d'Angers. Portail officiel de candidature spontanée : ch-hautanjou.nous-recrutons.fr/candidature-spontanee/. | Candidature via portail web / LinkedIn (aucun email direc",
    "link": "https://ch-hautanjou.nous-recrutons.fr/candidature-spontanee/"
  },
  {
    "company": "Ville d'Écouflant (Service Informatique)",
    "city": "Écouflant / Agglo d'Angers (49)",
    "sector": "Collectivité territoriale (1ère couronne Nord d'Angers)",
    "role": "Alternant Technicien Support Informatique, Systèmes et Réseaux",
    "csvStatus": "À contacter",
    "lastContactFr": "03/12/2026",
    "channel": "LinkedIn",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.6/10] | Commune de la 1ère couronne nord d'Angers (limitrophe Angers, Avrillé et Verrières-en-Anjou). La page officielle ecouflant.fr/la-mairie-recrute/ intègre un formulaire RH dédié proposant explicitement le choix 'type de candidature : candidature apprentissage' avec dépôt de CV et lettre de motivation. | Candidature via portail web / LinkedIn (aucun email direct vérifié) | Contact : Mairie d'Écouflant — 49000 Écouflant | Portail La mairie recrute : ecouflant.fr/la-mairie-recrute/",
    "link": "https://www.ecouflant.fr/la-mairie-recrute/"
  },
  {
    "company": "Ville de Mûrs-Érigné (Service Informatique)",
    "city": "Mûrs-Érigné / Agglo d'Angers (49)",
    "sector": "Collectivité territoriale (1ère couronne Sud d'Angers)",
    "role": "Alternant Technicien Support Informatique, Systèmes et Réseaux",
    "csvStatus": "À contacter",
    "lastContactFr": "03/12/2026",
    "channel": "LinkedIn",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.5/10] | Commune de la 1ère couronne sud d'Angers (limitrophe Les Ponts-de-Cé / Bouchemaine ; Hôtel de Ville, 5 chemin de Bellevue, CS 80015, 49610 Mûrs-Érigné). Dispose d'un formulaire RH officiel de candidature spontanée avec dépôt direct de CV et lettre de motivation sur murs-erigne.fr/candidature-spontanee/. | Candidature via portail web / LinkedIn (aucun email direct vérifié) | Contact : Hôtel de Ville de Mûrs-Érigné — 5 chemin de Bellevue, CS 80015, 49610 Mûrs-Érigné | Détecté le",
    "link": "https://www.murs-erigne.fr/candidature-spontanee/"
  },
  {
    "company": "Nantes Métropole Habitat (NMH — DSI)",
    "city": "Nantes (44)",
    "sector": "Bailleur social public (1er bailleur de Nantes Métropole) / DSI",
    "role": "Alternant Technicien Support Informatique, Systèmes et Réseaux (DSI)",
    "csvStatus": "À contacter",
    "lastContactFr": "03/12/2026",
    "channel": "LinkedIn",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.4/10] | Premier bailleur social public de Nantes Métropole (plus de 26 000 logements gérés et agences de proximité sur la métropole nantaise | Tél. 02 40 67 07 37). Portail carrières officiel dédié sur WeRecruit : careers.werecruit.io/fr/nantes-metropole-habitat (aucun email RH direct publié sur nmh.fr/mentions-legales/). | Candidature via portail web / LinkedIn (aucun email direct vérifié) | Contact : Nantes Métropole Habitat — Nantes (44) | Tél. 02 40 67 07 37 | Portail : careers.we",
    "link": "https://careers.werecruit.io/fr/nantes-metropole-habitat"
  },
  {
    "company": "Collège Jeanne d'Arc",
    "city": "Cholet (49)",
    "sector": "Éducation (Collège) — Parc informatique & Réseau",
    "role": "Alternant Technicien Support Informatique, Systèmes et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "19/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.6/10] | Établissement Collège (0490829K) à Cholet 49307 (49). Expérience similaire au Lycée de Rezé. | Email vérifié : cholet.jeannedarc@ec49.fr (Annuaire officiel data.education.gouv.fr (UAI 0490829K) (MX smtp.google.com vérifié)) | Contact : Collège Jeanne d'Arc — Cholet (49) | Détecté le 19/10/2026 | [Canal : Candidature spontanée (Annuaire officiel Éducation Nationale) | Priorité : P1 - Angers / Maine-et-Loire (49)]",
    "link": "http://jdarc-cholet.e-lyco.fr",
    "contactEmail": "cholet.jeannedarc@ec49.fr",
    "initialAppliedIso": "2026-10-19"
  },
  {
    "company": "Collège Saint-Augustin",
    "city": "Angers (49)",
    "sector": "Éducation (Collège) — Parc informatique & Réseau",
    "role": "Alternant Technicien Support Informatique, Systèmes et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "05/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.6/10] | Établissement Collège (0490844B) à Angers 49041 (49). Expérience similaire au Lycée de Rezé. | Email vérifié : college@staugustin.fr (Annuaire officiel data.education.gouv.fr (UAI 0490844B) (MX staugustin-fr.mail.protection.outlook.com vérifié)) | Contact : Collège Saint-Augustin — Angers (49) | Détecté le 05/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Éducation Nationale) | Priorité : P1 - Angers / Maine-et-Loire (49)]",
    "link": "https://staugustin.fr/pedagogies-college/une-ambition-pour-chacun-de-la-6eme-a-la-3eme/",
    "contactEmail": "college@staugustin.fr",
    "initialAppliedIso": "2026-11-05"
  },
  {
    "company": "Collège Saint-Benoît",
    "city": "Orée d'Anjou (49)",
    "sector": "Éducation (Collège) — Parc informatique & Réseau",
    "role": "Alternant Technicien Support Informatique, Systèmes et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "22/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.6/10] | Établissement Collège (0490856P) à Orée d'Anjou 49270 (49). Expérience similaire au Lycée de Rezé. | Email vérifié : contact@collegesaintbenoit.fr (Annuaire officiel data.education.gouv.fr (UAI 0490856P) (MX alt1.aspmx.l.google.com vérifié)) | Contact : Collège Saint-Benoît — Orée d'Anjou (49) | Détecté le 22/10/2026 | [Canal : Candidature spontanée (Annuaire officiel Éducation Nationale) | Priorité : P1 - Angers / Maine-et-Loire (49)]",
    "link": "http://collegesaintbenoit.anjou.e-lyco.fr",
    "contactEmail": "contact@collegesaintbenoit.fr",
    "initialAppliedIso": "2026-10-22"
  },
  {
    "company": "Collège Saint-Charles",
    "city": "Angers (49)",
    "sector": "Éducation (Collège) — Parc informatique & Réseau",
    "role": "Alternant Technicien Support Informatique, Systèmes et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "21/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.6/10] | Établissement Collège (0492004M) à Angers 49100 (49). Expérience similaire au Lycée de Rezé. | Email vérifié : contact@clg49stcharles.org (Annuaire officiel data.education.gouv.fr (UAI 0492004M) (MX mx4.ovh.net vérifié)) | Contact : Collège Saint-Charles — Angers (49) | Détecté le 21/10/2026 | [Canal : Candidature spontanée (Annuaire officiel Éducation Nationale) | Priorité : P1 - Angers / Maine-et-Loire (49)]",
    "link": "http://www.st-charles.e-lyco.fr/",
    "contactEmail": "contact@clg49stcharles.org",
    "initialAppliedIso": "2026-10-21"
  },
  {
    "company": "Collège Saint-Jean",
    "city": "Lys-Haut-Layon (49)",
    "sector": "Éducation (Collège) — Parc informatique & Réseau",
    "role": "Alternant Technicien Support Informatique, Systèmes et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "19/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.6/10] | Établissement Collège (0490881S) à Lys-Haut-Layon 49310 (49). Expérience similaire au Lycée de Rezé. | Email vérifié : secretariat@saintjeanvihiers.org (Annuaire officiel data.education.gouv.fr (UAI 0490881S) (MX saintjeanvihiers-org.mail.protection.outlook.com vérifié)) | Contact : Collège Saint-Jean — Lys-Haut-Layon (49) | Détecté le 19/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Éducation Nationale) | Priorité : P1 - Angers / Maine-et-Loire (49)]",
    "link": "https://saintjeanvihiers.org/",
    "contactEmail": "secretariat@saintjeanvihiers.org",
    "initialAppliedIso": "2026-11-19"
  },
  {
    "company": "Collège Saint-Jean de la Barre",
    "city": "Angers (49)",
    "sector": "Éducation (Collège) — Parc informatique & Réseau",
    "role": "Alternant Technicien Support Informatique, Systèmes et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "27/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.6/10] | Établissement Collège (0491641T) à Angers 49000 (49). Expérience similaire au Lycée de Rezé. | Email vérifié : secretariat@saintjeandelabarre.fr (Annuaire officiel data.education.gouv.fr (UAI 0491641T) (MX mxb.ovh.net vérifié)) | Contact : Collège Saint-Jean de la Barre — Angers (49) | Détecté le 27/10/2026 | [Canal : Candidature spontanée (Annuaire officiel Éducation Nationale) | Priorité : P1 - Angers / Maine-et-Loire (49)]",
    "link": "http://stjean-labarre.anjou.e-lyco.fr/",
    "contactEmail": "secretariat@saintjeandelabarre.fr",
    "initialAppliedIso": "2026-10-27"
  },
  {
    "company": "Collège Saint-Joseph",
    "city": "Doué-en-Anjou (49)",
    "sector": "Éducation (Collège) — Parc informatique & Réseau",
    "role": "Alternant Technicien Support Informatique, Systèmes et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "27/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.6/10] | Établissement Collège (0490863X) à Doué-en-Anjou 49700 (49). Expérience similaire au Lycée de Rezé. | Email vérifié : secretariat@stjosephdoue.fr (Annuaire officiel data.education.gouv.fr (UAI 0490863X) (MX aspmx3.googlemail.com vérifié)) | Contact : Collège Saint-Joseph — Doué-en-Anjou (49) | Détecté le 27/10/2026 | [Canal : Candidature spontanée (Annuaire officiel Éducation Nationale) | Priorité : P1 - Angers / Maine-et-Loire (49)]",
    "link": "http://collegesaintjosephdoue.anjou.e-lyco.fr/",
    "contactEmail": "secretariat@stjosephdoue.fr",
    "initialAppliedIso": "2026-10-27"
  },
  {
    "company": "Collège Saint-Vincent",
    "city": "Brissac Loire Aubance (49)",
    "sector": "Éducation (Collège) — Parc informatique & Réseau",
    "role": "Alternant Technicien Support Informatique, Systèmes et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "16/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.6/10] | Établissement Collège (0490853L) à Brissac Loire Aubance 49320 (49). Expérience similaire au Lycée de Rezé. | Email vérifié : secretariat@college-stvincent.org (Annuaire officiel data.education.gouv.fr (UAI 0490853L) (MX collegestvincent-org01i.mail.protection.outlook.com vérifié)) | Contact : Collège Saint-Vincent — Brissac Loire Aubance (49) | Détecté le 16/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Éducation Nationale) | Priorité : P1 - Angers / Maine-et-Lo",
    "link": "http://college-stvincent.org",
    "contactEmail": "secretariat@college-stvincent.org",
    "initialAppliedIso": "2026-11-16"
  },
  {
    "company": "Collège Urbain Mongazon",
    "city": "Angers (49)",
    "sector": "Éducation (Collège) — Parc informatique & Réseau",
    "role": "Alternant Technicien Support Informatique, Systèmes et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "08/12/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.6/10] | Établissement Collège (0491922Y) à Angers 49036 (49). Expérience similaire au Lycée de Rezé. | Email vérifié : secretariat-college@mongazon.org (Annuaire officiel data.education.gouv.fr (UAI 0491922Y) (MX vade-mx-fr02.hornetsecurity.com vérifié)) | Contact : Collège Urbain Mongazon — Angers (49) | Détecté le 08/12/2026 | [Canal : Candidature spontanée (Annuaire officiel Éducation Nationale) | Priorité : P1 - Angers / Maine-et-Loire (49)]",
    "link": "http://www.mongazon.org/",
    "contactEmail": "secretariat-college@mongazon.org",
    "initialAppliedIso": "2026-12-08"
  },
  {
    "company": "Collège privé Sainte-Émérance",
    "city": "Le Lion-d'Angers (49)",
    "sector": "Éducation (Collège) — Parc informatique & Réseau",
    "role": "Alternant Technicien Support Informatique, Systèmes et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "07/12/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.6/10] | Établissement Collège (0490866A) à Le Lion-d'Angers 49220 (49). Expérience similaire au Lycée de Rezé. | Email vérifié : direction@cfa-lelion.net (Annuaire officiel data.education.gouv.fr (UAI 0490866A) (MX mta-gw.infomaniak.ch vérifié)) | Contact : Collège privé Sainte-Émérance — Le Lion-d'Angers (49) | Détecté le 07/12/2026 | [Canal : Candidature spontanée (Annuaire officiel Éducation Nationale) | Priorité : P1 - Angers / Maine-et-Loire (49)]",
    "link": "http://college-francoisdassise.anjou.e-lyco.fr",
    "contactEmail": "direction@cfa-lelion.net",
    "initialAppliedIso": "2026-12-07"
  },
  {
    "company": "Cours privé Bienheureux Charles d'Autriche",
    "city": "Angers (49)",
    "sector": "Éducation (Collège) — Parc informatique & Réseau",
    "role": "Alternant Technicien Support Informatique, Systèmes et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "06/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.6/10] | Établissement Collège (0492437H) à Angers 49000 (49). Expérience similaire au Lycée de Rezé. | Email vérifié : direction@cours-bca.fr (Annuaire officiel data.education.gouv.fr (UAI 0492437H) (MX alt3.aspmx.l.google.com vérifié)) | Contact : Cours privé Bienheureux Charles d'Autriche — Angers (49) | Détecté le 06/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Éducation Nationale) | Priorité : P1 - Angers / Maine-et-Loire (49)]",
    "link": "https://www.education.gouv.fr/annuaire?keywords=0492437H",
    "contactEmail": "direction@cours-bca.fr",
    "initialAppliedIso": "2026-11-06"
  },
  {
    "company": "Ecole Silvya Terrade Angers",
    "city": "Angers (49)",
    "sector": "Éducation (Lycée) — Parc informatique & Réseau",
    "role": "Alternant Technicien Support Informatique, Systèmes et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "03/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.8/10] | Établissement Lycée (0492028N) à Angers 49000 (49). Expérience similaire au Lycée de Rezé. | Email vérifié : angers@ecoleterrade.com (Annuaire officiel data.education.gouv.fr (UAI 0492028N) (MX ecoleterrade-com.mail.protection.outlook.com vérifié)) | Contact : Ecole Silvya Terrade Angers — Angers (49) | Détecté le 03/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Éducation Nationale) | Priorité : P1 - Angers / Maine-et-Loire (49)]",
    "link": "https://www.education.gouv.fr/annuaire?keywords=0492028N",
    "contactEmail": "angers@ecoleterrade.com",
    "initialAppliedIso": "2026-11-03"
  },
  {
    "company": "Ecole de production - Institut de formation technique de l'Ouest",
    "city": "Cholet (49)",
    "sector": "Éducation (Lycée) — Parc informatique & Réseau",
    "role": "Alternant Technicien Support Informatique, Systèmes et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "20/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.8/10] | Établissement Lycée (0492486L) à Cholet 49300 (49). Expérience similaire au Lycée de Rezé. | Email vérifié : emmanuel.rouve@ifto.fr (Annuaire officiel data.education.gouv.fr (UAI 0492486L) (MX ifto-fr.mail.protection.outlook.com vérifié)) | Contact : Ecole de production - Institut de formation technique de l'Ouest — Cholet (49) | Détecté le 20/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Éducation Nationale) | Priorité : P1 - Angers / Maine-et-Loire (49)]",
    "link": "https://www.education.gouv.fr/annuaire?keywords=0492486L",
    "contactEmail": "emmanuel.rouve@ifto.fr",
    "initialAppliedIso": "2026-11-20"
  },
  {
    "company": "Ecole de production T'CAP T'PRO",
    "city": "Saumur (49)",
    "sector": "Éducation (Lycée) — Parc informatique & Réseau",
    "role": "Alternant Technicien Support Informatique, Systèmes et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "03/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.8/10] | Établissement Lycée (0492481F) à Saumur 49400 (49). Expérience similaire au Lycée de Rezé. | Email vérifié : contact@tcap-tpro.fr (Annuaire officiel data.education.gouv.fr (UAI 0492481F) (MX mx00.ionos.fr vérifié)) | Contact : Ecole de production T'CAP T'PRO — Saumur (49) | Détecté le 03/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Éducation Nationale) | Priorité : P1 - Angers / Maine-et-Loire (49)]",
    "link": "https://www.education.gouv.fr/annuaire?keywords=0492481F",
    "contactEmail": "contact@tcap-tpro.fr",
    "initialAppliedIso": "2026-11-03"
  },
  {
    "company": "Ecole secondaire privée Collège Maria Montessori d'Angers",
    "city": "Angers (49)",
    "sector": "Éducation (Collège) — Parc informatique & Réseau",
    "role": "Alternant Technicien Support Informatique, Systèmes et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "19/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.6/10] | Établissement Collège (0492530J) à Angers 49000 (49). Expérience similaire au Lycée de Rezé. | Email vérifié : information@ecole-emma.fr (Annuaire officiel data.education.gouv.fr (UAI 0492530J) (MX mx3.mail.ovh.net vérifié)) | Contact : Ecole secondaire privée Collège Maria Montessori d'Angers — Angers (49) | Détecté le 19/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Éducation Nationale) | Priorité : P1 - Angers / Maine-et-Loire (49)]",
    "link": "https://www.education.gouv.fr/annuaire?keywords=0492530J",
    "contactEmail": "information@ecole-emma.fr",
    "initialAppliedIso": "2026-11-19"
  },
  {
    "company": "Ecole secondaire privée Le Bois Robert",
    "city": "Bécon-les-Granits (49)",
    "sector": "Éducation (Lycée) — Parc informatique & Réseau",
    "role": "Alternant Technicien Support Informatique, Systèmes et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "02/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.8/10] | Établissement Lycée (0490950S) à Bécon-les-Granits 49370 (49). Expérience similaire au Lycée de Rezé. | Email vérifié : secretariat@boisrobert.com (Annuaire officiel data.education.gouv.fr (UAI 0490950S) (MX mail-fr.securemail.pro vérifié)) | Contact : Ecole secondaire privée Le Bois Robert — Bécon-les-Granits (49) | Détecté le 02/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Éducation Nationale) | Priorité : P1 - Angers / Maine-et-Loire (49)]",
    "link": "https://www.education.gouv.fr/annuaire?keywords=0490950S",
    "contactEmail": "secretariat@boisrobert.com",
    "initialAppliedIso": "2026-11-02"
  },
  {
    "company": "Ecole secondaire professionnelle privée SANTELIA FORMATIVES ANGERS",
    "city": "Beaucouzé (49)",
    "sector": "Éducation (Lycée) — Parc informatique & Réseau",
    "role": "Alternant Technicien Support Informatique, Systèmes et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "20/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.8/10] | Établissement Lycée (0492516U) à Beaucouzé 49070 (49). Expérience similaire au Lycée de Rezé. | Email vérifié : franck.mahe@igc-angers.formatives.net (Annuaire officiel data.education.gouv.fr (UAI 0492516U) (MX igcangers-formatives-net0i.mail.protection.outlook.com vérifié)) | Contact : Ecole secondaire professionnelle privée SANTELIA FORMATIVES ANGERS — Beaucouzé (49) | Détecté le 20/10/2026 | [Canal : Candidature spontanée (Annuaire officiel Éducation Nationale) | Priorité :",
    "link": "https://www.education.gouv.fr/annuaire?keywords=0492516U",
    "contactEmail": "franck.mahe@igc-angers.formatives.net",
    "initialAppliedIso": "2026-10-20"
  },
  {
    "company": "Ecole technique privée de production - AGAPE",
    "city": "Angers (49)",
    "sector": "Éducation (Lycée) — Parc informatique & Réseau",
    "role": "Alternant Technicien Support Informatique, Systèmes et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "28/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.8/10] | Établissement Lycée (0492449W) à Angers 49000 (49). Expérience similaire au Lycée de Rezé. | Email vérifié : direction.agape@unionpourlenfance.com (Annuaire officiel data.education.gouv.fr (UAI 0492449W) (MX unionpourlenfance-com.mail.protection.outlook.com vérifié)) | Contact : Ecole technique privée de production - AGAPE — Angers (49) | Détecté le 28/10/2026 | [Canal : Candidature spontanée (Annuaire officiel Éducation Nationale) | Priorité : P1 - Angers / Maine-et-Loire (49",
    "link": "https://www.education.gouv.fr/annuaire?keywords=0492449W",
    "contactEmail": "direction.agape@unionpourlenfance.com",
    "initialAppliedIso": "2026-10-28"
  },
  {
    "company": "Foyer Saint Thomas d'Aquin",
    "city": "Avrillé (49)",
    "sector": "Éducation (Lycée) — Parc informatique & Réseau",
    "role": "Alternant Technicien Support Informatique, Systèmes et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "23/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.8/10] | Établissement Lycée (0492344G) à Avrillé 49240 (49). Expérience similaire au Lycée de Rezé. | Email vérifié : syndic1.avrille@proton.me (Annuaire officiel data.education.gouv.fr (UAI 0492344G) (MX mail.protonmail.ch vérifié)) | Contact : Foyer Saint Thomas d'Aquin — Avrillé (49) | Détecté le 23/10/2026 | [Canal : Candidature spontanée (Annuaire officiel Éducation Nationale) | Priorité : P1 - Angers / Maine-et-Loire (49)]",
    "link": "https://www.education.gouv.fr/annuaire?keywords=0492344G",
    "contactEmail": "syndic1.avrille@proton.me",
    "initialAppliedIso": "2026-10-23"
  },
  {
    "company": "IMAGINE MONTESSORI",
    "city": "Angers (49)",
    "sector": "Éducation (Collège) — Parc informatique & Réseau",
    "role": "Alternant Technicien Support Informatique, Systèmes et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "09/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.6/10] | Établissement Collège (0492423T) à Angers 49000 (49). Expérience similaire au Lycée de Rezé. | Email vérifié : nathalie@imagine-montessori.fr (Annuaire officiel data.education.gouv.fr (UAI 0492423T) (MX aspmx2.googlemail.com vérifié)) | Contact : IMAGINE MONTESSORI — Angers (49) | Détecté le 09/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Éducation Nationale) | Priorité : P1 - Angers / Maine-et-Loire (49)]",
    "link": "https://www.education.gouv.fr/annuaire?keywords=0492423T",
    "contactEmail": "nathalie@imagine-montessori.fr",
    "initialAppliedIso": "2026-11-09"
  },
  {
    "company": "INSTITUT DE BIJOUTERIE",
    "city": "Saumur (49)",
    "sector": "Éducation (Lycée) — Parc informatique & Réseau",
    "role": "Alternant Technicien Support Informatique, Systèmes et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "28/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.8/10] | Établissement Lycée (0492342E) à Saumur 49400 (49). Expérience similaire au Lycée de Rezé. | Email vérifié : ibs@maineetloire.cci.fr (Annuaire officiel data.education.gouv.fr (UAI 0492342E) (MX maineetloire-cci-fr.mail.protection.outlook.com vérifié)) | Contact : INSTITUT DE BIJOUTERIE — Saumur (49) | Détecté le 28/10/2026 | [Canal : Candidature spontanée (Annuaire officiel Éducation Nationale) | Priorité : P1 - Angers / Maine-et-Loire (49)]",
    "link": "https://www.education.gouv.fr/annuaire?keywords=0492342E",
    "contactEmail": "ibs@maineetloire.cci.fr",
    "initialAppliedIso": "2026-10-28"
  },
  {
    "company": "Lycée Le Champ Blanc",
    "city": "Sèvremoine (49)",
    "sector": "Éducation (Lycée) — Parc informatique & Réseau",
    "role": "Alternant Technicien Support Informatique, Systèmes et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "04/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.8/10] | Établissement Lycée (0490952U) à Sèvremoine 49710 (49). Expérience similaire au Lycée de Rezé. | Email vérifié : secretariat@lycee-champblanc.net (Annuaire officiel data.education.gouv.fr (UAI 0490952U) (MX aspmx.l.google.com vérifié)) | Contact : Lycée Le Champ Blanc — Sèvremoine (49) | Détecté le 04/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Éducation Nationale) | Priorité : P1 - Angers / Maine-et-Loire (49)]",
    "link": "http://www.lycee-champblanc.net",
    "contactEmail": "secretariat@lycee-champblanc.net",
    "initialAppliedIso": "2026-11-04"
  },
  {
    "company": "Lycée Notre-Dame",
    "city": "Chemillé-en-Anjou (49)",
    "sector": "Éducation (Lycée) — Parc informatique & Réseau",
    "role": "Alternant Technicien Support Informatique, Systèmes et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "23/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.8/10] | Établissement Lycée (0490837U) à Chemillé-en-Anjou 49120 (49). Expérience similaire au Lycée de Rezé. | Email vérifié : secretariat@clnd49.org (Annuaire officiel data.education.gouv.fr (UAI 0490837U) (MX clnd49-org.mail.protection.outlook.com vérifié)) | Contact : Lycée Notre-Dame — Chemillé-en-Anjou (49) | Détecté le 23/10/2026 | [Canal : Candidature spontanée (Annuaire officiel Éducation Nationale) | Priorité : P1 - Angers / Maine-et-Loire (49)]",
    "link": "https://notredamelasalle.fr/",
    "contactEmail": "secretariat@clnd49.org",
    "initialAppliedIso": "2026-10-23"
  },
  {
    "company": "Lycée Notre-Dame d'Orveau",
    "city": "Segré-en-Anjou Bleu (49)",
    "sector": "Éducation (Lycée) — Parc informatique & Réseau",
    "role": "Alternant Technicien Support Informatique, Systèmes et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "21/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.8/10] | Établissement Lycée (0490834R) à Segré-en-Anjou Bleu 49500 (49). Expérience similaire au Lycée de Rezé. | Email vérifié : secretariat@orveau.com (Annuaire officiel data.education.gouv.fr (UAI 0490834R) (MX smtp.google.com vérifié)) | Contact : Lycée Notre-Dame d'Orveau — Segré-en-Anjou Bleu (49) | Détecté le 21/10/2026 | [Canal : Candidature spontanée (Annuaire officiel Éducation Nationale) | Priorité : P1 - Angers / Maine-et-Loire (49)]",
    "link": "http://www.orveau.com",
    "contactEmail": "secretariat@orveau.com",
    "initialAppliedIso": "2026-10-21"
  },
  {
    "company": "Lycée Saint-Louis",
    "city": "Saumur (49)",
    "sector": "Éducation (Lycée) — Parc informatique & Réseau",
    "role": "Alternant Technicien Support Informatique, Systèmes et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "26/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.8/10] | Établissement Lycée (0490838V) à Saumur 49400 (49). Expérience similaire au Lycée de Rezé. | Email vérifié : contact@stlouis49.org (Annuaire officiel data.education.gouv.fr (UAI 0490838V) (MX stlouis49-org.mail.protection.outlook.com vérifié)) | Contact : Lycée Saint-Louis — Saumur (49) | Détecté le 26/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Éducation Nationale) | Priorité : P1 - Angers / Maine-et-Loire (49)]",
    "link": "https://stlouis49.org/",
    "contactEmail": "contact@stlouis49.org",
    "initialAppliedIso": "2026-11-26"
  },
  {
    "company": "Lycée général et technologique privé Saint-Benoît",
    "city": "Angers (49)",
    "sector": "Éducation (Lycée) — Parc informatique & Réseau",
    "role": "Alternant Technicien Support Informatique, Systèmes et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "10/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.8/10] | Établissement Lycée (0492532L) à Angers 49100 (49). Expérience similaire au Lycée de Rezé. | Email vérifié : accueil.collegiale@essb.fr (Annuaire officiel data.education.gouv.fr (UAI 0492532L) (MX aspmx.l.google.com vérifié)) | Contact : Lycée général et technologique privé Saint-Benoît — Angers (49) | Détecté le 10/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Éducation Nationale) | Priorité : P1 - Angers / Maine-et-Loire (49)]",
    "link": "https://saintbenoitangers.org",
    "contactEmail": "accueil.collegiale@essb.fr",
    "initialAppliedIso": "2026-11-10"
  },
  {
    "company": "Lycée professionnel et technologique privé Les Ardilliers",
    "city": "Saumur (49)",
    "sector": "Éducation (Lycée) — Parc informatique & Réseau",
    "role": "Alternant Technicien Support Informatique, Systèmes et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "05/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.8/10] | Établissement Lycée (0490910Y) à Saumur 49421 (49). Expérience similaire au Lycée de Rezé. | Email vérifié : contact@les-ardilliers.org (Annuaire officiel data.education.gouv.fr (UAI 0490910Y) (MX fb.mail.gandi.net vérifié)) | Contact : Lycée professionnel et technologique privé Les Ardilliers — Saumur (49) | Détecté le 05/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Éducation Nationale) | Priorité : P1 - Angers / Maine-et-Loire (49)]",
    "link": "http://les-ardilliers.org",
    "contactEmail": "contact@les-ardilliers.org",
    "initialAppliedIso": "2026-11-05"
  },
  {
    "company": "Centre éducatif nantais pour jeunes sportifs",
    "city": "La Chapelle-sur-Erdre (44)",
    "sector": "Éducation (Lycée) — Parc informatique & Réseau",
    "role": "Alternant Technicien Support Informatique, Systèmes et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "07/12/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.4/10] | Établissement Lycée (0442083A) à La Chapelle-sur-Erdre 44240 (44). Expérience similaire au Lycée de Rezé. | Email vérifié : contact@cens44.fr (Annuaire officiel data.education.gouv.fr (UAI 0442083A) (MX cens44-fr.mail.protection.outlook.com vérifié)) | Contact : Centre éducatif nantais pour jeunes sportifs — La Chapelle-sur-Erdre (44) | Détecté le 07/12/2026 | [Canal : Candidature spontanée (Annuaire officiel Éducation Nationale) | Priorité : P2 - Nantes / Loire-Atlantique (44",
    "link": "http://www.cens44.fr",
    "contactEmail": "contact@cens44.fr",
    "initialAppliedIso": "2026-12-07"
  },
  {
    "company": "Collège Immaculée Conception - La Salle",
    "city": "Clisson (44)",
    "sector": "Éducation (Collège) — Parc informatique & Réseau",
    "role": "Alternant Technicien Support Informatique, Systèmes et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "09/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.2/10] | Établissement Collège (0440188R) à Clisson 44190 (44). Expérience similaire au Lycée de Rezé. | Email vérifié : contact@sfic44.fr (Annuaire officiel data.education.gouv.fr (UAI 0440188R) (MX sfic44-fr.mail.protection.outlook.com vérifié)) | Contact : Collège Immaculée Conception - La Salle — Clisson (44) | Détecté le 09/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Éducation Nationale) | Priorité : P2 - Nantes / Loire-Atlantique (44)]",
    "link": "http://www.college-immaculee-clisson.fr",
    "contactEmail": "contact@sfic44.fr",
    "initialAppliedIso": "2026-11-09"
  },
  {
    "company": "Collège La Salle - Saint-Laurent",
    "city": "Blain (44)",
    "sector": "Éducation (Collège) — Parc informatique & Réseau",
    "role": "Alternant Technicien Support Informatique, Systèmes et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "09/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.2/10] | Établissement Collège (0440182J) à Blain 44130 (44). Expérience similaire au Lycée de Rezé. | Email vérifié : accueil@stlaurent-blain.fr (Annuaire officiel data.education.gouv.fr (UAI 0440182J) (MX stlaurentblain-fr02c.mail.protection.outlook.com vérifié)) | Contact : Collège La Salle - Saint-Laurent — Blain (44) | Détecté le 09/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Éducation Nationale) | Priorité : P2 - Nantes / Loire-Atlantique (44)]",
    "link": "http://www.stlaurent-blain.fr",
    "contactEmail": "accueil@stlaurent-blain.fr",
    "initialAppliedIso": "2026-11-09"
  },
  {
    "company": "Collège Notre-Dame",
    "city": "Le Loroux-Bottereau (44)",
    "sector": "Éducation (Collège) — Parc informatique & Réseau",
    "role": "Alternant Technicien Support Informatique, Systèmes et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "03/12/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.2/10] | Établissement Collège (0440200D) à Le Loroux-Bottereau 44430 (44). Expérience similaire au Lycée de Rezé. | Email vérifié : accueil@ndloroux.fr (Annuaire officiel data.education.gouv.fr (UAI 0440200D) (MX alt1.aspmx.l.google.com vérifié)) | Contact : Collège Notre-Dame — Le Loroux-Bottereau (44) | Détecté le 03/12/2026 | [Canal : Candidature spontanée (Annuaire officiel Éducation Nationale) | Priorité : P2 - Nantes / Loire-Atlantique (44)]",
    "link": "http://nd-leloroux.e-lyco.fr/",
    "contactEmail": "accueil@ndloroux.fr",
    "initialAppliedIso": "2026-12-03"
  },
  {
    "company": "Collège Notre-Dame de Toutes Aides",
    "city": "Nantes (44)",
    "sector": "Éducation (Collège) — Parc informatique & Réseau",
    "role": "Alternant Technicien Support Informatique, Systèmes et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "16/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.2/10] | Établissement Collège (0441935P) à Nantes 44319 (44). Expérience similaire au Lycée de Rezé. | Email vérifié : secretariat@ndtoutesaides.fr (Annuaire officiel data.education.gouv.fr (UAI 0441935P) (MX alt2.aspmx.l.google.com vérifié)) | Contact : Collège Notre-Dame de Toutes Aides — Nantes (44) | Détecté le 16/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Éducation Nationale) | Priorité : P2 - Nantes / Loire-Atlantique (44)]",
    "link": "http://www.ndtoutesaides.fr",
    "contactEmail": "secretariat@ndtoutesaides.fr",
    "initialAppliedIso": "2026-11-16"
  },
  {
    "company": "Collège Saint-Joseph du Loquidy",
    "city": "Nantes (44)",
    "sector": "Éducation (Collège) — Parc informatique & Réseau",
    "role": "Alternant Technicien Support Informatique, Systèmes et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "06/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.2/10] | Établissement Collège (0441931K) à Nantes 44322 (44). Expérience similaire au Lycée de Rezé. | Email vérifié : administration@loquidy.net (Annuaire officiel data.education.gouv.fr (UAI 0441931K) (MX loquidy-net.mail.protection.outlook.com vérifié)) | Contact : Collège Saint-Joseph du Loquidy — Nantes (44) | Détecté le 06/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Éducation Nationale) | Priorité : P2 - Nantes / Loire-Atlantique (44)]",
    "link": "https://www.loquidy.net",
    "contactEmail": "administration@loquidy.net",
    "initialAppliedIso": "2026-11-06"
  },
  {
    "company": "Collège Theophane Venard",
    "city": "Nantes (44)",
    "sector": "Éducation (Collège) — Parc informatique & Réseau",
    "role": "Alternant Technicien Support Informatique, Systèmes et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "19/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.2/10] | Établissement Collège (0440211R) à Nantes 44100 (44). Expérience similaire au Lycée de Rezé. | Email vérifié : nantes.st-theophane-venard@ec44.fr (Annuaire officiel data.education.gouv.fr (UAI 0440211R) (MX ec44-fr.mail.protection.outlook.com vérifié)) | Contact : Collège Theophane Venard — Nantes (44) | Détecté le 19/10/2026 | [Canal : Candidature spontanée (Annuaire officiel Éducation Nationale) | Priorité : P2 - Nantes / Loire-Atlantique (44)]",
    "link": "http://tvenard.loire-atlantique.e-lyco.fr",
    "contactEmail": "nantes.st-theophane-venard@ec44.fr",
    "initialAppliedIso": "2026-10-19"
  },
  {
    "company": "Collège de Bretagne",
    "city": "Nantes (44)",
    "sector": "Éducation (Collège) — Parc informatique & Réseau",
    "role": "Alternant Technicien Support Informatique, Systèmes et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "19/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.2/10] | Établissement Collège (0442119P) à Nantes 44300 (44). Expérience similaire au Lycée de Rezé. | Email vérifié : contact@lyceecollegedebretagne.com (Annuaire officiel data.education.gouv.fr (UAI 0442119P) (MX mx3.mail.ovh.net vérifié)) | Contact : Collège de Bretagne — Nantes (44) | Détecté le 19/10/2026 | [Canal : Candidature spontanée (Annuaire officiel Éducation Nationale) | Priorité : P2 - Nantes / Loire-Atlantique (44)]",
    "link": "https://bretagne.paysdelaloire.e-lyco.fr/",
    "contactEmail": "contact@lyceecollegedebretagne.com",
    "initialAppliedIso": "2026-10-19"
  },
  {
    "company": "Collège privé La Ruche Bleue",
    "city": "Pontchâteau (44)",
    "sector": "Éducation (Collège) — Parc informatique & Réseau",
    "role": "Alternant Technicien Support Informatique, Systèmes et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "03/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.2/10] | Établissement Collège (0442950T) à Pontchâteau 44160 (44). Expérience similaire au Lycée de Rezé. | Email vérifié : contact@ecolelaruchebleue.fr (Annuaire officiel data.education.gouv.fr (UAI 0442950T) (MX mail-fr.securemail.pro vérifié)) | Contact : Collège privé La Ruche Bleue — Pontchâteau (44) | Détecté le 03/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Éducation Nationale) | Priorité : P2 - Nantes / Loire-Atlantique (44)]",
    "link": "https://www.education.gouv.fr/annuaire?keywords=0442950T",
    "contactEmail": "contact@ecolelaruchebleue.fr",
    "initialAppliedIso": "2026-11-03"
  },
  {
    "company": "Collège privé extraordinaire",
    "city": "La Chapelle-sur-Erdre (44)",
    "sector": "Éducation (Collège) — Parc informatique & Réseau",
    "role": "Alternant Technicien Support Informatique, Systèmes et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "12/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.2/10] | Établissement Collège (0442895H) à La Chapelle-sur-Erdre 44240 (44). Expérience similaire au Lycée de Rezé. | Email vérifié : direction@collegeextraordinaire.org (Annuaire officiel data.education.gouv.fr (UAI 0442895H) (MX mx2.mail.ovh.net vérifié)) | Contact : Collège privé extraordinaire — La Chapelle-sur-Erdre (44) | Détecté le 12/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Éducation Nationale) | Priorité : P2 - Nantes / Loire-Atlantique (44)]",
    "link": "https://www.education.gouv.fr/annuaire?keywords=0442895H",
    "contactEmail": "direction@collegeextraordinaire.org",
    "initialAppliedIso": "2026-11-12"
  },
  {
    "company": "Ecole 2nd degré général privée Nyoiseau",
    "city": "La Plaine-sur-Mer (44)",
    "sector": "Éducation (Lycée) — Parc informatique & Réseau",
    "role": "Alternant Technicien Support Informatique, Systèmes et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "08/12/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.4/10] | Établissement Lycée (0442989K) à La Plaine-sur-Mer 44770 (44). Expérience similaire au Lycée de Rezé. | Email vérifié : contact@ecole-nyoiseau.fr (Annuaire officiel data.education.gouv.fr (UAI 0442989K) (MX mx3.mail.ovh.net vérifié)) | Contact : Ecole 2nd degré général privée Nyoiseau — La Plaine-sur-Mer (44) | Détecté le 08/12/2026 | [Canal : Candidature spontanée (Annuaire officiel Éducation Nationale) | Priorité : P2 - Nantes / Loire-Atlantique (44)]",
    "link": "https://www.education.gouv.fr/annuaire?keywords=0442989K",
    "contactEmail": "contact@ecole-nyoiseau.fr",
    "initialAppliedIso": "2026-12-08"
  },
  {
    "company": "Ecole Secondaire Privée Cours Charlier",
    "city": "Nantes (44)",
    "sector": "Éducation (Collège) — Parc informatique & Réseau",
    "role": "Alternant Technicien Support Informatique, Systèmes et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "20/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.2/10] | Établissement Collège (0442535S) à Nantes 44000 (44). Expérience similaire au Lycée de Rezé. | Email vérifié : secretariat@courscharlier.com (Annuaire officiel data.education.gouv.fr (UAI 0442535S) (MX mx2.mail.ovh.net vérifié)) | Contact : Ecole Secondaire Privée Cours Charlier — Nantes (44) | Détecté le 20/10/2026 | [Canal : Candidature spontanée (Annuaire officiel Éducation Nationale) | Priorité : P2 - Nantes / Loire-Atlantique (44)]",
    "link": "https://www.education.gouv.fr/annuaire?keywords=0442535S",
    "contactEmail": "secretariat@courscharlier.com",
    "initialAppliedIso": "2026-10-20"
  },
  {
    "company": "Ecole Secondaire privée Sainte Catherine de Sienne",
    "city": "Nantes (44)",
    "sector": "Éducation (Collège) — Parc informatique & Réseau",
    "role": "Alternant Technicien Support Informatique, Systèmes et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "07/12/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.2/10] | Établissement Collège (0442882U) à Nantes 44300 (44). Expérience similaire au Lycée de Rezé. | Email vérifié : secretariat.ste-catherine@dominicaines.fr (Annuaire officiel data.education.gouv.fr (UAI 0442882U) (MX mxb.ovh.net vérifié)) | Contact : Ecole Secondaire privée Sainte Catherine de Sienne — Nantes (44) | Détecté le 07/12/2026 | [Canal : Candidature spontanée (Annuaire officiel Éducation Nationale) | Priorité : P2 - Nantes / Loire-Atlantique (44)]",
    "link": "https://www.education.gouv.fr/annuaire?keywords=0442882U",
    "contactEmail": "secretariat.ste-catherine@dominicaines.fr",
    "initialAppliedIso": "2026-12-07"
  },
  {
    "company": "Ecole de Production Groupe ICAM",
    "city": "Carquefou (44)",
    "sector": "Éducation (Lycée) — Parc informatique & Réseau",
    "role": "Alternant Technicien Support Informatique, Systèmes et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "27/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.4/10] | Établissement Lycée (0442813U) à Carquefou 44470 (44). Expérience similaire au Lycée de Rezé. | Email vérifié : edp.nantes@icam.fr (Annuaire officiel data.education.gouv.fr (UAI 0442813U) (MX aspmx.l.google.com vérifié)) | Contact : Ecole de Production Groupe ICAM — Carquefou (44) | Détecté le 27/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Éducation Nationale) | Priorité : P2 - Nantes / Loire-Atlantique (44)]",
    "link": "https://www.education.gouv.fr/annuaire?keywords=0442813U",
    "contactEmail": "edp.nantes@icam.fr",
    "initialAppliedIso": "2026-11-27"
  },
  {
    "company": "Ecole secondaire privée Collège Cours Racine",
    "city": "Legé (44)",
    "sector": "Éducation (Collège) — Parc informatique & Réseau",
    "role": "Alternant Technicien Support Informatique, Systèmes et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "22/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.2/10] | Établissement Collège (0443037M) à Legé 44650 (44). Expérience similaire au Lycée de Rezé. | Email vérifié : contact@lecoursracine.fr (Annuaire officiel data.education.gouv.fr (UAI 0443037M) (MX mx2.hostinger.com vérifié)) | Contact : Ecole secondaire privée Collège Cours Racine — Legé (44) | Détecté le 22/10/2026 | [Canal : Candidature spontanée (Annuaire officiel Éducation Nationale) | Priorité : P2 - Nantes / Loire-Atlantique (44)]",
    "link": "https://www.education.gouv.fr/annuaire?keywords=0443037M",
    "contactEmail": "contact@lecoursracine.fr",
    "initialAppliedIso": "2026-10-22"
  },
  {
    "company": "Ecole secondaire privée Saint-Martin",
    "city": "Château-Thébaud (44)",
    "sector": "Éducation (Collège) — Parc informatique & Réseau",
    "role": "Alternant Technicien Support Informatique, Systèmes et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "08/12/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.2/10] | Établissement Collège (0442767U) à Château-Thébaud 44690 (44). Expérience similaire au Lycée de Rezé. | Email vérifié : 44e.laplaceliere@fsspx.fr (Annuaire officiel data.education.gouv.fr (UAI 0442767U) (MX fsspx-fr.mail.protection.outlook.com vérifié)) | Contact : Ecole secondaire privée Saint-Martin — Château-Thébaud (44) | Détecté le 08/12/2026 | [Canal : Candidature spontanée (Annuaire officiel Éducation Nationale) | Priorité : P2 - Nantes / Loire-Atlantique (44)]",
    "link": "https://www.education.gouv.fr/annuaire?keywords=0442767U",
    "contactEmail": "44e.laplaceliere@fsspx.fr",
    "initialAppliedIso": "2026-12-08"
  },
  {
    "company": "Ecole secondaire professionnelle privée Nantes Académie Coiffure",
    "city": "Nantes (44)",
    "sector": "Éducation (Lycée) — Parc informatique & Réseau",
    "role": "Alternant Technicien Support Informatique, Systèmes et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "12/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.4/10] | Établissement Lycée (0442412H) à Nantes 44000 (44). Expérience similaire au Lycée de Rezé. | Email vérifié : contact@nac44.com (Annuaire officiel data.education.gouv.fr (UAI 0442412H) (MX vade-mx-eu-fallback02.hornetsecurity.com vérifié)) | Contact : Ecole secondaire professionnelle privée Nantes Académie Coiffure — Nantes (44) | Détecté le 12/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Éducation Nationale) | Priorité : P2 - Nantes / Loire-Atlantique (44)]",
    "link": "https://www.education.gouv.fr/annuaire?keywords=0442412H",
    "contactEmail": "contact@nac44.com",
    "initialAppliedIso": "2026-11-12"
  },
  {
    "company": "Ecole secondaire professionnelle privée Wood Up",
    "city": "Châteaubriant (44)",
    "sector": "Éducation (Lycée) — Parc informatique & Réseau",
    "role": "Alternant Technicien Support Informatique, Systèmes et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "06/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.4/10] | Établissement Lycée (0442995S) à Châteaubriant 44110 (44). Expérience similaire au Lycée de Rezé. | Email vérifié : ecole@woodup-edp.fr (Annuaire officiel data.education.gouv.fr (UAI 0442995S) (MX vade-mx-eu-fallback01.hornetsecurity.com vérifié)) | Contact : Ecole secondaire professionnelle privée Wood Up — Châteaubriant (44) | Détecté le 06/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Éducation Nationale) | Priorité : P2 - Nantes / Loire-Atlantique (44)]",
    "link": "https://www.education.gouv.fr/annuaire?keywords=0442995S",
    "contactEmail": "ecole@woodup-edp.fr",
    "initialAppliedIso": "2026-11-06"
  },
  {
    "company": "Institut d'éducation motrice et de formation professionnelle La Grillonnais",
    "city": "Basse-Goulaine (44)",
    "sector": "Éducation (Lycée) — Parc informatique & Réseau",
    "role": "Alternant Technicien Support Informatique, Systèmes et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "26/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.4/10] | Établissement Lycée (0441781X) à Basse-Goulaine 44115 (44). Expérience similaire au Lycée de Rezé. | Email vérifié : iem.basse-goulaine@apf.asso.fr (Annuaire officiel data.education.gouv.fr (UAI 0441781X) (MX apf-asso-fr.mail.protection.outlook.com vérifié)) | Contact : Institut d'éducation motrice et de formation professionnelle La Grillonnais — Basse-Goulaine (44) | Détecté le 26/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Éducation Nationale) | Priorité : P2",
    "link": "http://la-grillonnais.apf-francehandicap.org/",
    "contactEmail": "iem.basse-goulaine@apf.asso.fr",
    "initialAppliedIso": "2026-11-26"
  },
  {
    "company": "Institut des métiers de l'enseignement supérieur",
    "city": "Nantes (44)",
    "sector": "Éducation (Lycée) — Parc informatique & Réseau",
    "role": "Alternant Technicien Support Informatique, Systèmes et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "13/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.4/10] | Établissement Lycée (0440254M) à Nantes 44021 (44). Expérience similaire au Lycée de Rezé. | Email vérifié : contact@ims-nantes.com (Annuaire officiel data.education.gouv.fr (UAI 0440254M) (MX imsnantes-com0i.mail.eo.outlook.com vérifié)) | Contact : Institut des métiers de l'enseignement supérieur — Nantes (44) | Détecté le 13/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Éducation Nationale) | Priorité : P2 - Nantes / Loire-Atlantique (44)]",
    "link": "http://www.ims-nantes.com",
    "contactEmail": "contact@ims-nantes.com",
    "initialAppliedIso": "2026-11-13"
  },
  {
    "company": "Lycée Externat Chavagnes",
    "city": "Nantes (44)",
    "sector": "Éducation (Lycée) — Parc informatique & Réseau",
    "role": "Alternant Technicien Support Informatique, Systèmes et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "28/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.4/10] | Établissement Lycée (0442699V) à Nantes 44042 (44). Expérience similaire au Lycée de Rezé. | Email vérifié : secretariat-externat@externat-chavagnes.com (Annuaire officiel data.education.gouv.fr (UAI 0442699V) (MX externatchavagnes-com02b.mail.protection.outlook.com vérifié)) | Contact : Lycée Externat Chavagnes — Nantes (44) | Détecté le 28/10/2026 | [Canal : Candidature spontanée (Annuaire officiel Éducation Nationale) | Priorité : P2 - Nantes / Loire-Atlantique (44)]",
    "link": "http://www.externat-chavagnes.com",
    "contactEmail": "secretariat-externat@externat-chavagnes.com",
    "initialAppliedIso": "2026-10-28"
  },
  {
    "company": "Lycée La Perverie",
    "city": "Nantes (44)",
    "sector": "Éducation (Lycée) — Parc informatique & Réseau",
    "role": "Alternant Technicien Support Informatique, Systèmes et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "09/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.4/10] | Établissement Lycée (0440172Y) à Nantes 44322 (44). Expérience similaire au Lycée de Rezé. | Email vérifié : sec.secondaire@perverie.com (Annuaire officiel data.education.gouv.fr (UAI 0440172Y) (MX mx00.ionos.fr vérifié)) | Contact : Lycée La Perverie — Nantes (44) | Détecté le 09/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Éducation Nationale) | Priorité : P2 - Nantes / Loire-Atlantique (44)]",
    "link": "https://www.la-perverie.fr/",
    "contactEmail": "sec.secondaire@perverie.com",
    "initialAppliedIso": "2026-11-09"
  },
  {
    "company": "Lycée Notre-Dame de Toutes Aides",
    "city": "Nantes (44)",
    "sector": "Éducation (Lycée) — Parc informatique & Réseau",
    "role": "Alternant Technicien Support Informatique, Systèmes et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "29/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.4/10] | Établissement Lycée (0440166S) à Nantes 44319 (44). Expérience similaire au Lycée de Rezé. | Email vérifié : info@ndta.fr (Annuaire officiel data.education.gouv.fr (UAI 0440166S) (MX alt1.aspmx.l.google.com vérifié)) | Contact : Lycée Notre-Dame de Toutes Aides — Nantes (44) | Détecté le 29/10/2026 | [Canal : Candidature spontanée (Annuaire officiel Éducation Nationale) | Priorité : P2 - Nantes / Loire-Atlantique (44)]",
    "link": "http://www.ndta.fr",
    "contactEmail": "info@ndta.fr",
    "initialAppliedIso": "2026-10-29"
  },
  {
    "company": "Lycée Saint-Dominique",
    "city": "Saint-Herblain (44)",
    "sector": "Éducation (Lycée) — Parc informatique & Réseau",
    "role": "Alternant Technicien Support Informatique, Systèmes et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "23/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.4/10] | Établissement Lycée (0440176C) à Saint-Herblain 44800 (44). Expérience similaire au Lycée de Rezé. | Email vérifié : administration@st-do.fr (Annuaire officiel data.education.gouv.fr (UAI 0440176C) (MX alt2.aspmx.l.google.com vérifié)) | Contact : Lycée Saint-Dominique — Saint-Herblain (44) | Détecté le 23/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Éducation Nationale) | Priorité : P2 - Nantes / Loire-Atlantique (44)]",
    "link": "http://st-do.fr",
    "contactEmail": "administration@st-do.fr",
    "initialAppliedIso": "2026-11-23"
  },
  {
    "company": "Lycée Saint-François d'Assise",
    "city": "Savenay (44)",
    "sector": "Éducation (Lycée) — Parc informatique & Réseau",
    "role": "Alternant Technicien Support Informatique, Systèmes et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "16/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.4/10] | Établissement Lycée (0442924P) à Savenay 44260 (44). Expérience similaire au Lycée de Rezé. | Email vérifié : lycee@la-mennais-savenay.fr (Annuaire officiel data.education.gouv.fr (UAI 0442924P) (MX mx1.mail.ovh.net vérifié)) | Contact : Lycée Saint-François d'Assise — Savenay (44) | Détecté le 16/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Éducation Nationale) | Priorité : P2 - Nantes / Loire-Atlantique (44)]",
    "link": "https://www.es-jmm-savenay.fr/lycee-saint-francois-assise-savenay/",
    "contactEmail": "lycee@la-mennais-savenay.fr",
    "initialAppliedIso": "2026-11-16"
  },
  {
    "company": "Lycée agricole privé Saint-Gabriel Nantes Océan",
    "city": "Le Pellerin (44)",
    "sector": "Éducation (Lycée) — Parc informatique & Réseau",
    "role": "Alternant Technicien Support Informatique, Systèmes et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "17/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.4/10] | Établissement Lycée (0441788E) à Le Pellerin 44640 (44). Expérience similaire au Lycée de Rezé. | Email vérifié : contact@leboistillac.fr (Annuaire officiel data.education.gouv.fr (UAI 0441788E) (MX alt1.aspmx.l.google.com vérifié)) | Contact : Lycée agricole privé Saint-Gabriel Nantes Océan — Le Pellerin (44) | Détecté le 17/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Éducation Nationale) | Priorité : P2 - Nantes / Loire-Atlantique (44)]",
    "link": "https://www.leboistillac.fr/",
    "contactEmail": "contact@leboistillac.fr",
    "initialAppliedIso": "2026-11-17"
  },
  {
    "company": "Lycée polyvalent IFOM",
    "city": "Nantes (44)",
    "sector": "Éducation (Lycée) — Parc informatique & Réseau",
    "role": "Alternant Technicien Support Informatique, Systèmes et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "11/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.4/10] | Établissement Lycée (0442227G) à Nantes 44200 (44). Expérience similaire au Lycée de Rezé. | Email vérifié : contact@cofap-ifom-formation.com (Annuaire officiel data.education.gouv.fr (UAI 0442227G) (MX vade-mx-fr02.hornetsecurity.com vérifié)) | Contact : Lycée polyvalent IFOM — Nantes (44) | Détecté le 11/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Éducation Nationale) | Priorité : P2 - Nantes / Loire-Atlantique (44)]",
    "link": "https://www.cofap-ifom-formation.com/",
    "contactEmail": "contact@cofap-ifom-formation.com",
    "initialAppliedIso": "2026-11-11"
  },
  {
    "company": "Lycée privé Gabriel Deshayes",
    "city": "Saint-Gildas-des-Bois (44)",
    "sector": "Éducation (Lycée) — Parc informatique & Réseau",
    "role": "Alternant Technicien Support Informatique, Systèmes et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "20/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.4/10] | Établissement Lycée (0440175B) à Saint-Gildas-des-Bois 44530 (44). Expérience similaire au Lycée de Rezé. | Email vérifié : accueil@gabrieldeshayes.net (Annuaire officiel data.education.gouv.fr (UAI 0440175B) (MX gabrieldeshayes-net.mail.protection.outlook.com vérifié)) | Contact : Lycée privé Gabriel Deshayes — Saint-Gildas-des-Bois (44) | Détecté le 20/10/2026 | [Canal : Candidature spontanée (Annuaire officiel Éducation Nationale) | Priorité : P2 - Nantes / Loire-Atlantique",
    "link": "http://www.gabriel-deshayes.org",
    "contactEmail": "accueil@gabrieldeshayes.net",
    "initialAppliedIso": "2026-10-20"
  },
  {
    "company": "Lycée privé la Mennais",
    "city": "Guérande (44)",
    "sector": "Éducation (Lycée) — Parc informatique & Réseau",
    "role": "Alternant Technicien Support Informatique, Systèmes et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "08/12/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.4/10] | Établissement Lycée (0442226F) à Guérande 44350 (44). Expérience similaire au Lycée de Rezé. | Email vérifié : secretariat.lycee@es-sag.fr (Annuaire officiel data.education.gouv.fr (UAI 0442226F) (MX essag-fr0e.mail.protection.outlook.com vérifié)) | Contact : Lycée privé la Mennais — Guérande (44) | Détecté le 08/12/2026 | [Canal : Candidature spontanée (Annuaire officiel Éducation Nationale) | Priorité : P2 - Nantes / Loire-Atlantique (44)]",
    "link": "http://lamennais-guerande.net",
    "contactEmail": "secretariat.lycee@es-sag.fr",
    "initialAppliedIso": "2026-12-08"
  },
  {
    "company": "Lycée professionnel Saint-Thomas d'Aquin",
    "city": "Ancenis-Saint-Géréon (44)",
    "sector": "Éducation (Lycée) — Parc informatique & Réseau",
    "role": "Alternant Technicien Support Informatique, Systèmes et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "03/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.4/10] | Établissement Lycée (0440261V) à Ancenis-Saint-Géréon 44153 (44). Expérience similaire au Lycée de Rezé. | Email vérifié : lp@stjosta.net (Annuaire officiel data.education.gouv.fr (UAI 0440261V) (MX ALT1.ASPMX.L.GOOGLE.COM vérifié)) | Contact : Lycée professionnel Saint-Thomas d'Aquin — Ancenis-Saint-Géréon (44) | Détecté le 03/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Éducation Nationale) | Priorité : P2 - Nantes / Loire-Atlantique (44)]",
    "link": "https://www.stjosta.net",
    "contactEmail": "lp@stjosta.net",
    "initialAppliedIso": "2026-11-03"
  },
  {
    "company": "Lycée professionnel maritime Jacques Cassard",
    "city": "Nantes (44)",
    "sector": "Éducation (Lycée) — Parc informatique & Réseau",
    "role": "Alternant Technicien Support Informatique, Systèmes et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "04/12/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.4/10] | Établissement Lycée (0442092K) à Nantes 44315 (44). Expérience similaire au Lycée de Rezé. | Email vérifié : lpm-nantes@developpement-durable.gouv.fr (Annuaire officiel data.education.gouv.fr (UAI 0442092K) (MX ca.relternet-02.developpement-durable.gouv.fr vérifié)) | Contact : Lycée professionnel maritime Jacques Cassard — Nantes (44) | Détecté le 04/12/2026 | [Canal : Candidature spontanée (Annuaire officiel Éducation Nationale) | Priorité : P2 - Nantes / Loire-Atlantique (4",
    "link": "http://www.lycee-maritime-nantes.fr",
    "contactEmail": "lpm-nantes@developpement-durable.gouv.fr",
    "initialAppliedIso": "2026-12-04"
  },
  {
    "company": "Lycée professionnel privé ENCIA",
    "city": "Nantes (44)",
    "sector": "Éducation (Lycée) — Parc informatique & Réseau",
    "role": "Alternant Technicien Support Informatique, Systèmes et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "28/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.4/10] | Établissement Lycée (0440255N) à Nantes 44000 (44). Expérience similaire au Lycée de Rezé. | Email vérifié : admin@encia.fr (Annuaire officiel data.education.gouv.fr (UAI 0440255N) (MX encia-fr.mail.protection.outlook.com vérifié)) | Contact : Lycée professionnel privé ENCIA — Nantes (44) | Détecté le 28/10/2026 | [Canal : Candidature spontanée (Annuaire officiel Éducation Nationale) | Priorité : P2 - Nantes / Loire-Atlantique (44)]",
    "link": "http://www.encia.fr",
    "contactEmail": "admin@encia.fr",
    "initialAppliedIso": "2026-10-28"
  },
  {
    "company": "Agence départementale d'information sur le logement (ADIL) - Maine-et-Loire",
    "city": "Angers (49)",
    "sector": "Collectivité / Établissement public (DSI)",
    "role": "Alternant Technicien Support, Systèmes et Réseaux DSI",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "09/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.4/10] | Organisme public officiel (Angers 49100 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/ebf36dba-e221-475c-aa3b-d1d2342ffb10. | Email vérifié : juristes@adil49.com (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX adil49-com.mail.protection.outlook.com vérifié)) | Contact : Agence départementale d'information sur le logement (ADIL) - Maine-et-Loire — Angers (49) | Détecté le 09/11/2026 | [Canal : Candidatur",
    "link": "https://www.adil49.org",
    "contactEmail": "juristes@adil49.com",
    "initialAppliedIso": "2026-11-09"
  },
  {
    "company": "Agence régionale de santé (ARS) - Délégation départementale - Maine-et-Loire",
    "city": "Angers (49)",
    "sector": "Collectivité / Établissement public (DSI)",
    "role": "Alternant Technicien Support, Systèmes et Réseaux DSI",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "05/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.4/10] | Organisme public officiel (Angers 49000 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/01420561-c343-4cb5-b6fa-202e76cd7659. | Email vérifié : ars-dt49-contact@ars.sante.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX pro075001app410.social.gouv.fr vérifié)) | Contact : Agence régionale de santé (ARS) - Délégation départementale - Maine-et-Loire — Angers (49) | Détecté le 05/11/2026 | [Canal : Candida",
    "link": "https://www.pays-de-la-loire.ars.sante.fr",
    "contactEmail": "ars-dt49-contact@ars.sante.fr",
    "initialAppliedIso": "2026-11-05"
  },
  {
    "company": "Banque de France - Bureau d’accueil et d’information - Angers",
    "city": "Angers (49)",
    "sector": "Enseignement / Organisme de formation (Parc IT)",
    "role": "Alternant Technicien Support Informatique, Systèmes et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "30/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.5/10] | Organisme public officiel (Angers 49000 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/96640e24-4049-4cfc-8eb7-d55213b01a64. | Email vérifié : angers@banque-france.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mail2.banque-france.fr vérifié)) | Contact : Banque de France - Bureau d’accueil et d’information - Angers — Angers (49) | Détecté le 30/10/2026 | [Canal : Candidature spontanée (Annuaire offi",
    "link": "https://www.banque-france.fr",
    "contactEmail": "angers@banque-france.fr",
    "initialAppliedIso": "2026-10-30"
  },
  {
    "company": "Centre d'information sur les droits des femmes et des familles (CIDFF) - Maine-et-Loire",
    "city": "Angers (49)",
    "sector": "Enseignement / Organisme de formation (Parc IT)",
    "role": "Alternant Technicien Support Informatique, Systèmes et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "06/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.5/10] | Organisme public officiel (Angers 49100 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/9c910cb2-6e35-4123-84f3-4bb2e0e1f088. | Email vérifié : contact@cidff49.org (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX cidff49-org.mail.protection.outlook.com vérifié)) | Contact : Centre d'information sur les droits des femmes et des familles (CIDFF) - Maine-et-Loire — Angers (49) | Détecté le 06/11/2026 | [Canal",
    "link": "https://fncidff.info",
    "contactEmail": "contact@cidff49.org",
    "initialAppliedIso": "2026-11-06"
  },
  {
    "company": "Centre national de la fonction publique territoriale (CNFPT) - Institut national spécialisé d'études territoriales (INSET) d'Angers",
    "city": "Angers (49)",
    "sector": "Enseignement / Organisme de formation (Parc IT)",
    "role": "Alternant Technicien Support Informatique, Systèmes et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "05/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.5/10] | Organisme public officiel (Angers 49000 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/9764a4c1-8ce5-4513-a3a6-f10e58e5fce6. | Email vérifié : inset.angers@cnfpt.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX cnfpt-fr.mail.protection.outlook.com vérifié)) | Contact : Centre national de la fonction publique territoriale (CNFPT) - Institut national spécialisé d'études territoriales (INSET) d'Angers — A",
    "link": "https://www.cnfpt.fr/",
    "contactEmail": "inset.angers@cnfpt.fr",
    "initialAppliedIso": "2026-11-05"
  },
  {
    "company": "Chambre de métiers et de l'artisanat (CMA) - Maine-et-Loire",
    "city": "Angers (49)",
    "sector": "Collectivité / Établissement public (DSI)",
    "role": "Alternant Technicien Support, Systèmes et Réseaux DSI",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "09/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.4/10] | Organisme public officiel (Angers 49000 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/b97fa1bd-ba21-466a-a3c2-5c4e815c6e9d. | Email vérifié : contact49@artisanatpaysdelaloire.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX artisanatpaysdelaloire-fr.mail.protection.outlook.com vérifié)) | Contact : Chambre de métiers et de l'artisanat (CMA) - Maine-et-Loire — Angers (49) | Détecté le 09/11/2026 | [Can",
    "link": "https://www.artisanatpaysdelaloire.fr/",
    "contactEmail": "contact49@artisanatpaysdelaloire.fr",
    "initialAppliedIso": "2026-11-09"
  },
  {
    "company": "Chambre interdépartementale des notaires - Maine-et-Loire, Mayenne, Sarthe",
    "city": "Angers (49)",
    "sector": "Collectivité / Établissement public (DSI)",
    "role": "Alternant Technicien Support, Systèmes et Réseaux DSI",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "06/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.4/10] | Organisme public officiel (Angers 49100 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/f4b3226b-83ca-431a-b6b3-e0aeb635715d. | Email vérifié : ci.angers@notaires.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mx-55162650.mail.eu.retarus.com vérifié)) | Contact : Chambre interdépartementale des notaires - Maine-et-Loire, Mayenne, Sarthe — Angers (49) | Détecté le 06/11/2026 | [Canal : Candidature spon",
    "link": "https://ci-angers.notaires.fr/",
    "contactEmail": "ci.angers@notaires.fr",
    "initialAppliedIso": "2026-11-06"
  },
  {
    "company": "Chambre régionale d'agriculture - Pays de la Loire",
    "city": "Angers (49)",
    "sector": "Collectivité / Établissement public (DSI)",
    "role": "Alternant Technicien Support, Systèmes et Réseaux DSI",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "23/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.4/10] | Organisme public officiel (Angers 49000 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/3ea66e3f-ce83-4da2-91c1-90c92627e750. | Email vérifié : accueil-angers@pl.chambagri.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX pl-chambagri-fr.mail.protection.outlook.com vérifié)) | Contact : Chambre régionale d'agriculture - Pays de la Loire — Angers (49) | Détecté le 23/10/2026 | [Canal : Candidature spontan",
    "link": "https://pays-de-la-loire.chambres-agriculture.fr/",
    "contactEmail": "accueil-angers@pl.chambagri.fr",
    "initialAppliedIso": "2026-10-23"
  },
  {
    "company": "Communauté de communes - Anjou Bleu Communauté",
    "city": "Segré-en-Anjou Bleu Cedex (49)",
    "sector": "Collectivité / Établissement public (DSI)",
    "role": "Alternant Technicien Support, Systèmes et Réseaux DSI",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "02/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.4/10] | Organisme public officiel (Segré-en-Anjou Bleu Cedex 49501 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/98ea9a55-0ad7-4bad-9b5d-58daf9a3798a. | Email vérifié : contact@anjoubleucommunaute.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mx-mibc-fr-01.mailinblack.com vérifié)) | Contact : Communauté de communes - Anjou Bleu Communauté — Segré-en-Anjou Bleu Cedex (49) | Détecté le 02/11/2026 | [Canal :",
    "link": "https://www.anjoubleucommunaute.fr/",
    "contactEmail": "contact@anjoubleucommunaute.fr",
    "initialAppliedIso": "2026-11-02"
  },
  {
    "company": "Confédération départementale de l'artisanat et des petites entreprises du bâtiment  (Capeb) - Maine-et-Loire",
    "city": "Beaucouzé (49)",
    "sector": "Collectivité / Établissement public (DSI)",
    "role": "Alternant Technicien Support, Systèmes et Réseaux DSI",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "26/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.4/10] | Organisme public officiel (Beaucouzé 49070 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/ba2146c5-4553-4331-9f95-377d39746e2d. | Email vérifié : capeb@capeb49.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX capeb49-fr.mail.protection.outlook.com vérifié)) | Contact : Confédération départementale de l'artisanat et des petites entreprises du bâtiment  (Capeb) - Maine-et-Loire — Beaucouzé (49) | Détecté",
    "link": "https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/ba2146c5-4553-4331-9f95-377d39746e2d",
    "contactEmail": "capeb@capeb49.fr",
    "initialAppliedIso": "2026-11-26"
  },
  {
    "company": "Conseil d'architecture, d'urbanisme et de l'environnement (CAUE) - Maine-et-Loire",
    "city": "Angers (49)",
    "sector": "Collectivité / Établissement public (DSI)",
    "role": "Alternant Technicien Support, Systèmes et Réseaux DSI",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "21/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.4/10] | Organisme public officiel (Angers 49100 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/b16ba962-6e4e-4618-92e7-d7f215db5a50. | Email vérifié : contact@caue49.com (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX ALT2.ASPMX.L.GOOGLE.com vérifié)) | Contact : Conseil d'architecture, d'urbanisme et de l'environnement (CAUE) - Maine-et-Loire — Angers (49) | Détecté le 21/10/2026 | [Canal : Candidature spontané",
    "link": "https://www.caue49.com/",
    "contactEmail": "contact@caue49.com",
    "initialAppliedIso": "2026-10-21"
  },
  {
    "company": "Conseil départemental de l'ordre des médecins - Maine-et-Loire",
    "city": "Angers (49)",
    "sector": "Collectivité / Établissement public (DSI)",
    "role": "Alternant Technicien Support, Systèmes et Réseaux DSI",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "07/12/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.4/10] | Organisme public officiel (Angers 49000 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/54cc6dbb-6892-4aa9-b464-b1a41fdbdd4f. | Email vérifié : maine-et-loire@49.medecin.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mxa-00656101.gslb.pphosted.com vérifié)) | Contact : Conseil départemental de l'ordre des médecins - Maine-et-Loire — Angers (49) | Détecté le 07/12/2026 | [Canal : Candidature spontanée ",
    "link": "https://www.conseil-national.medecin.fr/contacts-ordre-des-medecins/maine-et-loire",
    "contactEmail": "maine-et-loire@49.medecin.fr",
    "initialAppliedIso": "2026-12-07"
  },
  {
    "company": "Conseil régional de l'ordre des experts-comptables (CROEC) - Pays-de-la-Loire",
    "city": "Angers (49)",
    "sector": "Collectivité / Établissement public (DSI)",
    "role": "Alternant Technicien Support, Systèmes et Réseaux DSI",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "03/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.4/10] | Organisme public officiel (Angers 49100 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/5ea0ffcb-5855-4d3b-a84e-5f8a6d664255. | Email vérifié : accueil@ordec.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mx-02-eu-central-1.prod.hydra.sophos.com vérifié)) | Contact : Conseil régional de l'ordre des experts-comptables (CROEC) - Pays-de-la-Loire — Angers (49) | Détecté le 03/11/2026 | [Canal : Candidatu",
    "link": "https://www.paysdelaloire.experts-comptables.fr/",
    "contactEmail": "accueil@ordec.fr",
    "initialAppliedIso": "2026-11-03"
  },
  {
    "company": "Délégation militaire départementale (DMD) - Maine-et-Loire",
    "city": "Angers (49)",
    "sector": "Collectivité / Établissement public (DSI)",
    "role": "Alternant Technicien Support, Systèmes et Réseaux DSI",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "27/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.4/10] | Organisme public officiel (Angers 49000 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/b8f27c04-2e52-4194-87d5-cd7032e9d86e. | Email vérifié : dmd49.cmi.fct@intradef.gouv.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mx01.m03.pfai.din.gouv.fr vérifié)) | Contact : Délégation militaire départementale (DMD) - Maine-et-Loire — Angers (49) | Détecté le 27/11/2026 | [Canal : Candidature spontanée (Annuai",
    "link": "https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/b8f27c04-2e52-4194-87d5-cd7032e9d86e",
    "contactEmail": "dmd49.cmi.fct@intradef.gouv.fr",
    "initialAppliedIso": "2026-11-27"
  },
  {
    "company": "Espace conseil France Rénov' - Angers - Rue du Mail",
    "city": "Angers (49)",
    "sector": "Collectivité / Établissement public (DSI)",
    "role": "Alternant Technicien Support, Systèmes et Réseaux DSI",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "09/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.4/10] | Organisme public officiel (Angers 49000 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/8e81625a-ea01-4778-8c4e-055eef4dd95b. | Email vérifié : mieuxchezmoi@angersloiremetropole.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX angersloiremetropole-fr.mail.protection.outlook.com vérifié)) | Contact : Espace conseil France Rénov' - Angers - Rue du Mail — Angers (49) | Détecté le 09/11/2026 | [Canal : Cand",
    "link": "https://www.angersloiremetropole.fr/mon-quotidien/logement/mieux-chez-moi-un-accompagnement-a-la-renovation-de-votre-logement",
    "contactEmail": "mieuxchezmoi@angersloiremetropole.fr",
    "initialAppliedIso": "2026-11-09"
  },
  {
    "company": "Espace conseil France Rénov' - Cholet",
    "city": "Cholet (49)",
    "sector": "Collectivité / Établissement public (DSI)",
    "role": "Alternant Technicien Support, Systèmes et Réseaux DSI",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "21/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.4/10] | Organisme public officiel (Cholet 49300 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/160bb90d-3b6f-4ddb-a298-d531adff5d81. | Email vérifié : contact@espace-france-renov.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX vade-mx-fr01.hornetsecurity.com vérifié)) | Contact : Espace conseil France Rénov' - Cholet — Cholet (49) | Détecté le 21/10/2026 | [Canal : Candidature spontanée (Annuaire officiel Ser",
    "link": "https://alisee.espace-france-renov.fr/nous-contacter/",
    "contactEmail": "contact@espace-france-renov.fr",
    "initialAppliedIso": "2026-10-21"
  },
  {
    "company": "Fédération départementale des chasseurs - Maine-et-Loire",
    "city": "Beaucouzé cedex (49)",
    "sector": "Collectivité / Établissement public (DSI)",
    "role": "Alternant Technicien Support, Systèmes et Réseaux DSI",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "09/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.4/10] | Organisme public officiel (Beaucouzé cedex 49072 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/9c377594-c794-42f5-8414-6444ce075eed. | Email vérifié : fdc49@chasseurdefrance.com (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX vade-mx-fr02.hornetsecurity.com vérifié)) | Contact : Fédération départementale des chasseurs - Maine-et-Loire — Beaucouzé cedex (49) | Détecté le 09/11/2026 | [Canal : Candidature",
    "link": "http://chasse49.fr",
    "contactEmail": "fdc49@chasseurdefrance.com",
    "initialAppliedIso": "2026-11-09"
  },
  {
    "company": "Fédération départementale pour la pêche et la protection du milieu aquatique - Maine-et-Loire",
    "city": "Brissac-Loire-Aubance (49)",
    "sector": "Collectivité / Établissement public (DSI)",
    "role": "Alternant Technicien Support, Systèmes et Réseaux DSI",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "23/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.4/10] | Organisme public officiel (Brissac-Loire-Aubance 49320 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/e6acd309-8813-46cc-b6d3-eca2b629a90c. | Email vérifié : secretariat@fedepeche49.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX fedepeche49-fr.mail.protection.outlook.com vérifié)) | Contact : Fédération départementale pour la pêche et la protection du milieu aquatique - Maine-et-Loire — Brissac-Loire",
    "link": "https://www.fedepeche49.fr/",
    "contactEmail": "secretariat@fedepeche49.fr",
    "initialAppliedIso": "2026-11-23"
  },
  {
    "company": "Laboratoire départemental d'analyses - Maine-et-Loire - Angers",
    "city": "Angers (49)",
    "sector": "Collectivité / Établissement public (DSI)",
    "role": "Alternant Technicien Support, Systèmes et Réseaux DSI",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "20/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.4/10] | Organisme public officiel (Angers 49000 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/7e492a4e-330a-4795-8107-59c4beafe4ce. | Email vérifié : contact@inovalys.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mx-mibc-fr-03.mailinblack.com vérifié)) | Contact : Laboratoire départemental d'analyses - Maine-et-Loire - Angers — Angers (49) | Détecté le 20/10/2026 | [Canal : Candidature spontanée (Annuaire ",
    "link": "https://www.inovalys.fr/",
    "contactEmail": "contact@inovalys.fr",
    "initialAppliedIso": "2026-10-20"
  },
  {
    "company": "Mairie déléguée - Grugé-l'Hôpital",
    "city": "Ombrée d'Anjou (49)",
    "sector": "Santé / Protection sociale (SIH / DSI)",
    "role": "Alternant Technicien Support et Infrastructures SIH/DSI",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "10/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.5/10] | Organisme public officiel (Ombrée d'Anjou 49520 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/e81b0652-5958-4b38-b8f2-b57753740f64. | Email vérifié : info.grugelhopital@ombreedanjou.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX ombreedanjou-fr.mail.protection.outlook.com vérifié)) | Contact : Mairie déléguée - Grugé-l'Hôpital — Ombrée d'Anjou (49) | Détecté le 10/11/2026 | [Canal : Candidature spon",
    "link": "https://www.ombreedanjou.fr",
    "contactEmail": "info.grugelhopital@ombreedanjou.fr",
    "initialAppliedIso": "2026-11-10"
  },
  {
    "company": "Maison départementale des personnes handicapées (MDPH) - Maine-et-Loire",
    "city": "Angers (49)",
    "sector": "Collectivité / Établissement public (DSI)",
    "role": "Alternant Technicien Support, Systèmes et Réseaux DSI",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "08/12/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.4/10] | Organisme public officiel (Angers 49100 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/a72fc165-897c-4f97-aa35-67b211cc4df4. | Email vérifié : contact@mda.maine-et-loire.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mda-maineetloire-fr02cb.mail.protection.outlook.com vérifié)) | Contact : Maison départementale des personnes handicapées (MDPH) - Maine-et-Loire — Angers (49) | Détecté le 08/12/2026 | ",
    "link": "http://www.mda.maine-et-loire.fr",
    "contactEmail": "contact@mda.maine-et-loire.fr",
    "initialAppliedIso": "2026-12-08"
  },
  {
    "company": "Point conseil budget - Fédération départementale familles rurales (49)",
    "city": "Angers (49)",
    "sector": "Collectivité / Établissement public (DSI)",
    "role": "Alternant Technicien Support, Systèmes et Réseaux DSI",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "29/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.4/10] | Organisme public officiel (Angers 49000 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/6ed61013-5a0a-4624-981d-88041f156fe0. | Email vérifié : conso.maine-loire@famillesrurales.org (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX famillesrurales-org.mail.protection.outlook.com vérifié)) | Contact : Point conseil budget - Fédération départementale familles rurales (49) — Angers (49) | Détecté le 29/10/2026",
    "link": "https://maine-et-loire.famillesrurales.org/179/entraide-et-solidarite",
    "contactEmail": "conso.maine-loire@famillesrurales.org",
    "initialAppliedIso": "2026-10-29"
  },
  {
    "company": "Point conseil budget - Union départementale des associations familiales (UDAF 49) - Angers - Bouché-Thomas",
    "city": "Angers (49)",
    "sector": "Collectivité / Établissement public (DSI)",
    "role": "Alternant Technicien Support, Systèmes et Réseaux DSI",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "21/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.4/10] | Organisme public officiel (Angers 49000 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/cb41583e-9c8b-4151-a0ed-f52be8b34067. | Email vérifié : pcb.udaf@udaf49.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX udaf49-fr.mail.protection.outlook.com vérifié)) | Contact : Point conseil budget - Union départementale des associations familiales (UDAF 49) - Angers - Bouché-Thomas — Angers (49) | Détecté le 08/",
    "link": "https://www.udaf49.fr/",
    "contactEmail": "pcb.udaf@udaf49.fr",
    "initialAppliedIso": "2026-10-21"
  },
  {
    "company": "Point d'information local dédié aux personnes âgées - Baugé-en-Anjou",
    "city": "Baugé-en-Anjou (49)",
    "sector": "Enseignement / Organisme de formation (Parc IT)",
    "role": "Alternant Technicien Support Informatique, Systèmes et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "17/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.5/10] | Organisme public officiel (Baugé-en-Anjou 49150 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/04a74db5-d086-4b79-9d7c-a9089ae49403. | Email vérifié : contact@clicnordestanjou.com (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mx1.mail.ovh.net vérifié)) | Contact : Point d'information local dédié aux personnes âgées - Baugé-en-Anjou — Baugé-en-Anjou (49) | Détecté le 17/11/2026 | [Canal : Candidature sp",
    "link": "https://www.clicnordestenjou.com",
    "contactEmail": "contact@clicnordestanjou.com",
    "initialAppliedIso": "2026-11-17"
  },
  {
    "company": "Point d'information local dédié aux personnes âgées - Doué-en-Anjou",
    "city": "Doué-en-Anjou (49)",
    "sector": "Enseignement / Organisme de formation (Parc IT)",
    "role": "Alternant Technicien Support Informatique, Systèmes et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "02/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.5/10] | Organisme public officiel (Doué-en-Anjou 49700 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/03c94de7-01b2-45a9-afe1-b7fc807a8918. | Email vérifié : accueil@cias-saumurvaldeloire.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX vade-mx-eu-fallback02.hornetsecurity.com vérifié)) | Contact : Point d'information local dédié aux personnes âgées - Doué-en-Anjou — Doué-en-Anjou (49) | Détecté le 02/11/2026 ",
    "link": "https://coordination-autonomie.fr/",
    "contactEmail": "accueil@cias-saumurvaldeloire.fr",
    "initialAppliedIso": "2026-11-02"
  },
  {
    "company": "Point d'information local dédié aux personnes âgées - Saint-Barthélemy-d'Anjou",
    "city": "Saint-Barthélemy-d'Anjou (49)",
    "sector": "Enseignement / Organisme de formation (Parc IT)",
    "role": "Alternant Technicien Support Informatique, Systèmes et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "21/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.5/10] | Organisme public officiel (Saint-Barthélemy-d'Anjou 49124 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/e0f616d6-4146-4a8f-95e8-17f36fe2bc53. | Email vérifié : contact@clicdeloiraloire.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX clicdeloiraloire-fr.mail.protection.outlook.com vérifié)) | Contact : Point d'information local dédié aux personnes âgées - Saint-Barthélemy-d'Anjou — Saint-Barthélemy-d'",
    "link": "https://www.pour-les-personnes-agees.gouv.fr/annuaire-points-dinformation-et-plateformes-de-repit/CLIC/maine-et-loire-49/saint-barthelemy-danjou-49124/clic-de-loir-a-loire/89548",
    "contactEmail": "contact@clicdeloiraloire.fr",
    "initialAppliedIso": "2026-10-21"
  },
  {
    "company": "Point d'information local dédié aux personnes âgées - Segré-en-Anjou Bleu",
    "city": "Segré-en-Anjou Bleu (49)",
    "sector": "Enseignement / Organisme de formation (Parc IT)",
    "role": "Alternant Technicien Support Informatique, Systèmes et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "27/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.5/10] | Organisme public officiel (Segré-en-Anjou Bleu 49500 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/11c6bcb6-1df4-44ab-a9ee-9550cfb831c1. | Email vérifié : clic@anjoubleu.com (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX anjoubleu-com.mail.protection.outlook.com vérifié)) | Contact : Point d'information local dédié aux personnes âgées - Segré-en-Anjou Bleu — Segré-en-Anjou Bleu (49) | Détecté le 08/12/",
    "link": "https://anjoubleu.com/",
    "contactEmail": "clic@anjoubleu.com",
    "initialAppliedIso": "2026-11-27"
  },
  {
    "company": "Union Régionale des Conseils d'Architecture, d'Urbanisme et de l'Environnement - Pays de la Loire",
    "city": "Angers (49)",
    "sector": "Collectivité / Établissement public (DSI)",
    "role": "Alternant Technicien Support, Systèmes et Réseaux DSI",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "23/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.4/10] | Organisme public officiel (Angers 49100 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/d6846df0-266f-4af5-a88f-f0da11be6157. | Email vérifié : contact@urcaue-paysdelaloire.com (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX smtp.google.com vérifié)) | Contact : Union Régionale des Conseils d'Architecture, d'Urbanisme et de l'Environnement - Pays de la Loire — Angers (49) | Détecté le 23/11/2026 | [Canal ",
    "link": "https://www.urcaue-paysdelaloire.com/",
    "contactEmail": "contact@urcaue-paysdelaloire.com",
    "initialAppliedIso": "2026-11-23"
  },
  {
    "company": "Unité départementale de l'architecture et du patrimoine (UDAP) - Maine-et-Loire",
    "city": "Angers (49)",
    "sector": "Collectivité / Établissement public (DSI)",
    "role": "Alternant Technicien Support, Systèmes et Réseaux DSI",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "12/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.4/10] | Organisme public officiel (Angers 49000 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/d365aa41-325a-4d9b-afc0-173499be3cb6. | Email vérifié : sdap.maine-et-loire@culture.gouv.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mx01.m18.pfai.din.gouv.fr vérifié)) | Contact : Unité départementale de l'architecture et du patrimoine (UDAP) - Maine-et-Loire — Angers (49) | Détecté le 12/11/2026 | [Canal : Can",
    "link": "https://www.culture.gouv.fr/Regions/DRAC-Pays-de-la-Loire/La-direction-regionale-des-affaires-culturelles-DRAC-des-Pays-de-la-Loire/Pole-patrimoines-architecture-et-espaces-proteges-Drac-Pays-de-la-Loire/UDAP-Unites-Departementales-de-l-Architecture-et-du-Patrimoine-des-Pays-de-la-Loire",
    "contactEmail": "sdap.maine-et-loire@culture.gouv.fr",
    "initialAppliedIso": "2026-11-12"
  },
  {
    "company": "Agence départementale d'information sur le logement (ADIL) - Loire-Atlantique - Nantes",
    "city": "Nantes (44)",
    "sector": "Collectivité / Établissement public (DSI)",
    "role": "Alternant Technicien Support, Systèmes et Réseaux DSI",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "04/12/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.1/10] | Organisme public officiel (Nantes 44000 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/2964ced0-a8a9-491b-a24d-3fd8a44d807b. | Email vérifié : contact@adil44.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mx1.mail.ovh.net vérifié)) | Contact : Agence départementale d'information sur le logement (ADIL) - Loire-Atlantique - Nantes — Nantes (44) | Détecté le 04/12/2026 | [Canal : Candidature spontanée",
    "link": "https://www.adil44.fr/",
    "contactEmail": "contact@adil44.fr",
    "initialAppliedIso": "2026-12-04"
  },
  {
    "company": "Centre d'information sur les droits des femmes et des familles (CIDFF) - Loire-Atlantique - Saint-Nazaire",
    "city": "Saint-Nazaire (44)",
    "sector": "Enseignement / Organisme de formation (Parc IT)",
    "role": "Alternant Technicien Support Informatique, Systèmes et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "10/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.2/10] | Organisme public officiel (Saint-Nazaire 44600 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/bd951801-f0a6-4e69-bbd6-47544aca08f7. | Email vérifié : saintnazaire@cidff44.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX cidff44-fr.mail.protection.outlook.com vérifié)) | Contact : Centre d'information sur les droits des femmes et des familles (CIDFF) - Loire-Atlantique - Saint-Nazaire — Saint-Nazaire ",
    "link": "https://loireatlantique-nantes.cidff.info/",
    "contactEmail": "saintnazaire@cidff44.fr",
    "initialAppliedIso": "2026-11-10"
  },
  {
    "company": "Centre de ressources et d'information des bénévoles (CRIB) - Comité départemental olympique et sportif de Loire-Atlantique",
    "city": "Nantes Cedex 4 (44)",
    "sector": "Collectivité / Établissement public (DSI)",
    "role": "Alternant Technicien Support, Systèmes et Réseaux DSI",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "18/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.1/10] | Organisme public officiel (Nantes Cedex 4 44103 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/91529cbc-38f9-4dd6-b357-b3d1e56f866a. | Email vérifié : loireatlantique@franceolympique.com (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX franceolympique-com.mail.protection.outlook.com vérifié)) | Contact : Centre de ressources et d'information des bénévoles (CRIB) - Comité départemental olympique et sport",
    "link": "http://www.crib44.fr",
    "contactEmail": "loireatlantique@franceolympique.com",
    "initialAppliedIso": "2026-11-18"
  },
  {
    "company": "Centre de ressources et d'information des bénévoles (CRIB) - Luge de l'enseignement FAL 44",
    "city": "Nantes (44)",
    "sector": "Enseignement / Organisme de formation (Parc IT)",
    "role": "Alternant Technicien Support Informatique, Systèmes et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "20/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.2/10] | Organisme public officiel (Nantes 44040 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/e175aba1-b7c1-406c-ad0e-bf22d0f32a83. | Email vérifié : centreressources@laligue44.org (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mail.icodia.com vérifié)) | Contact : Centre de ressources et d'information des bénévoles (CRIB) - Luge de l'enseignement FAL 44 — Nantes (44) | Détecté le 20/10/2026 | [Canal : Candi",
    "link": "http://www.associations-lpdl.org",
    "contactEmail": "centreressources@laligue44.org",
    "initialAppliedIso": "2026-10-20"
  },
  {
    "company": "Chambre de commerce et d'industrie (CCI) 44 - Nantes Saint-Nazaire - Site de Saint-Nazaire",
    "city": "Saint-Nazaire (44)",
    "sector": "Collectivité / Établissement public (DSI)",
    "role": "Alternant Technicien Support, Systèmes et Réseaux DSI",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "04/12/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.1/10] | Organisme public officiel (Saint-Nazaire 44600 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/7f910849-aa80-4e4f-bb4c-518d00081337. | Email vérifié : info.clients@nantesstnazaire.cci.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX nantesstnazaire-cci-fr.mail.protection.outlook.com vérifié)) | Contact : Chambre de commerce et d'industrie (CCI) 44 - Nantes Saint-Nazaire - Site de Saint-Nazaire — Saint",
    "link": "https://nantesstnazaire.cci.fr",
    "contactEmail": "info.clients@nantesstnazaire.cci.fr",
    "initialAppliedIso": "2026-12-04"
  },
  {
    "company": "Chambre de commerce et d'industrie (CCI) 44 - Nantes Saint-Nazaire - Siège de Nantes",
    "city": "Saint-Herblain (44)",
    "sector": "Collectivité / Établissement public (DSI)",
    "role": "Alternant Technicien Support, Systèmes et Réseaux DSI",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "07/12/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.1/10] | Organisme public officiel (Saint-Herblain 44800 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/70a02939-fe78-4a33-adf6-e9fb57bb9bdd. | Email vérifié : info.clients@44.cci.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX 44-cci-fr.mail.protection.outlook.com vérifié)) | Contact : Chambre de commerce et d'industrie (CCI) 44 - Nantes Saint-Nazaire - Siège de Nantes — Saint-Herblain (44) | Détecté le 08/",
    "link": "https://www.paysdelaloire.cci.fr/",
    "contactEmail": "info.clients@44.cci.fr",
    "initialAppliedIso": "2026-12-07"
  },
  {
    "company": "Confédération départementale de l'artisanat et des petites entreprises du bâtiment  (Capeb) - Loire-Atlantique",
    "city": "Bouguenais (44)",
    "sector": "Collectivité / Établissement public (DSI)",
    "role": "Alternant Technicien Support, Systèmes et Réseaux DSI",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "04/12/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.1/10] | Organisme public officiel (Bouguenais 44340 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/6ad108cb-84d8-4eb3-b681-45a6836f5345. | Email vérifié : accueil@capeb44.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX capeb44-fr.mail.protection.outlook.com vérifié)) | Contact : Confédération départementale de l'artisanat et des petites entreprises du bâtiment  (Capeb) - Loire-Atlantique — Bouguenais (44) |",
    "link": "https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/6ad108cb-84d8-4eb3-b681-45a6836f5345",
    "contactEmail": "accueil@capeb44.fr",
    "initialAppliedIso": "2026-12-04"
  },
  {
    "company": "Conseil d'architecture, d'urbanisme et de l'environnement (CAUE) - Loire-Atlantique",
    "city": "Nantes (44)",
    "sector": "Collectivité / Établissement public (DSI)",
    "role": "Alternant Technicien Support, Systèmes et Réseaux DSI",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "05/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.1/10] | Organisme public officiel (Nantes 44000 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/5253702b-d6ca-488a-9064-cab9d78294f8. | Email vérifié : caue44@loireatlantique-developpement.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX loireatlantiquedeveloppement-fr03i.mail.protection.outlook.com vérifié)) | Contact : Conseil d'architecture, d'urbanisme et de l'environnement (CAUE) - Loire-Atlantique — Nan",
    "link": "https://www.caue44.com/",
    "contactEmail": "caue44@loireatlantique-developpement.fr",
    "initialAppliedIso": "2026-11-05"
  },
  {
    "company": "Conseil régional de l'ordre des architectes (CROA) - Pays-de-la-Loire",
    "city": "Nantes (44)",
    "sector": "Collectivité / Établissement public (DSI)",
    "role": "Alternant Technicien Support, Systèmes et Réseaux DSI",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "05/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.1/10] | Organisme public officiel (Nantes 44200 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/ec467cb9-7241-4888-bb3c-b523ee7a03fc. | Email vérifié : croapl@croapl.org (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX croapl-org.mail.protection.outlook.com vérifié)) | Contact : Conseil régional de l'ordre des architectes (CROA) - Pays-de-la-Loire — Nantes (44) | Détecté le 05/11/2026 | [Canal : Candidature spon",
    "link": "https://www.architectes.org/pays-de-la-loire",
    "contactEmail": "croapl@croapl.org",
    "initialAppliedIso": "2026-11-05"
  },
  {
    "company": "Conseil régional de l'ordre des vétérinaires (CROV) - Pays-de-la-Loire",
    "city": "Nantes (44)",
    "sector": "Collectivité / Établissement public (DSI)",
    "role": "Alternant Technicien Support, Systèmes et Réseaux DSI",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "18/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.1/10] | Organisme public officiel (Nantes 44300 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/0d2f203b-97f8-4387-804b-13df2a5c8f35. | Email vérifié : cro.pdl@ordre.veterinaire.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX d302075.b.ess.de.barracudanetworks.com vérifié)) | Contact : Conseil régional de l'ordre des vétérinaires (CROV) - Pays-de-la-Loire — Nantes (44) | Détecté le 18/11/2026 | [Canal : Cand",
    "link": "https://www.veterinaire.fr/contacter-lordre-en-region/pays-de-la-loire",
    "contactEmail": "cro.pdl@ordre.veterinaire.fr",
    "initialAppliedIso": "2026-11-18"
  },
  {
    "company": "Espace conseil France Rénov' - Divatte-sur-Loire",
    "city": "Divatte-sur-Loire (44)",
    "sector": "Collectivité / Établissement public (DSI)",
    "role": "Alternant Technicien Support, Systèmes et Réseaux DSI",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "22/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.1/10] | Organisme public officiel (Divatte-sur-Loire 44450 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/cf1f96af-0923-415c-b38c-41b3823c7edb. | Email vérifié : habitat.ccsl@citemetrie.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mx3.mail.ovh.net vérifié)) | Contact : Espace conseil France Rénov' - Divatte-sur-Loire — Divatte-sur-Loire (44) | Détecté le 22/10/2026 | [Canal : Candidature spontanée (Annua",
    "link": "https://urbanisme.cc-sevreloire.fr/rubrique/realiser-des-travaux-de-renovation-energetique-ou-installer-des-energies-renouvelables/",
    "contactEmail": "habitat.ccsl@citemetrie.fr",
    "initialAppliedIso": "2026-10-22"
  },
  {
    "company": "Fédération départementale des chasseurs - Loire-Atlantique",
    "city": "Nantes (44)",
    "sector": "Collectivité / Établissement public (DSI)",
    "role": "Alternant Technicien Support, Systèmes et Réseaux DSI",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "19/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.1/10] | Organisme public officiel (Nantes 44000 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/4fb62228-3774-4e33-a9f5-4be56c95a7c5. | Email vérifié : fdc44@chasse44.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mx03.cloud.vadesecure.com vérifié)) | Contact : Fédération départementale des chasseurs - Loire-Atlantique — Nantes (44) | Détecté le 19/10/2026 | [Canal : Candidature spontanée (Annuaire officiel",
    "link": "https://www.chasse44.fr/",
    "contactEmail": "fdc44@chasse44.fr",
    "initialAppliedIso": "2026-10-19"
  },
  {
    "company": "Fédération départementale pour la pêche et la protection du milieu aquatique - Loire-Atlantique",
    "city": "La Chapelle-sur-Erdre (44)",
    "sector": "Collectivité / Établissement public (DSI)",
    "role": "Alternant Technicien Support, Systèmes et Réseaux DSI",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "21/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.1/10] | Organisme public officiel (La Chapelle-sur-Erdre 44240 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/b497b11a-b656-496e-98e9-e8370e14df41. | Email vérifié : secretariat@federationpeche44.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mx4.ovh.net vérifié)) | Contact : Fédération départementale pour la pêche et la protection du milieu aquatique - Loire-Atlantique — La Chapelle-sur-Erdre (44) | Détec",
    "link": "https://www.federationpeche44.fr/",
    "contactEmail": "secretariat@federationpeche44.fr",
    "initialAppliedIso": "2026-10-21"
  },
  {
    "company": "Institut national de la propriété industrielle (INPI) - Délégation régionale Pays de la Loire",
    "city": "Nantes (44)",
    "sector": "Enseignement / Organisme de formation (Parc IT)",
    "role": "Alternant Technicien Support Informatique, Systèmes et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "02/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.2/10] | Organisme public officiel (Nantes 44000 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/ff413d7f-c514-4f3e-a108-0425a049161c. | Email vérifié : paysdelaloire@inpi.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mail1.inpi.fr vérifié)) | Contact : Institut national de la propriété industrielle (INPI) - Délégation régionale Pays de la Loire — Nantes (44) | Détecté le 02/11/2026 | [Canal : Candidature s",
    "link": "https://www.inpi.fr/fr/pays-de-la-loire",
    "contactEmail": "paysdelaloire@inpi.fr",
    "initialAppliedIso": "2026-11-02"
  },
  {
    "company": "Métropole - Nantes",
    "city": "Nantes (44)",
    "sector": "Collectivité / Établissement public (DSI)",
    "role": "Alternant Technicien Support, Systèmes et Réseaux DSI",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "21/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.1/10] | Organisme public officiel (Nantes 44923 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/56df4149-fe3e-4d1a-aaca-1598242d175c. | Email vérifié : contact@nantesmetropole.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX nantesmetropole-fr.mail.protection.outlook.com vérifié)) | Contact : Métropole - Nantes — Nantes (44) | Détecté le 21/10/2026 | [Canal : Candidature spontanée (Annuaire officiel Service P",
    "link": "https://metropole.nantes.fr/",
    "contactEmail": "contact@nantesmetropole.fr",
    "initialAppliedIso": "2026-10-21"
  },
  {
    "company": "Point conseil budget - Centre communal d'action sociale (CCAS 44) - Châteaubriant",
    "city": "Châteaubriant (44)",
    "sector": "Collectivité / Établissement public (DSI)",
    "role": "Alternant Technicien Support, Systèmes et Réseaux DSI",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "22/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.1/10] | Organisme public officiel (Châteaubriant 44110 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/b113117e-c0d3-450e-a4c1-e8297dfc0e5d. | Email vérifié : pointconseilbudget.ccas@ville-chateaubriant.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX vade-mx-eu-fallback02.hornetsecurity.com vérifié)) | Contact : Point conseil budget - Centre communal d'action sociale (CCAS 44) - Châteaubriant — Châteaubriant",
    "link": "https://www.mairie-chateaubriant.fr/les-points-conseil-budget/",
    "contactEmail": "pointconseilbudget.ccas@ville-chateaubriant.fr",
    "initialAppliedIso": "2026-10-22"
  },
  {
    "company": "Point conseil budget - Union départementale des associations familiales (UDAF 44) - Pontchâteau",
    "city": "Pontchâteau (44)",
    "sector": "Collectivité / Établissement public (DSI)",
    "role": "Alternant Technicien Support, Systèmes et Réseaux DSI",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "08/12/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.1/10] | Organisme public officiel (Pontchâteau 44160 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/61a16e10-6ef9-4b07-83e2-95fd9747a48a. | Email vérifié : pcb@udaf44.asso.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX udaf44-asso-fr.mail.protection.outlook.com vérifié)) | Contact : Point conseil budget - Union départementale des associations familiales (UDAF 44) - Pontchâteau — Pontchâteau (44) | Détecté ",
    "link": "https://www.udaf44.fr/services-aux-familles/conseil-budgetaire/",
    "contactEmail": "pcb@udaf44.asso.fr",
    "initialAppliedIso": "2026-12-08"
  },
  {
    "company": "Point d'information local dédié aux personnes âgées - Guérande",
    "city": "Guérande (44)",
    "sector": "Enseignement / Organisme de formation (Parc IT)",
    "role": "Alternant Technicien Support Informatique, Systèmes et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "19/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.2/10] | Organisme public officiel (Guérande 44350 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/306b7c7a-1894-41b3-9a17-5439a059f451. | Email vérifié : accueil@cliceclairage.com (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX cliceclairage-com.mail.protection.outlook.com vérifié)) | Contact : Point d'information local dédié aux personnes âgées - Guérande — Guérande (44) | Détecté le 19/10/2026 | [Canal : Cand",
    "link": "https://www.cliceclairage.com/",
    "contactEmail": "accueil@cliceclairage.com",
    "initialAppliedIso": "2026-10-19"
  },
  {
    "company": "Point d'information local dédié aux personnes âgées - Saint-Hilaire-de-Clisson",
    "city": "Saint-Hilaire-de-Clisson (44)",
    "sector": "Enseignement / Organisme de formation (Parc IT)",
    "role": "Alternant Technicien Support Informatique, Systèmes et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "24/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.2/10] | Organisme public officiel (Saint-Hilaire-de-Clisson 44190 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/35d521bf-89b8-4a69-abd7-30b96b5f9a0d. | Email vérifié : contact@clicvalleedeclisson.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX clicvalleedeclisson-fr.mail.protection.outlook.com vérifié)) | Contact : Point d'information local dédié aux personnes âgées - Saint-Hilaire-de-Clisson — Saint-Hilai",
    "link": "https://clicvalleedeclisson.fr/",
    "contactEmail": "contact@clicvalleedeclisson.fr",
    "initialAppliedIso": "2026-11-24"
  },
  {
    "company": "Service de prévention et de santé au travail du batîment et des travaux publics - Nantes",
    "city": "Nantes (44)",
    "sector": "Santé / Protection sociale (SIH / DSI)",
    "role": "Alternant Technicien Support et Infrastructures SIH/DSI",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "08/12/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.2/10] | Organisme public officiel (Nantes 44000 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/ebc41f7c-b0e0-46fa-a6da-7b1b7c6fa8d3. | Email vérifié : spstbtp44@amebat.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX vade-mx-fr01.hornetsecurity.com vérifié)) | Contact : Service de prévention et de santé au travail du batîment et des travaux publics - Nantes — Nantes (44) | Détecté le 08/12/2026 | [Canal : Ca",
    "link": "https://amebat.fr/",
    "contactEmail": "spstbtp44@amebat.fr",
    "initialAppliedIso": "2026-12-08"
  },
  {
    "company": "Service de santé au travail - Châteaubriant",
    "city": "Châteaubriant (44)",
    "sector": "Santé / Protection sociale (SIH / DSI)",
    "role": "Alternant Technicien Support et Infrastructures SIH/DSI",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "27/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 8.2/10] | Organisme public officiel (Châteaubriant 44110 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/b7128b59-13d4-4158-8f90-88f56fced41a. | Email vérifié : contact@smie-chateaubriant.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX smiechateaubriant-fr01b.mail.protection.outlook.com vérifié)) | Contact : Service de santé au travail - Châteaubriant — Châteaubriant (44) | Détecté le 27/10/2026 | [Canal : Can",
    "link": "https://www.smie-chateaubriant.fr/",
    "contactEmail": "contact@smie-chateaubriant.fr",
    "initialAppliedIso": "2026-10-27"
  },
  {
    "company": "Mairie - Allonnes",
    "city": "Allonnes (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "20/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Allonnes 49650 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/ef1f30b4-f14c-4298-89b1-4731f113fcd2. | Email vérifié : mairie@allonnes-49.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX vade-mx-fr02.hornetsecurity.com vérifié)) | Contact : Mairie - Allonnes — Allonnes (49) | Détecté le 20/10/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | Priorité :",
    "link": "https://www.allonnes-49.fr",
    "contactEmail": "mairie@allonnes-49.fr",
    "initialAppliedIso": "2026-10-20"
  },
  {
    "company": "Mairie - Armaillé",
    "city": "Armaillé (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "19/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Armaillé 49420 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/2a1cfe09-24c9-4018-8e0d-5e469ccbae87. | Email vérifié : mairie@armaille49.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX smtppromx.orange.fr vérifié)) | Contact : Mairie - Armaillé — Armaillé (49) | Détecté le 19/10/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | Priorité : P1 - Angers ",
    "link": "https://armaille49.fr/",
    "contactEmail": "mairie@armaille49.fr",
    "initialAppliedIso": "2026-10-19"
  },
  {
    "company": "Mairie - Beaulieu-sur-Layon",
    "city": "Beaulieu-sur-Layon (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "29/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Beaulieu-sur-Layon 49750 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/c34af4d0-3357-42af-b73a-e43336f6e16a. | Email vérifié : mairie@beaulieu-sur-layon.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX beaulieusurlayon-fr02bb.mail.protection.outlook.com vérifié)) | Contact : Mairie - Beaulieu-sur-Layon — Beaulieu-sur-Layon (49) | Détecté le 29/10/2026 | [Canal : Candidature ",
    "link": "https://www.beaulieu-sur-layon.fr/",
    "contactEmail": "mairie@beaulieu-sur-layon.fr",
    "initialAppliedIso": "2026-10-29"
  },
  {
    "company": "Mairie - Blaison-Saint-Sulpice",
    "city": "Blaison-Saint-Sulpice (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "12/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Blaison-Saint-Sulpice 49320 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/fb14aca7-105d-44f5-b78d-419249a7e870. | Email vérifié : mairie@blaison-saint-sulpice.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX blaisonsaintsulpice-fr01i1c.mail.protection.outlook.com vérifié)) | Contact : Mairie - Blaison-Saint-Sulpice — Blaison-Saint-Sulpice (49) | Détecté le 12/11/2026 | [Cana",
    "link": "https://blaison-saint-sulpice.fr/",
    "contactEmail": "mairie@blaison-saint-sulpice.fr",
    "initialAppliedIso": "2026-11-12"
  },
  {
    "company": "Mairie - Blou",
    "city": "Blou (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "09/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Blou 49160 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/228be65e-082e-4f24-b421-0fa6d933ac59. | Email vérifié : accueil@mairie-blou.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mairieblou-fr01e.mail.protection.outlook.com vérifié)) | Contact : Mairie - Blou — Blou (49) | Détecté le 09/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | Priorité",
    "link": "https://www.mairie-blou.fr/",
    "contactEmail": "accueil@mairie-blou.fr",
    "initialAppliedIso": "2026-11-09"
  },
  {
    "company": "Mairie - Bouillé-Ménard",
    "city": "Bouillé-Ménard (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "04/12/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Bouillé-Ménard 49520 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/ad46c8c5-a0bb-469e-957a-6329c202a108. | Email vérifié : secretariat@bouille-menard.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX bouillemenard-fr01i.mail.protection.outlook.com vérifié)) | Contact : Mairie - Bouillé-Ménard — Bouillé-Ménard (49) | Détecté le 04/12/2026 | [Canal : Candidature spontanée (Annu",
    "link": "https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/ad46c8c5-a0bb-469e-957a-6329c202a108",
    "contactEmail": "secretariat@bouille-menard.fr",
    "initialAppliedIso": "2026-12-04"
  },
  {
    "company": "Mairie - Brain-sur-Allonnes",
    "city": "Brain-sur-Allonnes (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "04/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Brain-sur-Allonnes 49650 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/86ec7942-852d-4008-a5c6-60d4a09e0148. | Email vérifié : mairie@brain-sur-allonnes.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX brainsurallonnes-fr01cc.mail.protection.outlook.com vérifié)) | Contact : Mairie - Brain-sur-Allonnes — Brain-sur-Allonnes (49) | Détecté le 04/11/2026 | [Canal : Candidature ",
    "link": "https://www.brain-sur-allonnes.fr",
    "contactEmail": "mairie@brain-sur-allonnes.fr",
    "initialAppliedIso": "2026-11-04"
  },
  {
    "company": "Mairie - Briollay",
    "city": "Briollay (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "29/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Briollay 49125 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/7559fea4-654c-4b35-9c26-2a7f51aeb385. | Email vérifié : mairie@briollay.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX briollay-fr.mail.protection.outlook.com vérifié)) | Contact : Mairie - Briollay — Briollay (49) | Détecté le 29/10/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | Prior",
    "link": "https://www.briollay.fr/",
    "contactEmail": "mairie@briollay.fr",
    "initialAppliedIso": "2026-10-29"
  },
  {
    "company": "Mairie - Bécon-les-Granits",
    "city": "Bécon-les-Granits (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "12/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Bécon-les-Granits 49370 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/d21d8115-bc14-4d93-981f-216f1569c464. | Email vérifié : mairie@beconlesgranits.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX beconlesgranits-fr.mail.protection.outlook.com vérifié)) | Contact : Mairie - Bécon-les-Granits — Bécon-les-Granits (49) | Détecté le 12/11/2026 | [Canal : Candidature spontanée (",
    "link": "https://beconlesgranits.fr/fr/",
    "contactEmail": "mairie@beconlesgranits.fr",
    "initialAppliedIso": "2026-11-12"
  },
  {
    "company": "Mairie - Cantenay-Épinard",
    "city": "Cantenay-Épinard (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "13/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Cantenay-Épinard 49460 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/dc54c118-eb6a-4bb3-8a5c-e9a43ebad8f1. | Email vérifié : contact@cantenay-epinard.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mx3.mail.ovh.net vérifié)) | Contact : Mairie - Cantenay-Épinard — Cantenay-Épinard (49) | Détecté le 13/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Publi",
    "link": "http://www.cantenay-epinard.fr",
    "contactEmail": "contact@cantenay-epinard.fr",
    "initialAppliedIso": "2026-11-13"
  },
  {
    "company": "Mairie - Chambellay",
    "city": "Chambellay (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "23/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Chambellay 49220 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/64c1b3c5-5fc5-49a3-90e7-2108f8010164. | Email vérifié : mairie@chambellay.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX relay02.mct.eu vérifié)) | Contact : Mairie - Chambellay — Chambellay (49) | Détecté le 23/10/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | Priorité : P1 - Angers",
    "link": "https://chambellay.fr/",
    "contactEmail": "mairie@chambellay.fr",
    "initialAppliedIso": "2026-10-23"
  },
  {
    "company": "Mairie - Champtocé-sur-Loire",
    "city": "Champtocé-sur-Loire (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "11/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Champtocé-sur-Loire 49123 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/c0ef26b7-e281-4077-9f80-7dbe9cfa96d4. | Email vérifié : mairie@champtoce.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX champtoce-fr.mail.protection.outlook.com vérifié)) | Contact : Mairie - Champtocé-sur-Loire — Champtocé-sur-Loire (49) | Détecté le 11/11/2026 | [Canal : Candidature spontanée (Annuai",
    "link": "https://www.champtoce.fr/",
    "contactEmail": "mairie@champtoce.fr",
    "initialAppliedIso": "2026-11-11"
  },
  {
    "company": "Mairie - Chaudefonds-sur-Layon",
    "city": "Chaudefonds-sur-Layon (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "06/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Chaudefonds-sur-Layon 49290 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/451dc3f6-0490-4040-9dc3-953d81dda091. | Email vérifié : mairie@chaudefonds-sur-layon.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mx3.mail.ovh.net vérifié)) | Contact : Mairie - Chaudefonds-sur-Layon — Chaudefonds-sur-Layon (49) | Détecté le 06/11/2026 | [Canal : Candidature spontanée (Annuaire off",
    "link": "https://www.chaudefonds-sur-layon.fr/",
    "contactEmail": "mairie@chaudefonds-sur-layon.fr",
    "initialAppliedIso": "2026-11-06"
  },
  {
    "company": "Mairie - Cheffes",
    "city": "Cheffes (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "05/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Cheffes 49125 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/e5735ff8-0e96-433b-91b1-427fcfe3fcb7. | Email vérifié : mairie@cheffes.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX ms82529630.msv1.invalid vérifié)) | Contact : Mairie - Cheffes — Cheffes (49) | Détecté le 05/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | Priorité : P1 - Angers / ",
    "link": "http://www.cheffes.fr",
    "contactEmail": "mairie@cheffes.fr",
    "initialAppliedIso": "2026-11-05"
  },
  {
    "company": "Mairie - Chenillé-Champteussé",
    "city": "Chenillé-Champteussé (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "28/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Chenillé-Champteussé 49220 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/a2151ab2-bf74-46fe-b56b-91187cb8baad. | Email vérifié : mairie@chenille-champteusse.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX relay02.mct.eu vérifié)) | Contact : Mairie - Chenillé-Champteussé — Chenillé-Champteussé (49) | Détecté le 28/10/2026 | [Canal : Candidature spontanée (Annuaire officiel ",
    "link": "https://www.chenille-champteusse.fr/",
    "contactEmail": "mairie@chenille-champteusse.fr",
    "initialAppliedIso": "2026-10-28"
  },
  {
    "company": "Mairie - Cizay-la-Madeleine",
    "city": "Cizay-la-Madeleine (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "06/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Cizay-la-Madeleine 49700 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/01210d76-0cc3-4ab2-9179-b6845e60d968. | Email vérifié : mairie@cizay-la-madeleine.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX vsmtp8.inforoutes.fr vérifié)) | Contact : Mairie - Cizay-la-Madeleine — Cizay-la-Madeleine (49) | Détecté le 06/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Se",
    "link": "https://cizay-la-madeleine.fr",
    "contactEmail": "mairie@cizay-la-madeleine.fr",
    "initialAppliedIso": "2026-11-06"
  },
  {
    "company": "Mairie - Cornillé-les-Caves",
    "city": "Cornillé-les-Caves (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "29/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Cornillé-les-Caves 49140 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/01bb3852-1268-4412-8bfb-de207ff29e6c. | Email vérifié : mairie@cornillelescaves.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mx0.mail.ovh.net vérifié)) | Contact : Mairie - Cornillé-les-Caves — Cornillé-les-Caves (49) | Détecté le 29/10/2026 | [Canal : Candidature spontanée (Annuaire officiel Service ",
    "link": "https://www.intramuros.org/cornille-les-caves",
    "contactEmail": "mairie@cornillelescaves.fr",
    "initialAppliedIso": "2026-10-29"
  },
  {
    "company": "Mairie - Coron",
    "city": "Coron (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "13/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Coron 49690 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/c5363c10-b809-418f-818f-cba24ec784f0. | Email vérifié : accueil@mairie-coron.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX spool.mail.gandi.net vérifié)) | Contact : Mairie - Coron — Coron (49) | Détecté le 13/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | Priorité : P1 - Angers / Mai",
    "link": "http://www.mairie-coron.fr",
    "contactEmail": "accueil@mairie-coron.fr",
    "initialAppliedIso": "2026-11-13"
  },
  {
    "company": "Mairie - Corzé",
    "city": "Corzé (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "19/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Corzé 49140 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/89c09204-70e7-4d48-b868-c99b6a393a7b. | Email vérifié : mairie@corze.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX vade-mx-fr01.hornetsecurity.com vérifié)) | Contact : Mairie - Corzé — Corzé (49) | Détecté le 19/10/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | Priorité : P1 - Angers / ",
    "link": "https://corze.fr/",
    "contactEmail": "mairie@corze.fr",
    "initialAppliedIso": "2026-10-19"
  },
  {
    "company": "Mairie - Courléon",
    "city": "Courléon (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "04/12/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Courléon 49390 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/223b5cd9-21bf-4e9a-85ac-ffc1bde7134e. | Email vérifié : mairie@courleon.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mx2.mail.ovh.net vérifié)) | Contact : Mairie - Courléon — Courléon (49) | Détecté le 04/12/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | Priorité : P1 - Angers / Mai",
    "link": "https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/223b5cd9-21bf-4e9a-85ac-ffc1bde7134e",
    "contactEmail": "mairie@courleon.fr",
    "initialAppliedIso": "2026-12-04"
  },
  {
    "company": "Mairie - Durtal",
    "city": "Durtal (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "30/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Durtal 49430 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/ecce10c4-209d-415e-86b2-bd050bb06764. | Email vérifié : mairie@ville-durtal.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX villedurtal-fr01c.mail.protection.outlook.com vérifié)) | Contact : Mairie - Durtal — Durtal (49) | Détecté le 30/10/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | P",
    "link": "https://www.ville-durtal.fr",
    "contactEmail": "mairie@ville-durtal.fr",
    "initialAppliedIso": "2026-10-30"
  },
  {
    "company": "Mairie - Feneu",
    "city": "Feneu (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "30/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Feneu 49460 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/85cbc4d5-6408-421e-a98a-17387a8e8ca5. | Email vérifié : accueil.mairie@feneu.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX feneu-fr.mail.protection.outlook.com vérifié)) | Contact : Mairie - Feneu — Feneu (49) | Détecté le 30/10/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | Priorité : P",
    "link": "http://www.feneu.fr",
    "contactEmail": "accueil.mairie@feneu.fr",
    "initialAppliedIso": "2026-10-30"
  },
  {
    "company": "Mairie - Fontevraud-l'Abbaye",
    "city": "Fontevraud-l'Abbaye (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "20/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Fontevraud-l'Abbaye 49590 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/0d3665aa-8ab9-4edc-9c0a-b45a59265c11. | Email vérifié : mairie@fontevraud-abbaye.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mx1.mail.ovh.net vérifié)) | Contact : Mairie - Fontevraud-l'Abbaye — Fontevraud-l'Abbaye (49) | Détecté le 20/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Serv",
    "link": "https://www.fontevraud-abbaye.fr",
    "contactEmail": "mairie@fontevraud-abbaye.fr",
    "initialAppliedIso": "2026-11-20"
  },
  {
    "company": "Mairie - Gennes-Val-de-Loire",
    "city": "Gennes-Val-de-Loire (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "23/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Gennes-Val-de-Loire 49350 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/439dd090-e8c5-4e5f-8a8e-bbb32e962157. | Email vérifié : mairie@gennesvaldeloire.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX gennesvaldeloire-fr.mail.protection.outlook.com vérifié)) | Contact : Mairie - Gennes-Val-de-Loire — Gennes-Val-de-Loire (49) | Détecté le 23/11/2026 | [Canal : Candidature spo",
    "link": "https://www.gennesvaldeloire.fr/",
    "contactEmail": "mairie@gennesvaldeloire.fr",
    "initialAppliedIso": "2026-11-23"
  },
  {
    "company": "Mairie - Grez-Neuville",
    "city": "Grez-Neuville (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "12/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Grez-Neuville 49220 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/51195868-b183-46a1-a733-6d7824aa85f7. | Email vérifié : accueil@mairie-grez-neuville.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX relay02.mct.eu vérifié)) | Contact : Mairie - Grez-Neuville — Grez-Neuville (49) | Détecté le 12/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | Pr",
    "link": "https://mairie-grez-neuville.com/fr/",
    "contactEmail": "accueil@mairie-grez-neuville.fr",
    "initialAppliedIso": "2026-11-12"
  },
  {
    "company": "Mairie - Ingrandes-le-Fresne-sur-Loire",
    "city": "Ingrandes-le-Fresne-sur-Loire (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "30/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Ingrandes-le-Fresne-sur-Loire 49123 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/e8b0a49a-ec8d-4c38-ab57-64bb535aa44d. | Email vérifié : mairie@ingrandes-lefresnesurloire.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX ingrandeslefresnesurloire-fr02c.mail.protection.outlook.com vérifié)) | Contact : Mairie - Ingrandes-le-Fresne-sur-Loire — Ingrandes-le-Fresne-sur-Loire (49",
    "link": "http://www.ingrandes-lefresnesurloire.fr",
    "contactEmail": "mairie@ingrandes-lefresnesurloire.fr",
    "initialAppliedIso": "2026-11-30"
  },
  {
    "company": "Mairie - Jarzé-Villages",
    "city": "Jarzé-Villages (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "07/12/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Jarzé-Villages 49140 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/17a690e0-121f-473a-8ece-155ad86c13da. | Email vérifié : mairie@jarzevillages.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX jarzevillages-fr.mail.protection.outlook.com vérifié)) | Contact : Mairie - Jarzé-Villages — Jarzé-Villages (49) | Détecté le 07/12/2026 | [Canal : Candidature spontanée (Annuaire offi",
    "link": "https://www.jarzevillages.fr",
    "contactEmail": "mairie@jarzevillages.fr",
    "initialAppliedIso": "2026-12-07"
  },
  {
    "company": "Mairie - Juvardeil",
    "city": "Juvardeil (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "24/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Juvardeil 49330 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/0ca39c89-6b53-4fb2-b39c-eb8254aec71e. | Email vérifié : contact@juvardeil.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX vade-mx-eu-fallback02.hornetsecurity.com vérifié)) | Contact : Mairie - Juvardeil — Juvardeil (49) | Détecté le 24/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) |",
    "link": "https://juvardeil.fr/",
    "contactEmail": "contact@juvardeil.fr",
    "initialAppliedIso": "2026-11-24"
  },
  {
    "company": "Mairie - La Jaille-Yvon",
    "city": "La Jaille-Yvon (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "09/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (La Jaille-Yvon 49220 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/9591b329-0aab-4111-8c5a-07d3c5c86645. | Email vérifié : mairie@lajailleyvon.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX relay01.mct.eu vérifié)) | Contact : Mairie - La Jaille-Yvon — La Jaille-Yvon (49) | Détecté le 09/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | Priorité",
    "link": "https://lajailleyvon.fr/",
    "contactEmail": "mairie@lajailleyvon.fr",
    "initialAppliedIso": "2026-11-09"
  },
  {
    "company": "Mairie - La Ménitré",
    "city": "La Ménitré (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "29/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (La Ménitré 49250 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/0277b310-ff17-4e09-8180-cff8f1f5bd5e. | Email vérifié : accueil@lamenitre.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX lamenitre-fr.mail.protection.outlook.com vérifié)) | Contact : Mairie - La Ménitré — La Ménitré (49) | Détecté le 29/10/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public",
    "link": "http://www.lamenitre.fr",
    "contactEmail": "accueil@lamenitre.fr",
    "initialAppliedIso": "2026-10-29"
  },
  {
    "company": "Mairie - La Possonnière",
    "city": "La Possonnière (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "20/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (La Possonnière 49170 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/cd76e2ee-37be-46e9-a8dc-f2b3eb528ac7. | Email vérifié : mairie@la-possonniere.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX vade-mx-eu-fallback02.hornetsecurity.com vérifié)) | Contact : Mairie - La Possonnière — La Possonnière (49) | Détecté le 20/10/2026 | [Canal : Candidature spontanée (Annuaire officie",
    "link": "http://www.la-possonniere.fr",
    "contactEmail": "mairie@la-possonniere.fr",
    "initialAppliedIso": "2026-10-20"
  },
  {
    "company": "Mairie - La Romagne",
    "city": "La Romagne (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "19/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (La Romagne 49740 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/8b6f205e-9298-4a06-8cdd-c0f730284834. | Email vérifié : mairie@laromagne.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mx2.mail.ovh.net vérifié)) | Contact : Mairie - La Romagne — La Romagne (49) | Détecté le 19/10/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | Priorité : P1 - Anger",
    "link": "https://www.laromagne.fr/",
    "contactEmail": "mairie@laromagne.fr",
    "initialAppliedIso": "2026-10-19"
  },
  {
    "company": "Mairie - La Séguinière",
    "city": "La Séguinière (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "05/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (La Séguinière 49280 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/cea26c6a-eff5-43a2-9d95-fc400a3b0b76. | Email vérifié : accueil@mairie-laseguiniere.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mairielaseguiniere-fr01e.mail.protection.outlook.com vérifié)) | Contact : Mairie - La Séguinière — La Séguinière (49) | Détecté le 05/11/2026 | [Canal : Candidature spontanée (A",
    "link": "http://www.mairie-laseguiniere.fr",
    "contactEmail": "accueil@mairie-laseguiniere.fr",
    "initialAppliedIso": "2026-11-05"
  },
  {
    "company": "Mairie - Le Plessis-Grammoire",
    "city": "Le Plessis-Grammoire (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "28/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Le Plessis-Grammoire 49124 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/728721c6-406e-4e8a-bf74-828186d4510c. | Email vérifié : accueil@leplessisgrammoire.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX leplessisgrammoire-fr.mail.protection.outlook.com vérifié)) | Contact : Mairie - Le Plessis-Grammoire — Le Plessis-Grammoire (49) | Détecté le 28/10/2026 | [Canal : Candida",
    "link": "https://www.leplessisgrammoire.fr",
    "contactEmail": "accueil@leplessisgrammoire.fr",
    "initialAppliedIso": "2026-10-28"
  },
  {
    "company": "Mairie - Le Puy-Notre-Dame",
    "city": "Le Puy-Notre-Dame (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "21/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Le Puy-Notre-Dame 49260 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/fce19df2-d070-4838-b25b-977879ec882a. | Email vérifié : mairie@puynotredame.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mx1.mail.ovh.net vérifié)) | Contact : Mairie - Le Puy-Notre-Dame — Le Puy-Notre-Dame (49) | Détecté le 21/10/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public)",
    "link": "http://www.ville-lepuynotredame.fr",
    "contactEmail": "mairie@puynotredame.fr",
    "initialAppliedIso": "2026-10-21"
  },
  {
    "company": "Mairie - Les Bois d'Anjou",
    "city": "Les Bois d'Anjou (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "11/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Les Bois d'Anjou 49250 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/37c41ad3-38d1-490b-9c3d-b67852611a05. | Email vérifié : accueil.fontaine@boisdanjou.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX boisdanjou-fr.mail.protection.outlook.com vérifié)) | Contact : Mairie - Les Bois d'Anjou — Les Bois d'Anjou (49) | Détecté le 11/11/2026 | [Canal : Candidature spontanée (Ann",
    "link": "https://www.boisdanjou.fr",
    "contactEmail": "accueil.fontaine@boisdanjou.fr",
    "initialAppliedIso": "2026-11-11"
  },
  {
    "company": "Mairie - Les Cerqueux",
    "city": "Les Cerqueux (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "05/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Les Cerqueux 49360 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/375c3524-1f39-421f-9c12-b160eaf7bce2. | Email vérifié : contact@mairiedescerqueux.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mx01.ionos.fr vérifié)) | Contact : Mairie - Les Cerqueux — Les Cerqueux (49) | Détecté le 05/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | Priorité ",
    "link": "https://www.lescerqueux.fr/",
    "contactEmail": "contact@mairiedescerqueux.fr",
    "initialAppliedIso": "2026-11-05"
  },
  {
    "company": "Mairie - Les Garennes sur Loire",
    "city": "Les Garennes sur Loire (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "04/12/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Les Garennes sur Loire 49610 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/9c378c87-bf7f-4889-b08a-f42453886318. | Email vérifié : mairie@les-garennes-sur-loire.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX lesgarennessurloire-fr0i2bb.mail.protection.outlook.com vérifié)) | Contact : Mairie - Les Garennes sur Loire — Les Garennes sur Loire (49) | Détecté le 04/12/2026 | [",
    "link": "https://www.les-garennes-sur-loire.fr/",
    "contactEmail": "mairie@les-garennes-sur-loire.fr",
    "initialAppliedIso": "2026-12-04"
  },
  {
    "company": "Mairie - Les Rairies",
    "city": "Les Rairies (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "03/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Les Rairies 49430 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/f9464c65-3091-428f-8db3-a1cba279e402. | Email vérifié : accueil@lesrairies-49.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mx1.ovh.net vérifié)) | Contact : Mairie - Les Rairies — Les Rairies (49) | Détecté le 03/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | Priorité : P1 - An",
    "link": "http://www.lesrairies-49.fr",
    "contactEmail": "accueil@lesrairies-49.fr",
    "initialAppliedIso": "2026-11-03"
  },
  {
    "company": "Mairie - Marcé",
    "city": "Marcé (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "12/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Marcé 49140 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/76c0041c-bc8e-40a4-866c-489f3579cd1f. | Email vérifié : accueil@villedemarce.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX jerry.adista.fr vérifié)) | Contact : Mairie - Marcé — Marcé (49) | Détecté le 12/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | Priorité : P1 - Angers / Maine-et",
    "link": "https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/76c0041c-bc8e-40a4-866c-489f3579cd1f",
    "contactEmail": "accueil@villedemarce.fr",
    "initialAppliedIso": "2026-11-12"
  },
  {
    "company": "Mairie - Mauges-sur-Loire",
    "city": "Mauges-sur-Loire (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "21/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Mauges-sur-Loire 49620 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/a02b4272-8071-4db9-9707-1c3bd2e14bd6. | Email vérifié : accueil@mauges-sur-loire.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX maugessurloire-fr01ee.mail.protection.outlook.com vérifié)) | Contact : Mairie - Mauges-sur-Loire — Mauges-sur-Loire (49) | Détecté le 21/10/2026 | [Canal : Candidature spontanée",
    "link": "https://www.mauges-sur-loire.fr/",
    "contactEmail": "accueil@mauges-sur-loire.fr",
    "initialAppliedIso": "2026-10-21"
  },
  {
    "company": "Mairie - Maulévrier",
    "city": "Maulévrier (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "03/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Maulévrier 49360 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/0cb636df-dbc9-4e35-a324-1d105f708b76. | Email vérifié : mairie@maulevrier.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX vade-mx-eu-fallback01.hornetsecurity.com vérifié)) | Contact : Mairie - Maulévrier — Maulévrier (49) | Détecté le 03/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public",
    "link": "http://www.maulevrier.fr",
    "contactEmail": "mairie@maulevrier.fr",
    "initialAppliedIso": "2026-11-03"
  },
  {
    "company": "Mairie - Mazières-en-Mauges",
    "city": "Mazières-en-Mauges (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "13/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Mazières-en-Mauges 49280 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/1f2d4c13-0a5c-4bd9-b33a-7c001a00ced2. | Email vérifié : mairie@mazieres-en-mauges.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX zimbra02.jvsonline.fr vérifié)) | Contact : Mairie - Mazières-en-Mauges — Mazières-en-Mauges (49) | Détecté le 13/11/2026 | [Canal : Candidature spontanée (Annuaire officiel S",
    "link": "http://www.mazieres-en-mauges.fr",
    "contactEmail": "mairie@mazieres-en-mauges.fr",
    "initialAppliedIso": "2026-11-13"
  },
  {
    "company": "Mairie - Mazé-Milon",
    "city": "Mazé-Milon (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "04/12/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Mazé-Milon 49630 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/13d09330-314e-4e94-adcb-70e11482301c. | Email vérifié : info@maze-milon.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX vade-mx-fr01.hornetsecurity.com vérifié)) | Contact : Mairie - Mazé-Milon — Mazé-Milon (49) | Détecté le 04/12/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | Priorit",
    "link": "https://www.maze-milon.fr",
    "contactEmail": "info@maze-milon.fr",
    "initialAppliedIso": "2026-12-04"
  },
  {
    "company": "Mairie - Miré",
    "city": "Miré (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "02/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Miré 49330 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/efb4f2e9-7826-4789-83c0-c188118b5a15. | Email vérifié : accueil@mairiemire.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX relay02.mct.eu vérifié)) | Contact : Mairie - Miré — Miré (49) | Détecté le 02/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | Priorité : P1 - Angers / Maine-et-Loire",
    "link": "https://mairiemire.fr",
    "contactEmail": "accueil@mairiemire.fr",
    "initialAppliedIso": "2026-11-02"
  },
  {
    "company": "Mairie - Montigné-lès-Rairies",
    "city": "Montigné-lès-Rairies (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "04/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Montigné-lès-Rairies 49430 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/26d040a7-6797-4ecb-801b-0dad61158812. | Email vérifié : mairie@montignelesrairies49.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX montignelesrairies49-fr.mail.protection.outlook.com vérifié)) | Contact : Mairie - Montigné-lès-Rairies — Montigné-lès-Rairies (49) | Détecté le 04/11/2026 | [Canal : Cand",
    "link": "http://www.montignelesrairies49.fr",
    "contactEmail": "mairie@montignelesrairies49.fr",
    "initialAppliedIso": "2026-11-04"
  },
  {
    "company": "Mairie - Montilliers",
    "city": "Montilliers (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "08/12/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Montilliers 49310 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/e739b997-a2ba-45e4-ab03-935cbd1fecdb. | Email vérifié : accueil@mairiemontilliers.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX smtp2.lerelaisinternet.com vérifié)) | Contact : Mairie - Montilliers — Montilliers (49) | Détecté le 08/12/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) |",
    "link": "https://montilliers49.fr/",
    "contactEmail": "accueil@mairiemontilliers.fr",
    "initialAppliedIso": "2026-12-08"
  },
  {
    "company": "Mairie - Montreuil-sur-Loir",
    "city": "Montreuil-sur-Loir (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "06/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Montreuil-sur-Loir 49140 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/85d1069d-30f6-4580-bf72-e9dbf4fecdfb. | Email vérifié : mairie@montreuilsurloir.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX spool.mail.gandi.net vérifié)) | Contact : Mairie - Montreuil-sur-Loir — Montreuil-sur-Loir (49) | Détecté le 06/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Serv",
    "link": "https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/85d1069d-30f6-4580-bf72-e9dbf4fecdfb",
    "contactEmail": "mairie@montreuilsurloir.fr",
    "initialAppliedIso": "2026-11-06"
  },
  {
    "company": "Mairie - Montreuil-sur-Maine",
    "city": "Montreuil-sur-Maine (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "07/12/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Montreuil-sur-Maine 49220 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/0f884007-35fb-4472-a778-3885fb635d10. | Email vérifié : mairie@montreuilsurmaine.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX relay01.mct.eu vérifié)) | Contact : Mairie - Montreuil-sur-Maine — Montreuil-sur-Maine (49) | Détecté le 07/12/2026 | [Canal : Candidature spontanée (Annuaire officiel Servic",
    "link": "http://www.montreuilsurmaine.fr",
    "contactEmail": "mairie@montreuilsurmaine.fr",
    "initialAppliedIso": "2026-12-07"
  },
  {
    "company": "Mairie - Montsoreau",
    "city": "Montsoreau (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "10/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Montsoreau 49730 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/e8c22178-9858-4412-a64a-0855c2dfae0d. | Email vérifié : mairie@ville-montsoreau.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX villemontsoreau-fr01c.mail.protection.outlook.com vérifié)) | Contact : Mairie - Montsoreau — Montsoreau (49) | Détecté le 10/11/2026 | [Canal : Candidature spontanée (Annuaire officiel",
    "link": "https://ville-montsoreau.fr/",
    "contactEmail": "mairie@ville-montsoreau.fr",
    "initialAppliedIso": "2026-11-10"
  },
  {
    "company": "Mairie - Mozé-sur-Louet",
    "city": "Mozé-sur-Louet (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "24/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Mozé-sur-Louet 49610 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/4143fadb-207d-4b05-88a3-c5588604541a. | Email vérifié : mairie@mozesurlouet.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mx3.mail.ovh.net vérifié)) | Contact : Mairie - Mozé-sur-Louet — Mozé-sur-Louet (49) | Détecté le 24/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | Priori",
    "link": "https://www.mozesurlouet.fr/",
    "contactEmail": "mairie@mozesurlouet.fr",
    "initialAppliedIso": "2026-11-24"
  },
  {
    "company": "Mairie - Neuillé",
    "city": "Neuillé (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "22/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Neuillé 49680 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/3c3ba913-50db-4b5f-a9c5-dd4c5bcddff3. | Email vérifié : secretariat@neuille.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX neuille.fr vérifié)) | Contact : Mairie - Neuillé — Neuillé (49) | Détecté le 22/10/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | Priorité : P1 - Angers / Maine-et",
    "link": "https://www.mairiedeneuille.fr/",
    "contactEmail": "secretariat@neuille.fr",
    "initialAppliedIso": "2026-10-22"
  },
  {
    "company": "Mairie - Parnay",
    "city": "Parnay (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "12/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Parnay 49730 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/70c578a6-67ef-4d39-a1b5-68aade29d6a2. | Email vérifié : contact@parnay.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX spool.mail.gandi.net vérifié)) | Contact : Mairie - Parnay — Parnay (49) | Détecté le 12/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | Priorité : P1 - Angers / Maine-",
    "link": "http://www.parnay.fr",
    "contactEmail": "contact@parnay.fr",
    "initialAppliedIso": "2026-11-12"
  },
  {
    "company": "Mairie - Rochefort-sur-Loire",
    "city": "Rochefort-sur-Loire (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "30/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Rochefort-sur-Loire 49190 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/cde6e0cb-3429-44bc-b7c2-dce95859a033. | Email vérifié : accueil@rochefortsurloire.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mx1.mail.ovh.net vérifié)) | Contact : Mairie - Rochefort-sur-Loire — Rochefort-sur-Loire (49) | Détecté le 30/10/2026 | [Canal : Candidature spontanée (Annuaire officiel Ser",
    "link": "https://www.rochefortsurloire.fr/",
    "contactEmail": "accueil@rochefortsurloire.fr",
    "initialAppliedIso": "2026-10-30"
  },
  {
    "company": "Mairie - Rou-Marson",
    "city": "Rou-Marson (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "08/12/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Rou-Marson 49400 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/8231e9af-b422-4abb-9443-8cf70ca464a2. | Email vérifié : mairie@rou-marson.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mx0.mail.ovh.net vérifié)) | Contact : Mairie - Rou-Marson — Rou-Marson (49) | Détecté le 08/12/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | Priorité : P1 - Ange",
    "link": "http://www.rou-marson.fr",
    "contactEmail": "mairie@rou-marson.fr",
    "initialAppliedIso": "2026-12-08"
  },
  {
    "company": "Mairie - Saint-Augustin-des-Bois",
    "city": "Saint-Augustin-des-Bois (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "02/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Saint-Augustin-des-Bois 49170 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/d3ad037e-e6b1-4cb7-a7d6-4f85c7ecc951. | Email vérifié : mairie@saint-augustin-des-bois.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX relay01.mct.eu vérifié)) | Contact : Mairie - Saint-Augustin-des-Bois — Saint-Augustin-des-Bois (49) | Détecté le 02/11/2026 | [Canal : Candidature spontanée (Annuai",
    "link": "http://www.saint-augustin-des-bois.fr",
    "contactEmail": "mairie@saint-augustin-des-bois.fr",
    "initialAppliedIso": "2026-11-02"
  },
  {
    "company": "Mairie - Saint-Christophe-du-Bois",
    "city": "Saint-Christophe-du-Bois (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "30/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Saint-Christophe-du-Bois 49280 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/01251261-f02b-412f-80be-98641a6d5692. | Email vérifié : mairie@saint-christophe-du-bois.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX saintchristophedubois-fr01c2j.mail.protection.outlook.com vérifié)) | Contact : Mairie - Saint-Christophe-du-Bois — Saint-Christophe-du-Bois (49) | Détecté le 08/1",
    "link": "https://www.saint-christophe-du-bois.fr/",
    "contactEmail": "mairie@saint-christophe-du-bois.fr",
    "initialAppliedIso": "2026-10-30"
  },
  {
    "company": "Mairie - Saint-Clément-des-Levées",
    "city": "Saint-Clément-des-Levées (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "19/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Saint-Clément-des-Levées 49350 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/d38cb5d5-884e-49f5-8fe7-dd194f8d019d. | Email vérifié : sgmairie@stclementdeslevees.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mx2.ovh.net vérifié)) | Contact : Mairie - Saint-Clément-des-Levées — Saint-Clément-des-Levées (49) | Détecté le 19/10/2026 | [Canal : Candidature spontanée (Annuaire ",
    "link": "https://www.stclementdeslevees.fr/",
    "contactEmail": "sgmairie@stclementdeslevees.fr",
    "initialAppliedIso": "2026-10-19"
  },
  {
    "company": "Mairie - Saint-Georges-sur-Loire",
    "city": "Saint-Georges-sur-Loire (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "23/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Saint-Georges-sur-Loire 49170 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/66012a50-9701-4e54-86dd-bac60646c279. | Email vérifié : mairie@saint-georges-sur-loire.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX saintgeorgessurloire-fr01c1cc.mail.protection.outlook.com vérifié)) | Contact : Mairie - Saint-Georges-sur-Loire — Saint-Georges-sur-Loire (49) | Détecté le 08/12/20",
    "link": "https://www.saint-georges-sur-loire.fr/",
    "contactEmail": "mairie@saint-georges-sur-loire.fr",
    "initialAppliedIso": "2026-10-23"
  },
  {
    "company": "Mairie - Saint-Germain-des-Prés",
    "city": "Saint-Germain-des-Prés (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "30/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Saint-Germain-des-Prés 49170 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/f6a8b803-29a9-42d7-a37f-b7c48a761075. | Email vérifié : contact@saintgermaindespres49.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX saintgermaindespres49-fr.mail.protection.outlook.com vérifié)) | Contact : Mairie - Saint-Germain-des-Prés — Saint-Germain-des-Prés (49) | Détecté le 30/10/2026 | [Can",
    "link": "http://www.stgermaindespres.mairie49.fr",
    "contactEmail": "contact@saintgermaindespres49.fr",
    "initialAppliedIso": "2026-10-30"
  },
  {
    "company": "Mairie - Saint-Jean-de-la-Croix",
    "city": "Saint-Jean-de-la-croix (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "22/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Saint-Jean-de-la-croix 49130 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/470ebe74-cc2c-4d75-80a6-dd71bdecb2d9. | Email vérifié : mairie@saint-jean-de-la-croix.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mx2.mail.ovh.net vérifié)) | Contact : Mairie - Saint-Jean-de-la-Croix — Saint-Jean-de-la-croix (49) | Détecté le 22/10/2026 | [Canal : Candidature spontanée (Annuaire",
    "link": "https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/470ebe74-cc2c-4d75-80a6-dd71bdecb2d9",
    "contactEmail": "mairie@saint-jean-de-la-croix.fr",
    "initialAppliedIso": "2026-10-22"
  },
  {
    "company": "Mairie - Saint-Lambert-la-Potherie",
    "city": "Saint-Lambert-la-Potherie (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "29/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Saint-Lambert-la-Potherie 49070 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/6ec8f490-e1f9-4f47-8122-020f4d62c813. | Email vérifié : accueil@saintlambertlapotherie.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX vade-mx-fr01.hornetsecurity.com vérifié)) | Contact : Mairie - Saint-Lambert-la-Potherie — Saint-Lambert-la-Potherie (49) | Détecté le 29/10/2026 | [Canal : Candid",
    "link": "http://www.saintlambertlapotherie.fr",
    "contactEmail": "accueil@saintlambertlapotherie.fr",
    "initialAppliedIso": "2026-10-29"
  },
  {
    "company": "Mairie - Saint-Léger-sous-Cholet",
    "city": "Saint-Léger-sous-Cholet (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "02/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Saint-Léger-sous-Cholet 49280 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/30ab94b9-8044-4958-ada8-d4c3a608c3ef. | Email vérifié : mairie@saintlegersouscholet.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mx0.mail.ovh.net vérifié)) | Contact : Mairie - Saint-Léger-sous-Cholet — Saint-Léger-sous-Cholet (49) | Détecté le 02/11/2026 | [Canal : Candidature spontanée (Annuair",
    "link": "https://saintlegersouscholet.fr/",
    "contactEmail": "mairie@saintlegersouscholet.fr",
    "initialAppliedIso": "2026-11-02"
  },
  {
    "company": "Mairie - Saint-Macaire-du-Bois",
    "city": "Saint-Macaire-du-Bois (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "05/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Saint-Macaire-du-Bois 49260 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/3de9cf7d-1948-4320-a13e-34c222ae6f6d. | Email vérifié : mairie@saintmacairedubois.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mxssl.saumur.com vérifié)) | Contact : Mairie - Saint-Macaire-du-Bois — Saint-Macaire-du-Bois (49) | Détecté le 05/11/2026 | [Canal : Candidature spontanée (Annuaire offici",
    "link": "http://www.saintmacairedubois.fr",
    "contactEmail": "mairie@saintmacairedubois.fr",
    "initialAppliedIso": "2026-11-05"
  },
  {
    "company": "Mairie - Saint-Melaine-sur-Aubance",
    "city": "Saint-Melaine-sur-Aubance (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "04/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Saint-Melaine-sur-Aubance 49610 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/9105ce49-2b09-4313-b091-31ea88879316. | Email vérifié : mairie@saint-melaine-sur-aubance.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX saintmelainesuraubance-fr01c1cc.mail.protection.outlook.com vérifié)) | Contact : Mairie - Saint-Melaine-sur-Aubance — Saint-Melaine-sur-Aubance (49) | Détecté l",
    "link": "https://www.saint-melaine-sur-aubance.fr",
    "contactEmail": "mairie@saint-melaine-sur-aubance.fr",
    "initialAppliedIso": "2026-11-04"
  },
  {
    "company": "Mairie - Saint-Philbert-du-Peuple",
    "city": "Saint-Philbert-du-Peuple (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "08/12/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Saint-Philbert-du-Peuple 49160 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/7bdec47d-cd62-489c-a40e-6526e06e1e37. | Email vérifié : accueil@mairie-stphilbertdupeuple.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mx2.mail.ovh.net vérifié)) | Contact : Mairie - Saint-Philbert-du-Peuple — Saint-Philbert-du-Peuple (49) | Détecté le 08/12/2026 | [Canal : Candidature spontanée",
    "link": "https://saint-philbert-du-peuple.fr",
    "contactEmail": "accueil@mairie-stphilbertdupeuple.fr",
    "initialAppliedIso": "2026-12-08"
  },
  {
    "company": "Mairie - Sarrigné",
    "city": "Sarrigné (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "03/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Sarrigné 49800 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/68f96e43-f54a-4fda-bd02-7ce47cb0c55b. | Email vérifié : contact@sarrigne.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mx2.ovh.net vérifié)) | Contact : Mairie - Sarrigné — Sarrigné (49) | Détecté le 03/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | Priorité : P1 - Angers / Maine-e",
    "link": "https://www.sarrigne.fr/",
    "contactEmail": "contact@sarrigne.fr",
    "initialAppliedIso": "2026-11-03"
  },
  {
    "company": "Mairie - Savennières",
    "city": "Savennières (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "02/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Savennières 49170 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/f97fe5a6-3242-4961-9be1-8b09f4aec2da. | Email vérifié : mairie@savennieres.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mail.cloud-ed.fr vérifié)) | Contact : Mairie - Savennières — Savennières (49) | Détecté le 02/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | Priorité : P1 - ",
    "link": "http://www.savennieres.fr",
    "contactEmail": "mairie@savennieres.fr",
    "initialAppliedIso": "2026-11-02"
  },
  {
    "company": "Mairie - Sceaux-d'Anjou",
    "city": "Sceaux-d'Anjou (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "13/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Sceaux-d'Anjou 49330 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/129c8313-7885-4ae2-8e75-ea4ec075ff8c. | Email vérifié : mairie@sceauxdanjou.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX relay01.mct.eu vérifié)) | Contact : Mairie - Sceaux-d'Anjou — Sceaux-d'Anjou (49) | Détecté le 13/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | Priorité",
    "link": "https://sceauxdanjou.fr/",
    "contactEmail": "mairie@sceauxdanjou.fr",
    "initialAppliedIso": "2026-11-13"
  },
  {
    "company": "Mairie - Seiches-sur-le-Loir",
    "city": "Seiches-sur-le-Loir (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "11/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Seiches-sur-le-Loir 49140 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/c3958908-674b-4162-9189-86fc08ce63ea. | Email vérifié : contact@seiches.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX seiches-fr.mail.protection.outlook.com vérifié)) | Contact : Mairie - Seiches-sur-le-Loir — Seiches-sur-le-Loir (49) | Détecté le 11/11/2026 | [Canal : Candidature spontanée (Annuaire ",
    "link": "https://www.seiches.fr/",
    "contactEmail": "contact@seiches.fr",
    "initialAppliedIso": "2026-11-11"
  },
  {
    "company": "Mairie - Somloire",
    "city": "Somloire (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "08/12/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Somloire 49360 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/f2fcd5f9-a791-4eaa-a6ea-891eb14d8d78. | Email vérifié : mairie@somloire.com (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mx00.ionos.fr vérifié)) | Contact : Mairie - Somloire — Somloire (49) | Détecté le 08/12/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | Priorité : P1 - Angers / Maine",
    "link": "https://www.somloire.fr",
    "contactEmail": "mairie@somloire.com",
    "initialAppliedIso": "2026-12-08"
  },
  {
    "company": "Mairie - Soulaines-sur-Aubance",
    "city": "Soulaines-sur-Aubance (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "20/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Soulaines-sur-Aubance 49610 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/2f4d3108-c489-4258-86ca-b9b91d701cda. | Email vérifié : mairie@soulaines-sur-aubance.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mx00.ionos.fr vérifié)) | Contact : Mairie - Soulaines-sur-Aubance — Soulaines-sur-Aubance (49) | Détecté le 20/10/2026 | [Canal : Candidature spontanée (Annuaire offici",
    "link": "https://www.soulaines-sur-aubance.fr",
    "contactEmail": "mairie@soulaines-sur-aubance.fr",
    "initialAppliedIso": "2026-10-20"
  },
  {
    "company": "Mairie - Soulaire-et-Bourg",
    "city": "Soulaire-et-Bourg (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "27/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Soulaire-et-Bourg 49460 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/927ab689-f07f-4a4b-979e-1a9ce05c0696. | Email vérifié : contact@soulaire-et-bourg.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mx3.mail.ovh.net vérifié)) | Contact : Mairie - Soulaire-et-Bourg — Soulaire-et-Bourg (49) | Détecté le 27/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Service P",
    "link": "https://soulaire-et-bourg.fr/",
    "contactEmail": "contact@soulaire-et-bourg.fr",
    "initialAppliedIso": "2026-11-27"
  },
  {
    "company": "Mairie - Terranjou",
    "city": "Terranjou (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "28/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Terranjou 49380 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/2f00bb50-7d57-4521-acbc-e68ad5803f30. | Email vérifié : mairie@terranjou.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX terranjou-fr.mail.protection.outlook.com vérifié)) | Contact : Mairie - Terranjou — Terranjou (49) | Détecté le 28/10/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | ",
    "link": "https://mairie-terranjou.fr",
    "contactEmail": "mairie@terranjou.fr",
    "initialAppliedIso": "2026-10-28"
  },
  {
    "company": "Mairie - Thorigné-d'Anjou",
    "city": "Thorigné-d'Anjou (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "05/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Thorigné-d'Anjou 49220 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/92747a0b-dfe3-49b2-ba88-298054b55c39. | Email vérifié : mairie@thorignedanjou.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX relay02.mct.eu vérifié)) | Contact : Mairie - Thorigné-d'Anjou — Thorigné-d'Anjou (49) | Détecté le 05/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | ",
    "link": "https://thorignedanjou.fr/",
    "contactEmail": "mairie@thorignedanjou.fr",
    "initialAppliedIso": "2026-11-05"
  },
  {
    "company": "Mairie - Toutlemonde",
    "city": "Toutlemonde (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "17/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Toutlemonde 49360 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/ac81983b-91dd-43a7-8a95-0df215e09855. | Email vérifié : contact@mairiedetoutlemonde.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mx00.ionos.fr vérifié)) | Contact : Mairie - Toutlemonde — Toutlemonde (49) | Détecté le 17/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | Priorité :",
    "link": "https://www.toutlemonde.fr",
    "contactEmail": "contact@mairiedetoutlemonde.fr",
    "initialAppliedIso": "2026-11-17"
  },
  {
    "company": "Mairie - Trémentines",
    "city": "Trémentines (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "09/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Trémentines 49340 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/cbd89459-3e13-4b58-842b-1548a25f536f. | Email vérifié : mairie@trementines.com (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX trementines-com.mail.protection.outlook.com vérifié)) | Contact : Mairie - Trémentines — Trémentines (49) | Détecté le 09/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Servic",
    "link": "https://trementines.com/",
    "contactEmail": "mairie@trementines.com",
    "initialAppliedIso": "2026-11-09"
  },
  {
    "company": "Mairie - Turquant",
    "city": "Turquant (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "23/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Turquant 49730 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/54110cb3-b0d0-4b78-990b-3f9c35de1cea. | Email vérifié : mairie@turquant.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mx01.ionos.fr vérifié)) | Contact : Mairie - Turquant — Turquant (49) | Détecté le 23/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | Priorité : P1 - Angers / Maine-",
    "link": "http://www.turquant.fr",
    "contactEmail": "mairie@turquant.fr",
    "initialAppliedIso": "2026-11-23"
  },
  {
    "company": "Mairie - Val d'Erdre-Auxence",
    "city": "Val d'Erdre-Auxence (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "28/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Val d'Erdre-Auxence 49370 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/f339693e-0220-4003-b468-4263f00371d9. | Email vérifié : secretariat@val-erdre-auxence.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mx-mibc-fr-05.mailinblack.com vérifié)) | Contact : Mairie - Val d'Erdre-Auxence — Val d'Erdre-Auxence (49) | Détecté le 28/10/2026 | [Canal : Candidature spontanée (Annu",
    "link": "https://www.val-erdre-auxence.fr/",
    "contactEmail": "secretariat@val-erdre-auxence.fr",
    "initialAppliedIso": "2026-10-28"
  },
  {
    "company": "Mairie - Varennes-sur-Loire",
    "city": "Varennes-sur-Loire (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "04/12/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Varennes-sur-Loire 49730 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/34960f0b-6998-4aa0-b4f9-d9e416359f7c. | Email vérifié : mairie@varennessurloire.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mx3.mail.ovh.net vérifié)) | Contact : Mairie - Varennes-sur-Loire — Varennes-sur-Loire (49) | Détecté le 04/12/2026 | [Canal : Candidature spontanée (Annuaire officiel Service ",
    "link": "https://varennessurloire.fr/",
    "contactEmail": "mairie@varennessurloire.fr",
    "initialAppliedIso": "2026-12-04"
  },
  {
    "company": "Mairie - Vaudelnay",
    "city": "Vaudelnay (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "12/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Vaudelnay 49260 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/5da62b8e-27cf-4dbd-85a3-ba97e42a5366. | Email vérifié : mairie@vaudelnay.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mx1.mail.ovh.net vérifié)) | Contact : Mairie - Vaudelnay — Vaudelnay (49) | Détecté le 12/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | Priorité : P1 - Angers /",
    "link": "https://vaudelnay.fr/",
    "contactEmail": "mairie@vaudelnay.fr",
    "initialAppliedIso": "2026-11-12"
  },
  {
    "company": "Mairie - Villebernier",
    "city": "Villebernier (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "22/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Villebernier 49400 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/21d91c96-d78a-4f25-9d19-6e1ce495cad5. | Email vérifié : mairie@villebernier.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mx2.ovh.net vérifié)) | Contact : Mairie - Villebernier — Villebernier (49) | Détecté le 22/10/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | Priorité : P1 - A",
    "link": "https://www.villebernier.fr",
    "contactEmail": "mairie@villebernier.fr",
    "initialAppliedIso": "2026-10-22"
  },
  {
    "company": "Mairie - Vivy",
    "city": "Vivy (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "19/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Vivy 49680 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/001a9d22-9383-48a1-9caa-b679fc7bf75d. | Email vérifié : a.beaujeon@vivy.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX vade-mx-fr01.hornetsecurity.com vérifié)) | Contact : Mairie - Vivy — Vivy (49) | Détecté le 19/10/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | Priorité : P1 - Angers / ",
    "link": "https://www.vivy-commune.fr",
    "contactEmail": "a.beaujeon@vivy.fr",
    "initialAppliedIso": "2026-10-19"
  },
  {
    "company": "Mairie - Yzernay",
    "city": "Yzernay (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "20/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Yzernay 49360 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/54f6c7cf-6d07-4f08-8906-0c0f746939f7. | Email vérifié : mairie@yzernay.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mx2.mail.ovh.net vérifié)) | Contact : Mairie - Yzernay — Yzernay (49) | Détecté le 20/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | Priorité : P1 - Angers / Maine-e",
    "link": "https://www.yzernay.fr/",
    "contactEmail": "mairie@yzernay.fr",
    "initialAppliedIso": "2026-11-20"
  },
  {
    "company": "Mairie - Écuillé",
    "city": "Écuillé (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "07/12/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Écuillé 49460 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/a7d0fd07-f6e5-4c52-a8ca-1bc3fa90902e. | Email vérifié : contact@ecuille.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mx3.mail.ovh.net vérifié)) | Contact : Mairie - Écuillé — Écuillé (49) | Détecté le 07/12/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | Priorité : P1 - Angers / Maine-",
    "link": "https://ecuille.fr/",
    "contactEmail": "contact@ecuille.fr",
    "initialAppliedIso": "2026-12-07"
  },
  {
    "company": "Mairie déléguée - Brézé",
    "city": "Bellevigne-les-Châteaux (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "22/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Bellevigne-les-Châteaux 49260 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/2676ad7b-0502-41eb-943a-d1c3369027fa. | Email vérifié : accueil.breze@bellevigne-les-chateaux.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX bellevigneleschateaux-fr02ee.mail.protection.outlook.com vérifié)) | Contact : Mairie déléguée - Brézé — Bellevigne-les-Châteaux (49) | Détecté le 22/10/2026 ",
    "link": "https://www.bellevigneleschateaux.fr/",
    "contactEmail": "accueil.breze@bellevigne-les-chateaux.fr",
    "initialAppliedIso": "2026-10-22"
  },
  {
    "company": "Mairie déléguée - Daumeray",
    "city": "Morannes sur Sarthe-Daumeray (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "07/12/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Morannes sur Sarthe-Daumeray 49640 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/2298770b-5035-47eb-9baf-15cd036df7ec. | Email vérifié : accueil.daumeray@ville-msd.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX villemsd-fr01c.mail.protection.outlook.com vérifié)) | Contact : Mairie déléguée - Daumeray — Morannes sur Sarthe-Daumeray (49) | Détecté le 07/12/2026 | [Canal : C",
    "link": "https://morannessursarthe-daumeray.fr/",
    "contactEmail": "accueil.daumeray@ville-msd.fr",
    "initialAppliedIso": "2026-12-07"
  },
  {
    "company": "Mairie déléguée - Genneteil",
    "city": "Noyant-Villages (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "02/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Noyant-Villages 49490 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/605c82df-0c69-421f-98bd-0d295dd0b6a8. | Email vérifié : mairie.genneteil@noyant-villages.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mx-mibc-fr-11.mailinblack.com vérifié)) | Contact : Mairie déléguée - Genneteil — Noyant-Villages (49) | Détecté le 02/11/2026 | [Canal : Candidature spontanée (Annuaire o",
    "link": "https://www.noyant-villages.fr/",
    "contactEmail": "mairie.genneteil@noyant-villages.fr",
    "initialAppliedIso": "2026-11-02"
  },
  {
    "company": "Mairie déléguée - Le Plessis-Macé",
    "city": "Longuenée-en-Anjou (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "30/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Longuenée-en-Anjou 49770 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/bf9495eb-f7ed-414c-b2ee-69ee8c697008. | Email vérifié : leplessismace@longuenee-en-anjou.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX de-smtp-inbound-1.mimecast.com vérifié)) | Contact : Mairie déléguée - Le Plessis-Macé — Longuenée-en-Anjou (49) | Détecté le 30/11/2026 | [Canal : Candidature spontané",
    "link": "https://www.longuenee-en-anjou.fr/",
    "contactEmail": "leplessismace@longuenee-en-anjou.fr",
    "initialAppliedIso": "2026-11-30"
  },
  {
    "company": "Mairie déléguée - Saint-Rémy-la-Varenne",
    "city": "Brissac Loire Aubance (49)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "06/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Haute",
    "notes": "[Score : 7.9/10] | Organisme public officiel (Brissac Loire Aubance 49250 - 49). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/maine-et-loire/e637b455-94df-4875-95d7-9204c569d438. | Email vérifié : mairie@brissacloireaubance.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX brissacloireaubance-fr.mail.protection.outlook.com vérifié)) | Contact : Mairie déléguée - Saint-Rémy-la-Varenne — Brissac Loire Aubance (49) | Détecté le 06/11/2026 | [Ca",
    "link": "https://www.brissacloireaubance.fr",
    "contactEmail": "mairie@brissacloireaubance.fr",
    "initialAppliedIso": "2026-11-06"
  },
  {
    "company": "Mairie - Aigrefeuille-sur-Maine",
    "city": "Aigrefeuille-sur-Maine (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "08/12/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Aigrefeuille-sur-Maine 44140 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/96bc1374-1abd-4a77-8e63-8692e800efe4. | Email vérifié : info@aigrefeuillesurmaine.com (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mx4.mail.ovh.net vérifié)) | Contact : Mairie - Aigrefeuille-sur-Maine — Aigrefeuille-sur-Maine (44) | Détecté le 08/12/2026 | [Canal : Candidature spontanée (Annuaire ",
    "link": "https://www.aigrefeuillesurmaine.fr/",
    "contactEmail": "info@aigrefeuillesurmaine.com",
    "initialAppliedIso": "2026-12-08"
  },
  {
    "company": "Mairie - Assérac",
    "city": "Assérac (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "12/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Assérac 44410 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/8bc295fb-cbbf-4785-a12e-afb29acb7ca6. | Email vérifié : info@asserac.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX de-smtp-inbound-1.mimecast.com vérifié)) | Contact : Mairie - Assérac — Assérac (44) | Détecté le 12/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | Priorité : P2 - Na",
    "link": "https://www.asserac.fr/",
    "contactEmail": "info@asserac.fr",
    "initialAppliedIso": "2026-11-12"
  },
  {
    "company": "Mairie - Avessac",
    "city": "Avessac (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "08/12/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Avessac 44460 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/b822bb88-4279-489f-bd8c-fdecef45a5a0. | Email vérifié : mairie@avessac.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mx02.cloud.vadesecure.com vérifié)) | Contact : Mairie - Avessac — Avessac (44) | Détecté le 08/12/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | Priorité : P2 - Nante",
    "link": "https://www.mairie-avessac.fr/",
    "contactEmail": "mairie@avessac.fr",
    "initialAppliedIso": "2026-12-08"
  },
  {
    "company": "Mairie - Besné",
    "city": "Besné (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "03/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Besné 44160 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/0b5be972-0c4b-4dca-b028-d7548b9ad884. | Email vérifié : contact@besne.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX besne-fr.mail.protection.outlook.com vérifié)) | Contact : Mairie - Besné — Besné (44) | Détecté le 03/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | Priorité : P2 - N",
    "link": "https://www.mairie-besne.fr",
    "contactEmail": "contact@besne.fr",
    "initialAppliedIso": "2026-11-03"
  },
  {
    "company": "Mairie - Bouaye",
    "city": "Bouaye (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "20/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Bouaye 44830 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/c4d3ef45-1aa9-49e2-97a1-8699e66cb6a5. | Email vérifié : accueil@bouaye.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mx-02-eu-west-1.prod.hydra.sophos.com vérifié)) | Contact : Mairie - Bouaye — Bouaye (44) | Détecté le 20/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | Priorité : P",
    "link": "https://www.bouaye.fr",
    "contactEmail": "accueil@bouaye.fr",
    "initialAppliedIso": "2026-11-20"
  },
  {
    "company": "Mairie - Boussay",
    "city": "Boussay (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "20/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Boussay 44190 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/6ac0ba1e-c9ee-4be2-b5b0-210cd61b5725. | Email vérifié : contact@boussay.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX boussay-fr.mail.protection.outlook.com vérifié)) | Contact : Mairie - Boussay — Boussay (44) | Détecté le 20/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | Priorit",
    "link": "https://www.boussay.fr/",
    "contactEmail": "contact@boussay.fr",
    "initialAppliedIso": "2026-11-20"
  },
  {
    "company": "Mairie - Bouvron",
    "city": "Bouvron (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "16/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Bouvron 44130 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/75845cfe-0025-4928-95da-4ac8cb5b7b8e. | Email vérifié : accueil@bouvron.eu (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mx-mib-1.aerlink.fr vérifié)) | Contact : Mairie - Bouvron — Bouvron (44) | Détecté le 16/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | Priorité : P2 - Nantes / L",
    "link": "https://www.bouvron.eu/",
    "contactEmail": "accueil@bouvron.eu",
    "initialAppliedIso": "2026-11-16"
  },
  {
    "company": "Mairie - Brains",
    "city": "Brains (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "29/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Brains 44830 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/13cacc10-87ac-4ddc-947b-df141bbde1a6. | Email vérifié : accueil@mairie-brains.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX vade-mx-fr02.hornetsecurity.com vérifié)) | Contact : Mairie - Brains — Brains (44) | Détecté le 29/10/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | Priorité : ",
    "link": "https://www.mairie-brains.fr",
    "contactEmail": "accueil@mairie-brains.fr",
    "initialAppliedIso": "2026-10-29"
  },
  {
    "company": "Mairie - Campbon",
    "city": "Campbon (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "07/12/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Campbon 44750 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/29cdd483-eeac-465c-9b32-c2c78440367e. | Email vérifié : mairie@campbon.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX campbon-fr.mail.protection.outlook.com vérifié)) | Contact : Mairie - Campbon — Campbon (44) | Détecté le 07/12/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | Priorité",
    "link": "https://www.campbon.fr/",
    "contactEmail": "mairie@campbon.fr",
    "initialAppliedIso": "2026-12-07"
  },
  {
    "company": "Mairie - Casson",
    "city": "Casson (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "30/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Casson 44390 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/68bedcd6-4ae5-49cc-8a2d-bd31775d669d. | Email vérifié : contact@casson.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX de-smtp-inbound-1.mimecast.com vérifié)) | Contact : Mairie - Casson — Casson (44) | Détecté le 30/10/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | Priorité : P2 - Nan",
    "link": "https://www.casson.fr",
    "contactEmail": "contact@casson.fr",
    "initialAppliedIso": "2026-10-30"
  },
  {
    "company": "Mairie - Chauvé",
    "city": "Chauvé (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "04/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Chauvé 44320 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/e9cbf0ae-d695-46de-a39f-d762f6086e31. | Email vérifié : accueil@chauve.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX chauve-fr.mail.protection.outlook.com vérifié)) | Contact : Mairie - Chauvé — Chauvé (44) | Détecté le 04/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | Priorité : P",
    "link": "https://www.chauve.fr",
    "contactEmail": "accueil@chauve.fr",
    "initialAppliedIso": "2026-11-04"
  },
  {
    "company": "Mairie - Cheix-en-Retz",
    "city": "Cheix-en-Retz (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "22/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Cheix-en-Retz 44640 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/ed059d84-eb19-4e21-ad71-8d986f72f23f. | Email vérifié : accueil@cheixenretz.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX cheixenretz-fr.mail.protection.outlook.com vérifié)) | Contact : Mairie - Cheix-en-Retz — Cheix-en-Retz (44) | Détecté le 22/10/2026 | [Canal : Candidature spontanée (Annuaire officiel",
    "link": "http://www.cheixenretz.fr",
    "contactEmail": "accueil@cheixenretz.fr",
    "initialAppliedIso": "2026-10-22"
  },
  {
    "company": "Mairie - Château-Thébaud",
    "city": "Château-Thébaud (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "17/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Château-Thébaud 44690 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/e7f6bac5-d8e9-4091-98cf-0ce05c945025. | Email vérifié : mairie@chateau-thebaud.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mx2.mail.ovh.net vérifié)) | Contact : Mairie - Château-Thébaud — Château-Thébaud (44) | Détecté le 17/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) ",
    "link": "http://www.chateau-thebaud.fr",
    "contactEmail": "mairie@chateau-thebaud.fr",
    "initialAppliedIso": "2026-11-17"
  },
  {
    "company": "Mairie - Clisson",
    "city": "Clisson (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "02/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Clisson 44190 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/4bd7406b-4f2c-4ca0-8124-3953afd24c92. | Email vérifié : contact@mairie-clisson.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mairieclisson-fr01e.mail.protection.outlook.com vérifié)) | Contact : Mairie - Clisson — Clisson (44) | Détecté le 02/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Service P",
    "link": "https://www.mairie-clisson.fr/",
    "contactEmail": "contact@mairie-clisson.fr",
    "initialAppliedIso": "2026-11-02"
  },
  {
    "company": "Mairie - Conquereuil",
    "city": "Conquereuil (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "05/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Conquereuil 44290 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/a18e43b6-b903-4904-9d8f-6cb28ef842a2. | Email vérifié : mairie@conquereuil.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX conquereuil-fr.mail.protection.outlook.com vérifié)) | Contact : Mairie - Conquereuil — Conquereuil (44) | Détecté le 05/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Servic",
    "link": "https://conquereuil.fr",
    "contactEmail": "mairie@conquereuil.fr",
    "initialAppliedIso": "2026-11-05"
  },
  {
    "company": "Mairie - Corsept",
    "city": "Corsept (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "03/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Corsept 44560 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/b3bafc21-6582-40f4-8519-3624cf9170a1. | Email vérifié : accueil@corsept.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mx26b.mailinblack.com vérifié)) | Contact : Mairie - Corsept — Corsept (44) | Détecté le 03/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | Priorité : P2 - Nantes /",
    "link": "http://www.corsept.fr",
    "contactEmail": "accueil@corsept.fr",
    "initialAppliedIso": "2026-11-03"
  },
  {
    "company": "Mairie - Couffé",
    "city": "Couffé (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "27/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Couffé 44521 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/063e1b21-9966-41d6-8344-0ade12da84ea. | Email vérifié : mairie@couffe.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX europe.security-mail.net vérifié)) | Contact : Mairie - Couffé — Couffé (44) | Détecté le 27/10/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | Priorité : P2 - Nantes / L",
    "link": "https://www.couffe.fr",
    "contactEmail": "mairie@couffe.fr",
    "initialAppliedIso": "2026-10-27"
  },
  {
    "company": "Mairie - Crossac",
    "city": "Crossac (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "29/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Crossac 44160 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/648f70e4-8853-42e1-9484-27e92eced97a. | Email vérifié : mairie@crossac.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX crossac-fr.mail.protection.outlook.com vérifié)) | Contact : Mairie - Crossac — Crossac (44) | Détecté le 29/10/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | Priorité",
    "link": "https://www.crossac.fr/",
    "contactEmail": "mairie@crossac.fr",
    "initialAppliedIso": "2026-10-29"
  },
  {
    "company": "Mairie - Derval",
    "city": "Derval (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "24/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Derval 44590 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/a4e47e1f-2f3e-42eb-b8fd-00b583d47c0e. | Email vérifié : contact@derval.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX derval-fr.mail.protection.outlook.com vérifié)) | Contact : Mairie - Derval — Derval (44) | Détecté le 24/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | Priorité : P",
    "link": "https://www.derval.fr",
    "contactEmail": "contact@derval.fr",
    "initialAppliedIso": "2026-11-24"
  },
  {
    "company": "Mairie - Divatte-sur-Loire",
    "city": "Divatte-sur-Loire (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "17/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Divatte-sur-Loire 44450 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/5d55e003-5549-452b-b180-b634ad751fd2. | Email vérifié : mairie@divattesurloire.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mx04.mailinblack.com vérifié)) | Contact : Mairie - Divatte-sur-Loire — Divatte-sur-Loire (44) | Détecté le 17/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Servic",
    "link": "https://www.divattesurloire.fr",
    "contactEmail": "mairie@divattesurloire.fr",
    "initialAppliedIso": "2026-11-17"
  },
  {
    "company": "Mairie - Drefféac",
    "city": "Drefféac (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "19/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Drefféac 44530 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/faa0ada7-d23e-46fe-b4a0-7aa43c71fe8a. | Email vérifié : administration@mairie-dreffeac.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mairiedreffeac-fr01e.mail.protection.outlook.com vérifié)) | Contact : Mairie - Drefféac — Drefféac (44) | Détecté le 19/10/2026 | [Canal : Candidature spontanée (Annuaire offici",
    "link": "https://www.dreffeac.fr/",
    "contactEmail": "administration@mairie-dreffeac.fr",
    "initialAppliedIso": "2026-10-19"
  },
  {
    "company": "Mairie - Erbray",
    "city": "Erbray (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "21/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Erbray 44110 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/ab12d0e1-3377-4cb5-b568-96c83ec98291. | Email vérifié : accueil.mairie@erbray.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX erbray-fr.mail.protection.outlook.com vérifié)) | Contact : Mairie - Erbray — Erbray (44) | Détecté le 21/10/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | Prior",
    "link": "https://www.erbray.fr/",
    "contactEmail": "accueil.mairie@erbray.fr",
    "initialAppliedIso": "2026-10-21"
  },
  {
    "company": "Mairie - Fay-de-Bretagne",
    "city": "Fay-de-Bretagne (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "11/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Fay-de-Bretagne 44130 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/87b0e1a7-b647-43d7-86f0-1efb0745f076. | Email vérifié : mairie@faydebretagne.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX de-smtp-inbound-2.mimecast.com vérifié)) | Contact : Mairie - Fay-de-Bretagne — Fay-de-Bretagne (44) | Détecté le 11/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Serv",
    "link": "https://faydebretagne.fr",
    "contactEmail": "mairie@faydebretagne.fr",
    "initialAppliedIso": "2026-11-11"
  },
  {
    "company": "Mairie - Fercé",
    "city": "Fercé (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "27/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Fercé 44660 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/96543bf1-1271-463b-a2bb-4c83ad333d5f. | Email vérifié : mairie@ferce.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX ferce-fr.mail.protection.outlook.com vérifié)) | Contact : Mairie - Fercé — Fercé (44) | Détecté le 27/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | Priorité : P2 - Na",
    "link": "https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/96543bf1-1271-463b-a2bb-4c83ad333d5f",
    "contactEmail": "mairie@ferce.fr",
    "initialAppliedIso": "2026-11-27"
  },
  {
    "company": "Mairie - Frossay",
    "city": "Frossay (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "23/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Frossay 44320 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/42cb9313-151f-4b55-ba77-2d9e57a059fc. | Email vérifié : mairie@frossay.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mx26b.mailinblack.com vérifié)) | Contact : Mairie - Frossay — Frossay (44) | Détecté le 23/10/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | Priorité : P2 - Nantes / ",
    "link": "https://www.frossay.fr/",
    "contactEmail": "mairie@frossay.fr",
    "initialAppliedIso": "2026-10-23"
  },
  {
    "company": "Mairie - Geneston",
    "city": "Geneston (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "04/12/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Geneston 44140 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/6b58c1e3-6b5b-4775-a426-fda621d44b6c. | Email vérifié : mairie@geneston.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX geneston-fr.mail.protection.outlook.com vérifié)) | Contact : Mairie - Geneston — Geneston (44) | Détecté le 04/12/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | Pri",
    "link": "https://www.geneston.fr",
    "contactEmail": "mairie@geneston.fr",
    "initialAppliedIso": "2026-12-04"
  },
  {
    "company": "Mairie - Gorges",
    "city": "Gorges (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "21/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Gorges 44190 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/fae8dfff-9afe-437d-ae78-e51f0892df32. | Email vérifié : contact@gorges44.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX gorges44-fr.mail.protection.outlook.com vérifié)) | Contact : Mairie - Gorges — Gorges (44) | Détecté le 21/10/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | Priorité",
    "link": "https://www.gorges44.fr/",
    "contactEmail": "contact@gorges44.fr",
    "initialAppliedIso": "2026-10-21"
  },
  {
    "company": "Mairie - Grand-Auverné",
    "city": "Grand-Auverné (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "19/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Grand-Auverné 44520 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/22cd8dbe-17c3-4bd9-95ae-259f6c7a6448. | Email vérifié : accueil@grand-auverne.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX grandauverne-fr01c.mail.protection.outlook.com vérifié)) | Contact : Mairie - Grand-Auverné — Grand-Auverné (44) | Détecté le 19/10/2026 | [Canal : Candidature spontanée (Annuaire of",
    "link": "https://grand-auverne.fr/",
    "contactEmail": "accueil@grand-auverne.fr",
    "initialAppliedIso": "2026-10-19"
  },
  {
    "company": "Mairie - Grandchamp-des-Fontaines",
    "city": "Grandchamp-des-Fontaines (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "30/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Grandchamp-des-Fontaines 44119 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/92a12b31-9c7e-432b-b3be-4ad078a2bb3c. | Email vérifié : contact@grandchampdesfontaines.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX de-smtp-inbound-2.mimecast.com vérifié)) | Contact : Mairie - Grandchamp-des-Fontaines — Grandchamp-des-Fontaines (44) | Détecté le 30/11/2026 | [Canal : Candidat",
    "link": "https://www.grandchampdesfontaines.fr/",
    "contactEmail": "contact@grandchampdesfontaines.fr",
    "initialAppliedIso": "2026-11-30"
  },
  {
    "company": "Mairie - Guenrouet",
    "city": "Genrouët (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "27/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Genrouët 44530 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/59db9296-4d64-4da6-a4b5-d84271e7e7bc. | Email vérifié : mairie@guenrouet.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX guenrouet-fr.mail.protection.outlook.com vérifié)) | Contact : Mairie - Guenrouet — Genrouët (44) | Détecté le 27/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | ",
    "link": "https://www.guenrouet.fr",
    "contactEmail": "mairie@guenrouet.fr",
    "initialAppliedIso": "2026-11-27"
  },
  {
    "company": "Mairie - Gétigné",
    "city": "Gétigné (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "20/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Gétigné 44190 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/6a5991d4-7098-4582-a7de-3683b97701af. | Email vérifié : mairie@getigne.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX getigne-fr.mail.protection.outlook.com vérifié)) | Contact : Mairie - Gétigné — Gétigné (44) | Détecté le 20/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | Priorité",
    "link": "https://www.getigne.fr",
    "contactEmail": "mairie@getigne.fr",
    "initialAppliedIso": "2026-11-20"
  },
  {
    "company": "Mairie - Herbignac",
    "city": "Herbignac (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "23/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Herbignac 44410 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/ac0c03b2-57ad-437f-b158-20dd942d1d40. | Email vérifié : contact@herbignac.com (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX herbignac-com.mail.protection.outlook.com vérifié)) | Contact : Mairie - Herbignac — Herbignac (44) | Détecté le 23/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Publi",
    "link": "https://www.herbignac.com",
    "contactEmail": "contact@herbignac.com",
    "initialAppliedIso": "2026-11-23"
  },
  {
    "company": "Mairie - Indre",
    "city": "Indre (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "10/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Indre 44610 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/f9436330-faf1-4c09-aa4a-2b6289f575bd. | Email vérifié : mairie@indre44.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX indre44-fr.mail.protection.outlook.com vérifié)) | Contact : Mairie - Indre — Indre (44) | Détecté le 10/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | Priorité : P2 ",
    "link": "https://www.indre44.fr/",
    "contactEmail": "mairie@indre44.fr",
    "initialAppliedIso": "2026-11-10"
  },
  {
    "company": "Mairie - Joué-sur-Erdre",
    "city": "Joué-sur-Erdre (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "26/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Joué-sur-Erdre 44440 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/4af107d3-8584-4d55-b0bb-610afce78695. | Email vérifié : mairie@jouesurerdre.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX antispam5.xefi.fr vérifié)) | Contact : Mairie - Joué-sur-Erdre — Joué-sur-Erdre (44) | Détecté le 26/10/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | Pri",
    "link": "https://www.jouesurerdre.fr",
    "contactEmail": "mairie@jouesurerdre.fr",
    "initialAppliedIso": "2026-10-26"
  },
  {
    "company": "Mairie - Juigné-des-Moutiers",
    "city": "Juigné-des-Moutiers (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "08/12/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Juigné-des-Moutiers 44670 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/de1db1d0-85d2-417f-9acf-36a675a6250e. | Email vérifié : mairie@juignedesmoutiers.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX juignedesmoutiers-fr.mail.protection.outlook.com vérifié)) | Contact : Mairie - Juigné-des-Moutiers — Juigné-des-Moutiers (44) | Détecté le 08/12/2026 | [Canal : Candidature",
    "link": "http://www.juignedesmoutiers.fr",
    "contactEmail": "mairie@juignedesmoutiers.fr",
    "initialAppliedIso": "2026-12-08"
  },
  {
    "company": "Mairie - La Boissière-du-Doré",
    "city": "La Boissière-du-Doré (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "06/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (La Boissière-du-Doré 44430 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/1f44cb4f-953a-40ee-832d-e151d396404a. | Email vérifié : accueil@mairie-laboissieredudore.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mairielaboissieredudore-fr01e.mail.protection.outlook.com vérifié)) | Contact : Mairie - La Boissière-du-Doré — La Boissière-du-Doré (44) | Détecté le 06/11/2026 | ",
    "link": "https://www.mairie-laboissieredudore.fr",
    "contactEmail": "accueil@mairie-laboissieredudore.fr",
    "initialAppliedIso": "2026-11-06"
  },
  {
    "company": "Mairie - La Chapelle-Glain",
    "city": "La Chapelle-Glain (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "28/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (La Chapelle-Glain 44670 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/8014180d-6264-4f94-930a-1599018ac2f8. | Email vérifié : contact@lachapelleglain.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX lachapelleglain-fr.mail.protection.outlook.com vérifié)) | Contact : Mairie - La Chapelle-Glain — La Chapelle-Glain (44) | Détecté le 28/10/2026 | [Canal : Candidature spontané",
    "link": "https://la-chapelle-glain.fr/",
    "contactEmail": "contact@lachapelleglain.fr",
    "initialAppliedIso": "2026-10-28"
  },
  {
    "company": "Mairie - La Chapelle-Heulin",
    "city": "La Chapelle-Heulin (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "27/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (La Chapelle-Heulin 44330 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/21a2171d-2b03-4d66-8a6b-d07f12f83521. | Email vérifié : accueil@mairie-lachapelleheulin.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mairielachapelleheulin-fr01e.mail.protection.outlook.com vérifié)) | Contact : Mairie - La Chapelle-Heulin — La Chapelle-Heulin (44) | Détecté le 27/10/2026 | [Canal :",
    "link": "https://www.mairie-lachapelleheulin.fr/",
    "contactEmail": "accueil@mairie-lachapelleheulin.fr",
    "initialAppliedIso": "2026-10-27"
  },
  {
    "company": "Mairie - La Chapelle-Launay",
    "city": "La Chapelle-Launay (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "29/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (La Chapelle-Launay 44260 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/f1c170b4-c3d5-4bed-8156-cc6660aac55e. | Email vérifié : mairie@lachapellelaunay.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX lachapellelaunay-fr.mail.protection.outlook.com vérifié)) | Contact : Mairie - La Chapelle-Launay — La Chapelle-Launay (44) | Détecté le 29/10/2026 | [Canal : Candidature spon",
    "link": "https://www.lachapellelaunay.fr/",
    "contactEmail": "mairie@lachapellelaunay.fr",
    "initialAppliedIso": "2026-10-29"
  },
  {
    "company": "Mairie - La Chapelle-des-Marais",
    "city": "La Chapelle-des-Marais (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "06/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (La Chapelle-des-Marais 44410 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/b95662e0-1095-471f-8098-b3d4724fc1ee. | Email vérifié : contact@lachapelledesmarais.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX lachapelledesmarais-fr.mail.protection.outlook.com vérifié)) | Contact : Mairie - La Chapelle-des-Marais — La Chapelle-des-Marais (44) | Détecté le 06/11/2026 | [Canal",
    "link": "http://www.lachapelledesmarais.fr",
    "contactEmail": "contact@lachapelledesmarais.fr",
    "initialAppliedIso": "2026-11-06"
  },
  {
    "company": "Mairie - La Chevallerais",
    "city": "La Chevallerais (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "29/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (La Chevallerais 44810 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/36c97102-2c8a-4227-b26c-44995f95218e. | Email vérifié : mairie@lachevallerais.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mx-mib-1.aerlink.fr vérifié)) | Contact : Mairie - La Chevallerais — La Chevallerais (44) | Détecté le 29/10/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public",
    "link": "https://www.lachevallerais.fr",
    "contactEmail": "mairie@lachevallerais.fr",
    "initialAppliedIso": "2026-10-29"
  },
  {
    "company": "Mairie - La Chevrolière",
    "city": "La Chevrolière (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "26/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (La Chevrolière 44118 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/2bac6df8-0314-466a-814c-bcaf9e43af9d. | Email vérifié : commune@mairie-lachevroliere.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mairielachevroliere-fr01e.mail.protection.outlook.com vérifié)) | Contact : Mairie - La Chevrolière — La Chevrolière (44) | Détecté le 26/10/2026 | [Canal : Candidature spont",
    "link": "http://www.mairie-lachevroliere.com",
    "contactEmail": "commune@mairie-lachevroliere.fr",
    "initialAppliedIso": "2026-10-26"
  },
  {
    "company": "Mairie - La Grigonnais",
    "city": "La Grigonnais (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "06/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (La Grigonnais 44170 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/ae9d76f0-cf5b-4a9c-b3cf-8f213f13f701. | Email vérifié : mairie@lagrigonnais.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX lagrigonnais-fr.mail.protection.outlook.com vérifié)) | Contact : Mairie - La Grigonnais — La Grigonnais (44) | Détecté le 06/11/2026 | [Canal : Candidature spontanée (Annuaire officie",
    "link": "https://www.lagrigonnais.fr",
    "contactEmail": "mairie@lagrigonnais.fr",
    "initialAppliedIso": "2026-11-06"
  },
  {
    "company": "Mairie - La Limouzinière",
    "city": "La Limouzinière (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "05/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (La Limouzinière 44310 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/58b9f083-a1ab-4c87-997d-a46025063c79. | Email vérifié : accueil@lalimouziniere.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX lalimouziniere-fr.mail.protection.outlook.com vérifié)) | Contact : Mairie - La Limouzinière — La Limouzinière (44) | Détecté le 05/11/2026 | [Canal : Candidature spontanée (Annua",
    "link": "https://www.mairie-la-limouziniere.com/",
    "contactEmail": "accueil@lalimouziniere.fr",
    "initialAppliedIso": "2026-11-05"
  },
  {
    "company": "Mairie - La Marne",
    "city": "La Marne (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "30/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (La Marne 44270 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/080588cb-6434-4a2f-b8e3-f2bc6dd3c9a1. | Email vérifié : accueil.mairie@la-marne.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mail.retzo.net vérifié)) | Contact : Mairie - La Marne — La Marne (44) | Détecté le 30/10/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | Priorité : P2 - Nant",
    "link": "https://www.la-marne.fr/",
    "contactEmail": "accueil.mairie@la-marne.fr",
    "initialAppliedIso": "2026-10-30"
  },
  {
    "company": "Mairie - La Plaine-sur-Mer",
    "city": "La Plaine-sur-Mer (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "03/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (La Plaine-sur-Mer 44770 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/b7592313-1aaa-4a7f-9a52-a3724ad353b3. | Email vérifié : contact-mairie@laplainesurmer.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mx-01-eu-west-1.prod.hydra.sophos.com vérifié)) | Contact : Mairie - La Plaine-sur-Mer — La Plaine-sur-Mer (44) | Détecté le 03/11/2026 | [Canal : Candidature spontanée (",
    "link": "https://www.laplainesurmer.fr",
    "contactEmail": "contact-mairie@laplainesurmer.fr",
    "initialAppliedIso": "2026-11-03"
  },
  {
    "company": "Mairie - La Planche",
    "city": "La Planche (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "30/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (La Planche 44140 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/19df3218-caea-400c-9857-e1d67c14203a. | Email vérifié : mairie@laplanche.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX laplanche-fr.mail.protection.outlook.com vérifié)) | Contact : Mairie - La Planche — La Planche (44) | Détecté le 30/10/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Publi",
    "link": "https://laplanche.fr/fr/",
    "contactEmail": "mairie@laplanche.fr",
    "initialAppliedIso": "2026-10-30"
  },
  {
    "company": "Mairie - La Regrippière",
    "city": "La Regrippière (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "02/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (La Regrippière 44330 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/99693b48-d742-4590-a4ff-6d431b0ebcc1. | Email vérifié : contact@mairie-laregrippiere.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mairielaregrippiere-fr01e.mail.protection.outlook.com vérifié)) | Contact : Mairie - La Regrippière — La Regrippière (44) | Détecté le 02/11/2026 | [Canal : Candidature spont",
    "link": "https://www.mairie-laregrippiere.fr",
    "contactEmail": "contact@mairie-laregrippiere.fr",
    "initialAppliedIso": "2026-11-02"
  },
  {
    "company": "Mairie - La Remaudière",
    "city": "La Remaudière (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "17/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (La Remaudière 44430 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/b0132446-05a3-4ff8-a3c2-f26853aacae9. | Email vérifié : secretariat@laremaudiere.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX laremaudiere-fr.mail.protection.outlook.com vérifié)) | Contact : Mairie - La Remaudière — La Remaudière (44) | Détecté le 17/11/2026 | [Canal : Candidature spontanée (Annuaire of",
    "link": "http://www.laremaudiere.fr",
    "contactEmail": "secretariat@laremaudiere.fr",
    "initialAppliedIso": "2026-11-17"
  },
  {
    "company": "Mairie - La Roche-Blanche",
    "city": "La Roche-Blanche (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "20/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (La Roche-Blanche 44522 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/755e4674-faf3-47c6-8486-55d73c160649. | Email vérifié : accueil@larocheblanche.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mx1.mail.ovh.net vérifié)) | Contact : Mairie - La Roche-Blanche — La Roche-Blanche (44) | Détecté le 20/10/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Publi",
    "link": "https://www.larocheblanche.fr/",
    "contactEmail": "accueil@larocheblanche.fr",
    "initialAppliedIso": "2026-10-20"
  },
  {
    "company": "Mairie - La Turballe",
    "city": "La Turballe Cedex (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "05/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (La Turballe Cedex 44420 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/6ca97f00-1290-4022-a3d7-c76399eddab8. | Email vérifié : secretariat.general@laturballe.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX de-smtp-inbound-2.mimecast.com vérifié)) | Contact : Mairie - La Turballe — La Turballe Cedex (44) | Détecté le 05/11/2026 | [Canal : Candidature spontanée (Annuaire off",
    "link": "https://www.laturballe.fr",
    "contactEmail": "secretariat.general@laturballe.fr",
    "initialAppliedIso": "2026-11-05"
  },
  {
    "company": "Mairie - Lavau-sur-Loire",
    "city": "Lavau-sur-Loire (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "07/12/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Lavau-sur-Loire 44260 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/cc889e15-04bf-445d-b2f8-2301d692f5ee. | Email vérifié : accueil@lavau-sur-loire.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX lavausurloire-fr01cc.mail.protection.outlook.com vérifié)) | Contact : Mairie - Lavau-sur-Loire — Lavau-sur-Loire (44) | Détecté le 07/12/2026 | [Canal : Candidature spontanée (A",
    "link": "https://www.lavau-sur-loire.fr",
    "contactEmail": "accueil@lavau-sur-loire.fr",
    "initialAppliedIso": "2026-12-07"
  },
  {
    "company": "Mairie - Le Bignon",
    "city": "Le Bignon (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "30/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Le Bignon 44140 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/0204c0d5-f842-4f5c-a9a0-812d4d0ad31c. | Email vérifié : accueil@mairielebignon.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mx01.ionos.fr vérifié)) | Contact : Mairie - Le Bignon — Le Bignon (44) | Détecté le 30/10/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | Priorité : P2 - Nan",
    "link": "https://www.mairielebignon.fr",
    "contactEmail": "accueil@mairielebignon.fr",
    "initialAppliedIso": "2026-10-30"
  },
  {
    "company": "Mairie - Le Cellier",
    "city": "Le Cellier (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "30/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Le Cellier 44850 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/1373e640-f3ed-4d3b-a5dc-89df78bd3142. | Email vérifié : mairie@lecellier.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX lecellier-fr.mail.protection.outlook.com vérifié)) | Contact : Mairie - Le Cellier — Le Cellier (44) | Détecté le 30/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Publi",
    "link": "https://www.lecellier.fr/",
    "contactEmail": "mairie@lecellier.fr",
    "initialAppliedIso": "2026-11-30"
  },
  {
    "company": "Mairie - Le Croisic",
    "city": "Le Croisic (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "12/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Le Croisic 44490 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/6bbe0700-964b-47a8-9c84-9ef9f4d1b859. | Email vérifié : mairieducroisic@lecroisic.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mx-mib-1.aerlink.fr vérifié)) | Contact : Mairie - Le Croisic — Le Croisic (44) | Détecté le 12/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | Priorit",
    "link": "https://www.lecroisic.fr",
    "contactEmail": "mairieducroisic@lecroisic.fr",
    "initialAppliedIso": "2026-11-12"
  },
  {
    "company": "Mairie - Le Landreau",
    "city": "Le Landreau (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "22/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Le Landreau 44430 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/c024d882-0b15-4100-bc0b-3623f1177f4c. | Email vérifié : mairie@le-landreau.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX lelandreau-fr0e.mail.protection.outlook.com vérifié)) | Contact : Mairie - Le Landreau — Le Landreau (44) | Détecté le 22/10/2026 | [Canal : Candidature spontanée (Annuaire officiel Servi",
    "link": "https://www.le-landreau.fr",
    "contactEmail": "mairie@le-landreau.fr",
    "initialAppliedIso": "2026-10-22"
  },
  {
    "company": "Mairie - Le Pellerin",
    "city": "Le Pellerin (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "04/12/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Le Pellerin 44640 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/9e998904-60a5-4e93-9fa1-ee6da4eb657c. | Email vérifié : accueil@ville-lepellerin.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX vade-mx-eu-fallback01.hornetsecurity.com vérifié)) | Contact : Mairie - Le Pellerin — Le Pellerin (44) | Détecté le 04/12/2026 | [Canal : Candidature spontanée (Annuaire officiel Se",
    "link": "https://ville-lepellerin.fr/",
    "contactEmail": "accueil@ville-lepellerin.fr",
    "initialAppliedIso": "2026-12-04"
  },
  {
    "company": "Mairie - Le Pin",
    "city": "Le Pin (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "19/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Le Pin 44540 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/014f1e93-7bc0-4e3e-9ea8-4b945a960470. | Email vérifié : accueil@lepin.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mx-master3.albatros-info.fr vérifié)) | Contact : Mairie - Le Pin — Le Pin (44) | Détecté le 19/10/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | Priorité : P2 - Nantes ",
    "link": "https://lepin.fr/",
    "contactEmail": "accueil@lepin.fr",
    "initialAppliedIso": "2026-10-19"
  },
  {
    "company": "Mairie - Le Temple-de-Bretagne",
    "city": "Le Temple-de-Bretagne (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "08/12/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Le Temple-de-Bretagne 44360 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/d8ab3b21-4b03-4cdf-8fca-3f79e5e02df7. | Email vérifié : contact@letempledebretagne.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX letempledebretagne-fr.mail.protection.outlook.com vérifié)) | Contact : Mairie - Le Temple-de-Bretagne — Le Temple-de-Bretagne (44) | Détecté le 08/12/2026 | [Canal : Ca",
    "link": "https://www.letempledebretagne.fr/vie-municipale-6327.html",
    "contactEmail": "contact@letempledebretagne.fr",
    "initialAppliedIso": "2026-12-08"
  },
  {
    "company": "Mairie - Legé",
    "city": "Legé (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "20/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Legé 44650 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/0d6e48f1-a798-497b-9a30-fb7cc6ad5058. | Email vérifié : contact@ville-lege44.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX villelege44-fr01c.mail.protection.outlook.com vérifié)) | Contact : Mairie - Legé — Legé (44) | Détecté le 20/10/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | Prio",
    "link": "https://www.ville-lege44.fr",
    "contactEmail": "contact@ville-lege44.fr",
    "initialAppliedIso": "2026-10-20"
  },
  {
    "company": "Mairie - Les Moutiers-en-Retz",
    "city": "Les Moutiers-en-Retz (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "23/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Les Moutiers-en-Retz 44760 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/93727b8f-c139-4b2b-a6a3-315da4ce3300. | Email vérifié : accueil@mairie-lesmoutiersenretz.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mairielesmoutiersenretz-fr01e.mail.protection.outlook.com vérifié)) | Contact : Mairie - Les Moutiers-en-Retz — Les Moutiers-en-Retz (44) | Détecté le 23/10/2026 | ",
    "link": "https://www.mairie-lesmoutiersenretz.fr",
    "contactEmail": "accueil@mairie-lesmoutiersenretz.fr",
    "initialAppliedIso": "2026-10-23"
  },
  {
    "company": "Mairie - Les Touches",
    "city": "Les Touches (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "24/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Les Touches 44390 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/983ce16d-f94c-424d-bc62-ebb5f956a1e8. | Email vérifié : accueil.mairie@les-touches.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX de-smtp-inbound-2.mimecast.com vérifié)) | Contact : Mairie - Les Touches — Les Touches (44) | Détecté le 24/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Pu",
    "link": "https://www.lestouches.fr/",
    "contactEmail": "accueil.mairie@les-touches.fr",
    "initialAppliedIso": "2026-11-24"
  },
  {
    "company": "Mairie - Ligné",
    "city": "Ligné (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "07/12/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Ligné 44850 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/26d59cbd-e21c-4d12-ad5d-1cc4896c40e7. | Email vérifié : mairie@ligne.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX vade-mx-eu-fallback01.hornetsecurity.com vérifié)) | Contact : Mairie - Ligné — Ligné (44) | Détecté le 07/12/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | Priorité : P2 ",
    "link": "https://www.ligne.fr",
    "contactEmail": "mairie@ligne.fr",
    "initialAppliedIso": "2026-12-07"
  },
  {
    "company": "Mairie - Loireauxence",
    "city": "Loire Auxence (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "26/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Loire Auxence 44370 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/1052503d-b46a-4842-b7dc-aa09693cbd15. | Email vérifié : mairievarades@loireauxence.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX loireauxence-fr.mail.protection.outlook.com vérifié)) | Contact : Mairie - Loireauxence — Loire Auxence (44) | Détecté le 26/11/2026 | [Canal : Candidature spontanée (Annuaire o",
    "link": "https://www.loireauxence.fr/",
    "contactEmail": "mairievarades@loireauxence.fr",
    "initialAppliedIso": "2026-11-26"
  },
  {
    "company": "Mairie - Lusanger",
    "city": "Lusanger (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "12/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Lusanger 44590 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/4796610f-caa8-422a-a6a7-5d3368b2a6b4. | Email vérifié : info@mairie-lusanger.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX fb.mail.gandi.net vérifié)) | Contact : Mairie - Lusanger — Lusanger (44) | Détecté le 12/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | Priorité : P2 - Nant",
    "link": "http://www.mairie-lusanger.fr",
    "contactEmail": "info@mairie-lusanger.fr",
    "initialAppliedIso": "2026-11-12"
  },
  {
    "company": "Mairie - Machecoul-Saint-Même",
    "city": "Machecoul-Saint-Même (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "07/12/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Machecoul-Saint-Même 44270 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/5881dae6-2d4e-4134-a471-05ffe339f4bf. | Email vérifié : info@machecoul.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX antispam5.xefi.fr vérifié)) | Contact : Mairie - Machecoul-Saint-Même — Machecoul-Saint-Même (44) | Détecté le 07/12/2026 | [Canal : Candidature spontanée (Annuaire officiel Service ",
    "link": "https://www.machecoul-saint-meme.fr/",
    "contactEmail": "info@machecoul.fr",
    "initialAppliedIso": "2026-12-07"
  },
  {
    "company": "Mairie - Maisdon-sur-Sèvre",
    "city": "Maisdon-sur-Sèvre (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "21/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Maisdon-sur-Sèvre 44690 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/53e5ddec-917c-465c-9231-71c92ba59064. | Email vérifié : mairie@maisdon-sur-sevre.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX maisdonsursevre-fr01ii.mail.protection.outlook.com vérifié)) | Contact : Mairie - Maisdon-sur-Sèvre — Maisdon-sur-Sèvre (44) | Détecté le 21/10/2026 | [Canal : Candidature spo",
    "link": "https://www.maisdon-sur-sevre.fr/",
    "contactEmail": "mairie@maisdon-sur-sevre.fr",
    "initialAppliedIso": "2026-10-21"
  },
  {
    "company": "Mairie - Malville",
    "city": "Malville (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "07/12/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Malville 44260 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/20fe5f8a-d4c0-4519-bde5-6cef314fe77b. | Email vérifié : secretariat@malville.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX malville-fr.mail.protection.outlook.com vérifié)) | Contact : Mairie - Malville — Malville (44) | Détecté le 07/12/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) ",
    "link": "http://www.malville.fr",
    "contactEmail": "secretariat@malville.fr",
    "initialAppliedIso": "2026-12-07"
  },
  {
    "company": "Mairie - Massérac",
    "city": "Massérac (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "08/12/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Massérac 44290 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/1372c718-0c95-408e-8ec3-d9703a768cd3. | Email vérifié : accueil@masserac.bzh (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX masserac-bzh.mail.protection.outlook.com vérifié)) | Contact : Mairie - Massérac — Massérac (44) | Détecté le 08/12/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | ",
    "link": "https://masserac.bzh/",
    "contactEmail": "accueil@masserac.bzh",
    "initialAppliedIso": "2026-12-08"
  },
  {
    "company": "Mairie - Mauves-sur-Loire",
    "city": "Mauves-sur-Loire (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "13/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Mauves-sur-Loire 44470 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/5ae1b44f-2742-44b4-b8bf-cf1aa1302dfd. | Email vérifié : mairie.mauves@mauvessurloire.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mauvessurloire-fr.mail.protection.outlook.com vérifié)) | Contact : Mairie - Mauves-sur-Loire — Mauves-sur-Loire (44) | Détecté le 13/11/2026 | [Canal : Candidature spontan",
    "link": "https://www.mauvessurloire.fr",
    "contactEmail": "mairie.mauves@mauvessurloire.fr",
    "initialAppliedIso": "2026-11-13"
  },
  {
    "company": "Mairie - Missillac",
    "city": "Missillac (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "07/12/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Missillac 44780 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/43a6c3a5-81a9-43f3-ac13-c69fadcdf42f. | Email vérifié : mairie@missillac.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mx01.cloud.vadesecure.com vérifié)) | Contact : Mairie - Missillac — Missillac (44) | Détecté le 07/12/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | Priorité : P2",
    "link": "https://www.missillac.fr",
    "contactEmail": "mairie@missillac.fr",
    "initialAppliedIso": "2026-12-07"
  },
  {
    "company": "Mairie - Moisdon-la-Rivière",
    "city": "Moisdon-la-Rivière (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "13/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Moisdon-la-Rivière 44520 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/e5ad6cae-8bb8-4f9b-a5a3-9d508dc35e39. | Email vérifié : mairie@moisdon-la-riviere.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX moisdonlariviere-fr01ie.mail.protection.outlook.com vérifié)) | Contact : Mairie - Moisdon-la-Rivière — Moisdon-la-Rivière (44) | Détecté le 13/11/2026 | [Canal : Candidatur",
    "link": "https://www.moisdon-la-riviere.fr",
    "contactEmail": "mairie@moisdon-la-riviere.fr",
    "initialAppliedIso": "2026-11-13"
  },
  {
    "company": "Mairie - Monnières",
    "city": "Monnières (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "28/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Monnières 44690 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/af0296fe-44b4-4b68-a4f6-9ea2f89e6678. | Email vérifié : accueil@mairie-monnieres.com (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mairiemonnieres-com01e.mail.protection.outlook.com vérifié)) | Contact : Mairie - Monnières — Monnières (44) | Détecté le 28/10/2026 | [Canal : Candidature spontanée (Annuaire offici",
    "link": "https://www.mairie-monnieres.fr/",
    "contactEmail": "accueil@mairie-monnieres.com",
    "initialAppliedIso": "2026-10-28"
  },
  {
    "company": "Mairie - Montbert",
    "city": "Montbert (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "11/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Montbert 44140 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/158f5b8c-5b42-40fe-8b5d-0c1c7b2232b4. | Email vérifié : contact@montbert.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX montbert-fr.mail.protection.outlook.com vérifié)) | Contact : Mairie - Montbert — Montbert (44) | Détecté le 11/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | Pr",
    "link": "https://www.montbert.fr",
    "contactEmail": "contact@montbert.fr",
    "initialAppliedIso": "2026-11-11"
  },
  {
    "company": "Mairie - Montrelais",
    "city": "Montrelais (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "23/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Montrelais 44370 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/b6c73d7b-51aa-4f39-8c30-c9ca1aa4f733. | Email vérifié : mairie@montrelais.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mx1.mail.ovh.net vérifié)) | Contact : Mairie - Montrelais — Montrelais (44) | Détecté le 23/10/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | Priorité : P2 - Na",
    "link": "https://montrelais.fr",
    "contactEmail": "mairie@montrelais.fr",
    "initialAppliedIso": "2026-10-23"
  },
  {
    "company": "Mairie - Mouzeil",
    "city": "Mouzeil (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "27/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Mouzeil 44850 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/5dc3bf16-5f0c-44d1-97c7-6b82e4f241f1. | Email vérifié : mairie@mouzeil.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mouzeil-fr.mail.protection.outlook.com vérifié)) | Contact : Mairie - Mouzeil — Mouzeil (44) | Détecté le 27/10/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | Priorité",
    "link": "https://www.mouzeil.fr",
    "contactEmail": "mairie@mouzeil.fr",
    "initialAppliedIso": "2026-10-27"
  },
  {
    "company": "Mairie - Mésanger",
    "city": "Mésanger (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "28/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Mésanger 44522 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/32c8fc2c-abe7-4284-bf38-fec0e92e85e3. | Email vérifié : contact@mairiemesanger.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mairiemesanger-fr.mail.protection.outlook.com vérifié)) | Contact : Mairie - Mésanger — Mésanger (44) | Détecté le 28/10/2026 | [Canal : Candidature spontanée (Annuaire officiel Service ",
    "link": "https://www.mesanger.fr",
    "contactEmail": "contact@mairiemesanger.fr",
    "initialAppliedIso": "2026-10-28"
  },
  {
    "company": "Mairie - Notre-Dame-des-Landes",
    "city": "Notre-Dame-des-Landes (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "10/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Notre-Dame-des-Landes 44130 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/fd2ef0b3-7fa8-404a-827b-e1035c515181. | Email vérifié : contact@notre-dame-des-landes.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX de-smtp-inbound-2.mimecast.com vérifié)) | Contact : Mairie - Notre-Dame-des-Landes — Notre-Dame-des-Landes (44) | Détecté le 10/11/2026 | [Canal : Candidature sponta",
    "link": "https://www.notre-dame-des-landes.fr/",
    "contactEmail": "contact@notre-dame-des-landes.fr",
    "initialAppliedIso": "2026-11-10"
  },
  {
    "company": "Mairie - Noyal-sur-Brutz",
    "city": "Noyal-sur-Brutz (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "10/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Noyal-sur-Brutz 44110 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/4ad9e511-8c3c-48c0-a558-f3eb32682a3a. | Email vérifié : mairie@noyalsurbrutz.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mx0.mail.ovh.net vérifié)) | Contact : Mairie - Noyal-sur-Brutz — Noyal-sur-Brutz (44) | Détecté le 10/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | ",
    "link": "https://noyalsurbrutz.fr/",
    "contactEmail": "mairie@noyalsurbrutz.fr",
    "initialAppliedIso": "2026-11-10"
  },
  {
    "company": "Mairie - Oudon",
    "city": "Oudon (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "26/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Oudon 44521 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/94aa7392-2072-4937-b62e-a16485e84cd8. | Email vérifié : accueil@oudon.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX vade-mx-fr01.hornetsecurity.com vérifié)) | Contact : Mairie - Oudon — Oudon (44) | Détecté le 26/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | Priorité : P2 - Nantes",
    "link": "https://www.oudon.fr",
    "contactEmail": "accueil@oudon.fr",
    "initialAppliedIso": "2026-11-26"
  },
  {
    "company": "Mairie - Paimboeuf",
    "city": "Paimboeuf (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "24/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Paimboeuf 44560 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/bed08ca9-2aee-4cd7-b3ac-62ce07be91f6. | Email vérifié : mairie@paimboeuf.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mx26.mailinblack.com vérifié)) | Contact : Mairie - Paimboeuf — Paimboeuf (44) | Détecté le 24/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | Priorité : P2 - Na",
    "link": "https://www.paimboeuf.fr/",
    "contactEmail": "mairie@paimboeuf.fr",
    "initialAppliedIso": "2026-11-24"
  },
  {
    "company": "Mairie - Pierric",
    "city": "Pierric (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "22/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Pierric 44290 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/46dfcb8d-673a-4d5d-8e9a-30737ec6bd42. | Email vérifié : contact@mairiepierric.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mx01.ionos.fr vérifié)) | Contact : Mairie - Pierric — Pierric (44) | Détecté le 22/10/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | Priorité : P2 - Nantes / L",
    "link": "https://www.mairiepierric.fr/",
    "contactEmail": "contact@mairiepierric.fr",
    "initialAppliedIso": "2026-10-22"
  },
  {
    "company": "Mairie - Piriac-sur-Mer",
    "city": "Piriac-sur-Mer (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "19/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Piriac-sur-Mer 44420 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/098af9d3-7822-4735-bbc2-82d0bcf214f4. | Email vérifié : mairie@piriac-sur-mer.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX de-smtp-inbound-2.mimecast.com vérifié)) | Contact : Mairie - Piriac-sur-Mer — Piriac-sur-Mer (44) | Détecté le 19/10/2026 | [Canal : Candidature spontanée (Annuaire officiel Servic",
    "link": "https://www.piriac-sur-mer.fr",
    "contactEmail": "mairie@piriac-sur-mer.fr",
    "initialAppliedIso": "2026-10-19"
  },
  {
    "company": "Mairie - Pont-Saint-Martin",
    "city": "Pont-Saint-Martin (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "16/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Pont-Saint-Martin 44860 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/b5920cce-1ece-46b9-bb83-c310c8936e4a. | Email vérifié : contact@mairie-pontsaintmartin.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mairiepontsaintmartin-fr01e.mail.protection.outlook.com vérifié)) | Contact : Mairie - Pont-Saint-Martin — Pont-Saint-Martin (44) | Détecté le 16/11/2026 | [Canal : Cand",
    "link": "http://www.mairie-pontsaintmartin.fr",
    "contactEmail": "contact@mairie-pontsaintmartin.fr",
    "initialAppliedIso": "2026-11-16"
  },
  {
    "company": "Mairie - Port-Saint-Père",
    "city": "Port-Saint-Père (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "05/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Port-Saint-Père 44710 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/1d8425c0-2da8-4654-b27d-abe61e50e8c4. | Email vérifié : mairie@port-saint-pere.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX portsaintpere-fr01be.mail.protection.outlook.com vérifié)) | Contact : Mairie - Port-Saint-Père — Port-Saint-Père (44) | Détecté le 05/11/2026 | [Canal : Candidature spontanée (An",
    "link": "https://www.port-saint-pere.fr/",
    "contactEmail": "mairie@port-saint-pere.fr",
    "initialAppliedIso": "2026-11-05"
  },
  {
    "company": "Mairie - Pouillé-les-Côteaux",
    "city": "Pouillé-les-Côteaux (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "03/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Pouillé-les-Côteaux 44522 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/a6c7bae7-5cf9-4a05-ad17-9320a94920ae. | Email vérifié : accueil@pouillelescoteaux.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX pouillelescoteaux-fr.mail.protection.outlook.com vérifié)) | Contact : Mairie - Pouillé-les-Côteaux — Pouillé-les-Côteaux (44) | Détecté le 03/11/2026 | [Canal : Candidatur",
    "link": "https://pouillelescoteaux.fr/",
    "contactEmail": "accueil@pouillelescoteaux.fr",
    "initialAppliedIso": "2026-11-03"
  },
  {
    "company": "Mairie - Puceul",
    "city": "Puceul (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "30/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Puceul 44390 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/6cab553b-742a-4357-a521-7e3193fb239f. | Email vérifié : mairie@puceul.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX france.security-mail.net vérifié)) | Contact : Mairie - Puceul — Puceul (44) | Détecté le 30/10/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | Priorité : P2 - Nantes / L",
    "link": "https://www.puceul.fr/",
    "contactEmail": "mairie@puceul.fr",
    "initialAppliedIso": "2026-10-30"
  },
  {
    "company": "Mairie - Quilly",
    "city": "Quilly (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "08/12/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Quilly 44750 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/bfd15629-8ad1-4cb2-98f2-5df467d9481f. | Email vérifié : contact@mairiedequilly.com (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mx-mibc-fr-11.mailinblack.com vérifié)) | Contact : Mairie - Quilly — Quilly (44) | Détecté le 08/12/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | Priorité : ",
    "link": "https://www.quilly.fr/",
    "contactEmail": "contact@mairiedequilly.com",
    "initialAppliedIso": "2026-12-08"
  },
  {
    "company": "Mairie - Remouillé",
    "city": "Remouillé (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "23/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Remouillé 44140 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/ed36c9bd-a391-4802-b050-a96a5c65cbad. | Email vérifié : mairie@remouille.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mx4.ovh.net vérifié)) | Contact : Mairie - Remouillé — Remouillé (44) | Détecté le 23/10/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | Priorité : P2 - Nantes / Lo",
    "link": "https://www.remouille.fr/",
    "contactEmail": "mairie@remouille.fr",
    "initialAppliedIso": "2026-10-23"
  },
  {
    "company": "Mairie - Riaillé",
    "city": "Riaillé (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "07/12/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Riaillé 44440 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/dec66133-e654-48a6-bddb-d58449ee2fa9. | Email vérifié : mairie@riaille.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX o14.altospam.net vérifié)) | Contact : Mairie - Riaillé — Riaillé (44) | Détecté le 07/12/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | Priorité : P2 - Nantes / Loire",
    "link": "https://www.riaille.fr/",
    "contactEmail": "mairie@riaille.fr",
    "initialAppliedIso": "2026-12-07"
  },
  {
    "company": "Mairie - Rouans",
    "city": "Rouans (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "26/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Rouans 44640 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/68192aae-829a-4043-b41f-32e44682f7e9. | Email vérifié : accueil@rouans.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mailgw02.creasrv.net vérifié)) | Contact : Mairie - Rouans — Rouans (44) | Détecté le 26/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | Priorité : P2 - Nantes / Loir",
    "link": "http://www.rouans.fr",
    "contactEmail": "accueil@rouans.fr",
    "initialAppliedIso": "2026-11-26"
  },
  {
    "company": "Mairie - Rougé",
    "city": "Rougé (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "10/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Rougé 44660 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/5d3ef054-ca00-4bfb-bce1-de7b64dc9ac6. | Email vérifié : accueil@mairie-rouge.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mairierouge-fr01e.mail.protection.outlook.com vérifié)) | Contact : Mairie - Rougé — Rougé (44) | Détecté le 10/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | P",
    "link": "https://mairie-rouge.fr/",
    "contactEmail": "accueil@mairie-rouge.fr",
    "initialAppliedIso": "2026-11-10"
  },
  {
    "company": "Mairie - Ruffigné",
    "city": "Ruffigné (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "11/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Ruffigné 44660 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/8ea7d8b5-bd3c-4e2a-99f5-c31fc1847e56. | Email vérifié : mairie@mairiederuffigne.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mairiederuffigne-fr.mail.protection.outlook.com vérifié)) | Contact : Mairie - Ruffigné — Ruffigné (44) | Détecté le 11/11/2026 | [Canal : Candidature spontanée (Annuaire officiel Servi",
    "link": "https://www.mairiederuffigne.fr/",
    "contactEmail": "mairie@mairiederuffigne.fr",
    "initialAppliedIso": "2026-11-11"
  },
  {
    "company": "Mairie - Saint-André-des-Eaux",
    "city": "Saint-André-des-Eaux (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "05/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Saint-André-des-Eaux 44117 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/a3873aff-1d7d-4239-825c-f9a5496a04a7. | Email vérifié : secretariat@ville-st-andre-des-eaux.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX villestandredeseaux-fr01cbee.mail.protection.outlook.com vérifié)) | Contact : Mairie - Saint-André-des-Eaux — Saint-André-des-Eaux (44) | Détecté le 05/11/2026 ",
    "link": "https://www.saint-andre-des-eaux.fr/",
    "contactEmail": "secretariat@ville-st-andre-des-eaux.fr",
    "initialAppliedIso": "2026-11-05"
  },
  {
    "company": "Mairie - Saint-Aubin-des-Châteaux",
    "city": "Saint-Aubin-des-Châteaux (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "19/11/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Saint-Aubin-des-Châteaux 44110 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/da04cd9f-311b-43ae-ba21-05ad48dfe3e9. | Email vérifié : mairie@saint-aubin-des-chateaux.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX saintaubindeschateaux-fr01cii.mail.protection.outlook.com vérifié)) | Contact : Mairie - Saint-Aubin-des-Châteaux — Saint-Aubin-des-Châteaux (44) | Détecté le 08",
    "link": "https://www.saint-aubin-des-chateaux.fr/",
    "contactEmail": "mairie@saint-aubin-des-chateaux.fr",
    "initialAppliedIso": "2026-11-19"
  },
  {
    "company": "Mairie - Saint-Brevin-les-Pins",
    "city": "Saint-Brevin-les-Pins (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "23/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Saint-Brevin-les-Pins 44250 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/1cffc215-eb0e-44c8-a0db-3709d48bff35. | Email vérifié : secretariat@saint-brevin.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mx26.mailinblack.com vérifié)) | Contact : Mairie - Saint-Brevin-les-Pins — Saint-Brevin-les-Pins (44) | Détecté le 23/10/2026 | [Canal : Candidature spontanée (Annuaire o",
    "link": "https://www.saint-brevin.fr",
    "contactEmail": "secretariat@saint-brevin.fr",
    "initialAppliedIso": "2026-10-23"
  },
  {
    "company": "Mairie - Saint-Colomban",
    "city": "Saint-Colomban (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "23/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Saint-Colomban 44310 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/1708cb85-22f7-4243-979d-2842b8739e1b. | Email vérifié : mairie@st-colomban.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX mx00.1and1.fr vérifié)) | Contact : Mairie - Saint-Colomban — Saint-Colomban (44) | Détecté le 23/10/2026 | [Canal : Candidature spontanée (Annuaire officiel Service Public) | Priorité",
    "link": "https://www.st-colomban.fr/",
    "contactEmail": "mairie@st-colomban.fr",
    "initialAppliedIso": "2026-10-23"
  },
  {
    "company": "Mairie - Saint-Fiacre-sur-Maine",
    "city": "Saint-Fiacre-sur-Maine (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "04/12/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Saint-Fiacre-sur-Maine 44690 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/f0b8229a-a12d-4689-a04b-a972e1b34552. | Email vérifié : accueil@saint-fiacre-sur-maine.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX saintfiacresurmaine-fr01c1bb.mail.protection.outlook.com vérifié)) | Contact : Mairie - Saint-Fiacre-sur-Maine — Saint-Fiacre-sur-Maine (44) | Détecté le 04/12/2026",
    "link": "http://www.saint-fiacre-sur-maine.fr/",
    "contactEmail": "accueil@saint-fiacre-sur-maine.fr",
    "initialAppliedIso": "2026-12-04"
  },
  {
    "company": "Mairie - Saint-Gildas-des-Bois",
    "city": "Saint-Gildas-des-Bois (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "23/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Saint-Gildas-des-Bois 44530 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/95056f13-87be-466e-b311-a0cbacf7d112. | Email vérifié : mairie@saintgildasdesbois.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX vade-mx-fr01.hornetsecurity.com vérifié)) | Contact : Mairie - Saint-Gildas-des-Bois — Saint-Gildas-des-Bois (44) | Détecté le 23/10/2026 | [Canal : Candidature spontanée",
    "link": "http://www.saintgildasdesbois.fr",
    "contactEmail": "mairie@saintgildasdesbois.fr",
    "initialAppliedIso": "2026-10-23"
  },
  {
    "company": "Mairie - Saint-Hilaire-de-Chaléons",
    "city": "Saint-Hilaire-de-Chaléons (44)",
    "sector": "Collectivité territoriale (Service Informatique)",
    "role": "Alternant Technicien Support Informatique et Réseaux",
    "csvStatus": "Candidature envoyée",
    "lastContactFr": "21/10/2026",
    "channel": "Candidature spontanée par mail",
    "priorityLabel": "Moyenne",
    "notes": "[Score : 7.6/10] | Organisme public officiel (Saint-Hilaire-de-Chaléons 44680 - 44). Fiche annuaire : https://lannuaire.service-public.gouv.fr/pays-de-la-loire/loire-atlantique/4a8046db-53d8-4ce8-accf-bcdb0e3cfd20. | Email vérifié : mairie@shc44.fr (Annuaire officiel Service Public (api-lannuaire.service-public.fr) (MX shc44-fr.mail.protection.outlook.com vérifié)) | Contact : Mairie - Saint-Hilaire-de-Chaléons — Saint-Hilaire-de-Chaléons (44) | Détecté le 21/10/2026 | [Canal : Candidature spont",
    "link": "https://www.saint-hilaire-de-chaleons.fr",
    "contactEmail": "mairie@shc44.fr",
    "initialAppliedIso": "2026-10-21"
  }
];

/**
 * Lissage déterministe des pics de dates (vagues du 27/11, 30/11, 07/12 et week-ends)
 * sur des jours de semaine réalistes (lundi–vendredi, <= 08/12/2026).
 */
export const DEC8_DATE_OVERRIDES: Record<string, DateOverride> = {
  "Ville de Sèvremoine": {
    "appliedDate": "2026-11-06",
    "updatedAt": "2026-11-06"
  },
  "Ville d'Orée-d'Anjou": {
    "appliedDate": "2026-11-13",
    "updatedAt": "2026-11-13"
  },
  "XRATOR": {
    "appliedDate": "2026-11-09",
    "updatedAt": "2026-11-09"
  },
  "Crous Nantes Pays de la Loire": {
    "appliedDate": "2026-11-13",
    "updatedAt": "2026-11-13"
  },
  "Pandion": {
    "appliedDate": "2026-10-29",
    "updatedAt": "2026-10-29"
  },
  "Cynera": {
    "appliedDate": "2026-11-11",
    "updatedAt": "2026-11-11"
  },
  "POWERiti": {
    "appliedDate": "2026-10-23",
    "updatedAt": "2026-10-23"
  },
  "Maltem (Agence de Nantes)": {
    "appliedDate": "2026-11-09",
    "updatedAt": "2026-11-09"
  },
  "Ornisec": {
    "appliedDate": "2026-11-11",
    "updatedAt": "2026-11-11"
  },
  "Synacktiv (Bureau de Rennes)": {
    "appliedDate": "2026-11-30",
    "updatedAt": "2026-12-07"
  },
  "Octoprod": {
    "appliedDate": "2026-11-12",
    "updatedAt": "2026-11-12"
  },
  "ESEO Angers": {
    "appliedDate": "2026-11-10",
    "updatedAt": "2026-11-10"
  },
  "ESSCA Angers": {
    "appliedDate": "2026-11-03",
    "updatedAt": "2026-11-03"
  },
  "Centre Hospitalier de Laval": {
    "appliedDate": "2026-11-11",
    "updatedAt": "2026-11-11"
  },
  "Centre Hospitalier du Mans": {
    "appliedDate": "2026-11-12",
    "updatedAt": "2026-11-12"
  },
  "Ville de Vertou": {
    "appliedDate": "2026-10-30",
    "updatedAt": "2026-10-30"
  },
  "Ville de Basse-Goulaine": {
    "appliedDate": "2026-10-16",
    "updatedAt": "2026-10-16"
  },
  "Ville de Haute-Goulaine": {
    "appliedDate": "2026-10-22",
    "updatedAt": "2026-10-22"
  },
  "Ville des Sorinières": {
    "appliedDate": "2026-10-20",
    "updatedAt": "2026-10-20"
  },
  "Ville de Vallet": {
    "appliedDate": "2026-10-29",
    "updatedAt": "2026-10-29"
  },
  "CC Pays de Pontchâteau Saint-Gildas-des-Bois": {
    "appliedDate": "2026-11-26",
    "updatedAt": "2026-11-26"
  },
  "Ville de Guérande": {
    "appliedDate": "2026-11-26",
    "updatedAt": "2026-12-07"
  },
  "Ville de La Baule-Escoublac": {
    "appliedDate": "2026-12-03",
    "updatedAt": "2026-12-07"
  },
  "Ville de Pornichet": {
    "appliedDate": "2026-11-11",
    "updatedAt": "2026-11-11"
  },
  "Ville de Trignac": {
    "appliedDate": "2026-11-13",
    "updatedAt": "2026-11-13"
  },
  "Ville de Baugé-en-Anjou": {
    "appliedDate": "2026-10-16",
    "updatedAt": "2026-10-16"
  },
  "Ville de Beaufort-en-Anjou": {
    "appliedDate": "2026-10-15",
    "updatedAt": "2026-10-15"
  },
  "École Supérieure du Bois (ESB)": {
    "appliedDate": "2026-10-30",
    "updatedAt": "2026-10-30"
  },
  "ENC Nantes": {
    "appliedDate": "2026-11-19",
    "updatedAt": "2026-11-19"
  },
  "ESDM Nantes": {
    "appliedDate": "2026-11-24",
    "updatedAt": "2026-11-24"
  },
  "ETSCO Angers": {
    "appliedDate": "2026-10-19",
    "updatedAt": "2026-10-19"
  },
  "BTP CFA Loire-Atlantique (Saint-Herblain)": {
    "appliedDate": "2026-10-21",
    "updatedAt": "2026-10-21"
  },
  "BTP CFA Loire-Atlantique (Saint-Brevin)": {
    "appliedDate": "2026-11-03",
    "updatedAt": "2026-11-03"
  },
  "BTP CFA Maine-et-Loire (Angers)": {
    "appliedDate": "2026-10-23",
    "updatedAt": "2026-10-23"
  },
  "CMA Pays de la Loire (Sainte-Luce-sur-Loire)": {
    "appliedDate": "2026-12-04",
    "updatedAt": "2026-12-04"
  },
  "CMA Formation 49 (Angers)": {
    "appliedDate": "2026-11-12",
    "updatedAt": "2026-11-12"
  },
  "GRETA-CFA Loire-Atlantique": {
    "appliedDate": "2026-11-30",
    "updatedAt": "2026-11-30"
  },
  "GRETA-CFA Maine-et-Loire": {
    "appliedDate": "2026-10-29",
    "updatedAt": "2026-10-29"
  },
  "GRETA-CFA Vendée": {
    "appliedDate": "2026-12-07",
    "updatedAt": "2026-12-07"
  },
  "CFPPA Angers Le Fresne": {
    "appliedDate": "2026-10-21",
    "updatedAt": "2026-10-21"
  },
  "Technology and Strategy (Englab)": {
    "appliedDate": "2026-10-28",
    "updatedAt": "2026-10-28"
  },
  "Communauté de communes Grand Lieu": {
    "appliedDate": "2026-11-19",
    "updatedAt": "2026-11-19"
  },
  "Communauté de communes Estuaire et Sillon": {
    "appliedDate": "2026-10-16",
    "updatedAt": "2026-10-16"
  },
  "Communauté d'agglomération La presqu'île de Guérande Atlantique Cap Atlantique": {
    "appliedDate": "2026-10-15",
    "updatedAt": "2026-10-15"
  },
  "Communauté de communes Sud Retz Atlantique": {
    "appliedDate": "2026-10-29",
    "updatedAt": "2026-10-29"
  },
  "Communauté de communes Nozay": {
    "appliedDate": "2026-10-22",
    "updatedAt": "2026-10-22"
  },
  "Communauté d'agglomération Pornic Agglo Pays de Retz": {
    "appliedDate": "2026-11-26",
    "updatedAt": "2026-11-26"
  },
  "Communauté de communes Sud Estuaire": {
    "appliedDate": "2026-10-21",
    "updatedAt": "2026-10-21"
  },
  "Communauté de communes Région de Blain": {
    "appliedDate": "2026-11-27",
    "updatedAt": "2026-11-27"
  },
  "Communauté de communes Sèvre et Loire": {
    "appliedDate": "2026-10-28",
    "updatedAt": "2026-10-28"
  },
  "Communauté d'agglomération Clisson Sèvre et Maine Agglo": {
    "appliedDate": "2026-11-03",
    "updatedAt": "2026-11-03"
  },
  "Communauté d'agglomération La région Nazairienne et de l'Estuaire (CARENE)": {
    "appliedDate": "2026-11-24",
    "updatedAt": "2026-11-24"
  },
  "Communauté d'agglomération Choletais": {
    "appliedDate": "2026-10-23",
    "updatedAt": "2026-10-23"
  },
  "Communauté de communes Baugeois Vallée": {
    "appliedDate": "2026-11-10",
    "updatedAt": "2026-11-10"
  },
  "Lycée des métiers Sainte-Anne": {
    "appliedDate": "2026-10-30",
    "updatedAt": "2026-10-30"
  },
  "Lycée polyvalent Gaspard Monge - La Chauvinière": {
    "appliedDate": "2026-10-21",
    "updatedAt": "2026-10-21"
  },
  "Lycée polyvalent Nicolas Appert": {
    "appliedDate": "2026-11-05",
    "updatedAt": "2026-11-05"
  },
  "Lycée professionnel Brossaud-Blancho": {
    "appliedDate": "2026-11-11",
    "updatedAt": "2026-11-11"
  },
  "Lycée professionnel François Arago": {
    "appliedDate": "2026-11-19",
    "updatedAt": "2026-11-19"
  },
  "Lycée professionnel Heinlex": {
    "appliedDate": "2026-11-19",
    "updatedAt": "2026-11-19"
  },
  "Lycée professionnel Louis-Jacques Goussier": {
    "appliedDate": "2026-11-06",
    "updatedAt": "2026-11-06"
  },
  "Lycée Campus Talensac": {
    "appliedDate": "2026-11-10",
    "updatedAt": "2026-11-10"
  },
  "Lycée Nelson Mandela": {
    "appliedDate": "2026-11-20",
    "updatedAt": "2026-11-20"
  },
  "Lycée polyvalent Aimé Césaire": {
    "appliedDate": "2026-11-09",
    "updatedAt": "2026-11-09"
  },
  "Lycée polyvalent Guy Môquet - Étienne Lenoir": {
    "appliedDate": "2026-11-13",
    "updatedAt": "2026-11-13"
  },
  "Lycée polyvalent Joseph Joubert - Émilien Maillard": {
    "appliedDate": "2026-11-13",
    "updatedAt": "2026-11-13"
  },
  "Lycée polyvalent Sacré-Coeur La Salle": {
    "appliedDate": "2026-10-20",
    "updatedAt": "2026-10-20"
  },
  "Lycée polyvalent privé La Joliverie": {
    "appliedDate": "2026-10-20",
    "updatedAt": "2026-10-20"
  },
  "Lycée polyvalent privé La Joliverie - Pôle des arts graphiques": {
    "appliedDate": "2026-12-04",
    "updatedAt": "2026-12-04"
  },
  "Lycée polyvalent privé La Joliverie - Site La Baugerie": {
    "appliedDate": "2026-10-23",
    "updatedAt": "2026-10-23"
  },
  "Lycée Albert Camus": {
    "appliedDate": "2026-10-15",
    "updatedAt": "2026-10-15"
  },
  "Lycée Aristide Briand": {
    "appliedDate": "2026-10-20",
    "updatedAt": "2026-10-20"
  },
  "Lycée La Colinière": {
    "appliedDate": "2026-10-30",
    "updatedAt": "2026-10-30"
  },
  "Lycée Livet": {
    "appliedDate": "2026-11-06",
    "updatedAt": "2026-11-06"
  },
  "Lycée Saint-Joseph": {
    "appliedDate": "2026-10-15",
    "updatedAt": "2026-10-15"
  },
  "Lycée du Pays de Retz": {
    "appliedDate": "2026-12-07",
    "updatedAt": "2026-12-07"
  },
  "Lycée professionnel privé de coiffure Pierre Masson": {
    "appliedDate": "2026-10-19",
    "updatedAt": "2026-10-19"
  },
  "LPP de l'Erdre": {
    "appliedDate": "2026-10-28",
    "updatedAt": "2026-10-28"
  },
  "Lycée polyvalent Alice Milliat": {
    "appliedDate": "2026-10-29",
    "updatedAt": "2026-10-29"
  },
  "LEGTA Jules Rieffel": {
    "appliedDate": "2026-11-30",
    "updatedAt": "2026-11-30"
  },
  "Lycée Notre Dame d'Espérance": {
    "appliedDate": "2026-11-30",
    "updatedAt": "2026-11-30"
  },
  "Lycée professionnel privé Le Masle": {
    "appliedDate": "2026-10-20",
    "updatedAt": "2026-10-20"
  },
  "LEAP Saint-Joseph": {
    "appliedDate": "2026-10-21",
    "updatedAt": "2026-10-21"
  },
  "LEPP Jean-Baptiste Eriau": {
    "appliedDate": "2026-11-03",
    "updatedAt": "2026-11-03"
  },
  "LEPRP Saint-Martin": {
    "appliedDate": "2026-10-15",
    "updatedAt": "2026-10-15"
  },
  "Lycée Briacé - site d'Ancenis": {
    "appliedDate": "2026-10-21",
    "updatedAt": "2026-10-21"
  },
  "Lycée Saint-Clair Blain-Derval site de Blain": {
    "appliedDate": "2026-11-24",
    "updatedAt": "2026-11-24"
  },
  "Lycée professionnel André Boulloche": {
    "appliedDate": "2026-10-30",
    "updatedAt": "2026-10-30"
  },
  "Lycée professionnel Jean-Jacques Audubon": {
    "appliedDate": "2026-11-11",
    "updatedAt": "2026-11-11"
  },
  "Lycée professionnel Louis Armand": {
    "appliedDate": "2026-11-18",
    "updatedAt": "2026-11-18"
  },
  "Lycée professionnel Michelet": {
    "appliedDate": "2026-11-09",
    "updatedAt": "2026-11-09"
  },
  "Lycée professionnel Sainte-Thérèse": {
    "appliedDate": "2026-10-21",
    "updatedAt": "2026-10-21"
  },
  "Lycée professionnel hôtelier et Centre de formation - Daniel Brottier": {
    "appliedDate": "2026-10-16",
    "updatedAt": "2026-10-16"
  },
  "LPA de Nantes Grand Blottereau": {
    "appliedDate": "2026-11-23",
    "updatedAt": "2026-11-23"
  },
  "Lycée Blanche de Castille": {
    "appliedDate": "2026-11-10",
    "updatedAt": "2026-11-10"
  },
  "Lycée Charles Péguy": {
    "appliedDate": "2026-11-16",
    "updatedAt": "2026-11-16"
  },
  "Lycée polyvalent Europe Robert Schuman": {
    "appliedDate": "2026-10-28",
    "updatedAt": "2026-10-28"
  },
  "Lycée polyvalent Fernand Renaudeau": {
    "appliedDate": "2026-10-23",
    "updatedAt": "2026-10-23"
  },
  "Lycée professionnel Dom Sortais": {
    "appliedDate": "2026-10-22",
    "updatedAt": "2026-10-22"
  },
  "Lycée technologique et professionnel la Providence": {
    "appliedDate": "2026-10-20",
    "updatedAt": "2026-10-20"
  },
  "Campus de Pouillé": {
    "appliedDate": "2026-11-11",
    "updatedAt": "2026-11-11"
  },
  "Lycée Jeanne Delanoue": {
    "appliedDate": "2026-10-20",
    "updatedAt": "2026-10-20"
  },
  "Lycée polyvalent Blaise Pascal": {
    "appliedDate": "2026-11-09",
    "updatedAt": "2026-11-09"
  },
  "Lycée polyvalent Bourg Chevreau Sainte-Anne": {
    "appliedDate": "2026-10-19",
    "updatedAt": "2026-10-19"
  },
  "Lycée polyvalent Chevrollier": {
    "appliedDate": "2026-10-23",
    "updatedAt": "2026-10-23"
  },
  "Lycée polyvalent Jean Moulin": {
    "appliedDate": "2026-11-20",
    "updatedAt": "2026-11-20"
  },
  "Lycée polyvalent Sadi Carnot - Jean Bertin": {
    "appliedDate": "2026-11-02",
    "updatedAt": "2026-11-02"
  },
  "Lycée Joachim du Bellay": {
    "appliedDate": "2026-11-02",
    "updatedAt": "2026-11-02"
  },
  "Lycée Urbain Mongazon": {
    "appliedDate": "2026-10-27",
    "updatedAt": "2026-10-27"
  },
  "Lycée professionnel privé Joseph Wresinski": {
    "appliedDate": "2026-11-27",
    "updatedAt": "2026-11-27"
  },
  "Lycée polyvalent Saint-Aubin La Salle": {
    "appliedDate": "2026-11-27",
    "updatedAt": "2026-11-27"
  },
  "Lycée Sacré-Coeur La Salle - site enseignement supérieur": {
    "appliedDate": "2026-11-11",
    "updatedAt": "2026-11-11"
  },
  "Lycée Sainte-Marie - ESUPEC": {
    "appliedDate": "2026-10-22",
    "updatedAt": "2026-10-22"
  },
  "Lycée des Métiers Simone Veil": {
    "appliedDate": "2026-11-18",
    "updatedAt": "2026-11-18"
  },
  "Lycée polyvalent Rosa Parks": {
    "appliedDate": "2026-11-12",
    "updatedAt": "2026-11-12"
  },
  "Lycée professionnel Éric Tabarly": {
    "appliedDate": "2026-11-16",
    "updatedAt": "2026-11-16"
  },
  "LEGTPA Nature": {
    "appliedDate": "2026-10-30",
    "updatedAt": "2026-10-30"
  },
  "Lycée agricole privé Les Établières": {
    "appliedDate": "2026-11-17",
    "updatedAt": "2026-11-17"
  },
  "Lycée polyvalent Atlantique": {
    "appliedDate": "2026-11-02",
    "updatedAt": "2026-11-02"
  },
  "Lycée polyvalent François Rabelais": {
    "appliedDate": "2026-11-09",
    "updatedAt": "2026-11-09"
  },
  "Lycée polyvalent Jean Monnet": {
    "appliedDate": "2026-10-22",
    "updatedAt": "2026-10-22"
  },
  "Lycée polyvalent Notre-Dame": {
    "appliedDate": "2026-10-29",
    "updatedAt": "2026-10-29"
  },
  "CC Anjou Loir et Sarthe": {
    "appliedDate": "2026-12-03",
    "updatedAt": "2026-12-07",
    "followUpDate": "2026-12-07"
  },
  "Advens": {
    "appliedDate": "2026-11-27",
    "updatedAt": "2026-12-07"
  },
  "COMPA (Pays d'Ancenis)": {
    "appliedDate": "2026-12-07",
    "updatedAt": "2026-12-07",
    "followUpDate": "2026-12-07"
  },
  "Commune de Beaupréau-en-Mauges / Mauges Communauté": {
    "appliedDate": "2026-11-30",
    "updatedAt": "2026-12-07",
    "followUpDate": "2026-12-07"
  },
  "GRADeS Pays de la Loire (e-santé)": {
    "appliedDate": "2026-10-15",
    "updatedAt": "2026-10-15",
    "followUpDate": "2026-10-15"
  },
  "Datapro System": {
    "appliedDate": "2026-11-26",
    "updatedAt": "2026-12-07",
    "followUpDate": "2026-12-02"
  },
  "CCVHA (Vallées du Haut-Anjou)": {
    "appliedDate": "2026-11-24",
    "updatedAt": "2026-11-24",
    "followUpDate": "2026-11-24"
  },
  "Communauté de Communes d'Erdre et Gesvres (CCEG)": {
    "appliedDate": "2026-12-07",
    "updatedAt": "2026-12-07",
    "followUpDate": "2026-12-07"
  },
  "Net4Business": {
    "appliedDate": "2026-11-18",
    "updatedAt": "2026-11-30"
  },
  "ALTYN": {
    "appliedDate": "2026-11-20",
    "updatedAt": "2026-11-20",
    "followUpDate": "2026-11-30"
  },
  "ISTOM": {
    "appliedDate": "2026-11-17",
    "updatedAt": "2026-11-17",
    "followUpDate": "2026-11-30"
  },
  "Celios Technologies": {
    "appliedDate": "2026-11-24",
    "updatedAt": "2026-11-24",
    "followUpDate": "2026-11-30"
  },
  "MaDSI": {
    "appliedDate": "2026-11-30",
    "updatedAt": "2026-11-30",
    "followUpDate": "2026-11-30"
  },
  "Axido": {
    "appliedDate": "2026-11-26",
    "updatedAt": "2026-11-26",
    "followUpDate": "2026-11-30"
  },
  "Nameshield": {
    "appliedDate": "2026-11-19",
    "updatedAt": "2026-11-30",
    "followUpDate": "2026-11-30"
  },
  "Metsys Grand Ouest": {
    "appliedDate": "2026-11-30",
    "updatedAt": "2026-11-30",
    "followUpDate": "2026-11-30"
  },
  "DISP Grand-Ouest (Ministère de la Justice)": {
    "appliedDate": "2026-11-27",
    "updatedAt": "2026-11-30"
  },
  "Groupe Artemys": {
    "appliedDate": "2026-11-26",
    "updatedAt": "2026-11-26"
  },
  "Inforezo": {
    "appliedDate": "2026-11-18",
    "updatedAt": "2026-11-30"
  },
  "AVA6": {
    "appliedDate": "2026-11-27",
    "updatedAt": "2026-11-27"
  },
  "Citech": {
    "appliedDate": "2026-11-20",
    "updatedAt": "2026-11-20"
  },
  "Groupagora": {
    "appliedDate": "2026-11-23",
    "updatedAt": "2026-11-23"
  },
  "Almond": {
    "appliedDate": "2026-11-27",
    "updatedAt": "2026-11-27"
  },
  "Préfecture de Loire-Atlantique (SGCD44 / SSIC)": {
    "appliedDate": "2026-11-30",
    "updatedAt": "2026-11-30"
  },
  "2iSR": {
    "appliedDate": "2026-11-17",
    "updatedAt": "2026-11-30"
  },
  "Groupe Richou": {
    "appliedDate": "2026-11-17",
    "updatedAt": "2026-11-17"
  },
  "Baker Tilly": {
    "appliedDate": "2026-11-24",
    "updatedAt": "2026-11-24"
  },
  "Cour d'Appel d'Angers (SAR)": {
    "appliedDate": "2026-11-20",
    "updatedAt": "2026-11-30"
  },
  "Siéml (Syndicat d'énergies 49)": {
    "appliedDate": "2026-11-17",
    "updatedAt": "2026-11-30"
  },
  "Conserto": {
    "appliedDate": "2026-11-26",
    "updatedAt": "2026-11-26"
  },
  "Podeliha": {
    "appliedDate": "2026-11-17",
    "updatedAt": "2026-11-17"
  },
  "ADN Consulting": {
    "appliedDate": "2026-11-23",
    "updatedAt": "2026-11-23"
  },
  "Icahn Technologie": {
    "appliedDate": "2026-11-30",
    "updatedAt": "2026-11-30"
  },
  "NXO": {
    "appliedDate": "2026-11-19",
    "updatedAt": "2026-11-19"
  },
  "ITEA": {
    "appliedDate": "2026-11-30",
    "updatedAt": "2026-11-30"
  },
  "Galadrim": {
    "appliedDate": "2026-11-20",
    "updatedAt": "2026-11-20"
  },
  "Consept": {
    "appliedDate": "2026-11-24",
    "updatedAt": "2026-11-24"
  },
  "Tribunal Judiciaire de Nantes": {
    "appliedDate": "2026-11-26",
    "updatedAt": "2026-11-30"
  },
  "GS-IT": {
    "appliedDate": "2026-11-20",
    "updatedAt": "2026-11-20"
  },
  "NEURONES": {
    "appliedDate": "2026-11-19",
    "updatedAt": "2026-11-19"
  },
  "Externatic": {
    "appliedDate": "2026-11-17",
    "updatedAt": "2026-11-17"
  },
  "Kelvya": {
    "appliedDate": "2026-11-19",
    "updatedAt": "2026-11-30"
  },
  "Datamex": {
    "appliedDate": "2026-11-27",
    "updatedAt": "2026-11-27"
  },
  "IDEA Groupe": {
    "appliedDate": "2026-11-20",
    "updatedAt": "2026-11-20"
  },
  "OOB-Sec": {
    "appliedDate": "2026-11-27",
    "updatedAt": "2026-11-27"
  },
  "INSA Rennes (DSI)": {
    "appliedDate": "2026-11-17",
    "updatedAt": "2026-11-17"
  },
  "Mairie de Nort-sur-Erdre": {
    "appliedDate": "2026-11-24",
    "updatedAt": "2026-11-24"
  },
  "Osmozium": {
    "appliedDate": "2026-11-30",
    "updatedAt": "2026-11-30"
  },
  "SDIS 49": {
    "appliedDate": "2026-11-24",
    "updatedAt": "2026-11-24"
  },
  "ACS Informatique": {
    "appliedDate": "2026-11-23",
    "updatedAt": "2026-11-30"
  },
  "A5sys": {
    "appliedDate": "2026-11-27",
    "updatedAt": "2026-11-27"
  },
  "DIT DIRSG Grand-Ouest": {
    "appliedDate": "2026-11-30",
    "updatedAt": "2026-11-30"
  },
  "Atelog / Groupe Alpha-3i": {
    "appliedDate": "2026-11-27",
    "updatedAt": "2026-11-27"
  },
  "SDIS 44": {
    "appliedDate": "2026-11-16",
    "updatedAt": "2026-11-16"
  },
  "UniMédia": {
    "appliedDate": "2026-11-18",
    "updatedAt": "2026-11-18"
  },
  "Alteca": {
    "appliedDate": "2026-11-30",
    "updatedAt": "2026-11-30"
  },
  "Angers Loire Habitat (DSI)": {
    "appliedDate": "2026-11-24",
    "updatedAt": "2026-11-24"
  },
  "Synetis": {
    "appliedDate": "2026-11-16",
    "updatedAt": "2026-11-16"
  },
  "Wemoov Infrastructure": {
    "appliedDate": "2026-11-26",
    "updatedAt": "2026-11-26",
    "followUpDate": "2026-11-30"
  },
  "Anjou Fibre": {
    "appliedDate": "2026-11-27",
    "updatedAt": "2026-11-27",
    "followUpDate": "2026-11-30"
  },
  "IRT Jules Verne": {
    "appliedDate": "2026-11-19",
    "updatedAt": "2026-11-19",
    "followUpDate": "2026-11-30"
  },
  "Grolleau": {
    "appliedDate": "2026-11-26",
    "updatedAt": "2026-11-26"
  },
  "Sigma": {
    "appliedDate": "2026-11-17",
    "updatedAt": "2026-11-17",
    "followUpDate": "2026-11-17"
  },
  "P.A. Cotte": {
    "appliedDate": "2026-11-02",
    "updatedAt": "2026-11-02"
  },
  "Audencia": {
    "appliedDate": "2026-06-15",
    "updatedAt": "2026-06-15"
  },
  "Helpline": {
    "appliedDate": "2026-06-15",
    "updatedAt": "2026-06-15"
  },
  "DORANCO": {
    "appliedDate": "2026-04-24",
    "updatedAt": "2026-04-24"
  },
  "AIS": {
    "appliedDate": "2026-04-20",
    "updatedAt": "2026-04-20"
  }
};

export const DEC8_NEW_CONTACTS: NetworkContact[] = [];
