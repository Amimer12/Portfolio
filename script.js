/* ===========================================================
   Translations. English is the default and lives in the HTML;
   only French strings are listed here (keyed by data-i18n).
   =========================================================== */
const FR = {
  "meta.title": "Amimer Abderrahmane — Data Science, MLOps & Analyse de données",
  "meta.desc": "Diplômé d'un Master en Big Data Analytics. Machine learning, analyse de données, ETL et data engineering, MLOps.",

  "nav.about": "Profil", "nav.domains": "Domaines", "nav.projects": "Projets", "nav.skills": "Skills", "nav.edu": "Parcours",

  "hero.eyebrow": "Alger, DZ · Disponible immédiatement · Ouvert au remote",
  "hero.desc": "Master en Big Data Analytics (USTHB, bonne mention). Je conçois des pipelines ETL et de données, des modèles de ML et les applications qui les exploitent.",
  "hero.cta": "Voir mes projets",
  "cv.download": "Télécharger mon CV",
  "stat.intern": "stages en entreprise<br>banque &amp; énergie",
  "stat.proj": "projets présentés<br>stage, freelance, académique",
  "stat.cert": "certifications<br>IBM, NVIDIA, Anthropic",
  "stat.honors": "Bonne mention",
  "stat.msc": "Master Big Data Analytics",

  "about.title": "À propos",
  "about.p1": "Titulaire d'un <span class=\"hl\">Master en Big Data Analytics</span>, j'ai débuté comme <span class=\"hl-cyan\">développeur web et mobile</span> freelance (Django, Flutter). Ce parcours façonne ma manière de faire de la donnée : ce qui m'importe, c'est ce qui se passe après le notebook, au déploiement et face aux vrais utilisateurs.",
  "about.p2": "Je recherche un poste de <span class=\"hl\">Data Scientist</span>, d'<span class=\"hl\">Ingénieur MLOps</span> ou de <span class=\"hl\">Data Analyst</span>. J'aime piloter un projet de la planification jusqu'au déploiement.",
  "about.avail": "Disponible immédiatement",
  "about.loc": "Alger · remote possible",

  "dom.title": "Ce sur quoi je travaille",
  "dom.intro": "Six domaines, chacun illustré par un projet ci-dessous.",
  "d.ml": "Machine Learning",
  "d.da": "Analyse de données &amp; BI",
  "d.ds": "Data Science",
  "d.de": "Data Engineering &amp; ETL",
  "d.mlops": "MLOps",
  "d.genai": "IA générative",
  "ml.desc": "Modèles prédictifs sur données tabulaires : méthodes d'ensemble, gradient boosting et évaluation rigoureuse.",
  "da.desc": "Analyse exploratoire, feature engineering et tableaux de bord lisibles par les équipes techniques comme métier.",
  "ds.desc": "De la question métier aux données explorées, puis au modèle entraîné et à des résultats exploitables.",
  "de.desc": "Pipelines ETL, conception SQL et NoSQL, entrepôts de données, traitement batch et temps réel.",
  "mlops.desc": "Entraînement, test, versioning et déploiement automatisés, du prototype à l'API servie.",
  "genai.desc": "Prompt engineering et intégration de LLM dans les applications.",
  "also.label": "Aussi",
  "also.backend": "Backend, web &amp; mobile",
  "also.cloud": "Notions de cloud",
  "also.geo": "Bases de données géospatiales",
  "also.cyber": "Cybersécurité <em>(en apprentissage)</em>",

  "proj.title": "Projets",
  "proj.intro": "Deux stages, un produit freelance, trois projets académiques data.",
  "f.all": "Tous", "f.ml": "ML &amp; MLOps", "f.data": "Data engineering", "f.an": "Analytique &amp; BI", "f.app": "Web &amp; mobile",
  "tag.intern": "Stage", "tag.webmobile": "Web &amp; mobile", "tag.freelance": "Freelance", "tag.analytics": "Analytique",
  "tag.academic": "Académique", "tag.etlbi": "ETL &amp; BI", "tag.streaming": "Streaming", "tag.geo": "Géospatial",
  "repo.view": "Voir le dépôt", "repo.private": "Dépôt privé",

  "p1.title": "Plateforme MLOps de bout en bout pour la prédiction budgétaire bancaire",
  "p1.sum": "Cycle de vie ML complet, de la donnée bancaire brute aux modèles supervisés en production.",
  "p1.b1": "<strong>ETL automatisé</strong> qui ingère et prépare les données bancaires brutes de façon planifiée.",
  "p1.b2": "<strong>Ré-entraînement et arbitrage automatisés :</strong> ré-entraînement périodique, évaluation sur jeux de test et comparaison des versions avant promotion en production.",
  "p1.b3": "<strong>Deux cas d'usage ML :</strong> prévision budgétaire (régression) et classification des clients anomaux (impayés, régularisé).",
  "p1.b4": "<strong>Suivi des expériences</strong> avec MLflow : métriques, artefacts, comparaison de runs.",
  "p1.b5": "<strong>Déploiement :</strong> API FastAPI, Docker, Kubernetes et Nginx en reverse proxy frontal.",
  "p1.b6": "<strong>Dashboard BI en React :</strong> les utilisateurs métier exécutent leurs propres requêtes, diagnostiquent les données financières et suivent les prédictions en direct.",
  "p1.res": "Solution validée au processus de prédiction budgétaire de la banque, avec prédiction des anomalies et aide à la décision. Développée en cycles Extreme Programming, avec des validations régulières avec l'équipe.",

  "p2.title": "Plateforme de gestion de projets et d'aide à la décision",
  "p2.sum": "Une application web pour les chefs de projet et une application Flutter pour les équipes terrain, synchronisées en temps réel.",
  "p2.b1": "<strong>Application web (chefs de projet) :</strong> avancement des projets, tâches organisées en hiérarchies flexibles, calcul automatique de l'avancement global, accès par rôle.",
  "p2.b2": "<strong>Application mobile (équipes terrain, Flutter) :</strong> l'employé consulte ses tâches assignées et saisit un rapport de fin de tâche, synchronisé en direct avec la plateforme web.",
  "p2.res": "Outil adopté par les équipes pour le suivi quotidien des projets. Développé en cycles Extreme Programming, après avoir étudié le fonctionnement réel des équipes terrain et des chefs de projet.",

  "p3.soc": "Boutique téléphonie &amp; parfumerie",
  "p3.title": "Application de gestion et d'analyse des ventes",
  "p3.sum": "Application d'administration Flutter sur Supabase, avec l'analytique réalisée en SQL.",
  "p3.b1": "<strong>Trois onglets :</strong> Produits, Ventes et Analyse.",
  "p3.b2": "<strong>Catalogue flexible :</strong> un arbre de types de produits auto-référencé remplace les colonnes de types séparées : une seule table gère n'importe quelle profondeur (Électronique &gt; Câbles &gt; Type-C).",
  "p3.b3": "<strong>Cohérence côté base de données :</strong> des triggers mettent à jour les totaux des ventes et décrémentent le stock automatiquement.",
  "p3.b4": "<strong>Analytique en SQL :</strong> vues matérialisées et fonctions RPC calculant les KPI, le chiffre d'affaires journalier et cumulé, les classements produits par quantité et par marge, et le CA par catégorie.",
  "p3.b5": "<strong>Sécurité :</strong> accès par rôle avec Row Level Security. Les prix sont figés au moment de la vente, l'historique reste donc exact.",
  "p3.b6": "Graphiques dans l'application (courbe de CA, top produits, camembert par catégorie) et tableau de bord Power BI.",

  "p6.soc": "Module Business Intelligence",
  "p6.title": "ETL et tableau de bord BI sur Northwind : SQL Server, Access &amp; Power BI",
  "p6.sum": "Données SQL Server et Access fusionnées dans un entrepôt en étoile avec Power Query, et un tableau de bord interactif sur trois pages.",
  "p6.b1": "<strong>ETL dans Power Query :</strong> extraction depuis SQL Server et Access (exporté en CSV), nettoyage, fusion et chargement dans les dimensions et la table de fait, chaque ligne étant étiquetée avec son système source.",
  "p6.b2": "<strong>Schéma en étoile :</strong> dimensions Employé, Client et Temps autour d'une table de fait des commandes (4 005 lignes) qui compte les commandes livrées et non livrées.",
  "p6.b3": "<strong>Calendrier généré :</strong> un script Power Query (M) construit chaque mois entre la plus ancienne et la plus récente commande, pour que les trous dans les données apparaissent aussi sur les graphiques temporels.",
  "p6.b4": "<strong>Tableau de bord interactif :</strong> trois pages, une par dimension, avec taux de livraison, top clients, cartes des villes et filtrage croisé entre les graphiques.",
  "p6.b5": "<strong>Analyse Python :</strong> Pandas et Matplotlib pour des graphiques plus poussés (top employés, taux de livraison par année, moyenne mobile sur 3 mois), plus des nuages de points et boîtes à moustaches intégrés dans Power BI.",

  "p4.title": "Pipeline temps réel de taxis : Kafka, MongoDB &amp; Cassandra",
  "p4.sum": "Un flux de taxis new-yorkais, deux bases NoSQL distribuées, comparées côte à côte.",
  "p4.b1": "Brokers Kafka avec un producteur rejouant les trajets de taxis de New York.",
  "p4.b2": "Deux consommateurs parallèles écrivent dans un cluster MongoDB shardé et dans Cassandra, pour comparer le débit et le comportement des requêtes.",
  "p4.b3": "Entièrement conteneurisé avec Docker Compose, avec une petite application web pour inspecter les données.",

  "p5.soc": "SIG",
  "p5.title": "Analyse des points de collecte des déchets : MongoDB &amp; ArcGIS",
  "p5.sum": "Requêtes géospatiales sur de vrais shapefiles urbains pour repérer les zones sous-desservies.",
  "p5.b1": "Shapefiles convertis en JSON et chargés dans MongoDB pour les requêtes géospatiales.",
  "p5.b2": "La densité de points de collecte par zone met en évidence les zones sous-desservies.",
  "p5.b3": "API Express alimentée par de vraies données SIG, avec une carte Leaflet sur un frontend Vite.",

  "sk.title": "Compétences",
  "sk.intro": "Les outils que j'utilise et ma façon de travailler.",
  "g.data": "Data, ML &amp; analytique",
  "g.db": "Bases de données &amp; infrastructure",
  "g.back": "Backend &amp; mobile",
  "g.genai": "IA générative",
  "g.concepts": "Concepts",
  "c1": "Entrepôts de données", "c2": "Modélisation de données", "c3": "Pipelines batch &amp; temps réel",
  "c4": "Architecture SQL &amp; NoSQL", "c5": "Données géospatiales", "c6": "Méthodes d'ensemble &amp; gradient boosting",
  "c7": "Feature engineering", "c8": "Versioning &amp; déploiement de modèles", "c9": "Cloud (IaaS, PaaS, SaaS)",
  "c10": "APIs REST", "c12": "Gestion de projet",
  "c13": "ETL (extraction, transformation, chargement)", "c14": "Conception en schéma en étoile",

  "soft.title": "Soft skills",
  "s1.t": "Communication", "s1.d": "Je vulgarise les sujets techniques pour des audiences métier.",
  "s2.t": "Résolution de problèmes", "s2.d": "Approche méthodique face aux blocages et aux systèmes complexes.",
  "s3.t": "Esprit analytique", "s3.d": "Je confronte mes hypothèses aux données avant de construire dessus.",
  "s4.t": "Travail d'équipe", "s4.d": "Collaboration avec des équipes pluridisciplinaires en stage et en projets universitaires.",
  "s5.t": "Adaptabilité", "s5.d": "Je change rapidement d'outils, de stack ou de contexte projet.",
  "s6.t": "Sens des responsabilités", "s6.d": "Je mène les projets de la planification au déploiement.",
  "s7.t": "Autoformation", "s7.d": "Apprentissage continu, appuyé par des certifications récentes.",
  "s8.t": "Gestion de projet", "s8.d": "Planification, validations itératives et livraison.",

  "lang.title": "Langues",
  "l1": "Arabe", "l1.lv": "Natif",
  "l2": "Anglais", "l2.lv": "Courant",
  "l3": "Français", "l3.lv": "Intermédiaire+",

  "edu.title": "Parcours académique &amp; certifications",
  "edu.intro": "Deux diplômes de l'USTHB, avec deux stages en chemin.",
  "edu.msc": "Master en Big Data Analytics",
  "edu.honors": "Bonne mention",
  "edu.msc.sub": "USTHB · Stage de fin d'études : Bank Al Salam (plateforme MLOps)",
  "edu.bsc": "Licence en Ingénierie des Systèmes d'Information et Logiciels (ISIL)",
  "edu.bsc.sub": "USTHB · Stage de fin d'études : SPA Sonelgaz-Engineering",
  "cert.title": "Certifications",
  "cert1.d": "Déploiement de projets data science à l'échelle de l'entreprise.",
  "cert2.d": "Concepts fondamentaux du cloud : IaaS, PaaS, SaaS.",
  "cert3.d": "Bases de la gestion et de l'analyse de données.",
  "cert.verify": "Vérifier sur Credly",
  "cert7.t": "Formation Cyber Security Operations",
  "cert7.d": "Formation dispensée par Dr. A. Bachir Bouiadjra."
};

const CV_FILES = { en: "assets/Amimer_Abderrahmane_CV_EN.pdf", fr: "assets/Amimer_Abderrahmane_CV.pdf" };
const ROLES = { en: ["Data Scientist", "MLOps Engineer", "Data Analyst"], fr: ["Data Scientist", "Ingénieur MLOps", "Data Analyst"] };
const UI = {
  en: { view: "View details", hide: "Hide details", level: n => `${n} out of 5` },
  fr: { view: "Voir les détails", hide: "Masquer les détails", level: n => `${n} sur 5` }
};

document.addEventListener("DOMContentLoaded", () => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let lang = "en";
    try { if (localStorage.getItem("lang") === "fr") lang = "fr"; } catch (e) {}

    /* ---------- language switching ---------- */
    const i18nEls = document.querySelectorAll("[data-i18n]");
    i18nEls.forEach(el => { el._en = el.innerHTML; });
    const metaDesc = document.getElementById("metaDesc");
    const enTitle = document.title;
    const enDesc = metaDesc ? metaDesc.getAttribute("content") : "";
    const typedEl = document.getElementById("typed");
    const switchButtons = document.querySelectorAll(".lang-switch button");

    function detailsLabel(project) {
        return project.classList.contains("expanded") ? UI[lang].hide : UI[lang].view;
    }

    function applyLang(next) {
        lang = next;
        document.documentElement.lang = lang;
        i18nEls.forEach(el => {
            const t = lang === "fr" ? FR[el.dataset.i18n] : null;
            el.innerHTML = t !== null && t !== undefined ? t : el._en;
        });
        document.title = lang === "fr" ? FR["meta.title"] : enTitle;
        if (metaDesc) metaDesc.setAttribute("content", lang === "fr" ? FR["meta.desc"] : enDesc);
        document.querySelectorAll(".cv-link").forEach(a => a.setAttribute("href", CV_FILES[lang]));
        document.querySelectorAll(".project").forEach(p => {
            const label = p.querySelector(".vd-label");
            if (label) label.textContent = detailsLabel(p);
        });
        document.querySelectorAll(".dots").forEach(el => el.setAttribute("aria-label", UI[lang].level(parseInt(el.dataset.level, 10) || 0)));
        switchButtons.forEach(b => {
            const on = b.dataset.lang === lang;
            b.classList.toggle("active", on);
            b.setAttribute("aria-pressed", String(on));
        });
        if (typedEl && reduceMotion) typedEl.textContent = ROLES[lang][0];
        try { localStorage.setItem("lang", lang); } catch (e) {}
    }

    switchButtons.forEach(b => b.addEventListener("click", () => { if (b.dataset.lang !== lang) applyLang(b.dataset.lang); }));

    /* ---------- navigation: click + scroll spy (desktop and mobile bars) ---------- */
    const navButtons = document.querySelectorAll(".navbutton");
    const targetIds = Array.from(new Set(Array.from(navButtons).map(b => b.dataset.target)));
    const sections = ["welcome", ...targetIds].map(id => document.getElementById(id)).filter(Boolean);

    function setActive(id) {
        navButtons.forEach(b => b.classList.toggle("active", b.dataset.target === id));
    }

    navButtons.forEach(button => {
        button.addEventListener("click", () => {
            const section = document.getElementById(button.dataset.target);
            if (!section) return;
            section.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
            setActive(button.dataset.target);
        });
    });

    function updateActiveSection() {
        const center = window.innerHeight / 2;
        let closest = null;
        let best = Infinity;
        sections.forEach(section => {
            const rect = section.getBoundingClientRect();
            const dist = Math.abs(rect.top + rect.height / 2 - center);
            if (dist < best) { best = dist; closest = section; }
        });
        if (closest) setActive(closest.id === "welcome" ? null : closest.id);
    }
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);
    updateActiveSection();

    /* ---------- hero: rotating target roles (follows current language) ---------- */
    if (typedEl && !reduceMotion) {
        let roleIndex = 0, charIndex = 0, deleting = false;
        (function tick() {
            const roles = ROLES[lang];
            const word = roles[roleIndex % roles.length];
            typedEl.textContent = word.slice(0, charIndex);
            let delay = deleting ? 40 : 85;
            if (!deleting && charIndex >= word.length) { deleting = true; delay = 1600; }
            else if (deleting && charIndex <= 0) { deleting = false; roleIndex = (roleIndex + 1) % roles.length; delay = 350; }
            charIndex += deleting ? -1 : 1;
            setTimeout(tick, delay);
        })();
    }

    /* ---------- reveal on first view ---------- */
    const revealEls = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window && !reduceMotion) {
        const io = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("in");
                    io.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });
        revealEls.forEach((el, i) => {
            el.style.transitionDelay = `${(i % 4) * 60}ms`;
            io.observe(el);
        });
    } else {
        revealEls.forEach(el => el.classList.add("in"));
    }

    /* ---------- hero stat count-up ---------- */
    document.querySelectorAll("[data-count]").forEach(el => {
        const end = parseInt(el.dataset.count, 10);
        if (reduceMotion || isNaN(end)) return;
        el.textContent = "0";
        const io = new IntersectionObserver(([entry]) => {
            if (!entry.isIntersecting) return;
            io.disconnect();
            const start = performance.now();
            const duration = 900;
            (function step(now) {
                const p = Math.min((now - start) / duration, 1);
                el.textContent = Math.round(end * p);
                if (p < 1) requestAnimationFrame(step);
            })(start);
        }, { threshold: 0.6 });
        io.observe(el);
    });

    /* ---------- projects: expand / collapse ---------- */
    document.querySelectorAll(".voirDetailsbtn").forEach(button => {
        const project = button.closest(".project");
        const label = button.querySelector(".vd-label");
        button.addEventListener("click", () => {
            project.classList.toggle("expanded");
            label.textContent = detailsLabel(project);
        });
    });

    /* ---------- projects: filter ---------- */
    const filters = document.querySelectorAll(".filter");
    const projects = document.querySelectorAll(".project");
    filters.forEach(btn => {
        btn.addEventListener("click", () => {
            filters.forEach(f => f.classList.toggle("active", f === btn));
            const wanted = btn.dataset.filter;
            projects.forEach(p => {
                const cats = (p.dataset.cat || "").split(" ");
                p.classList.toggle("hide", wanted !== "all" && !cats.includes(wanted));
            });
        });
    });

    /* ---------- language level dots ---------- */
    document.querySelectorAll(".dots").forEach(el => {
        const level = parseInt(el.dataset.level, 10) || 0;
        for (let i = 1; i <= 5; i++) {
            const dot = document.createElement("i");
            if (i <= level) dot.className = "on";
            el.appendChild(dot);
        }
    });

    applyLang(lang);
});