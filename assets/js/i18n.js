/**
 * i18n.js - Bilingual FR/EN Internationalization System
 * Lightweight, zero-dependency, in-place DOM translation with localStorage persistence.
 * Crafted for Soufiane KHATTAB's Portfolio & Executive CV.
 */

(function () {
    'use strict';

    const translations = {
        fr: {
            // Document Meta
            page_title: "Soufiane KHATTAB | Architecte Solution & IA | Portfolio & CV",
            page_description: "Portfolio et CV de Soufiane KHATTAB, Architecte Solution & Enterprise AI Architect avec plus de 18 ans d'expérience (Cloud, IA, TOGAF, Kubernetes, Microservices).",

            // Navigation & Accessibility
            skip_to_content: "Aller au contenu principal",
            nav_home_label: "Accueil - Soufiane KHATTAB",
            nav_role_tag: "Solution & AI Architect",
            nav_profile: "Profil",
            nav_skills: "Compétences",
            nav_experience: "Expériences",
            nav_certifications: "Certifications",
            nav_education: "Formations",
            nav_contact: "Contact",
            nav_print_btn: "Imprimer / PDF",
            nav_print_title: "Imprimer ou enregistrer en PDF",
            nav_print_mobile: "Imprimer / Télécharger en PDF",
            nav_toggle_theme_label: "Basculer le thème clair ou sombre",
            nav_toggle_lang_aria: "Passer en anglais / Switch to English",
            nav_toggle_lang_title: "Passer en anglais (Switch to English)",
            nav_toggle_lang_label: "EN",
            nav_toggle_lang_mobile: "English version (EN)",
            nav_mobile_btn_label: "Ouvrir le menu de navigation",
            nav_aria_label: "Navigation principale",
            social_linkedin_label: "Profil LinkedIn de Soufiane KHATTAB",
            social_github_label: "Profil GitHub de Soufiane KHATTAB",
            contact_email_title: "Envoyer un email",
            contact_phone_title: "Appeler par téléphone",

            // Hero Section
            hero_badge_available: "Disponible",
            hero_exp_pill: "18+ ans d'expérience • Paris, France",
            hero_title_role: "Architecte Solution | Enterprise & AI Architect",
            hero_bio: "Architecte Solution avec plus de 18 ans d'expérience. Spécialisé dans l'accompagnement des grandes entreprises et l'évangélisation des partenaires technologiques. Capacité prouvée à transformer des cas d'usage métiers complexes en architectures évolutives, pérennes et hautement sécurisées (Cloud, IA & LLM/RAG, Microservices, TOGAF).",
            hero_tag_togaf: "TOGAF & Urbanisme SI",
            hero_tag_ai: "IA Générative, LLM & RAG",
            hero_tag_cloud: "Cloud (AWS, Azure, GCP, IBM)",
            hero_tag_k8s: "Kubernetes (CKAD) & DevOps",
            hero_tag_emba: "Executive MBA 2025",
            hero_btn_email: "Contact email",
            hero_btn_phone: "Téléphone",
            hero_strength_k8s: "Kubernetes (CKAD)",
            hero_strength_ai: "Azure AI Engineer",
            hero_strength_togaf: "TOGAF & Microservices",
            hero_strength_emba: "Executive MBA 2025",
            hero_metric_exp_label: "Années d'Expérience",
            hero_metric_exp_proof: "Conception SI, Cloud & architectures critiques en production.",
            hero_metric_clients_label: "Missions & Grands Comptes",
            hero_metric_clients_proof: "AFD, CMA CGM, PwC, DILA, CACIB, Enedis.",
            hero_metric_certs_label: "Certifications Clés",
            hero_metric_certs_proof: "CKAD, Azure AI, Jenkins Engineer, CSM, IBM Cloud.",
            hero_metric_vision_label: "Vision SI & Stratégie Métier",
            hero_metric_vision_proof: "Urbanisme COMARCH, gouvernance et Executive MBA.",

            // Skills Section
            skills_section_title: "Domaines de Compétences",
            skills_section_subtitle: "Savoir-faire technologique, méthodologique et architectural éprouvé sur le terrain.",
            skills_filter_all: "Tous",
            skills_filter_ai: "IA & Data",
            skills_filter_cloud: "Cloud & DevOps",
            skills_filter_arch: "Architecture",
            skills_filter_dev: "Backend & Dev",

            skill_ai_title: "IA Générative, LLM & Data",
            skill_ai_desc: "Conception et déploiement de solutions d'IA appliquées aux cas d'usage métiers critiques.",

            skill_cloud_title: "Cloud, Conteneurs & DevOps",
            skill_cloud_desc: "Infrastructures résilientes, automatisation CI/CD et orchestration de conteneurs.",

            skill_arch_title: "Architecture & Gouvernance SI",
            skill_arch_desc: "Cadres d'entreprise, alignement stratégique, urbanisation et sécurité des systèmes.",
            skill_tag_urbanisation: "Urbanisation des SI",
            skill_tag_presales: "Pre-sales & Advisory",
            skill_tag_gtm: "Stratégie Go-To-Market",
            skill_tag_change_mgmt: "Gestion du Changement",

            skill_dev_title: "Backend & Génie Logiciel",
            skill_dev_desc: "Développement d'applications robustes, scalables, modulaires et testées.",

            skill_db_title: "Bases de Données & Flux",
            skill_db_desc: "Modélisation, persistance distribuée, streaming d'événements et analytique.",

            skill_methods_title: "Méthodes Agiles & RPA",
            skill_methods_desc: "Pilotage opérationnel, cadrage de projets innovants et automatisation robotisée.",
            skill_tag_hackathons: "Animation Hackathons",

            // Experience Section
            exp_section_title: "Parcours & Expériences Professionnelles",
            exp_section_subtitle: "18+ ans de leadership technique, d'architecture de systèmes critiques et d'innovation (depuis 2008) auprès d'acteurs de premier plan.",
            cases_title: "Études de cas d'architecture",
            cases_flow_hint: "Enjeu → Architecture → Impact",
            case_label_impact: "Impact :",
            case_btn_view: "Voir la mission",
            case_afd_title: "Urbanisation SI & Gouvernance COMARCH",
            case_afd_challenge: "Aligner progiciels, flux inter-applications et sécurité sur le cadre technique et le plan d'urbanisme DSI.",
            case_afd_impact: "Trajectoires cibles validées en COMARCH, intégration DSI coordonnée et traitement des obsolescences.",
            case_cma_title: "Convergence SI & Data Cloud AWS",
            case_cma_challenge: "Interconnecter le SI On-Premise Ceva vers AWS CMA-CGM pour consolider une vision 360° du groupe.",
            case_cma_impact: "Circuit de données hybride temps réel/batch sécurisé IAM et intégration analytique Snowflake/Incorta.",
            case_dila_title: "Transition Cloud & Haute Disponibilité",
            case_dila_challenge: "Piloter l'architecture technique d'un portail public national (10 personnes) dans sa transition vers le Cloud.",
            case_dila_impact: "Infrastructure automatisée (Terraform, Ansible, Jenkins) et haute disponibilité Nginx, Varnish & Elastic.",

            exp_label_context: "Contexte :",
            exp_label_sector: "Secteur :",
            exp_earlier_summary: "CA-CIB, ASP, ERDF (Enedis), LCH.Clearnet, Atos Worldline, GRDF",
            exp_earlier_show: "Voir le parcours antérieur (2008-2017, 8 missions)",
            exp_earlier_hide: "Masquer le parcours antérieur (2008-2017)",

            // 1. AFD
            exp_afd_status: "En poste actuel",
            exp_afd_role: "Architecte SI",
            exp_afd_dates: "Septembre 2023 - Présent",
            exp_afd_sector: "Secteur : Service public, Banque de développement, Advisory",
            exp_afd_context: "En charge de la conception de l'architecture des applications et du choix des composants SI (progiciels, bases de données, développements spécifiques) en conformité avec le cadre technique AFD. Respect du plan d'urbanisme, cohérence des flux inter-applications, intégrité des données et gouvernance de la sécurité.",
            exp_afd_bullet1: "Phase avant-projet : Études d'opportunité, analyses comparatives de marché, instruction d'études de faisabilité (scénarios cibles et trajectoires) et présentation devant le comité d'architecture (COMARCH).",
            exp_afd_bullet2: "Phase projet (Intégrateur) : Coordination de l'ensemble des intervenants techniques DSI, validation de la documentation de MEP et assemblage de la solution.",
            exp_afd_bullet3: "RUN / Évolutions : Accompagnement des Responsables d'Applications sur le traitement des obsolescences et mise à jour du référentiel d'architecture.",

            // 2. CMA-CGM
            exp_cmacgm_role: "IT Solution Architect",
            exp_cmacgm_dates: "Août 2022 - Juin 2023",
            exp_cmacgm_sector: "Secteur : Logistique mondiale et transport maritime, Advisory",
            exp_cmacgm_context: "Suite au rachat de Ceva Logistics par CMA-CGM, interconnexion et convergence des SI (hébergement Ceva On-Premise vers Cloud AWS CMA-CGM) pour remonter les données au groupe et délivrer une vision 360° du Business groupe.",
            exp_cmacgm_bullet1: "Conception et rédaction des dossiers d'architecture avec analyse d'impacts, avantages/inconvénients.",
            exp_cmacgm_bullet2: "Mise en place d'un circuit de données hybride (streaming temps réel Kafka, batch, référentiels).",
            exp_cmacgm_bullet3: "Stratégies de tests, sécurisation des accès IAM et intégration analytique (Snowflake, Incorta).",

            // 3. DILA
            exp_dila_role: "Tech Lead / Architecte",
            exp_dila_dates: "Novembre 2020 - Juin 2022",
            exp_dila_sector: "Secteur : Service public numérique (service-public.fr - 10 personnes)",
            exp_dila_context: "Responsable de l'équipe projet SP (service-public.fr) pilotée en méthode Agile (Scrum) dans une trajectoire de transition vers le Cloud.",
            exp_dila_bullet1: "Élaboration du design technique des produits et intégration dans le SI global.",
            exp_dila_bullet2: "Coaching technique de l'équipe, revues de code systématiques et veille technologique.",
            exp_dila_bullet3: "Automatisation de l'infrastructure et des déploiements avec Ansible, Terraform et Jenkins.",
            exp_dila_bullet4: "Maintien en conditions opérationnelles, gestion des alertes et optimisation haute disponibilité (Nginx, Varnish, Elastic).",

            // 4. PwC
            exp_pwc_role: "Architecte Solution (Digital Factory)",
            exp_pwc_dates: "Novembre 2019 - Septembre 2020",
            exp_pwc_sector: "Secteur : Conseil, Audit & Fiscalité / Comptabilité (Digital Factory - 20 personnes)",
            exp_pwc_context: "Participation active au développement de la Digital Factory en proposant des approches concrètes d'intégration de l'Intelligence Artificielle et de la Data dans les outils de conseil et de finance.",
            exp_pwc_bullet1: "Scanned PDF Data Extraction : Réalisation d'un POV (Proof of Value) sur la numérisation intelligente de documents scannés : OCR avec Tesseract, NLP avec reconnaissance d'entités nommées (NER) et Rule-Based Search pour rendre les documents recherchables et analysables.",
            exp_pwc_bullet2: "FEC (Fichier d'Écriture Comptable) : Modernisation applicative en s'appuyant sur l'écosystème Big Data et Data Science.",
            exp_pwc_bullet3: "Accellion/Kiteworks : Réalisation et architecture d'un POC d'intégration d'APIs pour la plateforme collaborative sécurisée.",

            // 5. SOFTEAM
            exp_softeam_role: "Responsable Innovation / Tech Lead",
            exp_softeam_dates: "Avril 2017 - Août 2019",
            exp_softeam_sector: "Secteur : Banque de détail, Finance de marché, Assurance, Pre-sales (1,5 M€ de CA généré en 2018)",
            exp_softeam_context: "Industrialisation et direction technique de la plateforme d'innovation basée sur l'intelligence artificielle IBM Watson et sur la RPA (Automation Anywhere, UiPath). Animation d'une équipe cœur de 10 personnes et d'une communauté de 30+ consultants.",
            exp_softeam_bullet1: "Mise en production d'une dizaine de robots (bots) RPA & IA pour une banque en ligne (redirection automatique d'e-mails, qualification et accusés de réception intelligents).",
            exp_softeam_bullet2: "Réalisation de POC / POV pour les directions métiers (entrée en relation client, chatbots de prise de rendez-vous pour sinistres assurance).",
            exp_softeam_bullet3: "Animation de sessions d'avant-vente technique, démonstrations clients et organisation de Hackathons Watson.",
            exp_softeam_bullet4: "Gestion des identités, sécurisation et gouvernance des ressources multi-cloud (IBM Cloud, Azure, AWS).",

            // 6. CA-CIB
            exp_cacib_role: "Architecte Applicatif & Expert Technique",
            exp_cacib_dates: "Juin 2015 - Avril 2017",
            exp_cacib_sector: "Secteur : Banque d'investissement & Financement (Équipe Singapour 50 p. & Équipe EAI Fixed Income)",
            exp_cacib_context: "Siris Datapool (SDP - Gestion des Risques) : Suivi et définition de la feuille de route technique de la plateforme de collecte des données de risque (transactions, garanties, autorisations) et calculs d'indicateurs financiers.",
            exp_cacib_bullet1: "Cadrage d'architecture, challenge et validation des chiffrages réalisés par l'équipe de Singapour (50 pers.).",
            exp_cacib_bullet2: "Garant de la qualité technique, cartographie des flux et support niveau 3 critique.",
            exp_cacib_bullet3: "Intervention EAI Fixed Income (EFIRA, EAI-FI) : interfaçage des progiciels financiers de marché (Murex, Summit, Calypso).",

            // 7. ASP
            exp_asp_role: "Expert Technique",
            exp_asp_dates: "Octobre 2014 - Février 2015",
            exp_asp_desc: "Projet SYNERGIE (30 personnes) : Nouveau SI pour l'ASP pour l'industrialisation des demandes de subventions européennes. Réalisation d'évolutions sur le module cœur de métier (Struts2, Grails), intégration de Selenium 2 avec le design pattern Page Objects, et développement de composants interactifs avancés en JavaScript.",

            // 8. ERDF
            exp_erdf_role: "Expert Technique & SCRUM Master",
            exp_erdf_dates: "Mai 2014 - Novembre 2014",
            exp_erdf_desc: "Projet TUBE (30 personnes) : Orchestration SOA entre les différents SI d'ERDF via Oracle Service Bus (OSB). Pilotage Agile de la MCO de TUBE 1.3 (6 collaborateurs), animation des cérémonies Scrum, intégration continue Jenkins et orchestration de flux complexes synchrones et asynchrones.",

            // 9. Oceane Consulting
            exp_oceane_role: "Expert Technique",
            exp_oceane_dates: "Novembre 2013 - Mai 2014",
            exp_oceane_desc: "Interventions clés sur plusieurs projets innovants : Tanaguru (moteur open-source d'audit de conformité d'accessibilité web), formation et conception de maquettes GWT/GXT pour JCDecaux, et projet PSYA (santé mentale et évaluation des risques en psychiatrie).",

            // 10. LCH.Clearnet
            exp_lch_role: "Expert Technique & SCRUM Master",
            exp_lch_dates: "Mai 2013 - Décembre 2013",
            exp_lch_desc: "Projet CDSCLEAR (chambre de compensation pour Credit Default Swaps - 30 personnes) : Responsable technique d'une équipe Agile (Scrum) de 10 personnes. Conception, optimisation des requêtes de base de données Oracle complexes, mapping Hibernate et modélisation MCP/MPD.",

            // 11. Atos Worldline
            exp_worldline_role: "Expert Technique",
            exp_worldline_dates: "Mars 2012 - Mai 2013",
            exp_worldline_desc: "Projet SIPS (plateforme de paiement électronique sécurisé déployée chez les grandes banques françaises) et lancement de la dématérialisation des déclarations d'impôts (équipe de 20 personnes). Conception, implémentation et recette fonctionnelle.",

            // 12. Resocom
            exp_resocom_role: "Ingénieur d'études Java/JEE",
            exp_resocom_dates: "Septembre 2011 - Mars 2012",
            exp_resocom_desc: "Migration technique complète de l'application de lutte contre la fraude Resocom depuis un socle legacy PHP5 vers une architecture moderne Java EE et GWT. Dév. de Web Services SOAP/AXIS2 et refonte des parcours d'analyse de fraude.",

            // 13. GDF SUEZ & GRDF
            exp_grdf_role: "Ingénieur d'études Java/JEE & Responsable d'Application",
            exp_grdf_dates: "Décembre 2008 - Août 2011",
            exp_grdf_desc: "Interventions au sein de grands centres de services (70 collaborateurs en France et au Maroc) sur les applications énergétiques nationales : Symphonie, PDDV (Plateforme Diagnostic DolceVita) et Projet OMEGA (Ouverture du Marché de l'Énergie et Gestion de l'Acheminement). Conception de Web Services, interfaçage SAP CRM/ISU, et garantie des SLA de production.",

            // Certifications
            cert_section_title: "Certifications & Agréments",
            cert_section_subtitle: "Titres d'excellence technologiques délivrés par les éditeurs officiels et agrément réglementaire.",
            cert_status_in_progress: "En cours",
            cert_status_prep: "En préparation",
            cert_label_arch: "Architecture SI",
            cert_label_ai: "Intelligence Artificielle",
            cert_label_rpa: "Robotisation (RPA)",
            cert_label_cloud_arch: "Cloud Architecture",
            cert_label_cognitive: "Cognitive & IA",
            cert_label_cicd: "CI/CD & DevOps",
            cert_label_agile: "Méthodologie Agile",
            cert_btn_credly: "Badge Credly",
            cert_btn_certificate: "Certificat",
            cert_btn_scrum: "Scrum Alliance",
            cert_credly_title: "Vérifier le badge officiel Credly",
            cert_aa_title: "Vérifier le diplôme officiel Automation Anywhere",
            cert_cloudbees_title: "Vérifier le certificat officiel CloudBees",
            cert_scrum_title: "Vérifier l'accréditation Scrum Alliance",
            cert_orias_title_attr: "Consulter l'immatriculation sur le registre officiel ORIAS",

            // ORIAS Regulatory Card
            cert_orias_eyebrow: "Agrément ORIAS",
            cert_orias_title: "Conseiller en Gestion de Patrimoine (CGP)",
            cert_orias_badge: "Activité exercée à titre accessoire",
            cert_orias_desc: "Intermédiaire d'Assurance, Banque et Finance immatriculé au registre officiel. Conseil patrimonial et investissements pour cadres & entrepreneurs.",
            cert_orias_btn: "Registre Unique ORIAS",

            // Education Section
            edu_section_title: "Diplômes, Langues & Atouts",
            edu_section_subtitle: "Fondations académiques solides combinant leadership exécutif et excellence mathématique/informatique.",
            edu_emba_title: "Executive MBA (EMBA)",
            edu_emba_field: "Administration et gestion des affaires, général",
            edu_emba_desc: "Stratégie d'entreprise, gouvernance et transformation digitale",
            edu_emba_badge: "Promotion 2025",
            edu_msc_title: "Master 2 (MSc) Informatique",
            edu_msc_field: "Ingénierie de Conception et Développement d'Applications",
            edu_msc_school: "Université de Settat (MA)",
            edu_math_title: "Maîtrise Mathématiques Appliquées",
            edu_math_field: "Mathématiques Appliquées aux Sciences de l'Ingénieur",
            edu_math_school: "Université de Mohammedia (MA)",

            // Languages
            lang_title: "Langues",
            lang_fr: "Français",
            lang_fr_level: "Courant / Pro",
            lang_en: "Anglais",
            lang_en_level: "Courant / Pro",
            lang_ar: "Arabe",
            lang_ar_level: "Langue Maternelle",

            // Interests
            interests_title: "Centres d'intérêt",
            interests_running: "Running & Trail",
            interests_reading: "Lecture & Veille IA",
            interests_gastronomy: "Gastronomie & Cuisine",
            interests_mentoring: "Mentoring & Hackathons",

            // Contact Section
            contact_title: "Échangeons sur vos projets & architectures",
            contact_desc: "Disponible pour des missions de conseil, direction d'architecture SI, intégration de l'Intelligence Artificielle ou conférences techniques.",
            contact_btn_send: "Envoyer un email",
            contact_btn_copy: "Copier l'email",
            contact_btn_copied: "Copié",
            contact_copy_title: "Copier l'adresse email",
            contact_btn_phone: "Téléphone",
            contact_location: "Localisation : Paris, Île-de-France • Déplacements & Télétravail acceptés",
            contact_direct_title: "Ligne directe & Mobilité",
            contact_linkedin_title: "Profil LinkedIn",
            contact_linkedin_desc: "Parcours détaillé, recommandations et prise de contact directe.",
            contact_linkedin_cta: "Ouvrir LinkedIn",

            // Footer
            footer_copyright: "© 2026 <strong>Soufiane KHATTAB</strong> - Solution &amp; AI Architect",
            footer_source: "Code source",
            footer_top: "Haut de page",
            footer_top_label: "Revenir en haut de la page"
        },

        en: {
            // Document Meta
            page_title: "Soufiane KHATTAB | Solution & AI Architect | Portfolio & CV",
            page_description: "Executive portfolio and CV of Soufiane KHATTAB, Senior Solution & Enterprise AI Architect with 18+ years of experience (Cloud, AI, TOGAF, Kubernetes, Microservices).",

            // Navigation & Accessibility
            skip_to_content: "Skip to main content",
            nav_home_label: "Home - Soufiane KHATTAB",
            nav_role_tag: "Solution & AI Architect",
            nav_profile: "Profile",
            nav_skills: "Skills",
            nav_experience: "Experience",
            nav_certifications: "Certifications",
            nav_education: "Education",
            nav_contact: "Contact",
            nav_print_btn: "Print / PDF",
            nav_print_title: "Print or save as PDF",
            nav_print_mobile: "Print / Download as PDF",
            nav_toggle_theme_label: "Toggle light or dark theme",
            nav_toggle_lang_aria: "Switch to French / Passer en français",
            nav_toggle_lang_title: "Switch to French (Passer en français)",
            nav_toggle_lang_label: "FR",
            nav_toggle_lang_mobile: "Version française (FR)",
            nav_mobile_btn_label: "Open navigation menu",
            nav_aria_label: "Primary navigation",
            social_linkedin_label: "Soufiane KHATTAB's LinkedIn profile",
            social_github_label: "Soufiane KHATTAB's GitHub profile",
            contact_email_title: "Send an email",
            contact_phone_title: "Call by phone",

            // Hero Section
            hero_badge_available: "Available",
            hero_exp_pill: "18+ years experience • Paris, France",
            hero_title_role: "Solution Architect | Enterprise & AI Architect",
            hero_bio: "Solution Architect with over 18 years of experience. Specializing in enterprise-scale digital advisory and technological partnership evangelism. Proven track record of transforming complex business requirements into scalable, resilient, and highly secure architectures (Cloud, Generative AI & LLM/RAG, Microservices, TOGAF).",
            hero_tag_togaf: "TOGAF & Enterprise Architecture",
            hero_tag_ai: "Generative AI, LLM & RAG",
            hero_tag_cloud: "Cloud (AWS, Azure, GCP, IBM)",
            hero_tag_k8s: "Kubernetes (CKAD) & DevOps",
            hero_tag_emba: "Executive MBA 2025",
            hero_btn_email: "Contact Email",
            hero_btn_phone: "Phone",
            hero_strength_k8s: "Kubernetes (CKAD)",
            hero_strength_ai: "Azure AI Engineer",
            hero_strength_togaf: "TOGAF & Microservices",
            hero_strength_emba: "Executive MBA 2025",
            hero_metric_exp_label: "Years of Experience",
            hero_metric_exp_proof: "Enterprise IT architecture, Cloud & production-critical systems.",
            hero_metric_clients_label: "Key Missions & Enterprise Clients",
            hero_metric_clients_proof: "AFD, CMA CGM, PwC, DILA, CACIB, Enedis.",
            hero_metric_certs_label: "Key Certifications",
            hero_metric_certs_proof: "CKAD, Azure AI, Jenkins Engineer, CSM, IBM Cloud.",
            hero_metric_vision_label: "360° IT Vision & Business Strategy",
            hero_metric_vision_proof: "Architecture board governance, IT urbanization & Executive MBA.",

            // Skills Section
            skills_section_title: "Areas of Expertise",
            skills_section_subtitle: "Battle-tested technological, architectural, and methodological expertise.",
            skills_filter_all: "All",
            skills_filter_ai: "AI & Data",
            skills_filter_cloud: "Cloud & DevOps",
            skills_filter_arch: "Architecture",
            skills_filter_dev: "Backend & Dev",

            skill_ai_title: "Generative AI, LLM & Data",
            skill_ai_desc: "Design and deployment of enterprise AI solutions powering mission-critical business use cases.",

            skill_cloud_title: "Cloud, Containers & DevOps",
            skill_cloud_desc: "Resilient cloud infrastructures, CI/CD automation, and container orchestration.",

            skill_arch_title: "Enterprise Architecture & Governance",
            skill_arch_desc: "Enterprise frameworks, strategic business alignment, IT planning, and system security.",
            skill_tag_urbanisation: "Enterprise Urbanization & IT Planning",
            skill_tag_presales: "Pre-sales & Advisory",
            skill_tag_gtm: "Go-To-Market Strategy",
            skill_tag_change_mgmt: "Change Management",

            skill_dev_title: "Backend & Software Engineering",
            skill_dev_desc: "Engineering of robust, highly scalable, modular, and thoroughly tested applications.",

            skill_db_title: "Databases & Data Streaming",
            skill_db_desc: "Data modeling, distributed persistence, real-time event streaming, and analytics.",

            skill_methods_title: "Agile Methodologies & RPA",
            skill_methods_desc: "Operational delivery, innovative project scoping, and robotic process automation.",
            skill_tag_hackathons: "Hackathons & Innovation Facilitation",

            // Experience Section
            exp_section_title: "Career & Professional Experience",
            exp_section_subtitle: "18+ years of technical leadership, critical systems architecture, and innovation (since 2008) for industry leaders.",
            cases_title: "Selected Architecture Case Studies",
            cases_flow_hint: "Challenge → Architecture → Outcome",
            case_label_impact: "Outcome:",
            case_btn_view: "View engagement",
            case_afd_title: "IT Urbanization & COMARCH Governance",
            case_afd_challenge: "Align enterprise packages, inter-application flows, and security controls with IT architecture standards.",
            case_afd_impact: "Target trajectories approved by COMARCH, coordinated IT integration, and structured obsolescence remediation.",
            case_cma_title: "Post-Acquisition AWS Data Cloud",
            case_cma_challenge: "Interconnect Ceva on-premise systems into CMA-CGM AWS Cloud to enable a unified 360° group view.",
            case_cma_impact: "Hybrid real-time/batch data pipeline with IAM security and Snowflake/Incorta analytics integration.",
            case_dila_title: "Cloud Transition & High Availability",
            case_dila_challenge: "Lead technical architecture for a national public portal team (10 engineers) transitioning to the Cloud.",
            case_dila_impact: "Automated IaC and CI/CD (Terraform, Ansible, Jenkins) with high-availability Nginx, Varnish & Elastic.",

            exp_label_context: "Context:",
            exp_label_sector: "Sector:",
            exp_earlier_summary: "CA-CIB, ASP, ERDF (Enedis), LCH.Clearnet, Atos Worldline, GRDF",
            exp_earlier_show: "View earlier experience (2008-2017, 8 engagements)",
            exp_earlier_hide: "Hide earlier experience (2008-2017)",

            // 1. AFD
            exp_afd_status: "Current Position",
            exp_afd_role: "Enterprise / IT Architect",
            exp_afd_dates: "September 2023 - Present",
            exp_afd_sector: "Sector: Public Sector, Development Bank, IT Advisory",
            exp_afd_context: "In charge of application architecture design and IT component selection (enterprise software packages, databases, custom developments) in compliance with the AFD technical framework. Enforcing enterprise architecture standards, inter-application flow consistency, data integrity, and security governance.",
            exp_afd_bullet1: "Pre-project phase: Opportunity studies, market benchmarks, feasibility assessments (target scenarios and roadmap trajectories), and defense before the Architecture Committee (COMARCH).",
            exp_afd_bullet2: "Project Delivery (Integrator): Coordination of IT stakeholders and engineering teams, release documentation validation, and solution integration.",
            exp_afd_bullet3: "RUN / Evolution: Guiding Application Owners on technology obsolescence management and maintaining the enterprise architecture repository.",

            // 2. CMA-CGM
            exp_cmacgm_role: "IT Solution Architect",
            exp_cmacgm_dates: "August 2022 - June 2023",
            exp_cmacgm_sector: "Sector: Global Logistics & Maritime Shipping, IT Advisory",
            exp_cmacgm_context: "Following CMA-CGM's acquisition of Ceva Logistics, led the interconnection and convergence of IT systems (migrating Ceva on-premises workloads to CMA-CGM AWS Cloud) to aggregate operational data and deliver a unified 360° group business view.",
            exp_cmacgm_bullet1: "Authored comprehensive Architecture Design Documents (ADD) including impact assessments, trade-off analysis, and risk mitigation.",
            exp_cmacgm_bullet2: "Designed a hybrid data pipeline combining real-time Kafka event streaming, batch processing, and master data management.",
            exp_cmacgm_bullet3: "Formulated test automation strategies, IAM access security, and analytics integration with Snowflake and Incorta.",

            // 3. DILA
            exp_dila_role: "Tech Lead / Solution Architect",
            exp_dila_dates: "November 2020 - June 2022",
            exp_dila_sector: "Sector: Digital Public Services (service-public.fr - 10-person team)",
            exp_dila_context: "Led the service-public.fr engineering team under Agile (Scrum) methodology during a strategic transition towards cloud-native architectures.",
            exp_dila_bullet1: "Architected technical product design and seamless integration into the French government digital ecosystem.",
            exp_dila_bullet2: "Technical coaching, systematic peer code reviews, CI/CD mentoring, and technology watch.",
            exp_dila_bullet3: "Automated infrastructure provisioning and deployments using Ansible, Terraform, and Jenkins pipelines.",
            exp_dila_bullet4: "Maintained high-availability production uptime, alert orchestration, and caching optimization (Nginx, Varnish, Elasticsearch).",

            // 4. PwC
            exp_pwc_role: "Solution Architect (Digital Factory)",
            exp_pwc_dates: "November 2019 - September 2020",
            exp_pwc_sector: "Sector: Consulting, Audit & Tax Advisory (Digital Factory - 20-person team)",
            exp_pwc_context: "Key contributor to PwC's Digital Factory expansion, delivering actionable AI and Data Science solutions for financial audit and consulting tools.",
            exp_pwc_bullet1: "Scanned PDF Data Extraction: Spearheaded a high-impact Proof of Value (POV) on intelligent document processing: Tesseract OCR, Named Entity Recognition (NER), and rule-based search to make financial scans fully queryable and structured.",
            exp_pwc_bullet2: "Accounting Entry Files (FEC): Application modernization leveraging modern Big Data and Data Science ecosystems.",
            exp_pwc_bullet3: "Accellion / Kiteworks: Architected and delivered a secure API integration POC for sensitive client document sharing.",

            // 5. SOFTEAM
            exp_softeam_role: "Head of Innovation / AI & RPA Tech Lead",
            exp_softeam_dates: "April 2017 - August 2019",
            exp_softeam_sector: "Sector: Retail Banking, Capital Markets, Insurance, Pre-sales (€1.5M revenue generated in 2018)",
            exp_softeam_context: "Technical direction and industrialization of the AI & RPA innovation hub leveraging IBM Watson and robotic process automation (Automation Anywhere, UiPath). Managed a core engineering team of 10 and a practice community of 30+ consultants.",
            exp_softeam_bullet1: "Deployed 10+ production RPA & AI bots for a tier-1 online bank (smart email classification, automated routing, and intelligent acknowledgements).",
            exp_softeam_bullet2: "Delivered POC/POVs for business executives (digital client onboarding, conversational chatbots for insurance claims scheduling).",
            exp_softeam_bullet3: "Led technical pre-sales pitches, executive client demonstrations, and organized enterprise Watson AI Hackathons.",
            exp_softeam_bullet4: "Orchestrated identity federation, security compliance, and multi-cloud governance (IBM Cloud, Azure, AWS).",

            // 6. CA-CIB
            exp_cacib_role: "Application Architect & Technical Expert",
            exp_cacib_dates: "June 2015 - April 2017",
            exp_cacib_sector: "Sector: Corporate & Investment Banking (Singapore Team 50 people & Fixed Income EAI Team)",
            exp_cacib_context: "Siris Datapool (SDP - Risk Management): Technical roadmap definition and oversight of the global risk data collection engine (trades, collaterals, limits) and financial indicator computations.",
            exp_cacib_bullet1: "Architecture scoping, technical evaluation, and validation of development estimations delivered by the 50-person Singapore engineering team.",
            exp_cacib_bullet2: "Enforced technical quality, mapped end-to-end data flows, and provided tier-3 production escalation support.",
            exp_cacib_bullet3: "Fixed Income EAI (EFIRA, EAI-FI): Engineered middleware integration across capital markets software platforms (Murex, Summit, Calypso).",

            // 7. ASP
            exp_asp_role: "Technical Expert & Software Architect",
            exp_asp_dates: "October 2014 - February 2015",
            exp_asp_desc: "SYNERGIE Project (30-person team): New enterprise information system streamlining European agricultural and regional subsidy allocations. Implemented core business processing modules (Struts2, Grails), Selenium 2 automated test suites using Page Objects design pattern, and dynamic JavaScript components.",

            // 8. ERDF
            exp_erdf_role: "Technical Expert & Scrum Master",
            exp_erdf_dates: "May 2014 - November 2014",
            exp_erdf_desc: "TUBE Project (30-person team): SOA integration middleware interconnecting ERDF information systems via Oracle Service Bus (OSB). Agile leadership of the maintenance and operations team (6 engineers), Scrum ceremony facilitation, Jenkins continuous integration, and complex synchronous/asynchronous message orchestration.",

            // 9. Oceane Consulting
            exp_oceane_role: "Technical Expert & Consultant",
            exp_oceane_dates: "November 2013 - May 2014",
            exp_oceane_desc: "Key delivery on innovative client and internal projects: Tanaguru (open-source web accessibility audit engine), GWT/GXT architecture training and UX prototyping for JCDecaux, and PSYA (occupational health risk assessment and psychiatric evaluation system).",

            // 10. LCH.Clearnet
            exp_lch_role: "Technical Expert & Scrum Master",
            exp_lch_dates: "May 2013 - December 2013",
            exp_lch_desc: "CDSCLEAR Project (Credit Default Swaps clearing house - 30-person team): Technical lead of an Agile Scrum feature team of 10 developers. High-performance design, complex Oracle SQL/PL-SQL query tuning, Hibernate ORM mapping, and physical data modeling.",

            // 11. Atos Worldline
            exp_worldline_role: "Technical Expert / Software Engineer",
            exp_worldline_dates: "March 2012 - May 2013",
            exp_worldline_desc: "SIPS Project (secured online payment gateway deployed across major French banking groups) and national tax declaration digitization initiative (20-person team). Architecture design, implementation, and functional acceptance testing.",

            // 12. Resocom
            exp_resocom_role: "Java/JEE Software Engineer",
            exp_resocom_dates: "September 2011 - March 2012",
            exp_resocom_desc: "Full-scale technical migration of Resocom's anti-fraud intelligence platform from legacy PHP5 to modern Java EE and GWT architecture. Development of SOAP/Axis2 Web Services and overhaul of fraud detection workflows.",

            // 13. GDF SUEZ & GRDF
            exp_grdf_role: "Java/JEE Software Engineer & Application Lead",
            exp_grdf_dates: "December 2008 - August 2011",
            exp_grdf_desc: "Major delivery within large delivery centers (70 engineers in France and Morocco) across national energy distribution platforms: Symphonie, PDDV (DolceVita Energy Audit), and OMEGA Project (Energy Market Deregulation & Gas Dispatching). Web Services design, SAP CRM/ISU interfacing, and strict production SLA compliance.",

            // Certifications
            cert_section_title: "Certifications & Credentials",
            cert_section_subtitle: "Industry credentials issued by official technology vendors and regulatory bodies.",
            cert_status_in_progress: "In Progress",
            cert_status_prep: "In Preparation",
            cert_label_arch: "IT Architecture",
            cert_label_ai: "Artificial Intelligence",
            cert_label_rpa: "Robotic Process Automation",
            cert_label_cloud_arch: "Cloud Architecture",
            cert_label_cognitive: "Cognitive & AI",
            cert_label_cicd: "CI/CD & DevOps",
            cert_label_agile: "Agile Methodology",
            cert_btn_credly: "Credly Badge",
            cert_btn_certificate: "Certificate",
            cert_btn_scrum: "Scrum Alliance",
            cert_credly_title: "Verify official Credly badge",
            cert_aa_title: "Verify official Automation Anywhere certificate",
            cert_cloudbees_title: "Verify official CloudBees certificate",
            cert_scrum_title: "Verify Scrum Alliance accreditation",
            cert_orias_title_attr: "Check official ORIAS registration",

            // ORIAS Regulatory Card
            cert_orias_eyebrow: "ORIAS Registration",
            cert_orias_title: "Wealth Management Advisor (CGP)",
            cert_orias_badge: "Secondary / Advisory Activity",
            cert_orias_desc: "Registered Insurance, Banking and Financial Intermediary. Wealth planning and strategic investments for executives & entrepreneurs.",
            cert_orias_btn: "Official ORIAS Registry",

            // Education Section
            edu_section_title: "Education, Languages & Personal Interests",
            edu_section_subtitle: "Strong academic foundations combining executive business leadership and mathematical/computer science excellence.",
            edu_emba_title: "Executive MBA (EMBA)",
            edu_emba_field: "Business Administration and General Management",
            edu_emba_desc: "Corporate Strategy, Governance & Digital Transformation",
            edu_emba_badge: "Class of 2025",
            edu_msc_title: "Master of Science (MSc) Computer Science",
            edu_msc_field: "Software Design & Applications Engineering",
            edu_msc_school: "Settat University (Morocco)",
            edu_math_title: "B.Sc. / Master 1 in Applied Mathematics",
            edu_math_field: "Applied Mathematics in Engineering Sciences",
            edu_math_school: "Mohammedia University (Morocco)",

            // Languages
            lang_title: "Languages",
            lang_fr: "French",
            lang_fr_level: "Fluent / Professional",
            lang_en: "English",
            lang_en_level: "Fluent / Professional",
            lang_ar: "Arabic",
            lang_ar_level: "Native",

            // Interests
            interests_title: "Personal Interests",
            interests_running: "Running & Trail",
            interests_reading: "Reading & AI Research",
            interests_gastronomy: "Gastronomy & Culinary Arts",
            interests_mentoring: "Mentoring & Hackathons",

            // Contact Section
            contact_title: "Let's discuss your projects & architectures",
            contact_desc: "Available for consulting missions, Enterprise Architecture leadership, Generative AI integration, and technical speaking.",
            contact_btn_send: "Send an email",
            contact_btn_copy: "Copy email",
            contact_btn_copied: "Copied",
            contact_copy_title: "Copy email address",
            contact_btn_phone: "Phone",
            contact_location: "Location: Paris, France • Remote & On-site consulting",
            contact_direct_title: "Direct Line & Availability",
            contact_linkedin_title: "LinkedIn Profile",
            contact_linkedin_desc: "Detailed career record, recommendations, and direct messaging.",
            contact_linkedin_cta: "Open LinkedIn",

            // Footer
            footer_copyright: "© 2026 <strong>Soufiane KHATTAB</strong> - Solution &amp; AI Architect",
            footer_source: "Source code",
            footer_top: "Back to top",
            footer_top_label: "Scroll back to top"
        }
    };

    /**
     * Applies the given language to the DOM
     * @param {string} lang - 'fr' or 'en'
     */
    function applyLanguage(lang) {
        if (!translations[lang]) lang = 'fr';

        const dict = translations[lang];

        // 1. Update HTML lang attribute
        document.documentElement.lang = lang;

        // 2. Update Document Title & Meta Description
        if (dict.page_title) {
            document.title = dict.page_title;
        }
        const metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc && dict.page_description) {
            metaDesc.setAttribute('content', dict.page_description);
        }

        // 3. Update Elements with data-i18n
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (dict[key] !== undefined) {
                if (el.getAttribute('data-i18n-html') === 'true') {
                    el.innerHTML = dict[key];
                } else {
                    el.textContent = dict[key];
                }
            }
        });

        // 4. Update Elements with data-i18n-attr (e.g. "title:key,aria-label:key2")
        document.querySelectorAll('[data-i18n-attr]').forEach(el => {
            const mappings = el.getAttribute('data-i18n-attr').split(',');
            mappings.forEach(pair => {
                const [attr, key] = pair.split(':').map(s => s.trim());
                if (attr && key && dict[key] !== undefined) {
                    el.setAttribute(attr, dict[key]);
                }
            });
        });

        // 5. Update Language Toggle Buttons (desktop & mobile)
        const langLabel = document.getElementById('lang-label');
        if (langLabel && dict.nav_toggle_lang_label) {
            langLabel.textContent = dict.nav_toggle_lang_label;
        }
        const langToggleBtn = document.getElementById('lang-toggle');
        if (langToggleBtn) {
            langToggleBtn.setAttribute('aria-label', dict.nav_toggle_lang_aria);
            langToggleBtn.setAttribute('title', dict.nav_toggle_lang_title);
        }

        const langLabelMobile = document.getElementById('lang-label-mobile');
        if (langLabelMobile && dict.nav_toggle_lang_mobile) {
            langLabelMobile.textContent = dict.nav_toggle_lang_mobile;
        }
        const langToggleMobile = document.getElementById('lang-toggle-mobile');
        if (langToggleMobile) {
            langToggleMobile.setAttribute('aria-label', dict.nav_toggle_lang_aria);
        }

        // 6. Save preference in localStorage
        try {
            localStorage.setItem('user-lang', lang);
        } catch (e) {
            // Safe fallback if cookies/storage blocked
        }

        // 7. Dispatch custom event
        window.dispatchEvent(new CustomEvent('languageChanged', { detail: { lang: lang } }));
    }

    /**
     * Toggles between 'fr' and 'en'
     */
    function toggleLanguage() {
        const currentLang = document.documentElement.lang || 'fr';
        const nextLang = (currentLang === 'fr') ? 'en' : 'fr';
        applyLanguage(nextLang);
        try {
            if (window.location && window.history && typeof window.history.replaceState === 'function') {
                const url = new URL(window.location.href);
                if (url.searchParams.has('lang')) {
                    url.searchParams.set('lang', nextLang);
                    window.history.replaceState({}, '', url.toString());
                }
            }
        } catch (e) {
            // Safe fallback if URL manipulation unavailable
        }
    }

    /**
     * Initialize on DOM Content Loaded
     */
    function initI18n() {
        let initialLang = 'fr';
        try {
            let urlLang = null;
            if (window.location && typeof window.location.search === 'string' && typeof URLSearchParams === 'function') {
                urlLang = new URLSearchParams(window.location.search).get('lang');
            }
            if (urlLang && (urlLang.toLowerCase() === 'en' || urlLang.toLowerCase() === 'fr')) {
                initialLang = urlLang.toLowerCase();
            } else {
                const saved = localStorage.getItem('user-lang');
                if (saved === 'fr' || saved === 'en') {
                    initialLang = saved;
                } else {
                    const navLang = (navigator.language || navigator.userLanguage || '').toLowerCase();
                    if (navLang.startsWith('en')) {
                        initialLang = 'en';
                    }
                }
            }
        } catch (e) {
            initialLang = 'fr';
        }

        // Apply detected or saved language
        applyLanguage(initialLang);

        // Bind Desktop Toggle
        const langToggleBtn = document.getElementById('lang-toggle');
        if (langToggleBtn) {
            langToggleBtn.addEventListener('click', toggleLanguage);
        }

        // Bind Mobile Toggle
        const langToggleMobile = document.getElementById('lang-toggle-mobile');
        if (langToggleMobile) {
            langToggleMobile.addEventListener('click', toggleLanguage);
        }
    }

    // Expose API globally
    window.i18n = {
        applyLanguage: applyLanguage,
        toggleLanguage: toggleLanguage,
        translations: translations
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initI18n);
    } else {
        initI18n();
    }
})();
