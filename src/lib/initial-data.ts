import {
  AlternanceApplication,
  ApplicationSource,
  ApplicationStatus,
  NetworkContact,
  PriorityLevel,
  TimelineEvent,
} from "@/types/application";
import {
  NOVEMBER_EXISTING_PATCHES,
  NOVEMBER_NEW_APPLICATIONS,
  NOVEMBER_NEW_CONTACTS,
  RawUpdateEntry,
} from "@/lib/november-updates";
import {
  NOV30_EXISTING_PATCHES,
  NOV30_NEW_APPLICATIONS,
  NOV30_NEW_CONTACTS,
} from "@/lib/nov30-wave";
import {
  DEC1_EXISTING_PATCHES,
  DEC1_NEW_APPLICATIONS,
  DEC1_NEW_CONTACTS,
} from "@/lib/dec1-wave";
import {
  DEC3_EXISTING_PATCHES,
  DEC3_NEW_APPLICATIONS,
  DEC3_NEW_CONTACTS,
} from "@/lib/dec3-wave";
import {
  DEC7_EXISTING_PATCHES,
  DEC7_NEW_APPLICATIONS,
  DEC7_NEW_CONTACTS,
} from "@/lib/dec7-wave";
import {
  DEC8_DATE_OVERRIDES,
  DEC8_EXISTING_PATCHES,
  DEC8_NEW_APPLICATIONS,
  DEC8_NEW_CONTACTS,
} from "@/lib/dec8-wave";

interface RawCsvEntry {
  company: string;
  city: string;
  sector: string;
  role: string;
  csvStatus:
    | "Candidature envoyée"
    | "Relancé"
    | "Contacté"
    | "À contacter"
    | "Refus";
  lastContactFr: string; // DD/MM/YYYY
  channel: string;
  priorityLabel: "Haute" | "Moyenne";
  notes: string;
  link: string;
  contactName?: string;
  contactRole?: string;
  contactEmail?: string;
  followUpDateIso?: string;
  initialAppliedIso?: string;
  rhythm?: string;
}

const RAW_ENTRIES: RawCsvEntry[] = [
  // === CANDIDATURES ENVOYÉES (18) ===
  {
    company: "MICROEJ",
    city: "Nantes",
    sector: "Industrie high-tech / Logiciels embarqués",
    role: "Alternance Administrateur Système et Réseau (H/F) - Réf. ASI/44N",
    csvStatus: "Candidature envoyée",
    lastContactFr: "02/11/2026",
    channel: "HelloWork + Mail direct",
    priorityLabel: "Haute",
    notes:
      "Candidature envoyée via HelloWork le 02/11/2026 (accusé reçu) + mail direct d'appui envoyé à Jérôme Leroux (jerome.leroux@microej.com).",
    link: "https://www.hellowork.com/",
    contactName: "Jérôme Leroux",
    contactRole: "Responsable / Contact IT & Recrutement",
    contactEmail: "jerome.leroux@microej.com",
  },
  {
    company: "P.A. Cotte",
    city: "Nantes / Région",
    sector: "Cybersécurité / SI",
    role: "Alternance Cybersécurité",
    csvStatus: "Candidature envoyée",
    lastContactFr: "01/11/2026",
    channel: "Mail direct (Réseau)",
    priorityLabel: "Haute",
    notes:
      "Envoi du CV par mail à Jordan Trochu (jordan.trochu@pa.cotte.com) le 01/11/2026 (objet : Alternance cyber / Havana).",
    link: "mailto:jordan.trochu@pa.cotte.com",
    contactName: "Jordan Trochu",
    contactRole: "Contact Réseau Cybersécurité",
    contactEmail: "jordan.trochu@pa.cotte.com",
  },
  {
    company: "Adista",
    city: "Nantes",
    sector: "Opérateur Télécom / Cloud & Hébergement",
    role: "Alternance Technicien / Administrateur Réseaux, Cloud & Sécurité",
    csvStatus: "Candidature envoyée",
    lastContactFr: "27/10/2026",
    channel: "Candidature spontanée par mail",
    priorityLabel: "Haute",
    notes:
      "Mail envoyé à recrutement@adista.fr le 27/10/2026. Accusé de réception automatique reçu (traitement sous 2 semaines).",
    link: "https://www.adista.fr/",
    contactEmail: "recrutement@adista.fr",
  },
  {
    company: "Brioche Pasquier",
    city: "Les Cerqueux",
    sector: "Industrie agroalimentaire / DSI interne",
    role: "Alternance Systèmes & Réseaux (DSI)",
    csvStatus: "Candidature envoyée",
    lastContactFr: "27/10/2026",
    channel: "Candidature spontanée par mail",
    priorityLabel: "Moyenne",
    notes:
      "Candidature spontanée envoyée le 27/10/2026 à recrutement@pasquier.fr pour le site historique des Cerqueux.",
    link: "https://www.pasquier.fr/",
    contactEmail: "recrutement@pasquier.fr",
  },
  {
    company: "Tibco",
    city: "Nantes (Saint-Aignan-Grandlieu)",
    sector: "ESN / Services numériques & Infrastructures",
    role: "Alternance Technicien Support & Déploiement Informatique / Admin Sys",
    csvStatus: "Candidature envoyée",
    lastContactFr: "26/10/2026",
    channel: "Candidature spontanée par mail",
    priorityLabel: "Haute",
    notes:
      "Mails envoyés le 16/10 (contact@tibco.fr) et le 26/10/2026 (recrutement@tibco.fr).",
    link: "https://www.tibco.fr/recrutement/",
    contactEmail: "recrutement@tibco.fr",
    initialAppliedIso: "2026-10-16",
  },
  {
    company: "Sigma",
    city: "Nantes (La Chapelle-sur-Erdre)",
    sector: "ESN / Infogérance & Datacenter",
    role: "Alternance Technicien Systèmes, Réseaux et Exploitation Datacenter",
    csvStatus: "Candidature envoyée",
    lastContactFr: "26/10/2026",
    channel: "Candidature spontanée par mail",
    priorityLabel: "Haute",
    notes:
      "Candidature spontanée envoyée par mail à recrutement@sigma.fr le 26/10/2026.",
    link: "https://www.sigma.fr/",
    contactEmail: "recrutement@sigma.fr",
  },
  {
    company: "Dynamips",
    city: "Nantes / Saint-Herblain",
    sector: "Infogérance / Architecture IT & Cloud",
    role: "Alternance Administrateur Systèmes, Réseaux et Cloud / Technicien N2",
    csvStatus: "Candidature envoyée",
    lastContactFr: "26/10/2026",
    channel: "Candidature spontanée par mail",
    priorityLabel: "Haute",
    notes:
      "Candidature spontanée envoyée par mail à recrutement@dynamips.com le 26/10/2026.",
    link: "https://www.dynamips.com/",
    contactEmail: "recrutement@dynamips.com",
  },
  {
    company: "Cheops Technology",
    city: "Nantes (Saint-Herblain)",
    sector: "Cloud / Infrastructures IT & Cybersécurité",
    role: "Alternance Technicien / Administrateur Systèmes et Cloud",
    csvStatus: "Candidature envoyée",
    lastContactFr: "26/10/2026",
    channel: "Candidature spontanée par mail",
    priorityLabel: "Haute",
    notes:
      "Candidature spontanée envoyée par mail à rh@cheops.fr le 26/10/2026.",
    link: "https://www.cheops.fr/",
    contactEmail: "rh@cheops.fr",
  },
  {
    company: "CHU d'Angers",
    city: "Angers",
    sector: "Santé / Hôpital public (DSI)",
    role: "Alternant Technicien / Administrateur Systèmes & Réseaux Hospitaliers",
    csvStatus: "Candidature envoyée",
    lastContactFr: "26/10/2026",
    channel: "Mail + Plateforme MStaff",
    priorityLabel: "Haute",
    notes:
      "Mail envoyé le 26/10/2026 à recrutement@chu-angers.fr. Réponse RH reçue le jour même.",
    link: "https://chu-angers.mstaff.co/tab/presentation",
    contactEmail: "recrutement@chu-angers.fr",
  },
  {
    company: "APIXIT",
    city: "Nantes (Saint-Herblain)",
    sector: "Réseaux & Cybersécurité opérationnelle",
    role: "Alternant Administrateur Réseaux & Cybersécurité",
    csvStatus: "Candidature envoyée",
    lastContactFr: "26/10/2026",
    channel: "Candidature spontanée par mail",
    priorityLabel: "Haute",
    notes:
      "Candidature spontanée envoyée par mail à recrutement@apixit.fr le 26/10/2026.",
    link: "https://www.apixit.fr/",
    contactEmail: "recrutement@apixit.fr",
  },
  {
    company: "VFLIT",
    city: "Nantes / Région",
    sector: "Services IT & Infogérance",
    role: "Alternance Technicien Systèmes et Réseaux / Support IT N2",
    csvStatus: "Candidature envoyée",
    lastContactFr: "26/10/2026",
    channel: "Candidature spontanée par mail",
    priorityLabel: "Haute",
    notes:
      "Candidature envoyée le 26/10/2026 à recrutement@vflit.fr (accusé de réception automatique reçu).",
    link: "https://www.vflit.fr/",
    contactEmail: "recrutement@vflit.fr",
  },
  {
    company: "Atémis",
    city: "Nantes",
    sector: "Services IT / Infrastructures",
    role: "Alternance Administrateur Systèmes et Réseaux Junior",
    csvStatus: "Candidature envoyée",
    lastContactFr: "26/10/2026",
    channel: "Candidature spontanée par mail",
    priorityLabel: "Haute",
    notes:
      "Candidature spontanée envoyée par mail à contact@atemis.fr le 26/10/2026.",
    link: "https://www.atemis.fr/",
    contactEmail: "contact@atemis.fr",
  },
  {
    company: "Département de Loire-Atlantique",
    city: "Nantes",
    sector: "Collectivité territoriale / DSI",
    role: "Alternant Administrateur Systèmes, Réseaux et Support de Proximité",
    csvStatus: "Candidature envoyée",
    lastContactFr: "26/10/2026",
    channel: "Candidature spontanée par mail",
    priorityLabel: "Haute",
    notes:
      "Candidature spontanée envoyée par mail à recrutement@loire-atlantique.fr le 26/10/2026.",
    link: "https://www.loire-atlantique.fr/",
    contactEmail: "recrutement@loire-atlantique.fr",
  },
  {
    company: "Provectio",
    city: "Nantes / Angers",
    sector: "Infogérance / Cloud & Cybersécurité",
    role: "Alternance Technicien Systèmes & Support Cloud",
    csvStatus: "Candidature envoyée",
    lastContactFr: "26/10/2026",
    channel: "Candidature spontanée par mail",
    priorityLabel: "Haute",
    notes:
      "Candidature spontanée envoyée par mail à recrutement@provectio.fr le 26/10/2026.",
    link: "https://www.provectio.fr/",
    contactEmail: "recrutement@provectio.fr",
  },
  {
    company: "Constellation",
    city: "Nantes (Saint-Herblain)",
    sector: "Cloud hybride / Infrastructures & Cyber",
    role: "Alternance Administrateur Systèmes et Cloud Microsoft Azure / M365",
    csvStatus: "Candidature envoyée",
    lastContactFr: "26/10/2026",
    channel: "Candidature spontanée par mail",
    priorityLabel: "Haute",
    notes:
      "Candidature spontanée envoyée par mail à recrutement@constellation.fr le 26/10/2026.",
    link: "https://www.constellation.fr/",
    contactEmail: "recrutement@constellation.fr",
  },
  {
    company: "Réseau / Nantes Université & IUT",
    city: "Nantes",
    sector: "Enseignement supérieur / Réseau IT",
    role: "Alternance Systèmes, Réseaux & Support IT",
    csvStatus: "Candidature envoyée",
    lastContactFr: "20/10/2026",
    channel: "Réseau / Cooptation",
    priorityLabel: "Haute",
    notes:
      "CV transmis le 17/10/2026 à Margot Cathelineau. Diffusé le 19/10 à ses collègues IT de Nantes Université, de l'IUT et à 2 contacts du secteur IT.",
    link: "https://www.univ-nantes.fr/",
    contactName: "Margot Cathelineau",
    contactRole: "Relais Réseau IT (Nantes Université & IUT)",
    initialAppliedIso: "2026-10-17",
  },
  {
    company: "SCC",
    city: "Angers",
    sector: "ESN / Intégration et services IT",
    role: "Alternance Support & Infrastructure SI",
    csvStatus: "Candidature envoyée",
    lastContactFr: "16/10/2026",
    channel: "Candidature spontanée par mail",
    priorityLabel: "Moyenne",
    notes:
      "Candidature envoyée par mail à academy@fr.scc.com le 16/10/2026 (initialement repérée en août).",
    link: "https://france.scc.com/",
    contactEmail: "academy@fr.scc.com",
  },
  {
    company: "Groupe Touiller",
    city: "Angers / Pays de la Loire",
    sector: "Solutions IT / Cloud / Hébergement",
    role: "Alternance Cloud Azure/Microsoft 365 et support systèmes",
    csvStatus: "Candidature envoyée",
    lastContactFr: "15/10/2026",
    channel: "Candidature spontanée par mail",
    priorityLabel: "Moyenne",
    notes:
      "Candidature envoyée par mail à touiller@touiller.fr le 15/10/2026 (solutions Cloud Azure/M365 à Angers).",
    link: "https://www.touiller.fr/cloud-angers/",
    contactEmail: "touiller@touiller.fr",
  },

  // === RELANCÉ (8) ===
  {
    company: "CNP Assurances",
    city: "Angers",
    sector: "Assurance / DSI",
    role: "Parcours informatique : systèmes, cloud hybride, cybersécurité, DevSecOps",
    csvStatus: "Relancé",
    lastContactFr: "27/10/2026",
    channel: "Offre + Relance mail",
    priorityLabel: "Haute",
    notes:
      "Contacté le 24/08/2026. Mail de suivi et relance envoyé à recrutement@cnp.fr le 27/10/2026.",
    link: "https://fr.jooble.org/jdp/9177122794111850253",
    contactEmail: "recrutement@cnp.fr",
    initialAppliedIso: "2026-08-24",
    followUpDateIso: "2026-10-27",
  },
  {
    company: "ISCOD (Entreprise partenaire)",
    city: "Rezé",
    sector: "Solutions digitales / Formation",
    role: "Alternance Administrateur Système, Réseaux et Sécurité (F/H)",
    csvStatus: "Relancé",
    lastContactFr: "26/10/2026",
    channel: "Indeed + Relance mail",
    priorityLabel: "Haute",
    notes:
      "Candidature envoyée sur Indeed le 14/10/2026. Relance envoyée par mail à contact@iscod.fr le 26/10/2026.",
    link: "https://fr.indeed.com/",
    contactEmail: "contact@iscod.fr",
    initialAppliedIso: "2026-10-14",
    followUpDateIso: "2026-10-26",
  },
  {
    company: "ITLengia",
    city: "Angers",
    sector: "Infogérance / Services IT",
    role: "Alternance Administrateur Systèmes et Réseaux",
    csvStatus: "Relancé",
    lastContactFr: "26/10/2026",
    channel: "Dépôt physique (CV en main propre)",
    priorityLabel: "Haute",
    notes:
      "Remise du CV en main propre à Angers le 06/10/2026. Suivi et relance effectués le 26/10/2026.",
    link: "https://www.itlengia.com/",
    initialAppliedIso: "2026-10-06",
    followUpDateIso: "2026-10-26",
  },
  {
    company: "Next Decision",
    city: "Angers / Nantes",
    sector: "ESN / Data, Cloud & SI",
    role: "Alternance Systèmes, Réseaux et Cloud",
    csvStatus: "Relancé",
    lastContactFr: "26/10/2026",
    channel: "Candidature spontanée par mail",
    priorityLabel: "Haute",
    notes:
      "Candidature envoyée le 06/10/2026 suite au déménagement des locaux d'Angers. Mail de relance envoyé à contact@next-decision.fr le 26/10/2026.",
    link: "https://www.next-decision.fr/",
    contactEmail: "contact@next-decision.fr",
    initialAppliedIso: "2026-10-06",
    followUpDateIso: "2026-10-26",
  },
  {
    company: "SERMA Safety and Security",
    city: "Angers",
    sector: "Cybersécurité / Conseil & Audit",
    role: "Alternance Systèmes, Réseaux et Cybersécurité",
    csvStatus: "Relancé",
    lastContactFr: "26/10/2026",
    channel: "Dépôt physique + Relance mail",
    priorityLabel: "Haute",
    notes:
      "Remise du CV en main propre à Angers le 06/10/2026. Mail de relance envoyé à contact@serma.com le 26/10/2026.",
    link: "https://www.serma-safety-security.com/",
    contactEmail: "contact@serma.com",
    initialAppliedIso: "2026-10-06",
    followUpDateIso: "2026-10-26",
  },
  {
    company: "Lengow",
    city: "Nantes",
    sector: "Tech / E-commerce",
    role: "Technicien Systèmes et Réseaux - Alternance",
    csvStatus: "Relancé",
    lastContactFr: "26/10/2026",
    channel: "LinkedIn + Relance mail",
    priorityLabel: "Haute",
    notes:
      "Candidature LinkedIn le 23/09/2026 (rythme 3 sem / 1 sem). Mail de relance envoyé à rh@lengow.com le 26/10/2026.",
    link: "https://www.linkedin.com/",
    contactEmail: "rh@lengow.com",
    rhythm: "3 sem. entreprise / 1 sem. école",
    initialAppliedIso: "2026-09-23",
    followUpDateIso: "2026-10-26",
  },
  {
    company: "LACROIX",
    city: "Saint-Herblain",
    sector: "Industrie / Cybersécurité",
    role: "Alternance - Cybersécurité",
    csvStatus: "Relancé",
    lastContactFr: "26/10/2026",
    channel: "LinkedIn + Relance",
    priorityLabel: "Haute",
    notes:
      "Candidature LinkedIn le 18/09/2026. Relance effectuée le 26/10/2026.",
    link: "https://www.linkedin.com/",
    contactEmail: "recrutement@lacroix-group.com",
    initialAppliedIso: "2026-09-18",
    followUpDateIso: "2026-10-26",
  },
  {
    company: "Lycée de Rezé",
    city: "Rezé",
    sector: "Éducation / Administration publique",
    role: "Technicien Systèmes et Réseaux",
    csvStatus: "Relancé",
    lastContactFr: "12/07/2026",
    channel: "Contact direct (Stage)",
    priorityLabel: "Moyenne",
    notes: "Contact : Jessy Pinel. Relance faite (ancien stage).",
    link: "",
    contactName: "Jessy Pinel",
    contactRole: "Tuteur / Contact IT (Ancien stage)",
    followUpDateIso: "2026-07-12",
  },

  // === CONTACTÉ (20) ===
  {
    company: "AP3R Consulting",
    city: "Angers",
    sector: "Conseil en cybersécurité",
    role: "Cybersécurité, audit et protection des SI",
    csvStatus: "Contacté",
    lastContactFr: "24/08/2026",
    channel: "Candidature spontanée",
    priorityLabel: "Haute",
    notes:
      "Cabinet de cybersécurité opérant à Angers et dans le Grand Ouest : audits, prévention des cyberattaques et sensibilisation.",
    link: "https://www.ap3rconsulting.fr/entreprise-de-cybersecurite/",
  },
  {
    company: "Experis France",
    city: "Angers",
    sector: "ESN / Infogérance",
    role: "Administrateur systèmes ou réseaux junior",
    csvStatus: "Contacté",
    lastContactFr: "27/10/2026",
    channel: "Candidature spontanée",
    priorityLabel: "Haute",
    notes: "Repéré le 24/08/2026. Suivi de candidature effectué le 27/10/2026.",
    link: "https://www.angers-emplois.com/emploi/domaine_informatique.html",
    contactEmail: "recrutement@experisfrance.fr",
    initialAppliedIso: "2026-08-24",
  },
  {
    company: "Infranat",
    city: "Angers / périphérie",
    sector: "Infogérance / Cloud / Cybersécurité",
    role: "Support N2/N3, systèmes, cloud et sécurité",
    csvStatus: "Contacté",
    lastContactFr: "24/08/2026",
    channel: "Candidature spontanée + mail",
    priorityLabel: "Haute",
    notes:
      "Infogérance à Angers : hébergement cloud, sauvegardes, cybersécurité, support, gestion de parc et supervision 24/7.",
    link: "https://infranat.fr/infogerance/angers",
  },
  {
    company: "Odyssix",
    city: "Angers",
    sector: "Cloud privé / Hébergement / Cybersécurité",
    role: "Administration systèmes, cloud et sécurité",
    csvStatus: "Contacté",
    lastContactFr: "24/08/2026",
    channel: "Candidature spontanée par mail",
    priorityLabel: "Haute",
    notes:
      "Acteur local accompagnant les entreprises d'Angers en cloud privé, migration et hébergement en datacenter français, pare-feux.",
    link: "https://odyssix.fr/cloud-entreprise-angers/",
  },
  {
    company: "Proginov",
    city: "Nantes (La Chevrolière)",
    sector: "Éditeur ERP / Hébergeur Cloud",
    role: "Systèmes, Réseaux & Cloud",
    csvStatus: "Contacté",
    lastContactFr: "18/08/2026",
    channel: "Candidature spontanée",
    priorityLabel: "Moyenne",
    notes: "Contacté le 18/08/2026.",
    link: "https://www.proginov.com/",
  },
  {
    company: "Arinfo",
    city: "Nantes / Région",
    sector: "Formation / Services IT",
    role: "Technicien / Administrateur Systèmes et Réseaux",
    csvStatus: "Contacté",
    lastContactFr: "20/07/2026",
    channel: "Candidature",
    priorityLabel: "Moyenne",
    notes: "Candidature en cours.",
    link: "",
  },
  {
    company: "Angers EFS",
    city: "Angers",
    sector: "Santé / Établissement Français du Sang",
    role: "Systèmes et Réseaux",
    csvStatus: "Contacté",
    lastContactFr: "17/07/2026",
    channel: "Candidature",
    priorityLabel: "Haute",
    notes: "Candidature en cours.",
    link: "",
  },
  {
    company: "Audencia",
    city: "Nantes",
    sector: "Enseignement supérieur / DSI",
    role: "Support IT & Systèmes",
    csvStatus: "Contacté",
    lastContactFr: "14/06/2026",
    channel: "Candidature",
    priorityLabel: "Moyenne",
    notes: "Contacté le 14/06/2026.",
    link: "",
  },
  {
    company: "Helpline",
    city: "Angers",
    sector: "ESN / Support & Infogérance",
    role: "Technicien Support / Systèmes",
    csvStatus: "Contacté",
    lastContactFr: "14/06/2026",
    channel: "Offre",
    priorityLabel: "Moyenne",
    notes: "Contacté sur deux offres.",
    link: "",
  },
  {
    company: "Epsight",
    city: "Nantes",
    sector: "ESN / Conseil IT",
    role: "Administrateur Systèmes et Réseaux",
    csvStatus: "Contacté",
    lastContactFr: "18/05/2026",
    channel: "Offre",
    priorityLabel: "Haute",
    notes:
      "Alternant Administrateur Systèmes et Réseaux (HelloWork) - 18/05. Télétravail partiel.",
    link: "",
  },
  {
    company: "Lucca",
    city: "Nantes",
    sector: "Éditeur SaaS RH",
    role: "IT Support",
    csvStatus: "Contacté",
    lastContactFr: "14/05/2026",
    channel: "Offre",
    priorityLabel: "Haute",
    notes: "Poste IT Support. Accusé reçu le 14/05.",
    link: "",
  },
  {
    company: "Nickel",
    city: "Nantes",
    sector: "FinTech / Banque",
    role: "Technicien systèmes réseaux",
    csvStatus: "Contacté",
    lastContactFr: "06/05/2026",
    channel: "Candidature spontanée",
    priorityLabel: "Haute",
    notes: "Offre technicien systèmes réseaux du 06/05.",
    link: "",
  },
  {
    company: "Geofit",
    city: "Nantes",
    sector: "Géomatique / SI",
    role: "Technicien Systèmes et Réseaux",
    csvStatus: "Contacté",
    lastContactFr: "06/05/2026",
    channel: "Offre",
    priorityLabel: "Moyenne",
    notes: "Alerte HelloWork du 06/05.",
    link: "",
  },
  {
    company: "SYD Digital Care",
    city: "Nantes",
    sector: "ESN / Conseil IT",
    role: "Technicien Support de Proximité",
    csvStatus: "Contacté",
    lastContactFr: "01/05/2026",
    channel: "Offre",
    priorityLabel: "Haute",
    notes: "Technicien Support de Proximité (HelloWork).",
    link: "",
  },
  {
    company: "DEF Ouest",
    city: "Orvault",
    sector: "Sécurité incendie / Systèmes",
    role: "Technicien Support",
    csvStatus: "Contacté",
    lastContactFr: "27/04/2026",
    channel: "Offre",
    priorityLabel: "Moyenne",
    notes: "Technicien Support (HelloWork) - 27/04.",
    link: "",
  },
  {
    company: "EPSI Nantes",
    city: "Nantes",
    sector: "Enseignement supérieur",
    role: "Technicien Support",
    csvStatus: "Contacté",
    lastContactFr: "27/04/2026",
    channel: "Offre",
    priorityLabel: "Moyenne",
    notes: "Technicien Support (HelloWork) - 27/04.",
    link: "",
  },
  {
    company: "DORANCO",
    city: "Nantes",
    sector: "Formation / IT",
    role: "Administrateur Systèmes et Réseaux",
    csvStatus: "Contacté",
    lastContactFr: "25/04/2026",
    channel: "Indeed",
    priorityLabel: "Moyenne",
    notes:
      "Active Directory, Windows Server, Azure, PowerShell, migration serveur.",
    link: "",
  },
  {
    company: "Le Voyage à Nantes",
    city: "Nantes",
    sector: "Culture / Tourisme (DSI)",
    role: "Admin Systèmes Réseaux",
    csvStatus: "Contacté",
    lastContactFr: "21/04/2026",
    channel: "Offre",
    priorityLabel: "Haute",
    notes: "Admin Systèmes Réseaux. Postulé le 21/04.",
    link: "",
  },
  {
    company: "Wavestone",
    city: "Nantes",
    sector: "Cabinet de conseil / Cybersécurité",
    role: "Consultant cyber",
    csvStatus: "Contacté",
    lastContactFr: "10/04/2026",
    channel: "Offre",
    priorityLabel: "Moyenne",
    notes: "Contacté le 10/04/2026.",
    link: "",
  },
  {
    company: "Tenexa Group",
    city: "Angers",
    sector: "Intégrateur IT / Cloud & Réseaux",
    role: "Systèmes et Réseaux",
    csvStatus: "Contacté",
    lastContactFr: "01/04/2026",
    channel: "Candidature",
    priorityLabel: "Moyenne",
    notes: "Contacté le 01/04/2026.",
    link: "",
  },

  // === À CONTACTER / À POSTULER (26) ===
  {
    company: "Scania Production Angers",
    city: "Angers",
    sector: "Industrie automobile / Informatique industrielle",
    role: "Alternance support / réseaux industriels",
    csvStatus: "À contacter",
    lastContactFr: "27/10/2026",
    channel: "HelloWork",
    priorityLabel: "Haute",
    notes:
      "Offre HelloWork repérée à Angers pour de l'alternance support et réseaux industriels.",
    link: "https://www.hellowork.com/fr-fr/emplois/78160250.html",
  },
  {
    company: "Inetum",
    city: "Saint-Herblain / Nantes",
    sector: "ESN / Services numériques",
    role: "Alternance Administrateur Systèmes, Réseaux & Cloud",
    csvStatus: "À contacter",
    lastContactFr: "29/10/2026",
    channel: "Indeed",
    priorityLabel: "Haute",
    notes: "Nouvelles alertes Indeed les 28 et 29/10 pour Nantes / Saint-Herblain.",
    link: "https://www.inetum.com/",
  },
  {
    company: "Niji",
    city: "Nantes",
    sector: "ESN / Conseil, Design & Technologies",
    role: "Alternance Systèmes, Réseaux & Cybersécurité",
    csvStatus: "À contacter",
    lastContactFr: "27/10/2026",
    channel: "LinkedIn / Site entreprise",
    priorityLabel: "Haute",
    notes: "Cible ESN Nantes en administration systèmes, réseaux et sécurité.",
    link: "https://www.niji.fr/",
  },
  {
    company: "Nantes Université (DSIN)",
    city: "Nantes",
    sector: "Enseignement supérieur / DSI",
    role: "Apprentissage Administration Systèmes, Réseaux & Support DSIN",
    csvStatus: "À contacter",
    lastContactFr: "27/10/2026",
    channel: "Réseau / Cooptation",
    priorityLabel: "Haute",
    notes: "CV transmis en interne via Margot Cathelineau auprès de la DSIN.",
    link: "https://www.univ-nantes.fr/",
    contactName: "Margot Cathelineau",
    contactRole: "Relais interne Nantes Université",
  },
  {
    company: "Harmonie Mutuelle",
    city: "Nantes",
    sector: "Mutuelle / Assurance (DSI)",
    role: "Alternance Technicien Support & Systèmes",
    csvStatus: "À contacter",
    lastContactFr: "27/10/2026",
    channel: "Site entreprise",
    priorityLabel: "Moyenne",
    notes: "Piste DSI Groupe VYV / Harmonie Mutuelle à Nantes.",
    link: "https://www.harmonie-mutuelle.fr/",
  },
  {
    company: "Econocom",
    city: "Saint-Herblain",
    sector: "ESN / Infogérance & Services IT",
    role: "Alternance Technicien Support & Systèmes",
    csvStatus: "À contacter",
    lastContactFr: "27/10/2026",
    channel: "Site entreprise",
    priorityLabel: "Haute",
    notes: "Agence de Saint-Herblain — infogérance et support systèmes.",
    link: "https://www.econocom.com/",
  },
  {
    company: "CPAM de Maine-et-Loire (Angers)",
    city: "Angers",
    sector: "Organisme public / Assurance Maladie",
    role: "Alternance Exploitation Systèmes & Support Informatique",
    csvStatus: "À contacter",
    lastContactFr: "27/10/2026",
    channel: "Plateforme publique",
    priorityLabel: "Moyenne",
    notes: "Exploitation systèmes et support informatique à Angers.",
    link: "https://www.lasecurecrute.fr/",
  },
  {
    company: "DCS Easyware",
    city: "Angers",
    sector: "ESN / Services numériques",
    role: "Alternance Technicien Support & Systèmes",
    csvStatus: "À contacter",
    lastContactFr: "27/10/2026",
    channel: "LinkedIn / Site entreprise",
    priorityLabel: "Moyenne",
    notes: "ESN spécialisée en infogérance et support systèmes à Angers.",
    link: "https://www.angers-emplois.com/emploi/domaine_informatique.html",
  },
  {
    company: "Octave",
    city: "Angers",
    sector: "Éditeur Web / E-commerce & SI",
    role: "Alternance Technicien Support Applicatif & Systèmes",
    csvStatus: "À contacter",
    lastContactFr: "29/10/2026",
    channel: "Site entreprise",
    priorityLabel: "Moyenne",
    notes: "Éditeur de solutions ERP / E-commerce basé à Angers.",
    link: "https://www.octave.biz/",
  },
  {
    company: "Claranet",
    city: "Saint-Herblain",
    sector: "Hébergeur Cloud / Infogérance & Cyber",
    role: "Alternance Technicien Systèmes et Réseaux / Support Cloud",
    csvStatus: "À contacter",
    lastContactFr: "26/10/2026",
    channel: "Site entreprise",
    priorityLabel: "Haute",
    notes: "Acteur majeur Cloud, DevOps et Cybersécurité à Saint-Herblain.",
    link: "https://www.claranet.fr/",
  },
  {
    company: "Koesio",
    city: "Nantes / Angers",
    sector: "Services numériques / Réseaux, Cloud & Télécom",
    role: "Alternance Technicien Systèmes et Réseaux",
    csvStatus: "À contacter",
    lastContactFr: "26/10/2026",
    channel: "Site entreprise",
    priorityLabel: "Haute",
    notes: "Services numériques PME/ETI sur Nantes et Angers.",
    link: "https://koesio.com/",
  },
  {
    company: "CHU de Nantes",
    city: "Nantes",
    sector: "Santé / Hôpital public (DSI)",
    role: "Alternant Administrateur Systèmes, Réseaux & Support SI",
    csvStatus: "À contacter",
    lastContactFr: "26/10/2026",
    channel: "Site entreprise",
    priorityLabel: "Haute",
    notes: "Direction du Système d'Information du CHU de Nantes.",
    link: "https://www.chu-nantes.fr/",
  },
  {
    company: "Groupe SII",
    city: "Angers / Nantes",
    sector: "ESN / Services numériques",
    role: "Systèmes, réseaux, cloud ou cybersécurité",
    csvStatus: "À contacter",
    lastContactFr: "26/10/2026",
    channel: "Site entreprise",
    priorityLabel: "Moyenne",
    notes: "Antennes SII Nantes et Angers.",
    link: "https://sii-group.com/",
  },
  {
    company: "Axians",
    city: "Saint-Herblain",
    sector: "Infrastructures IT, Réseaux & Cybersécurité (VINCI Energies)",
    role: "Alternance Technicien / Administrateur Réseaux & Sécurité",
    csvStatus: "À contacter",
    lastContactFr: "27/10/2026",
    channel: "LinkedIn / Site entreprise",
    priorityLabel: "Haute",
    notes: "Marque IT & Télécom de VINCI Energies à Saint-Herblain.",
    link: "https://www.axians.fr/",
  },
  {
    company: "Département de Maine-et-Loire",
    city: "Angers",
    sector: "Collectivité territoriale / DSI",
    role: "Alternant Technicien Support et Déploiement Informatique / Systèmes",
    csvStatus: "À contacter",
    lastContactFr: "26/10/2026",
    channel: "Plateforme publique",
    priorityLabel: "Moyenne",
    notes: "DSI du Conseil Départemental de Maine-et-Loire à Angers.",
    link: "https://www.maine-et-loire.fr/",
  },
  {
    company: "Hardis Group",
    city: "Orvault",
    sector: "ESN / Cloud, Logistique & SI",
    role: "Alternance Technicien / Administrateur Support Cloud & Systèmes",
    csvStatus: "À contacter",
    lastContactFr: "26/10/2026",
    channel: "Site entreprise",
    priorityLabel: "Haute",
    notes: "Agence nantaise (Orvault) — Cloud et infrastructures.",
    link: "https://www.hardis-group.com/",
  },
  {
    company: "SPIE ICS",
    city: "Saint-Herblain / Nantes",
    sector: "Services numériques / Infrastructures & Sécurité",
    role: "Alternant Administrateur Systèmes, Réseaux et Sécurité (SRS)",
    csvStatus: "À contacter",
    lastContactFr: "26/10/2026",
    channel: "Site entreprise",
    priorityLabel: "Haute",
    notes: "Filiale numérique de SPIE à Saint-Herblain.",
    link: "https://www.spie.com/",
  },
  {
    company: "Blue (BT Blue)",
    city: "Nantes / Angers",
    sector: "Opérateur Cloud, Réseaux & Datacenter",
    role: "Alternance Technicien Support Cloud & Exploitation Datacenter",
    csvStatus: "À contacter",
    lastContactFr: "26/10/2026",
    channel: "LinkedIn / Site entreprise",
    priorityLabel: "Haute",
    notes: "Opérateur Cloud souverain et Datacenters dans l'Ouest.",
    link: "https://www.bt-blue.com/",
  },
  {
    company: "Soclova",
    city: "Angers",
    sector: "Habitat social / DSI interne",
    role: "Technicien systèmes réseaux en alternance",
    csvStatus: "À contacter",
    lastContactFr: "16/10/2026",
    channel: "Site entreprise",
    priorityLabel: "Haute",
    notes: "Offre d'alternance Technicien Systèmes & Réseaux à Angers.",
    link: "https://www.soclova.fr/soclova-angers-recrutement/technicienne-systmes-rseaux-en-alternance-angers-fh/",
  },
  {
    company: "Valsoft Corporation / E-Finances",
    city: "Nantes",
    sector: "Éditeur de logiciels B2B (Finance)",
    role: "Administrateur Systèmes, Réseaux & Cloud (F/H)",
    csvStatus: "À contacter",
    lastContactFr: "27/10/2026",
    channel: "Indeed",
    priorityLabel: "Moyenne",
    notes: "Offre repérée via alerte Indeed du 27/10/2026 à Nantes.",
    link: "https://fr.indeed.com/",
  },
  {
    company: "IRT Jules Verne",
    city: "Nantes (Bouguenais)",
    sector: "Recherche industrielle / Manufacturing",
    role: "Administrateur Systèmes et Réseaux Linux (H/F)",
    csvStatus: "À contacter",
    lastContactFr: "20/10/2026",
    channel: "Indeed",
    priorityLabel: "Moyenne",
    notes: "Offre repérée via alerte Indeed du 20/10/2026 à Nantes (environnement Linux).",
    link: "https://fr.indeed.com/",
  },
  {
    company: "Thales – site de Cholet",
    city: "Cholet",
    sector: "Défense, cybersécurité et systèmes",
    role: "Alternance cybersécurité / infrastructure Linux sécurisée",
    csvStatus: "À contacter",
    lastContactFr: "24/08/2026",
    channel: "Site entreprise",
    priorityLabel: "Haute",
    notes:
      "Offres repérées à Cholet : IVVQ, scripting, administration Linux/Windows, systèmes de communication et environnement sécurisé.",
    link: "https://emploi.cholet.fr/offre/i_ca88800f3bcc0988f9ac90575f2c0b54",
  },
  {
    company: "Ville d’Angers / Angers Loire Métropole – DSIN",
    city: "Angers",
    sector: "Collectivité / DSI interne",
    role: "Support, systèmes, réseaux, sécurité et projets numériques",
    csvStatus: "À contacter",
    lastContactFr: "24/08/2026",
    channel: "Candidature spontanée",
    priorityLabel: "Haute",
    notes:
      "La DSIN mutualisée Ville/Agglomération est une cible pertinente pour une alternance SI (support, données, RGPD et sécurité).",
    link: "https://recrutement.angers.fr/emplois/postes-permanents-fr/620-responsable-du-service-ressources-numeriques-et-informatique-fr/",
  },
  {
    company: "CCAS d’Angers",
    city: "Angers",
    sector: "Action sociale / DSI interne",
    role: "Support informatique, gestion des accès, RGPD et projets numériques",
    csvStatus: "À contacter",
    lastContactFr: "24/08/2026",
    channel: "Candidature spontanée",
    priorityLabel: "Moyenne",
    notes:
      "SI métier en lien avec la DSIN et enjeux de support, qualité des données et RGPD.",
    link: "https://recrutement.angers.fr/emplois/postes-permanents-fr/620-responsable-du-service-ressources-numeriques-et-informatique-fr/",
  },
  {
    company: "Manitou Group",
    city: "Ancenis-Saint-Géréon",
    sector: "Industrie / DSI et outils digitaux",
    role: "Alternance informatique / systèmes ou projets IT",
    csvStatus: "À contacter",
    lastContactFr: "24/08/2026",
    channel: "Site entreprise",
    priorityLabel: "Moyenne",
    notes:
      "Piste périphérie : offres d'alternance IT repérées et présence d'un pôle Digital/IT ; navette depuis Ancenis.",
    link: "https://careers.manitou-group.com/fr/offres/alternance-ingenieur-software-fullstack-industrial-developer-f-h/",
  },
  {
    company: "Socomec",
    city: "France",
    sector: "Industrie électrique / IoT",
    role: "Technicien Support Produits Connectés",
    csvStatus: "À contacter",
    lastContactFr: "13/08/2026",
    channel: "Site entreprise",
    priorityLabel: "Moyenne",
    notes: "Technicien Support Produits Connectés.",
    link: "",
  },

  // === REFUS (9) ===
  {
    company: "Région Pays de la Loire",
    city: "Nantes",
    sector: "Collectivité territoriale / DSI Régionale",
    role: "Alternance Systèmes, Réseaux & Sécurité (DSI)",
    csvStatus: "Refus",
    lastContactFr: "29/10/2026",
    channel: "Candidature spontanée par mail",
    priorityLabel: "Haute",
    notes:
      "Candidature envoyée le 27/10/2026 (accusé reçu). Réponse négative de Jessica Guilloux le 29/10/2026.",
    link: "https://www.paysdelaloire.fr/",
    contactName: "Jessica Guilloux",
    contactRole: "Chargée de recrutement RH",
    initialAppliedIso: "2026-10-27",
  },
  {
    company: "Digitemis",
    city: "Angers",
    sector: "Cybersécurité / Conformité & Audit",
    role: "Alternance Systèmes, Réseaux et Cybersécurité",
    csvStatus: "Refus",
    lastContactFr: "28/10/2026",
    channel: "Dépôt physique + Relance mail",
    priorityLabel: "Haute",
    notes:
      "Dépôt physique à Angers le 06/10/2026 + relance mail le 26/10. Réponse négative de Maude Jeanneau le 28/10/2026 (pas de poste ouvert actuellement, CV conservé 2 ans).",
    link: "https://www.digitemis.com/",
    contactName: "Maude Jeanneau",
    contactRole: "Responsable RH / Recrutement",
    initialAppliedIso: "2026-10-06",
    followUpDateIso: "2026-10-26",
  },
  {
    company: "CHU de Rennes",
    city: "Rennes",
    sector: "Santé / Hôpital public (DSN)",
    role: "Apprentissage Technicien Systèmes, Réseaux & Support",
    csvStatus: "Refus",
    lastContactFr: "28/10/2026",
    channel: "Candidature spontanée par mail",
    priorityLabel: "Haute",
    notes:
      "Candidature envoyée le 27/10/2026, transférée à la Direction des Services Numériques le 28/10 matin, puis refus reçu de Stéphanie Renault le 28/10/2026.",
    link: "https://www.chu-rennes.fr/",
    contactName: "Stéphanie Renault",
    contactRole: "Direction des Services Numériques (DSN)",
    initialAppliedIso: "2026-10-27",
  },
  {
    company: "Framatome – site de Montreuil-Juigné",
    city: "Montreuil-Juigné",
    sector: "Industrie nucléaire / Cybersécurité industrielle",
    role: "Alternant cybersécurité systèmes et réseaux",
    csvStatus: "Refus",
    lastContactFr: "24/08/2026",
    channel: "Indeed",
    priorityLabel: "Haute",
    notes:
      "Offre rattachée au Responsable SSI (site à 15 min d'Angers). Retour : ils ont déjà recruté quelqu'un.",
    link: "https://fr.indeed.com/viewjob?jk=39f39ff8e209885b",
  },
  {
    company: "Angers Loire Développement (Aldev)",
    city: "Angers",
    sector: "Agence de développement économique / SI",
    role: "Alternance gouvernance SI, Microsoft 365 / Intune / Power BI",
    csvStatus: "Refus",
    lastContactFr: "28/05/2026",
    channel: "Site entreprise",
    priorityLabel: "Haute",
    notes: "Refus reçu suite à la candidature.",
    link: "https://angers-emploi.fr/offre/r_69e7962077f5585c0c555c8e",
  },
  {
    company: "Adapeila",
    city: "Nantes",
    sector: "Secteur médico-social / Associatif",
    role: "Support & Systèmes",
    csvStatus: "Refus",
    lastContactFr: "28/05/2026",
    channel: "Candidature",
    priorityLabel: "Moyenne",
    notes: "Pas de besoin actuel.",
    link: "",
  },
  {
    company: "U Emploi / U Tech",
    city: "Carquefou",
    sector: "Grande distribution / DSI (U Enseigne)",
    role: "Admin infrastructure",
    csvStatus: "Refus",
    lastContactFr: "28/04/2026",
    channel: "Site entreprise",
    priorityLabel: "Haute",
    notes: "Réponse négative reçue le 28/04.",
    link: "",
  },
  {
    company: "AIS",
    city: "Nantes / Région",
    sector: "ESN / Services IT",
    role: "Systèmes et Réseaux",
    csvStatus: "Refus",
    lastContactFr: "19/04/2026",
    channel: "Candidature",
    priorityLabel: "Moyenne",
    notes: "Candidature refusée.",
    link: "",
  },
  {
    company: "GDCom Group",
    city: "Nozay",
    sector: "Télécom / Réseaux & Infogérance",
    role: "Systèmes, Réseaux & Cybersécurité",
    csvStatus: "Refus",
    lastContactFr: "07/04/2026",
    channel: "Contact direct (Stage)",
    priorityLabel: "Moyenne",
    notes: "Contact : Erwann Hermouet. Baisse effectifs.",
    link: "",
    contactName: "Erwann Hermouet",
    contactRole: "Tuteur / Contact IT (Ancien stage)",
  },
];

function parseFrDateToIso(frDate: string): string {
  const parts = frDate.split("/");
  if (parts.length !== 3) return "2026-10-26";
  const [day, month, year] = parts;
  return `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
}

function mapSource(channel: string): ApplicationSource {
  const lower = channel.toLowerCase();
  if (lower.includes("hellowork")) return "HelloWork";
  if (lower.includes("indeed")) return "Indeed";
  if (lower.includes("linkedin")) return "LinkedIn";
  if (lower.includes("mstaff") || lower.includes("publique"))
    return "Plateforme MStaff / Publique";
  if (lower.includes("dépôt physique") || lower.includes("main propre"))
    return "Dépôt physique (CV en main propre)";
  if (
    lower.includes("réseau") ||
    lower.includes("cooptation") ||
    lower.includes("stage")
  )
    return "Réseau / Cooptation";
  if (lower.includes("portail") || lower.includes("site"))
    return "Site entreprise / Portail Carrière";
  if (lower.includes("mail") || lower.includes("spontanée"))
    return "Candidature spontanée (Mail)";
  return "Autre";
}

function mapStatus(csvStatus: RawCsvEntry["csvStatus"]): ApplicationStatus {
  switch (csvStatus) {
    case "À contacter":
      return "A_POSTULER";
    case "Candidature envoyée":
    case "Contacté":
      return "ENVOYEE";
    case "Relancé":
      return "RELANCEE";
    case "Refus":
      return "REFUSEE";
  }
}

function ensureWeekdayIso(iso: string): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return iso;
  const d = new Date(`${iso}T12:00:00Z`);
  const day = d.getUTCDay();
  if (day === 6) d.setUTCDate(d.getUTCDate() - 1); // Samedi -> Vendredi
  else if (day === 0) d.setUTCDate(d.getUTCDate() - 2); // Dimanche -> Vendredi
  return d.toISOString().slice(0, 10);
}

const applyDec8 = (entry: RawUpdateEntry): RawUpdateEntry => {
  const patch8 = DEC8_EXISTING_PATCHES[entry.company];
  if (!patch8) return entry;
  const prevApplied = entry.initialAppliedIso || parseFrDateToIso(entry.lastContactFr);
  return {
    ...entry,
    ...patch8,
    initialAppliedIso: patch8.initialAppliedIso || prevApplied,
  };
};

const applyDec7 = (entry: RawUpdateEntry): RawUpdateEntry => {
  const patch7 = DEC7_EXISTING_PATCHES[entry.company];
  return applyDec8(patch7 ? { ...entry, ...patch7 } : entry);
};

const applyLatest = (entry: RawUpdateEntry): RawUpdateEntry => {
  const patch1 = DEC1_EXISTING_PATCHES[entry.company];
  const afterDec1 = patch1 ? { ...entry, ...patch1 } : entry;
  const patch3 = DEC3_EXISTING_PATCHES[afterDec1.company];
  const afterDec3 = patch3 ? { ...afterDec1, ...patch3 } : afterDec1;
  return applyDec7(afterDec3);
};

const MERGED_ENTRIES: RawUpdateEntry[] = [
  ...DEC8_NEW_APPLICATIONS,
  ...DEC7_NEW_APPLICATIONS.map(applyDec8),
  ...DEC3_NEW_APPLICATIONS.map(applyDec7),
  ...DEC1_NEW_APPLICATIONS.map((entry) => {
    const patch3 = DEC3_EXISTING_PATCHES[entry.company];
    return applyDec7(patch3 ? { ...entry, ...patch3 } : entry);
  }),
  ...NOV30_NEW_APPLICATIONS.map(applyLatest),
  ...NOVEMBER_NEW_APPLICATIONS.map((entry) => {
    const patch30 = NOV30_EXISTING_PATCHES[entry.company];
    return applyLatest(patch30 ? { ...entry, ...patch30 } : entry);
  }),
  ...RAW_ENTRIES.map((entry) => {
    const patch = NOVEMBER_EXISTING_PATCHES[entry.company];
    const patched = patch ? { ...entry, ...patch } : entry;
    const patch30 = NOV30_EXISTING_PATCHES[entry.company];
    return applyLatest(patch30 ? { ...patched, ...patch30 } : patched);
  }),
];

export const INITIAL_APPLICATIONS: AlternanceApplication[] = MERGED_ENTRIES.map(
  (entry, index) => {
    const rawLastIso = parseFrDateToIso(entry.lastContactFr);
    const rawAppliedIso = entry.initialAppliedIso || rawLastIso;
    const override = DEC8_DATE_OVERRIDES[entry.company];
    const appliedIso = ensureWeekdayIso(override ? override.appliedDate : rawAppliedIso);
    const lastIso = ensureWeekdayIso(override ? override.updatedAt : rawLastIso);
    const followUpIso = (override?.followUpDate ?? entry.followUpDateIso)
      ? ensureWeekdayIso((override?.followUpDate ?? entry.followUpDateIso) as string)
      : undefined;
    const status = mapStatus(entry.csvStatus);
    const priority: PriorityLevel = entry.priorityLabel === "Haute" ? 3 : 2;
    const id = `app-${index + 1}`;

    let notesText = entry.notes;
    if (override && rawAppliedIso === "2026-12-07" && appliedIso !== "2026-12-07") {
      const frNew = appliedIso.split("-").reverse().join("/");
      notesText = notesText
        .replace("envoyée avec CV le 07/12/2026", `envoyée avec CV le ${frNew}`)
        .replace("envoyée le 07/12/2026", `envoyée le ${frNew}`);
    }

    const timeline: TimelineEvent[] = [
      {
        id: `${id}-ev-1`,
        date: appliedIso,
        type: status === "A_POSTULER" ? "creation" : "envoi",
        title:
          status === "A_POSTULER"
            ? "Piste identifiée / À postuler"
            : `Candidature transmise (${entry.channel})`,
        content: notesText,
      },
    ];

    if (followUpIso) {
      timeline.push({
        id: `${id}-ev-2`,
        date: followUpIso,
        type: "relance",
        title: "Relance effectuée",
        content: `Relance envoyée le ${followUpIso.split("-").reverse().join("/")}.`,
      });
    }

    if (status === "REFUSEE") {
      timeline.push({
        id: `${id}-ev-3`,
        date: lastIso,
        type: "retour",
        title: "Retour négatif reçu",
        content: notesText,
      });
    }

    return {
      id,
      company: entry.company,
      sector: entry.sector,
      role: entry.role,
      city: entry.city,
      status,
      priority,
      source: mapSource(entry.channel),
      channelDetail: entry.channel,
      jobUrl: entry.link || undefined,
      contractType: "Apprentissage" as const,
      rhythm: entry.rhythm || "3 sem. entreprise / 1 sem. école",
      appliedDate: appliedIso,
      followUpDate: followUpIso,
      contact: {
        name: entry.contactName,
        role: entry.contactRole,
        email: entry.contactEmail,
        phone: entry.contactPhone,
      },
      documents: {
        cvVersion: "CV_Adrien_BECHU_SUP_DE_VINCI.pdf",
        coverLetter: true,
      },
      notes: notesText,
      timeline,
      createdAt: appliedIso,
      updatedAt: lastIso,
    };
  }
).sort((a, b) => b.appliedDate.localeCompare(a.appliedDate));

export const INITIAL_NETWORK_CONTACTS: NetworkContact[] = [
  {
    id: "net-1",
    name: "Jordan Trochu",
    role: "Spécialiste Cybersécurité / SI",
    company: "P.A. Cotte",
    city: "Nantes / Région",
    category: "Réseau & Cooptation",
    email: "jordan.trochu@pa.cotte.com",
    notes:
      "Contact direct réseau Cybersécurité. CV envoyé le 01/11/2026 (objet : Alternance cyber / Havana).",
    lastContactDate: "2026-11-01",
    applicationId: "app-2",
  },
  {
    id: "net-2",
    name: "Margot Cathelineau",
    role: "Relais Réseau IT — Enseignement supérieur",
    company: "Nantes Université & IUT",
    city: "Nantes",
    category: "Réseau & Cooptation",
    notes:
      "CV transmis le 17/10/2026 et diffusé le 19/10 à ses collègues IT de Nantes Université, de l'IUT ainsi qu'à 2 contacts du secteur IT.",
    lastContactDate: "2026-10-20",
    applicationId: "app-16",
  },
  {
    id: "net-3",
    name: "Jérôme Leroux",
    role: "Contact Opérationnel / Recrutement IT",
    company: "MICROEJ",
    city: "Nantes",
    category: "Manager IT / Opérationnel",
    email: "jerome.leroux@microej.com",
    notes:
      "Mail direct d'appui envoyé le 02/11/2026 en complément de la candidature HelloWork (Réf. ASI/44N).",
    lastContactDate: "2026-11-02",
    applicationId: "app-1",
  },
  {
    id: "net-4",
    name: "Jessy Pinel",
    role: "Référent Systèmes & Réseaux (Ancien stage)",
    company: "Lycée de Rezé",
    city: "Rezé",
    category: "Tuteur / Ancien stage",
    notes: "Contact direct issu d'un ancien stage. Relancé le 12/07/2026.",
    lastContactDate: "2026-07-12",
    applicationId: "app-26",
  },
  {
    id: "net-5",
    name: "Erwann Hermouet",
    role: "Responsable Technique (Ancien stage)",
    company: "GDCom Group",
    city: "Nozay",
    category: "Tuteur / Ancien stage",
    notes:
      "Contact direct issu d'un ancien stage en télécom, réseaux et infogérance (pas de recrutement cette année suite à baisse d'effectifs, mais bon contact réseau).",
    lastContactDate: "2026-04-07",
    applicationId: "app-81",
  },
  {
    id: "net-6",
    name: "Maude Jeanneau",
    role: "Responsable RH / Recrutement",
    company: "Digitemis",
    city: "Angers",
    category: "RH & Recrutement",
    email: "contact@digitemis.com",
    notes:
      "Échange suite au dépôt physique à Angers et relance mail. Pas de poste ouvert dans l'immédiat mais CV conservé dans leur vivier Cybersécurité.",
    lastContactDate: "2026-10-28",
    applicationId: "app-74",
  },
  {
    id: "net-7",
    name: "Jessica Guilloux",
    role: "Chargée de recrutement DSI",
    company: "Région Pays de la Loire",
    city: "Nantes",
    category: "RH & Recrutement",
    notes: "Contact RH pour la DSI Régionale à Nantes (retour reçu le 29/10/2026).",
    lastContactDate: "2026-10-29",
    applicationId: "app-73",
  },
  {
    id: "net-8",
    name: "Stéphanie Renault",
    role: "Direction des Services Numériques (DSN)",
    company: "CHU de Rennes",
    city: "Rennes",
    category: "RH & Recrutement",
    notes:
      "Contact au sein de la Direction des Services Numériques du CHU de Rennes.",
    lastContactDate: "2026-10-28",
    applicationId: "app-75",
  },
  ...NOVEMBER_NEW_CONTACTS,
  ...NOV30_NEW_CONTACTS,
  ...DEC1_NEW_CONTACTS,
  ...DEC3_NEW_CONTACTS,
  ...DEC7_NEW_CONTACTS,
  ...DEC8_NEW_CONTACTS,
];
