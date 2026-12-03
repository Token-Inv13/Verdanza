import React from "react";
import { Link } from "react-router-dom";
import type { BlogArticle } from "../types/blog";

// Règle éditoriale du blog: garder des guides durables, centrés sur les catégories, et
// indépendants du stock, des prix, des promos ou des disponibilités temporaires.
export const blogArticles: BlogArticle[] = [
  {
    slug: "cbd-cbda-cbd-total-rapport-analyse",
    title: "CBD, CBDA et CBD total : lire les lignes d'une analyse",
    seoTitle: "CBD, CBDA et CBD total : comprendre l'analyse | Verdanza",
    description: "Distinguer CBD, CBDA et CBD total sur un rapport : comprendre le calcul conventionnel, ses unités et les limites de comparaison.",
    excerpt: "Le CBD total peut être une valeur calculée à partir du CBD et du CBDA. Voici comment lire ces trois lignes sans les additionner deux fois.",
    category: "Guide qualité",
    authorName: "Rédaction Verdanza",
    datePublished: "2026-12-03T08:00:00+01:00",
    dateModified: "2026-12-03T08:00:00+01:00",
    readingTime: "6 min",
    status: "published",
    images: {
      square: "/images/blog/cbd-cbda-cbd-total-rapport-analyse-editorial-1x1.webp",
      landscape: "/images/blog/cbd-cbda-cbd-total-rapport-analyse-editorial-4x3.webp",
      wide: "/images/blog/cbd-cbda-cbd-total-rapport-analyse-editorial-16x9.webp",
    },
    relatedSlugs: ["comment-lire-analyse-cbd", "denominations-cbd-cbn-cbg", "pourcentage-mg-g-ppm-analyse-cbd", "analyse-cbd-nd-lod-loq"],
    links: [
      { to: "/blog/comment-lire-analyse-cbd", label: "Lire une analyse CBD" },
      { to: "/blog/pourcentage-mg-g-ppm-analyse-cbd", label: "Comprendre les unités" },
      { to: "/blog/analyse-cbd-nd-lod-loq", label: "Limites de détection" },
    ],
    blocks: [
      { type: "paragraph", text: <>Un rapport de laboratoire peut afficher séparément le CBD, le CBDA et une ligne « CBD total ». Ces intitulés ne sont pas trois quantités indépendantes à additionner. Selon la méthode présentée, la dernière ligne est une estimation calculée à partir des deux premières, exprimées sur une même base.</> },
      { type: "note", text: <>Le CBD total conventionnel est un indicateur calculé : il ne signifie pas que tout le CBDA est déjà présent sous forme de CBD, ni qu'une conversion complète se produira dans une situation réelle.</> },
      { type: "heading", id: "formes", text: "CBD et CBDA : deux molécules distinctes" },
      { type: "paragraph", text: <>Le CBDA, ou acide cannabidiolique, est une forme acide apparentée au CBD. La transformation chimique appelée décarboxylation peut convertir du CBDA en CBD avec libération de dioxyde de carbone. Les deux molécules ont donc des masses différentes et leurs lignes doivent être lues séparément.</> },
      { type: "paragraph", text: <>Leur proportion dépend de l'échantillon et de son histoire. Une appellation commerciale ou une photographie ne permet pas de retrouver ces valeurs ; elles doivent être rapprochées du rapport et du lot concernés.</> },
      { type: "heading", id: "total", text: "Que signifie le CBD total conventionnel ?" },
      { type: "paragraph", text: <>Dans le calcul décrit par le NIST pour une fraction massique, on additionne le CBD mesuré et le CBDA multiplié par 0,877 : CBD total = CBD + 0,877 × CBDA. Le coefficient représente le rapport des masses molaires des deux molécules, arrondi ; il ne décrit pas une quantité mesurée supplémentaire.</> },
      { type: "paragraph", text: <>À titre purement fictif, pour des valeurs exprimées sur la même base de 1 % de CBD et 10 % de CBDA, ce calcul donne 9,77 % de CBD total conventionnel. Cet exemple illustre seulement une méthode de lecture et ne décrit aucun produit Verdanza.</> },
      { type: "table", table: { caption: "Distinguer les lignes d'un rapport.", headers: ["Ligne", "Lecture", "Limite"], rows: [
        ["CBD", "Résultat correspondant au CBD selon la méthode indiquée.", "Ne comprend pas nécessairement le CBDA."],
        ["CBDA", "Résultat correspondant à la forme acide.", "Ne s'ajoute pas une seconde fois au total calculé."],
        ["CBD total", "Valeur conventionnelle pouvant combiner CBD et CBDA corrigé.", "Vérifier la définition et le calcul du laboratoire."],
      ] } },
      { type: "heading", id: "unites", text: "Comparer les mêmes unités et la même base" },
      { type: "paragraph", text: <>Le calcul exige des valeurs compatibles : par exemple, deux fractions massiques en pourcentage sur une même base. Un résultat exprimé en mg/g doit être converti avant comparaison avec un pourcentage. Il faut aussi vérifier si les chiffres concernent l'échantillon tel que reçu ou une base sèche : mélanger ces bases fausse la lecture.</> },
      { type: "paragraph", text: <>Les arrondis, l'incertitude et les valeurs sous les limites de détection ou de quantification peuvent expliquer des écarts. Une mention « non détecté » n'est pas automatiquement une valeur nulle. Si une ligne manque ou si le calcul n'est pas décrit, demandez au laboratoire comment le total a été établi.</> },
      { type: "heading", id: "verifications", text: "Les points à vérifier sur le document" },
      { type: "list", items: ["identifier l'échantillon, le lot et la date du rapport ;", "repérer séparément les lignes CBD, CBDA et CBD total ;", "lire la méthode et la formule employée pour la ligne totale ;", "comparer des unités et des bases de mesure identiques ;", "tenir compte des limites indiquées et demander une clarification en cas de doute."] },
      { type: "paragraph", text: <>Ce calcul ne dit rien à lui seul des autres cannabinoïdes ou des contaminants et ne permet pas de conclure à la conformité réglementaire du produit. Le THC et ses formes nécessitent une lecture distincte, adaptée au contexte applicable.</> },
      { type: "heading", id: "sources", text: "Sources et périmètre" },
      { type: "paragraph", text: <>Sources consultées le 3 décembre 2026 : le NIST décrit le calcul conventionnel de CBD total pour son matériau de référence ; Santé Canada recommande de documenter les calculs, unités et limites des méthodes. Ces sources expliquent la lecture analytique, sans établir de règle française applicable à un produit particulier.</> },
      { type: "list", items: [
        <a key="nist" href="https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.260-248.pdf" target="_blank" rel="noopener noreferrer">NIST : caractérisation d'un matériau de référence de chanvre</a>,
        <a key="canada" href="https://www.canada.ca/en/health-canada/services/cannabis-regulations-licensed-producers/validating-analytical-methods-cannabis-testing.html" target="_blank" rel="noopener noreferrer">Santé Canada : validation des méthodes d'analyse</a>,
      ] },
      { type: "links", title: "Approfondir la lecture", links: [
        { to: "/blog/comment-lire-analyse-cbd", label: "Lire une analyse CBD" },
        { to: "/blog/denominations-cbd-cbn-cbg", label: "Distinguer les dénominations" },
        { to: "/blog/pourcentage-mg-g-ppm-analyse-cbd", label: "Pourcentage, mg/g et ppm" },
        { to: "/blog/analyse-cbd-nd-lod-loq", label: "Comprendre ND, LOD et LOQ" },
      ] },
    ],
  },
  {
    slug: "analyse-cbd-contaminants-perimetre-recherche",
    title: "Analyse CBD : que couvre une recherche de contaminants ?",
    seoTitle: "Analyse CBD : comprendre les contaminants recherchés | Verdanza",
    description: "Comprendre les familles de contaminants recherchés sur un rapport CBD et les limites d'une analyse selon l'échantillon et la méthode.",
    excerpt: "Un rapport de cannabinoïdes ne décrit pas automatiquement les autres recherches. Voici comment identifier les substances analysées et les limites du document.",
    category: "Guide qualité",
    authorName: "Rédaction Verdanza",
    datePublished: "2026-11-30T08:00:00+01:00",
    dateModified: "2026-11-30T08:00:00+01:00",
    readingTime: "6 min",
    status: "published",
    images: {
      square: "/images/blog/analyse-cbd-contaminants-perimetre-recherche-editorial-1x1.webp",
      landscape: "/images/blog/analyse-cbd-contaminants-perimetre-recherche-editorial-4x3.webp",
      wide: "/images/blog/analyse-cbd-contaminants-perimetre-recherche-editorial-16x9.webp",
    },
    relatedSlugs: ["comment-lire-analyse-cbd", "analyse-cbd-nd-lod-loq", "analyse-cbd-laboratoire-echantillon-rapport", "accreditation-laboratoire-portee-analyse-cbd"],
    links: [
      { to: "/qualite-conformite", label: "Qualité et conformité" },
      { to: "/blog/comment-lire-analyse-cbd", label: "Lire une analyse CBD" },
      { to: "/blog/analyse-cbd-nd-lod-loq", label: "Comprendre ND, LOD et LOQ" },
    ],
    blocks: [
      { type: "paragraph", text: <>Un document de laboratoire peut indiquer les teneurs en CBD et en THC d'un échantillon. Il peut aussi contenir des recherches distinctes portant sur d'autres substances ou sur des micro-organismes. Ces volets ne sont pas interchangeables : pour savoir ce qui a été contrôlé, il faut lire les analyses réellement indiquées sur le rapport.</> },
      { type: "note", text: <>Un résultat non détecté concerne une recherche, une méthode et un échantillon précis. Il ne prouve pas l'absence universelle de contaminants ni, à lui seul, la conformité de tout un lot.</> },
      { type: "heading", id: "familles", text: "Plusieurs familles, plusieurs questions" },
      { type: "paragraph", text: <>Les recherches possibles varient selon le produit, le laboratoire et la demande. Un rapport peut présenter des résidus de pesticides, des éléments traces métalliques, des mycotoxines ou des analyses microbiologiques. Les mycotoxines sont des substances produites par certains champignons ; les rechercher n'est pas la même chose que rechercher des micro-organismes.</> },
      { type: "table", table: { caption: "Exemples de recherches à distinguer sur un rapport.", headers: ["Recherche", "Ce que le rapport peut préciser", "À ne pas supposer"], rows: [
        ["Pesticides", "Les substances incluses dans la méthode et leurs résultats.", "Que tous les pesticides possibles ont été recherchés."],
        ["Éléments traces métalliques", "Les éléments mesurés et les unités de résultat.", "Qu'un résultat couvre les éléments non cités."],
        ["Mycotoxines", "Les toxines ciblées par l'analyse.", "Qu'une recherche de toxines remplace une analyse microbiologique."],
        ["Microbiologie", "Les organismes ou groupes recherchés et la méthode.", "Que tous les micro-organismes sont couverts."],
      ] } },
      { type: "paragraph", text: <>Ces familles sont des exemples de paramètres possibles, pas une affirmation qu'ils sont présents dans un produit ou recherchés sur chaque rapport. La liste des substances, la nature de l'échantillon et les méthodes permettent de comprendre le périmètre réel.</> },
      { type: "heading", id: "resultats", text: "Une absence de ligne n'est pas un résultat" },
      { type: "paragraph", text: <>Si un paramètre ne figure pas dans le document, il peut ne pas avoir été recherché, ou les résultats peuvent se trouver dans un autre rapport. Il ne faut pas le considérer comme absent sur cette seule base. Demandez le détail au fournisseur ou au laboratoire si cette information est importante pour votre lecture.</> },
      { type: "paragraph", text: <>La mention « non détecté » doit être interprétée avec la limite de détection et les explications du laboratoire. Une valeur inférieure à la limite de quantification n'est pas nécessairement nulle. Les unités et la base de mesure doivent également être comprises avant toute comparaison entre documents.</> },
      { type: "heading", id: "echantillon", text: "Relier le rapport à son échantillon" },
      { type: "paragraph", text: <>Vérifiez l'identité du laboratoire, la date, la nature de l'échantillon et les éléments de traçabilité disponibles. Lorsque plusieurs documents sont fournis, assurez-vous qu'ils concernent le même lot ou échantillon avant de rapprocher leurs résultats. Un essai sur un échantillon ne démontre pas automatiquement que chaque unité du lot est identique.</> },
      { type: "paragraph", text: <>Une accréditation peut concerner certaines analyses seulement. Consultez la portée et les indications du rapport pour savoir si l'essai précis est couvert : un logo ne certifie pas automatiquement l'ensemble des résultats ni le produit.</> },
      { type: "heading", id: "verifications", text: "Les questions utiles avant de conclure" },
      { type: "list", items: ["quelles substances ou quels organismes sont nommément recherchés ?", "quelle est la nature de l'échantillon et comment est-il relié au lot ?", "quelles méthodes, unités et limites de détection ou de quantification sont indiquées ?", "les résultats sont-ils regroupés dans un seul document ou répartis entre plusieurs rapports ?", "si une accréditation est mentionnée, quels essais couvre-t-elle réellement ?"] },
      { type: "paragraph", text: <>Les seuils et obligations dépendent notamment de la catégorie du produit et du cadre applicable. Ce guide ne fixe aucun seuil et ne permet pas de déduire le statut réglementaire d'un produit à partir d'une seule analyse.</> },
      { type: "heading", id: "sources", text: "Sources et périmètre" },
      { type: "paragraph", text: <>Sources consultées le 30 novembre 2026 : l'Anses présente différentes familles de dangers analysés dans les aliments ; le Cofrac décrit les exigences applicables aux rapports des laboratoires accrédités. La référence alimentaire sert ici à distinguer des familles d'analyses, sans qualifier les produits CBD d'aliments ni transposer leurs seuils.</> },
      { type: "list", items: [
        <a key="anses" href="https://www.anses.fr/fr/presentation-missions-du-laboratoire-securite-aliments" target="_blank" rel="noopener noreferrer">Anses : missions du laboratoire de sécurité des aliments</a>,
        <a key="cofrac" href="https://tools.cofrac.fr/documentation/LAB-REF-02-%282017%29" target="_blank" rel="noopener noreferrer">Cofrac : exigences pour les laboratoires accrédités</a>,
      ] },
      { type: "links", title: "Approfondir la lecture", links: [
        { to: "/blog/comment-lire-analyse-cbd", label: "Lire une analyse CBD" },
        { to: "/blog/analyse-cbd-nd-lod-loq", label: "Non détecté, LOD et LOQ" },
        { to: "/blog/analyse-cbd-laboratoire-echantillon-rapport", label: "Échantillon et rapport" },
        { to: "/blog/accreditation-laboratoire-portee-analyse-cbd", label: "Portée d'accréditation" },
      ] },
    ],
  },
  {
    slug: "graines-fleurs-cbd-pollinisation-observation",
    title: "Graines dans une fleur CBD : que peut-on en déduire ?",
    seoTitle: "Graines dans une fleur CBD : comprendre | Verdanza",
    description: "Comprendre comment une graine peut apparaître dans une fleur de chanvre et pourquoi son observation ne révèle pas la composition du lot.",
    excerpt: "Une graine peut être liée à la pollinisation d'une fleur de chanvre. Sa présence ne permet pas de déduire une teneur en cannabinoïdes.",
    category: "Guide botanique",
    authorName: "Rédaction Verdanza",
    datePublished: "2026-11-26T08:00:00+01:00",
    dateModified: "2026-11-26T08:00:00+01:00",
    readingTime: "5 min",
    status: "published",
    images: {
      square: "/images/blog/graines-fleurs-cbd-pollinisation-observation-editorial-1x1.webp",
      landscape: "/images/blog/graines-fleurs-cbd-pollinisation-observation-editorial-4x3.webp",
      wide: "/images/blog/graines-fleurs-cbd-pollinisation-observation-editorial-16x9.webp",
    },
    relatedSlugs: ["bractees-stigmates-fleurs-cbd", "chanvre-graines-fibres-feuilles-fleurs", "aspect-fleur-cbd-couleur-structure", "comment-lire-analyse-cbd"],
    links: [
      { to: "/blog/bractees-stigmates-fleurs-cbd", label: "Bractées et stigmates" },
      { to: "/blog/chanvre-graines-fibres-feuilles-fleurs", label: "Les parties du chanvre" },
      { to: "/blog/comment-lire-analyse-cbd", label: "Lire une analyse" },
    ],
    blocks: [
      { type: "paragraph", text: <>Il arrive d'observer ce qui ressemble à une petite graine parmi les éléments d'une fleur de chanvre. Cette observation soulève une question botanique : comment une graine peut-elle se former dans une fleur ? Elle ne suffit cependant pas à identifier l'origine exacte de la pollinisation ni à caractériser le lot.</> },
      { type: "note", text: <>Une graine visible, ou son absence, ne permet pas de mesurer le CBD ou le THC, de certifier la conformité ni d'évaluer à elle seule la qualité d'une fleur.</> },
      { type: "heading", id: "pollinisation", text: "De la pollinisation à la formation d'une graine" },
      { type: "paragraph", text: <>La pollinisation correspond au transfert de pollen vers les structures reproductrices femelles d'une fleur. Chez le chanvre, le vent peut transporter le pollen. Après pollinisation et fécondation, une graine peut se développer dans la fleur ; une fleur non fécondée ne suit pas ce même processus.</> },
      { type: "paragraph", text: <>Le chanvre peut porter des fleurs mâles et femelles sur des plantes distinctes, mais il existe aussi des plantes portant les deux types de fleurs. L'observation d'une graine isolée ne permet pas de savoir d'où vient le pollen ni dans quelles circonstances il a atteint la fleur.</> },
      { type: "heading", id: "observer", text: "Observer sans identifier trop vite" },
      { type: "paragraph", text: <>Une fleur séchée rassemble plusieurs structures végétales, notamment des bractées et des stigmates. Un petit élément clair ou arrondi n'est pas nécessairement une graine : sa forme, sa couleur et son état peuvent varier. Une photographie ou une observation rapide ne permet pas toujours de l'identifier avec certitude.</> },
      { type: "table", table: { caption: "Distinguer l'observation de ce qu'elle ne démontre pas.", headers: ["Repère", "Ce qu'il décrit", "Limite"], rows: [
        ["Graine observée", "Un élément lié à la reproduction de la plante, si l'identification est correcte.", "Elle ne révèle pas à elle seule l'origine du pollen."],
        ["Bractée", "Une structure végétale associée à la fleur.", "Son aspect ne prouve pas à lui seul la présence d'une graine."],
        ["Analyse", "Des mesures faites sur un échantillon dans un cadre donné.", "Elle ne se déduit pas de l'apparence d'une graine."],
      ] } },
      { type: "heading", id: "limites", text: "Ce que la présence ou l'absence ne prouve pas" },
      { type: "paragraph", text: <>Une graine n'indique ni le pourcentage de cannabinoïdes ni la conformité d'un produit. Inversement, ne pas en voir ne constitue pas une preuve de composition ou de qualité. Les résultats d'une analyse concernent un échantillon et doivent être rapprochés des informations de lot disponibles.</> },
      { type: "paragraph", text: <>La présence de graines peut modifier la présentation d'une fleur, et les attentes à ce sujet peuvent varier. Une seule observation ne permet pas d'établir la proportion de graines dans l'ensemble d'un lot ou de comparer objectivement deux productions.</> },
      { type: "heading", id: "question", text: "En cas de question sur une commande" },
      { type: "list", items: ["relever la référence et le numéro de lot lorsqu'ils sont disponibles ;", "distinguer un élément identifié avec certitude d'une simple ressemblance ;", "conserver les informations de commande et, si utile, une photographie nette ;", "contacter le vendeur pour obtenir des précisions sur la présentation du lot ;", "consulter le rapport d'analyse pertinent pour les mesures qu'il couvre, sans interpréter la composition à partir d'une photo."] },
      { type: "heading", id: "sources", text: "Sources et périmètre" },
      { type: "paragraph", text: <>Sources consultées le 26 novembre 2026 : les ressources de l'université de Californie à Davis sur les organes reproducteurs du chanvre et de l'université du Missouri sur sa biologie. Elles décrivent la plante de façon générale et ne permettent pas de conclure sur un lot particulier.</> },
      { type: "list", items: [
        <a key="davis" href="https://hemp.ucdavis.edu/hemp-reproductive-plant-parts" target="_blank" rel="noopener noreferrer">UC Davis : organes reproducteurs du chanvre</a>,
        <a key="missouri" href="https://extension.missouri.edu/publications/mx80" target="_blank" rel="noopener noreferrer">University of Missouri Extension : biologie du chanvre</a>,
      ] },
      { type: "links", title: "Poursuivre la lecture", links: [
        { to: "/blog/bractees-stigmates-fleurs-cbd", label: "Reconnaître bractées et stigmates" },
        { to: "/blog/chanvre-graines-fibres-feuilles-fleurs", label: "Distinguer les parties du chanvre" },
        { to: "/blog/aspect-fleur-cbd-couleur-structure", label: "Lire l'aspect d'une fleur" },
        { to: "/blog/comment-lire-analyse-cbd", label: "Comprendre une analyse CBD" },
      ] },
    ],
  },
  {
    slug: "trier-emballages-commande-cbd",
    title: "Emballages CBD : comment lire les consignes de tri ?",
    seoTitle: "Emballages CBD : lire les consignes de tri | Verdanza",
    description: "Comprendre l'Info-tri, distinguer les éléments d'un emballage CBD vide et trouver les consignes locales sans présumer de leur recyclage.",
    excerpt: "Carton, sachet ou pot : les consignes peuvent concerner chaque élément séparément. Voici comment les lire et vérifier leur destination.",
    category: "Guide pratique",
    authorName: "Rédaction Verdanza",
    datePublished: "2026-11-23T08:00:00+01:00",
    dateModified: "2026-11-23T08:00:00+01:00",
    readingTime: "5 min",
    status: "published",
    images: {
      square: "/images/blog/trier-emballages-commande-cbd-editorial-1x1.webp",
      landscape: "/images/blog/trier-emballages-commande-cbd-editorial-4x3.webp",
      wide: "/images/blog/trier-emballages-commande-cbd-editorial-16x9.webp",
    },
    relatedSlugs: ["emballage-cbd-contenant-fermeture", "reception-commande-cbd-verifications", "etiquette-numero-lot-cbd-tracabilite", "conserver-fleurs-resines-cbd"],
    links: [
      { to: "/blog/emballage-cbd-contenant-fermeture", label: "Contenants et fermetures" },
      { to: "/blog/reception-commande-cbd-verifications", label: "Vérifier sa commande" },
      { to: "/blog/etiquette-numero-lot-cbd-tracabilite", label: "Étiquette et traçabilité" },
    ],
    blocks: [
      { type: "paragraph", text: <>Une commande de CBD peut comporter plusieurs éléments d'emballage. Une fois ceux-ci vides, leur destination dépend de leur nature et des consignes applicables localement. Lire les indications présentes sur chaque emballage aide à distinguer un carton, un sachet ou un pot, sans supposer qu'ils suivent tous le même parcours.</> },
      { type: "note", text: <>Les exemples décrivent des formats possibles, sans affirmer qu'ils sont utilisés pour une commande Verdanza donnée. Trier un emballage ne garantit pas à lui seul qu'il sera recyclé.</> },
      { type: "heading", id: "info-tri", text: "Repérer et lire l'Info-tri" },
      { type: "paragraph", text: <>Le symbole Triman indique qu'un produit ou son emballage fait l'objet d'une règle de tri. L'Info-tri associée précise les éléments concernés et leur destination. Selon le format, ces indications peuvent se trouver sur l'emballage ou être accessibles autrement : recherchez-les avant de séparer les éléments.</> },
      { type: "paragraph", text: <>Un même ensemble peut comprendre un contenant et une fermeture. Lisez la consigne qui s'applique à chacun plutôt que de déduire leur destination de leur couleur ou de leur apparence. Une mention de tri n'est pas une preuve que toutes les matières seront effectivement recyclées.</> },
      { type: "heading", id: "elements", text: "Distinguer les éléments sans généraliser" },
      { type: "table", table: { caption: "Exemples de points à vérifier sur des emballages vides.", headers: ["Élément éventuel", "Repère", "Vérification utile"], rows: [
        ["Boîte ou carton", "Le carton relève généralement de la collecte des emballages.", "Consulter les consignes locales, notamment pour un carton volumineux."],
        ["Sachet ou film", "Les emballages en plastique vont dans la collecte des emballages.", "Lire l'Info-tri et ne pas déduire la recyclabilité de la seule matière apparente."],
        ["Pot en verre", "Un emballage en verre vide relève de la collecte du verre.", "Vérifier séparément la consigne pour sa fermeture."],
        ["Couvercle ou autre élément", "Sa matière et sa destination peuvent différer du contenant.", "Suivre l'Info-tri et les indications locales."],
      ] } },
      { type: "paragraph", text: <>Ces repères concernent les emballages ménagers : ils ne s'appliquent pas automatiquement à tous les objets en verre ou en plastique. Les couleurs des bacs et les modalités de collecte peuvent varier. En cas de doute, la collectivité locale ou le service de l'ADEME permet de vérifier la consigne pour l'objet concerné.</> },
      { type: "heading", id: "gestes", text: "Quelques gestes pour faciliter le tri" },
      { type: "list", items: ["attendre que l'emballage soit vide ; il n'est pas nécessaire de le laver avant le tri ;", "lire l'Info-tri du contenant et de ses éléments, puis suivre les indications de séparation ;", "ne pas imbriquer les emballages les uns dans les autres lorsqu'ils vont à la collecte des emballages ;", "vérifier les consignes de la commune si le bac ou le point de collecte n'est pas clairement indiqué ;", "conserver les informations de commande et de lot aussi longtemps qu'elles peuvent être utiles avant de jeter un élément qui les porte."] },
      { type: "paragraph", text: <>Il n'est pas nécessaire de retirer systématiquement une étiquette collée ou de découper un emballage pour interpréter sa matière. Les indications locales et celles figurant sur l'emballage priment sur une estimation visuelle.</> },
      { type: "heading", id: "sources", text: "Sources et périmètre" },
      { type: "paragraph", text: <>Sources consultées le 23 novembre 2026 : le ministère chargé de l'environnement présente le Triman et l'Info-tri ; l'ADEME décrit les principales consignes de tri des emballages ménagers. Les modalités locales restent à vérifier pour chaque lieu de collecte.</> },
      { type: "list", items: [
        <a key="ministere" href="https://www.ecologie.gouv.fr/info-tri" target="_blank" rel="noopener noreferrer">Ministère : comprendre l'Info-tri</a>,
        <a key="ademe" href="https://quefairedemesdechets.ademe.fr/categories/emballages/" target="_blank" rel="noopener noreferrer">ADEME : les emballages</a>,
        <a key="tri" href="https://quefairedemesdechets.ademe.fr/reduction-des-dechets/tri-poubelle-jaune/" target="_blank" rel="noopener noreferrer">ADEME : les consignes de tri</a>,
      ] },
      { type: "links", title: "Poursuivre la lecture", links: [
        { to: "/blog/emballage-cbd-contenant-fermeture", label: "Comprendre contenants et fermetures" },
        { to: "/blog/reception-commande-cbd-verifications", label: "Vérifier sa commande à réception" },
        { to: "/blog/etiquette-numero-lot-cbd-tracabilite", label: "Étiquette et numéro de lot" },
      ] },
    ],
  },
  {
    slug: "fleurs-cbd-volume-masse-structure",
    title: "Fleurs CBD : pourquoi le volume ne suffit pas à estimer la masse",
    seoTitle: "Fleurs CBD : volume, masse et structure | Verdanza",
    description: "Comprendre pourquoi deux ensembles de fleurs CBD de même masse peuvent occuper des volumes différents, et les limites d'une comparaison visuelle.",
    excerpt: "Une tête plus volumineuse ne pèse pas nécessairement davantage. La structure des fleurs et les espaces entre elles comptent aussi.",
    category: "Guide produits",
    authorName: "Rédaction Verdanza",
    datePublished: "2026-11-19T15:10:00+01:00",
    dateModified: "2026-11-19T15:10:00+01:00",
    readingTime: "6 min",
    status: "published",
    images: {
      square: "/images/blog/fleurs-cbd-volume-masse-structure-editorial-1x1.webp",
      landscape: "/images/blog/fleurs-cbd-volume-masse-structure-editorial-4x3.webp",
      wide: "/images/blog/fleurs-cbd-volume-masse-structure-editorial-16x9.webp",
    },
    relatedSlugs: ["calibre-fleurs-cbd-taille-tetes", "poids-net-brut-tare-commande-cbd", "aspect-fleur-cbd-couleur-structure", "photos-fleurs-cbd-lumiere-echelle"],
    links: [
      { to: "/fleurs-cbd", label: "Voir les fleurs CBD" },
      { to: "/blog/calibre-fleurs-cbd-taille-tetes", label: "Comprendre le calibre" },
      { to: "/blog/poids-net-brut-tare-commande-cbd", label: "Poids net et tare" },
    ],
    blocks: [
      { type: "paragraph", text: <>Deux sachets de fleurs CBD indiquant la même masse nette peuvent paraître plus ou moins remplis. De même, une grande tête peut sembler plus légère qu'une tête plus compacte. La quantité de matière et la place occupée sont deux informations différentes : l'une ne se déduit pas de l'autre à l'œil nu.</> },
      { type: "note", text: <>Un volume apparent ou une structure compacte ne permettent pas de mesurer le CBD ou le THC, ni de certifier la qualité ou la conformité d'un lot.</> },
      { type: "heading", id: "masse-volume", text: "Masse et volume : deux grandeurs distinctes" },
      { type: "paragraph", text: <>La masse est une grandeur mesurée, par exemple en grammes. Le volume décrit l'espace occupé. La masse volumique relie une masse à un volume défini ; encore faut-il préciser la matière et la façon dont ce volume est déterminé.</> },
      { type: "paragraph", text: <>Pour un ensemble de fleurs disposées dans un contenant, le volume apparent comprend également des espaces d'air entre les morceaux. Il varie selon la forme des fleurs et leur disposition : il ne correspond pas simplement au volume de matière végétale seule.</> },
      { type: "table", table: { caption: "Repères pour comparer sans raccourci.", headers: ["Repère", "Ce qu'il décrit", "Ce qu'il ne dit pas seul"], rows: [
        ["Masse nette", "La masse du produit sans son emballage.", "La place exacte qu'il occupera dans un contenant."],
        ["Volume apparent", "L'espace occupé par un ensemble, vides compris.", "La masse exacte ni la composition des fleurs."],
        ["Calibre", "Une indication sur la taille des têtes.", "Une masse identique pour toutes les fleurs."],
      ] } },
      { type: "heading", id: "structure", text: "Une structure plus ou moins ouverte" },
      { type: "paragraph", text: <>Une fleur peut présenter une structure visuellement compacte ou plus aérée. Sa forme, ses petites feuilles, sa tige et sa manucure contribuent aussi à l'apparence générale. Plusieurs petites têtes peuvent se disposer autrement qu'une seule grande, même à masse nette égale.</> },
      { type: "paragraph", text: <>Le volume apparent dépend également de l'organisation dans le contenant. Les différences de matière et d'humidité peuvent aussi compliquer les comparaisons. Une impression de volume, sans mesure adaptée et sans contexte, ne permet pas de calculer la masse nette.</> },
      { type: "heading", id: "calibre", text: "Ne pas confondre calibre et quantité" },
      { type: "paragraph", text: <>Le calibre décrit la taille ou la présentation des têtes ; la quantité nette indique une masse de produit. Une fleur plus grande n'est pas forcément plus lourde si sa structure diffère. À l'inverse, plusieurs petites fleurs peuvent totaliser la même masse qu'une grande sans occuper exactement le même espace.</> },
      { type: "paragraph", text: <>Le guide sur la tare explique une autre distinction : la masse d'un sachet, d'un pot ou d'un colis ne doit pas être confondue avec celle du contenu. Une photo d'emballage ne permet pas non plus de vérifier une quantité.</> },
      { type: "heading", id: "comparaison", text: "Comparer ce qui peut réellement l'être" },
      { type: "list", items: ["vérifier la masse nette et son unité sur les informations disponibles ;", "distinguer la taille individuelle des têtes de la masse de l'ensemble ;", "tenir compte de l'échelle et de l'angle sur les photographies ;", "ne pas attribuer une teneur en cannabinoïdes à une forme ou à un volume ;", "consulter les informations de lot et les documents d'analyse lorsqu'ils sont disponibles."] },
      { type: "paragraph", text: <>L'aspect reste un repère descriptif, pas un classement automatique. En cas de question sur la quantité reçue, conservez les informations de commande et contactez le vendeur ; une estimation visuelle ne remplace pas une mesure appropriée.</> },
      { type: "heading", id: "sources", text: "Sources et limites" },
      { type: "paragraph", text: <>Sources consultées le 19 novembre 2026 : le NIST définit la masse volumique comme une masse rapportée à un volume ; une recherche universitaire sur la biomasse florale de chanvre illustre l'intérêt de distinguer masse et volume apparent. Ces références ne valident ni un produit ni une méthode de comparaison visuelle.</> },
      { type: "list", items: [
        <a key="nist" href="https://www.nist.gov/glossary-term/21726" target="_blank" rel="noopener noreferrer">NIST : définition de la masse volumique</a>,
        <a key="kentucky" href="https://uknowledge.uky.edu/bae_etds/96/" target="_blank" rel="noopener noreferrer">Université du Kentucky : étude de la biomasse florale de chanvre</a>,
      ] },
      { type: "links", title: "Poursuivre la lecture", links: [
        { to: "/blog/calibre-fleurs-cbd-taille-tetes", label: "Calibre et taille des têtes" },
        { to: "/blog/poids-net-brut-tare-commande-cbd", label: "Poids net, poids brut et tare" },
        { to: "/blog/aspect-fleur-cbd-couleur-structure", label: "Observer la structure d'une fleur" },
        { to: "/blog/photos-fleurs-cbd-lumiere-echelle", label: "Photos, lumière et échelle" },
      ] },
    ],
  },
  {
    slug: "accreditation-laboratoire-portee-analyse-cbd",
    title: "Analyse CBD : que signifie la portée d'accréditation d'un laboratoire ?",
    seoTitle: "Accréditation et analyses CBD : comprendre la portée | Verdanza",
    description: "Comprendre la portée d'accréditation d'un laboratoire et vérifier si une analyse CBD précise est couverte, sans confondre accréditation et certification du produit.",
    excerpt: "Une accréditation concerne des activités définies, pas automatiquement chaque analyse ou chaque produit. Voici les points à vérifier sur un rapport.",
    category: "Guide qualité",
    authorName: "Rédaction Verdanza",
    datePublished: "2026-11-16T08:00:00+01:00",
    dateModified: "2026-11-16T08:00:00+01:00",
    readingTime: "6 min",
    status: "published",
    images: {
      square: "/images/blog/accreditation-laboratoire-portee-analyse-cbd-editorial-1x1.webp",
      landscape: "/images/blog/accreditation-laboratoire-portee-analyse-cbd-editorial-4x3.webp",
      wide: "/images/blog/accreditation-laboratoire-portee-analyse-cbd-editorial-16x9.webp",
    },
    relatedSlugs: ["analyse-cbd-laboratoire-echantillon-rapport", "comment-lire-analyse-cbd", "chromatogramme-analyse-cbd-pics", "etiquette-numero-lot-cbd-tracabilite"],
    links: [
      { to: "/qualite-conformite", label: "Qualité et conformité" },
      { to: "/blog/analyse-cbd-laboratoire-echantillon-rapport", label: "Vérifier un rapport" },
      { to: "/blog/comment-lire-analyse-cbd", label: "Lire une analyse CBD" },
    ],
    blocks: [
      { type: "paragraph", text: <>Un rapport d'analyse CBD peut mentionner l'accréditation du laboratoire. Cette information apporte un contexte utile, mais elle ne signifie pas automatiquement que tous les essais présentés sont couverts. Pour la comprendre, il faut examiner l'organisme, l'activité concernée et le rapport lui-même.</> },
      { type: "note", text: <>L'accréditation concerne des activités d'évaluation définies. Elle ne constitue pas une certification automatique du produit, de sa conformité ou de l'ensemble d'un lot.</> },
      { type: "heading", id: "accreditation", text: "Accréditer un laboratoire n'est pas certifier un produit" },
      { type: "paragraph", text: <>En France, le Cofrac évalue et accrédite notamment des laboratoires pour des activités précises. Cette reconnaissance porte sur la compétence et le respect d'exigences applicables à ces activités. Elle ne s'applique pas directement aux produits mis sur le marché.</> },
      { type: "paragraph", text: <>Une certification de produit est une démarche distincte, fondée sur des exigences et un dispositif spécifiques. Voir le nom d'un organisme d'accréditation sur un document ne permet donc pas de conclure, sans autre élément, que le produit est certifié ou que chaque résultat est couvert.</> },
      { type: "heading", id: "portee", text: "La portée décrit le périmètre reconnu" },
      { type: "paragraph", text: <>La portée d'accréditation décrit les activités pour lesquelles l'organisme est reconnu. Pour un laboratoire, elle peut préciser les types d'échantillons, les analyses et les principes ou méthodes concernés. Il faut comparer ce périmètre à l'essai précis indiqué sur le rapport, sans supposer qu'une accréditation s'étend à toutes les prestations du laboratoire.</> },
      { type: "paragraph", text: <>Certaines portées sont dites flexibles et peuvent s'accompagner d'une liste détaillée tenue à jour par le laboratoire. Lorsque le document public ne permet pas de trancher, demandez au laboratoire la portée détaillée applicable et la confirmation pour l'analyse concernée.</> },
      { type: "table", table: { caption: "Distinguer les éléments à vérifier.", headers: ["Élément", "Question utile", "Limite"], rows: [
        ["Organisme et site", "Qui a réalisé l'essai et où ?", "Un nom seul ne précise pas les activités couvertes."],
        ["Portée", "L'échantillon et l'essai y correspondent-ils ?", "La portée peut évoluer et nécessiter un détail complémentaire."],
        ["Rapport", "Le résultat est-il indiqué comme couvert ou non ?", "Une mention générale ne suffit pas toujours à interpréter chaque ligne."],
      ] } },
      { type: "heading", id: "lecture", text: "Lire le rapport et vérifier la situation" },
      { type: "paragraph", text: <>Recherchez l'identité du laboratoire, le numéro d'accréditation éventuel, le site et la date du rapport. Pour un rapport faisant référence à l'accréditation Cofrac, les résultats non couverts doivent être identifiés selon les règles applicables. Lisez les notes et légendes associées à chaque essai, puis rapprochez-les de la portée et de sa période de validité.</> },
      { type: "list", items: ["consulter l'annuaire du Cofrac avec le nom ou le numéro d'accréditation ;", "vérifier le statut et le site concernés, ainsi que les éventuelles suspensions ou retraits ;", "rechercher l'essai, la nature de l'échantillon et la méthode dans la portée applicable ;", "lire les mentions relatives aux résultats non couverts sur le rapport ;", "demander une clarification au laboratoire lorsqu'un point ou une date reste incertain."] },
      { type: "paragraph", text: <>Le statut publié aujourd'hui ne prouve pas à lui seul quelle était la situation à une date antérieure. Pour un rapport plus ancien ou une portée détaillée difficile à interpréter, sollicitez les informations applicables à la date de l'essai auprès du laboratoire ou de l'organisme d'accréditation.</> },
      { type: "heading", id: "echantillon", text: "Un résultat reste lié à l'échantillon analysé" },
      { type: "paragraph", text: <>Un essai et un prélèvement sont des activités distinctes. Même si un essai est couvert par une accréditation, il faut examiner le rôle du prélèvement, l'identité de l'échantillon et sa relation documentée avec le lot. Le seul logo sur un rapport ne démontre pas que chaque unité d'un lot possède exactement le même résultat.</> },
      { type: "paragraph", text: <>Les laboratoires établis hors de France peuvent relever d'autres organismes d'accréditation. Leurs documents et les accords de reconnaissance doivent être examinés dans leur contexte ; l'absence d'un numéro Cofrac n'est pas, à elle seule, la preuve d'un défaut d'analyse.</> },
      { type: "heading", id: "sources", text: "Sources et périmètre" },
      { type: "paragraph", text: <>Sources consultées le 16 novembre 2026 : informations du Cofrac sur l'accréditation, son annuaire et les exigences relatives aux rapports de laboratoire. Elles expliquent ici une méthode de lecture, sans certifier un produit ni conclure sur une obligation applicable à un cas particulier.</> },
      { type: "list", items: [
        <a key="portee" href="https://www.cofrac.fr/a-propos-du-cofrac/nos-services/delivrer-des-accreditations-cofrac" target="_blank" rel="noopener noreferrer">Cofrac : délivrer des accréditations</a>,
        <a key="annuaire" href="https://tools.cofrac.fr/fr/easysearch" target="_blank" rel="noopener noreferrer">Cofrac : rechercher un organisme accrédité</a>,
        <a key="exigences" href="https://tools.cofrac.fr/documentation/LAB-REF-02-%282017%29" target="_blank" rel="noopener noreferrer">Cofrac : exigences pour les laboratoires</a>,
      ] },
      { type: "links", title: "Approfondir la lecture", links: [
        { to: "/blog/analyse-cbd-laboratoire-echantillon-rapport", label: "Laboratoire, échantillon et rapport" },
        { to: "/blog/comment-lire-analyse-cbd", label: "Lire une analyse CBD" },
        { to: "/blog/chromatogramme-analyse-cbd-pics", label: "Comprendre un chromatogramme" },
        { to: "/blog/etiquette-numero-lot-cbd-tracabilite", label: "Étiquette et numéro de lot" },
      ] },
    ],
  },
  {
    slug: "chromatogramme-analyse-cbd-pics",
    title: "Analyse CBD : comprendre un chromatogramme et ses pics",
    seoTitle: "Chromatogramme CBD : comprendre les pics | Verdanza",
    description: "Pics, temps de rétention et étalonnage : comprendre les limites de lecture d'un chromatogramme associé à une analyse CBD.",
    excerpt: "Une courbe de laboratoire n'est pas un tableau de teneurs. Voici comment lire ses principaux repères sans surinterpréter les pics.",
    category: "Guide qualité",
    authorName: "Rédaction Verdanza",
    datePublished: "2026-11-12T08:00:00+01:00",
    dateModified: "2026-11-12T08:00:00+01:00",
    readingTime: "6 min",
    status: "published",
    images: {
      square: "/images/blog/chromatogramme-analyse-cbd-pics-editorial-1x1.webp",
      landscape: "/images/blog/chromatogramme-analyse-cbd-pics-editorial-4x3.webp",
      wide: "/images/blog/chromatogramme-analyse-cbd-pics-editorial-16x9.webp",
    },
    relatedSlugs: ["analyse-cbd-laboratoire-echantillon-rapport", "comment-lire-analyse-cbd", "analyse-cbd-nd-lod-loq", "incertitude-mesure-arrondis-analyse-cbd"],
    links: [
      { to: "/qualite-conformite", label: "Qualité et conformité" },
      { to: "/blog/comment-lire-analyse-cbd", label: "Lire une analyse CBD" },
      { to: "/blog/analyse-cbd-laboratoire-echantillon-rapport", label: "Laboratoire et rapport" },
    ],
    blocks: [
      { type: "paragraph", text: <>Un rapport sur un échantillon de CBD peut être accompagné d'une courbe appelée chromatogramme. Elle représente un signal enregistré au cours d'une analyse, mais ne se lit pas comme une liste directe de pourcentages. Identifier les axes et le contexte de la méthode aide à comprendre ce que le document montre réellement.</> },
      { type: "note", text: <>Un pic visible ne suffit pas, à lui seul, à identifier une substance, à calculer sa teneur ou à certifier un lot. La lecture des résultats relève de la méthode et du laboratoire qui les a établis.</> },
      { type: "heading", id: "separation", text: "Une courbe issue d'une séparation" },
      { type: "paragraph", text: <>La chromatographie regroupe des techniques qui séparent les constituants d'un mélange selon leur comportement dans un système de séparation. Un détecteur enregistre ensuite un signal au fil du temps. Selon l'appareil et la méthode, ce signal peut dépendre de propriétés différentes des composés.</> },
      { type: "paragraph", text: <>Le chromatogramme est la représentation de cet enregistrement. Il peut concerner une solution préparée à partir d'un échantillon, un étalon de référence ou un contrôle : vérifiez de quel tracé il s'agit avant de le rapprocher d'un résultat de lot.</> },
      { type: "heading", id: "axes", text: "Axes, ligne de base et pics" },
      { type: "paragraph", text: <>L'axe horizontal représente généralement le temps ; l'axe vertical représente la réponse du détecteur dans l'unité indiquée. La ligne de base est le niveau du signal en dehors des pics. Un pic est une variation localisée de ce signal, dont la forme et l'aire sont étudiées dans le cadre de la méthode.</> },
      { type: "table", table: { caption: "Repères utiles sans interprétation isolée.", headers: ["Repère", "Ce qu'il indique", "Ce qu'il ne prouve pas seul"], rows: [
        ["Temps de rétention", "Position temporelle d'un signal selon les conditions d'analyse.", "L'identité certaine d'un composé."],
        ["Pic", "Variation du signal enregistré par le détecteur.", "Une substance unique ou sa teneur exacte."],
        ["Aire du pic", "Mesure du signal intégré selon la méthode.", "Un pourcentage directement lisible sans étalonnage."],
      ] } },
      { type: "heading", id: "identification", text: "Un temps de rétention ne suffit pas toujours" },
      { type: "paragraph", text: <>Le temps de rétention indique quand un signal apparaît dans les conditions d'une analyse donnée. Le laboratoire peut le comparer à celui d'étalons et employer d'autres critères d'identification. Des composés peuvent produire des signaux proches ou se chevaucher : une position sur la courbe n'est donc pas une preuve universelle d'identité.</> },
      { type: "paragraph", text: <>Les conditions instrumentales et la méthode influencent les résultats. Deux chromatogrammes de laboratoires différents ne sont pas nécessairement comparables pic par pic, même lorsque leurs axes semblent similaires.</> },
      { type: "heading", id: "etalonnage", text: "Du signal à une teneur : le rôle de l'étalonnage" },
      { type: "paragraph", text: <>Pour quantifier un composé, le laboratoire relie la réponse de l'instrument à des références de quantité connue à l'aide d'un étalonnage adapté. Il tient compte de la préparation de l'échantillon et de la méthode de calcul. La hauteur ou l'aire brute d'un pic n'est pas directement une teneur en CBD ou en THC.</> },
      { type: "paragraph", text: <>Les réponses du détecteur peuvent varier selon les substances et les conditions. Un pic plus haut qu'un autre ne permet donc pas de classer leurs concentrations par simple comparaison visuelle.</> },
      { type: "heading", id: "limites", text: "Ce qu'il faut vérifier sur le rapport" },
      { type: "list", items: ["identifier le laboratoire, l'échantillon et le lot concernés ;", "vérifier si la courbe représente l'échantillon, un étalon ou un contrôle ;", "lire la méthode, les composés recherchés, les résultats et leurs unités ;", "repérer les limites de détection ou de quantification et l'incertitude lorsqu'elles sont fournies ;", "demander au laboratoire des précisions si le tracé ou le résultat est ambigu."] },
      { type: "paragraph", text: <>Un chromatogramme isolé ne renseigne pas nécessairement sur d'autres substances qui n'ont pas été recherchées par cette méthode. Il ne remplace ni le rapport complet ni l'interprétation professionnelle des résultats.</> },
      { type: "heading", id: "sources", text: "Sources et périmètre" },
      { type: "paragraph", text: <>Sources consultées le 12 novembre 2026 : le NIST présente les principes d'étalonnage et décrit des interférences possibles lors d'analyses de cannabinoïdes. Ces travaux expliquent les limites générales de lecture ; ils ne valident pas un lot particulier.</> },
      { type: "list", items: [
        <a key="calibration" href="https://www.nist.gov/publications/analytical-standardization-and-calibration" target="_blank" rel="noopener noreferrer">NIST : étalonnage en analyse chimique</a>,
        <a key="interferences" href="https://www.nist.gov/publications/chromatographic-interferences-potentially-inflating-levels-d9-thc-cannabis-sativa-plant" target="_blank" rel="noopener noreferrer">NIST : interférences chromatographiques et cannabinoïdes</a>,
      ] },
      { type: "links", title: "Approfondir la lecture", links: [
        { to: "/blog/comment-lire-analyse-cbd", label: "Lire une analyse CBD" },
        { to: "/blog/analyse-cbd-laboratoire-echantillon-rapport", label: "Laboratoire et échantillon" },
        { to: "/blog/analyse-cbd-nd-lod-loq", label: "Comprendre ND, LOD et LOQ" },
        { to: "/blog/incertitude-mesure-arrondis-analyse-cbd", label: "Incertitude et arrondis" },
      ] },
    ],
  },
  {
    slug: "poids-net-brut-tare-commande-cbd",
    title: "Poids net, poids brut et tare : lire le poids d'une commande CBD",
    seoTitle: "Poids net, poids brut et tare du CBD | Verdanza",
    description: "Comprendre le poids net, le poids brut et la tare pour lire la quantité d'un produit CBD sans la confondre avec son emballage.",
    excerpt: "Un sachet, un contenant ou un colis pèsent aussi : voici comment distinguer leur masse de celle du produit indiqué.",
    category: "Guide pratique",
    authorName: "Rédaction Verdanza",
    datePublished: "2026-11-09T08:00:00+01:00",
    dateModified: "2026-11-09T08:00:00+01:00",
    readingTime: "6 min",
    status: "published",
    images: {
      square: "/images/blog/poids-net-brut-tare-commande-cbd-editorial-1x1.webp",
      landscape: "/images/blog/poids-net-brut-tare-commande-cbd-editorial-4x3.webp",
      wide: "/images/blog/poids-net-brut-tare-commande-cbd-editorial-16x9.webp",
    },
    relatedSlugs: ["emballage-cbd-contenant-fermeture", "reception-commande-cbd-verifications", "etiquette-numero-lot-cbd-tracabilite", "incertitude-mesure-arrondis-analyse-cbd"],
    links: [
      { to: "/qualite-conformite", label: "Qualité et conformité" },
      { to: "/blog/reception-commande-cbd-verifications", label: "Vérifier sa commande" },
      { to: "/blog/emballage-cbd-contenant-fermeture", label: "Comprendre les emballages" },
    ],
    blocks: [
      { type: "paragraph", text: <>Sur un produit CBD, la quantité indiquée en grammes ne décrit pas nécessairement le poids du colis reçu. Le produit, son contenant et les protections d'expédition sont des éléments différents : savoir ce que couvre chaque mesure aide à comparer les bonnes valeurs.</> },
      { type: "note", text: <>La masse nette désigne le contenu seul ; la tare désigne le contenant pris en compte ; la masse brute associe les deux. Dans le langage courant, on parle souvent de poids.</> },
      { type: "heading", id: "definitions", text: "Trois termes pour une même pesée" },
      { type: "paragraph", text: <>La quantité nette correspond à la masse du produit sans son emballage. La tare correspond à la masse de l'emballage ou du récipient retenu lors de la mesure. La masse brute est celle de l'ensemble constitué par le contenu et cette tare. La relation est : masse nette = masse brute moins tare.</> },
      { type: "table", table: { caption: "Un exemple fictif pour distinguer les masses.", headers: ["Grandeur", "Ce qu'elle comprend", "Exemple"], rows: [
        ["Brute", "Produit et sachet pris ensemble.", "12 g"],
        ["Tare", "Sachet vide retenu pour la mesure.", "7 g"],
        ["Nette", "Produit sans ce sachet.", "5 g"],
      ] } },
      { type: "paragraph", text: <>Cet exemple est pédagogique : les masses d'emballages réels varient selon leurs matériaux, leur fermeture et les éléments présents. Un autre sachet, même d'apparence identique, ne constitue pas nécessairement une tare exacte.</> },
      { type: "heading", id: "colis", text: "Un poids de transport ne décrit pas le contenu net" },
      { type: "paragraph", text: <>Le poids relevé pour l'expédition peut inclure la boîte, les protections et plusieurs produits. Il peut aussi être affiché avec un arrondi ou correspondre à une catégorie de transport. Il ne faut donc pas le comparer directement à la quantité nette d'un seul article.</> },
      { type: "paragraph", text: <>De même, la valeur inscrite sur un contenant doit être lue avec son unité et sa désignation. Une masse en grammes ne représente ni une concentration de CBD ni un résultat d'analyse de laboratoire.</> },
      { type: "heading", id: "mesure", text: "Pourquoi deux mesures peuvent différer" },
      { type: "paragraph", text: <>Une balance affiche des valeurs par pas de lecture : son affichage est arrondi. Sa précision réelle dépend notamment de l'instrument et des conditions de mesure. Une valeur à deux décimales ne garantit pas, à elle seule, une exactitude au centième de gramme.</> },
      { type: "list", items: ["identifier l'ensemble réellement pesé et tous les éléments de la tare ;", "vérifier que les unités comparées sont les mêmes ;", "tenir compte des arrondis, du pas d'affichage et des conditions de pesée ;", "ne pas conclure à un défaut ou à une conformité à partir d'une balance domestique seule ;", "en cas de question, conserver les informations de commande et contacter le vendeur."] },
      { type: "heading", id: "contexte", text: "Une indication de quantité, pas une analyse" },
      { type: "paragraph", text: <>La quantité nette indique une masse de produit. Elle ne renseigne pas sur son profil de cannabinoïdes, son état de conservation ou sa conformité. Pour une question sur l'identité d'un lot ou ses analyses, consultez les documents correspondants et les autres guides consacrés à ces sujets.</> },
      { type: "heading", id: "sources", text: "Sources et limites" },
      { type: "paragraph", text: <>Sources consultées le 9 novembre 2026 : la DGCCRF explique la quantité nette et la tare ; le NIST détaille l'effet possible des arrondis sur les valeurs affichées. Ces sources servent ici à expliquer les principes généraux de mesure, sans conclure sur un produit ou une transaction particulière.</> },
      { type: "list", items: [
        <a key="dgccrf" href="https://www.economie.gouv.fr/dgccrf/les-fiches-pratiques/controle-des-quantites-vendues-payer-seulement-ce-que-lon-achete" target="_blank" rel="noopener noreferrer">DGCCRF : contrôle des quantités vendues</a>,
        <a key="nist" href="https://www.nist.gov/pml/owm/faqs/weighing-and-scales-faqs" target="_blank" rel="noopener noreferrer">NIST : questions sur les balances et la tare</a>,
      ] },
      { type: "links", title: "Poursuivre la lecture", links: [
        { to: "/blog/reception-commande-cbd-verifications", label: "Vérifier sa commande" },
        { to: "/blog/emballage-cbd-contenant-fermeture", label: "Contenant et fermeture" },
        { to: "/blog/etiquette-numero-lot-cbd-tracabilite", label: "Étiquette et numéro de lot" },
        { to: "/blog/incertitude-mesure-arrondis-analyse-cbd", label: "Incertitude et arrondis" },
      ] },
    ],
  },
  {
    slug: "bractees-stigmates-fleurs-cbd",
    title: "Fleurs CBD : reconnaître bractées et stigmates sans surinterpréter",
    seoTitle: "Bractées et stigmates des fleurs CBD | Verdanza",
    description: "Comprendre les bractées et les stigmates des fleurs de chanvre, et distinguer ces repères botaniques des trichomes et des analyses de lot.",
    excerpt: "Petites structures vertes et filaments colorés ne désignent pas la même partie de la fleur. Voici quelques repères botaniques et leurs limites.",
    category: "Guide produits",
    authorName: "Rédaction Verdanza",
    datePublished: "2026-11-05T08:00:00+01:00",
    dateModified: "2026-11-05T08:00:00+01:00",
    readingTime: "6 min",
    status: "published",
    images: {
      square: "/images/blog/bractees-stigmates-fleurs-cbd-editorial-1x1.webp",
      landscape: "/images/blog/bractees-stigmates-fleurs-cbd-editorial-4x3.webp",
      wide: "/images/blog/bractees-stigmates-fleurs-cbd-editorial-16x9.webp",
    },
    relatedSlugs: ["trichomes-fleurs-cbd-observation", "manucure-fleurs-cbd-feuilles-tiges", "aspect-fleur-cbd-couleur-structure", "photos-fleurs-cbd-lumiere-echelle"],
    links: [
      { to: "/fleurs-cbd", label: "Voir les fleurs CBD" },
      { to: "/qualite-conformite", label: "Qualité et conformité" },
      { to: "/blog/trichomes-fleurs-cbd-observation", label: "Observer les trichomes" },
      { to: "/blog/manucure-fleurs-cbd-feuilles-tiges", label: "Comprendre la manucure" },
    ],
    blocks: [
      { type: "paragraph", text: <>Une tête de chanvre rassemble plusieurs petites fleurs et des structures végétales. Sur une fleur CBD séchée, on peut notamment apercevoir des éléments verts, de petites feuilles et des filaments clairs ou colorés. Les nommer aide à décrire ce que l'on voit, mais une photo ou une observation à l'œil nu ne permet pas toujours de les identifier avec certitude.</> },
      { type: "note", text: <>Une bractée, un stigmate et un trichome ne sont pas synonymes. Leur apparence ne permet pas de mesurer le CBD ou le THC, ni de certifier la qualité ou la conformité d'un lot.</> },
      { type: "heading", id: "inflorescence", text: "Une tête est un ensemble de petites fleurs" },
      { type: "paragraph", text: <>Le terme courant « tête » désigne une inflorescence, c'est-à-dire un ensemble de fleurs réunies sur une partie de la plante. Les fleurs femelles sont entourées de structures végétales et accompagnées de petites feuilles. Après séchage et manucure, certaines parties se chevauchent ou sont difficiles à distinguer.</> },
      { type: "paragraph", text: <>Les mots employés dans une fiche commerciale ne suivent pas toujours un vocabulaire botanique précis. Une description utile sépare donc ce qui est réellement visible de ce qui demanderait un examen plus détaillé.</> },
      { type: "heading", id: "bractees", text: "Les bractées : des structures autour des fleurs" },
      { type: "paragraph", text: <>Les bractées sont des structures végétales associées aux fleurs. Dans les descriptions botaniques du chanvre, une petite bractée enveloppe notamment l'ovaire de la fleur femelle. Sur une tête séchée, ces éléments peuvent contribuer à la forme compacte ou irrégulière observée, mais leur identification individuelle peut être difficile.</> },
      { type: "paragraph", text: <>Le mot « calice » est parfois employé dans des descriptions courantes pour des structures proches. La terminologie varie selon les documents ; il vaut mieux éviter d'affirmer qu'un détail visible est une partie précise lorsque l'image ou l'échantillon ne permet pas de le vérifier.</> },
      { type: "heading", id: "stigmates", text: "Les stigmates : les fins filaments visibles" },
      { type: "paragraph", text: <>Les stigmates appartiennent à la partie reproductive femelle de la fleur et peuvent apparaître comme de fins filaments. Ils sont souvent appelés « pistils » dans le langage courant, mais le pistil désigne un ensemble plus large de structures florales. Des études décrivent une évolution de leur couleur au cours du développement de la plante.</> },
      { type: "paragraph", text: <>Sur un produit séché, la couleur visible dépend aussi de la présentation, de la lumière et de l'état de l'échantillon. Elle ne permet pas de dater précisément la récolte, de déduire une teneur en cannabinoïdes ou d'établir seule un diagnostic de conservation.</> },
      { type: "table", table: { caption: "Trois repères botaniques à distinguer.", headers: ["Terme", "Repère descriptif", "Limite"], rows: [
        ["Bractée", "Structure végétale associée à la fleur.", "Son identification précise peut nécessiter un examen rapproché."],
        ["Stigmate", "Partie florale pouvant apparaître comme un fin filament.", "Sa couleur ne mesure pas la composition du lot."],
        ["Trichome", "Petite structure présente à la surface de certaines parties végétales.", "Une observation visuelle ne remplace pas une analyse."],
      ] } },
      { type: "heading", id: "trichomes", text: "Ne pas confondre filaments et trichomes" },
      { type: "paragraph", text: <>Les trichomes sont de petites structures de surface ; certains sont glandulaires. Ils ne correspondent pas aux longs filaments que l'on remarque parfois sur une tête. Selon l'éclairage, le grossissement et l'état de la photo, plusieurs détails peuvent toutefois être difficiles à distinguer. Le guide sur les trichomes explique les limites de cette observation.</> },
      { type: "heading", id: "observation", text: "Observer sans déduire une qualité automatique" },
      { type: "list", items: ["décrire séparément les filaments, les petites feuilles et la structure générale ;", "tenir compte de la lumière et du grossissement d'une photographie ;", "ne pas déduire un taux de CBD ou de THC de la couleur des filaments ;", "ne pas classer un lot à partir d'un seul détail visuel ;", "vérifier l'identité du lot et les documents d'analyse disponibles."] },
      { type: "paragraph", text: <>La manucure et les manipulations peuvent modifier la présentation extérieure. Le guide sur les feuilles, les tiges et la coupe complète ces repères ; celui sur les photos aide à comparer les images sans attribuer à la fleur ce qui relève de l'éclairage.</> },
      { type: "heading", id: "sources", text: "Sources botaniques" },
      { type: "paragraph", text: <>Sources consultées le 5 novembre 2026 : deux travaux de recherche décrivent l'architecture et le développement des fleurs de Cannabis sativa. Ils servent ici à expliquer le vocabulaire botanique, pas à certifier un produit particulier.</> },
      { type: "list", items: [
        <a key="architecture" href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6454139/" target="_blank" rel="noopener noreferrer">Architecture et développement floral du Cannabis sativa</a>,
        <a key="morphologie" href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10610221/" target="_blank" rel="noopener noreferrer">Caractérisation morphologique du Cannabis sativa</a>,
      ] },
      { type: "links", title: "Poursuivre l'observation", links: [
        { to: "/blog/trichomes-fleurs-cbd-observation", label: "Observer les trichomes" },
        { to: "/blog/manucure-fleurs-cbd-feuilles-tiges", label: "Feuilles, tiges et manucure" },
        { to: "/blog/aspect-fleur-cbd-couleur-structure", label: "Lire l'aspect d'une fleur" },
        { to: "/blog/photos-fleurs-cbd-lumiere-echelle", label: "Comprendre les photos" },
      ] },
    ],
  },
  {
    slug: "humidite-activite-eau-fleurs-cbd",
    title: "Fleurs CBD : teneur en eau, humidité relative et activité de l'eau",
    seoTitle: "Humidité et activité de l'eau des fleurs CBD | Verdanza",
    description: "Teneur en eau, humidité relative et activité de l'eau : trois mesures distinctes pour lire les informations d'un lot de fleurs CBD.",
    excerpt: "Un pourcentage d'humidité ne dit pas toujours la même chose. Voici comment distinguer l'eau présente dans une matière, l'humidité de l'air et l'activité de l'eau.",
    category: "Guide qualité",
    authorName: "Rédaction Verdanza",
    datePublished: "2026-11-02T09:16:00+01:00",
    dateModified: "2026-11-02T09:16:00+01:00",
    readingTime: "6 min",
    status: "published",
    images: {
      square: "/images/blog/humidite-activite-eau-fleurs-cbd-editorial-1x1.webp",
      landscape: "/images/blog/humidite-activite-eau-fleurs-cbd-editorial-4x3.webp",
      wide: "/images/blog/humidite-activite-eau-fleurs-cbd-editorial-16x9.webp",
    },
    relatedSlugs: ["sechage-affinage-fleurs-cbd-reperes", "conserver-fleurs-resines-cbd", "analyse-cbd-laboratoire-echantillon-rapport", "signes-alteration-fleurs-resines-cbd"],
    links: [
      { to: "/qualite-conformite", label: "Qualité et conformité" },
      { to: "/blog/sechage-affinage-fleurs-cbd-reperes", label: "Comprendre le séchage" },
      { to: "/blog/conserver-fleurs-resines-cbd", label: "Conserver fleurs et résines" },
      { to: "/blog/analyse-cbd-laboratoire-echantillon-rapport", label: "Vérifier un rapport d'analyse" },
    ],
    blocks: [
      { type: "paragraph", text: <>Sur une fiche ou un document d'analyse, le mot « humidité » peut désigner plusieurs grandeurs. Un chiffre seul ne permet pas de savoir s'il décrit l'eau présente dans une matière, l'air autour d'elle ou l'activité de l'eau. Pour lire correctement une information sur des fleurs CBD, il faut d'abord identifier ce qui a été mesuré.</> },
      { type: "note", text: <>Ces mesures ne sont pas interchangeables. Aucune ne permet, à elle seule, de certifier la qualité, l'absence de contamination, la conformité ou la durée de conservation d'un lot.</> },
      { type: "heading", id: "teneur-eau", text: "La teneur en eau décrit une quantité" },
      { type: "paragraph", text: <>La teneur en eau exprime la quantité d'eau associée à une matière, généralement par rapport à une masse. Un résultat peut être présenté en pourcentage, mais sa lecture exige de connaître la méthode et la base retenue : masse de l'échantillon tel que reçu ou masse de matière sèche. Ces deux bases ne produisent pas le même nombre.</> },
      { type: "paragraph", text: <>Un document utile identifie aussi l'échantillon, son lot, la date et la méthode employée. Une valeur isolée ne décrit pas nécessairement chaque fleur d'un lot ni son évolution après conditionnement.</> },
      { type: "heading", id: "humidite-relative", text: "L'humidité relative décrit l'air" },
      { type: "paragraph", text: <>L'humidité relative, exprimée en pourcentage, décrit l'état de la vapeur d'eau dans l'air par rapport à la saturation à une température donnée. Elle concerne l'air mesuré, par exemple dans une pièce ou un contenant. Ce pourcentage n'est pas le pourcentage d'eau dans les fleurs.</> },
      { type: "paragraph", text: <>La mesure dépend notamment de la température, de l'emplacement du capteur et du temps laissé au système pour se stabiliser. Une lecture instantanée dans un emballage ouvert ne décrit pas nécessairement un équilibre avec le contenu.</> },
      { type: "heading", id: "activite-eau", text: "L'activité de l'eau décrit un équilibre" },
      { type: "paragraph", text: <>L'activité de l'eau, notée aw, est un rapport sans unité lié à la pression de vapeur d'eau de la matière à une température donnée. Elle ne mesure pas directement la quantité totale d'eau. Dans une enceinte fermée à l'équilibre, l'humidité relative de l'air au contact de l'échantillon correspond à l'activité de l'eau multipliée par 100.</> },
      { type: "paragraph", text: <>Ce lien suppose un équilibre et une température appropriée : il ne permet pas de convertir automatiquement n'importe quelle lecture d'hygromètre en résultat de laboratoire. La relation entre teneur en eau et activité de l'eau dépend aussi de la matière et des conditions de mesure.</> },
      { type: "table", table: { caption: "Trois grandeurs à ne pas confondre.", headers: ["Grandeur", "Ce qu'elle décrit", "Point de vigilance"], rows: [
        ["Teneur en eau", "Une quantité d'eau rapportée à une masse.", "Vérifier la base et la méthode de mesure."],
        ["Humidité relative", "La vapeur d'eau de l'air par rapport à la saturation.", "Préciser où, quand et à quelle température l'air est mesuré."],
        ["Activité de l'eau", "Un rapport lié à l'équilibre de vapeur de la matière.", "Un résultat sans unité n'est pas un pourcentage de masse."],
      ] } },
      { type: "heading", id: "limites", text: "Ce que ces chiffres ne permettent pas de conclure" },
      { type: "paragraph", text: <>La présence d'eau et les conditions de conservation peuvent contribuer à l'évolution d'une matière végétale. Toutefois, ces grandeurs ne suffisent pas à identifier une contamination ni à garantir son absence. Une odeur, une couleur ou une texture ne permettent pas non plus de remplacer une analyse adaptée.</> },
      { type: "list", items: ["ne pas comparer deux pourcentages sans vérifier la grandeur et sa base ;", "ne pas déduire l'activité de l'eau du seul aspect ou du toucher ;", "ne pas appliquer à un produit des seuils établis pour une autre matière ;", "ne pas utiliser une valeur isolée comme certificat de sécurité ou de conformité ;", "rapprocher tout document de l'échantillon et du numéro de lot concernés."] },
      { type: "heading", id: "lecture-document", text: "Lire un document sans raccourci" },
      { type: "paragraph", text: <>Recherchez le nom exact de la mesure, son unité, la base éventuelle, la méthode et les conditions indiquées. Vérifiez ensuite l'identité du laboratoire, la date et le lien avec le lot. Si une information manque, demandez une précision au professionnel plutôt que de supposer que deux chiffres sont comparables.</> },
      { type: "heading", id: "sources", text: "Sources et périmètre" },
      { type: "paragraph", text: <>Sources consultées le 2 novembre 2026 : les explications générales de la FDA sur l'activité de l'eau et celles du NIST sur sa distinction avec la teneur en eau. Ces documents concernent des principes de mesure et, pour certains exemples, des denrées alimentaires ; ils ne valident pas un usage alimentaire du CBD ni un produit particulier.</> },
      { type: "list", items: [
        <a key="fda" href="https://www.fda.gov/inspections-compliance-enforcement-and-criminal-investigations/inspection-technical-guides/water-activity-aw-foods" target="_blank" rel="noopener noreferrer">FDA : activité de l'eau et humidité relative à l'équilibre</a>,
        <a key="nist" href="https://www.nist.gov/document/2023-interim-owm-lr-analysis" target="_blank" rel="noopener noreferrer">NIST : activité de l'eau et teneur en eau</a>,
      ] },
      { type: "links", title: "Poursuivre la lecture", links: [
        { to: "/blog/sechage-affinage-fleurs-cbd-reperes", label: "Séchage et affinage" },
        { to: "/blog/conserver-fleurs-resines-cbd", label: "Conservation des fleurs et résines" },
        { to: "/blog/analyse-cbd-laboratoire-echantillon-rapport", label: "Laboratoire, échantillon et rapport" },
        { to: "/blog/signes-alteration-fleurs-resines-cbd", label: "Repérer les signes d'altération" },
      ] },
    ],
  },
  {
    slug: "semis-bouture-clone-chanvre",
    title: "Semis, bouture et clone : comprendre l'origine d'un lot de chanvre",
    seoTitle: "Semis, bouture et clone du chanvre : différences | Verdanza",
    description:
      "Semis, bouture, clone : comprendre ces origines du chanvre, leur lien génétique et ce qu'elles ne prouvent pas sur un lot CBD.",
    excerpt:
      "Un semis part d'une graine, une bouture d'une plante mère et le mot clone décrit un lien de multiplication. Voici comment lire ces termes sans les transformer en garantie de qualité.",
    category: "Guide culture",
    authorName: "Rédaction Verdanza",
    datePublished: "2026-10-29T08:03:00+01:00",
    dateModified: "2026-10-29T08:03:00+01:00",
    readingTime: "7 min",
    status: "published",
    images: {
      square: "/images/blog/semis-bouture-clone-chanvre-editorial-1x1.webp",
      landscape: "/images/blog/semis-bouture-clone-chanvre-editorial-4x3.webp",
      wide: "/images/blog/semis-bouture-clone-chanvre-editorial-16x9.webp",
    },
    relatedSlugs: [
      "origine-variete-lot-cbd-differences",
      "indoor-greenhouse-hydroponique-differences",
      "chanvre-graines-fibres-feuilles-fleurs",
      "etiquette-numero-lot-cbd-tracabilite",
    ],
    links: [
      { to: "/fleurs-cbd", label: "Voir les fleurs CBD" },
      { to: "/qualite-conformite", label: "Qualité et conformité" },
      {
        to: "/blog/origine-variete-lot-cbd-differences",
        label: "Distinguer origine, variété et lot",
      },
      {
        to: "/blog/indoor-greenhouse-hydroponique-differences",
        label: "Comprendre les méthodes de culture",
      },
    ],
    blocks: [
      {
        type: "paragraph",
        text: (
          <>
            Les mots semis, bouture et clone décrivent la manière dont une plante
            a commencé son développement ou sa relation avec une plante mère. Ils
            peuvent aider à comprendre l'origine végétale d'un lot, mais ils ne
            donnent pas à eux seuls sa composition, son profil aromatique, son
            état de conservation ou sa conformité.
          </>
        ),
      },
      {
        type: "note",
        text: (
          <>
            Repère simple : un semis commence par une graine. Une bouture est une
            partie végétale prélevée sur une plante puis enracinée. Le mot clone
            décrit la parenté issue de cette multiplication végétative ; ce n'est
            pas un classement de qualité.
          </>
        ),
      },
      {
        type: "heading",
        id: "semis-graine",
        text: "Le semis commence par une graine",
      },
      {
        type: "paragraph",
        text: (
          <>
            Une plante issue de semis se développe à partir d'une graine. La
            graine réunit un patrimoine génétique issu de la reproduction de deux
            parents. Dans une même variété, les individus partagent des caractères
            attendus, mais ils ne sont pas nécessairement des copies génétiques
            les uns des autres. Leur port, leur précocité ou leur expression
            visible peuvent donc présenter des variations.
          </>
        ),
      },
      {
        type: "paragraph",
        text: (
          <>
            La mention « issu de semis » ne renseigne toutefois ni sur le taux de
            cannabinoïdes du produit fini, ni sur la régularité d'un lot. Ces
            éléments doivent être lus dans les documents et informations qui se
            rapportent au lot concerné.
          </>
        ),
      },
      {
        type: "heading",
        id: "bouture-plante-mere",
        text: "La bouture part d'une plante mère",
      },
      {
        type: "paragraph",
        text: (
          <>
            Une bouture est un fragment végétal prélevé sur une plante mère puis
            conduit à former ses propres racines. Il s'agit d'une multiplication
            végétative : la nouvelle plante dérive du même individu, sans passer
            par une nouvelle graine. Dans ce contexte, le terme clone sert à
            décrire cette proximité génétique avec la plante mère.
          </>
        ),
      },
      {
        type: "table",
        table: {
          caption: "Semis, bouture, clone et lot : quatre niveaux à distinguer.",
          headers: ["Terme", "Ce qu'il décrit", "Ce qu'il ne prouve pas"],
          rows: [
            [
              "Semis",
              "Une plante commencée à partir d'une graine.",
              "Une composition ou une qualité identique entre tous les individus.",
            ],
            [
              "Bouture",
              "Un fragment végétal enraciné provenant d'une plante mère.",
              "Un résultat final identique dans tous les environnements de production.",
            ],
            [
              "Clone",
              "La relation de multiplication végétative avec un même individu d'origine.",
              "Un profil aromatique, une teneur ou une conformité automatique.",
            ],
            [
              "Lot",
              "Une production identifiée et rattachée à des informations précises.",
              "Que les lots précédents ou suivants portent exactement les mêmes caractéristiques.",
            ],
          ],
        },
      },
      {
        type: "heading",
        id: "clone-pas-garantie",
        text: "Le mot clone ne constitue pas une garantie de qualité",
      },
      {
        type: "paragraph",
        text: (
          <>
            Des plantes génétiquement proches peuvent être cultivées, récoltées,
            séchées et conservées dans des conditions différentes. Le mot clone
            ne permet donc pas, à lui seul, de prédire l'aspect d'une fleur, son
            profil aromatique ou les valeurs d'une analyse. Il ne remplace pas non
            plus l'identification du lot et la consultation de ses documents.
          </>
        ),
      },
      {
        type: "list",
        items: [
          "le lien génétique ne décrit pas les conditions de culture ;",
          "une même origine végétale n'efface pas les différences entre lots ;",
          "l'aspect ne remplace pas une mesure analytique ;",
          "le nom d'une plante mère ne vaut pas preuve de traçabilité ;",
          "la conformité se vérifie avec les informations applicables au produit et au lot.",
        ],
      },
      {
        type: "heading",
        id: "genetique-environnement-lot",
        text: "Même origine génétique, lots différents",
      },
      {
        type: "paragraph",
        text: (
          <>
            La génétique constitue un point de départ. L'environnement de culture,
            le calendrier de récolte, le séchage, l'affinage, la manucure, le
            conditionnement et la conservation participent ensuite à la
            présentation du lot. Deux productions issues d'une même plante mère
            peuvent ainsi ne pas avoir exactement le même aspect.
          </>
        ),
      },
      {
        type: "paragraph",
        text: (
          <>
            Cette distinction rejoint celle entre origine, variété et lot. Le
            guide dédié à ces trois repères explique pourquoi une référence
            commerciale ou un nom de variété ne doit pas être appliqué
            automatiquement à toutes les productions successives.
          </>
        ),
      },
      {
        type: "heading",
        id: "lire-fiche-lot",
        text: "Comment lire ces mentions sur une fiche",
      },
      {
        type: "paragraph",
        text: (
          <>
            Lorsqu'une fiche mentionne un semis, une bouture ou un clone, utilisez
            cette information pour situer l'origine végétale. Puis revenez aux
            repères qui décrivent réellement la production consultée : origine,
            méthode de culture, numéro de lot, date des documents, présentation et
            analyse disponible. La page <Link to="/qualite-conformite">qualité et
            conformité</Link> rassemble les principaux contrôles Verdanza.
          </>
        ),
      },
      {
        type: "list",
        items: [
          "identifier si la fiche parle d'une graine, d'une bouture ou d'une relation clonale ;",
          "ne pas confondre ce mode d'origine avec le nom de variété ;",
          "vérifier le numéro de lot et les documents associés ;",
          "séparer les observations visuelles des résultats mesurés ;",
          "éviter de transformer un terme de culture en promesse de qualité.",
        ],
      },
      {
        type: "heading",
        id: "sources-officielles",
        text: "Sources officielles consultées",
      },
      {
        type: "paragraph",
        text: (
          <>
            Les définitions ont été vérifiées le 29 octobre 2026 à partir de la
            présentation des types de variétés publiée par le GEVES et du
            protocole technique de l'Office communautaire des variétés végétales
            consacré à <em>Cannabis sativa</em> L. Ces sources décrivent la
            multiplication végétative, les clones et les formes de matériel
            végétal utilisées pour l'examen variétal ; elles ne constituent pas
            une évaluation d'un produit CBD fini.
          </>
        ),
      },
      {
        type: "list",
        items: [
          <a
            key="geves-variete"
            href="https://www.geves.fr/informations-toutes-especes/quest-ce-quune-variete/"
            target="_blank"
            rel="noopener noreferrer"
          >
            GEVES - Qu'est-ce qu'une variété ?
          </a>,
          <a
            key="cpvo-chanvre"
            href="https://cpvo.europa.eu/en/applications-and-examinations/technical-examinations/technical-protocols/cpvotp-2762-rev"
            target="_blank"
            rel="noopener noreferrer"
          >
            OCVV - Protocole technique pour le chanvre et le cannabis
          </a>,
        ],
      },
      {
        type: "links",
        title: "Poursuivre la lecture",
        links: [
          {
            to: "/blog/origine-variete-lot-cbd-differences",
            label: "Distinguer origine, variété et lot",
          },
          {
            to: "/blog/indoor-greenhouse-hydroponique-differences",
            label: "Comprendre les méthodes de culture",
          },
          {
            to: "/blog/chanvre-graines-fibres-feuilles-fleurs",
            label: "Distinguer les parties du chanvre",
          },
          {
            to: "/blog/etiquette-numero-lot-cbd-tracabilite",
            label: "Lire l'étiquette et le numéro de lot",
          },
        ],
      },
    ],
  },
  {
    slug: "novel-food-cbd-procedure-terminee",
    title: "Novel Food et CBD : que signifie une procédure terminée ?",
    seoTitle: "Novel Food et CBD : comprendre une procédure terminée | Verdanza",
    description:
      "Une procédure Novel Food sur un isolat de CBD a été terminée sans mise à jour de la liste de l'Union. Voici ce que cette décision signifie vraiment.",
    excerpt:
      "La fin d'une procédure Novel Food ne vaut pas autorisation. Ce guide distingue demande, évaluation, décision et inscription sur la liste de l'Union.",
    category: "Actualité réglementaire",
    authorName: "Rédaction Verdanza",
    datePublished: "2026-10-26T08:00:00+01:00",
    dateModified: "2026-10-26T08:00:00+01:00",
    readingTime: "7 min",
    status: "published",
    images: {
      square: "/images/blog/novel-food-cbd-procedure-terminee-editorial-1x1.webp",
      landscape: "/images/blog/novel-food-cbd-procedure-terminee-editorial-4x3.webp",
      wide: "/images/blog/novel-food-cbd-procedure-terminee-editorial-16x9.webp",
    },
    relatedSlugs: [
      "isolat-spectre-large-complet-cbd",
      "denominations-cbd-cbn-cbg",
      "comment-lire-analyse-cbd",
      "infusions-feuilles-chanvre-reglement-ue-2027",
    ],
    links: [
      { to: "/qualite-conformite", label: "Qualité et conformité" },
      {
        to: "/blog/isolat-spectre-large-complet-cbd",
        label: "Comprendre isolat et spectres CBD",
      },
      {
        to: "/blog/denominations-cbd-cbn-cbg",
        label: "Distinguer CBD, CBN et CBG",
      },
      {
        to: "/blog/comment-lire-analyse-cbd",
        label: "Lire une analyse CBD",
      },
    ],
    blocks: [
      {
        type: "paragraph",
        text: (
          <>
            Le 16 octobre 2026, la Commission européenne a publié une décision
            mettant fin à la procédure d'autorisation d'un isolat de cannabidiol
            issu de <em>Cannabis sativa</em> L. Cette décision concerne la demande
            NF 2021/2340 et précise que la liste de l'Union des nouveaux aliments
            n'est pas mise à jour.
          </>
        ),
      },
      {
        type: "note",
        text: (
          <>
            Cette décision porte sur une demande identifiée. Elle ne constitue ni
            une autorisation générale du CBD alimentaire, ni une interdiction
            générale de tous les produits contenant du CBD. Elle indique que la
            procédure visée est terminée sans ajout de cet aliment à la liste
            positive de l'Union.
          </>
        ),
      },
      {
        type: "heading",
        id: "decision-16-octobre-2026",
        text: "Ce que dit la décision du 16 octobre 2026",
      },
      {
        type: "paragraph",
        text: (
          <>
            La page officielle de la Commission recense la décision C(2026) 7198
            final. Son objet est de terminer la procédure relative à la mise sur
            le marché d'un isolat de cannabidiol comme nouvel aliment, sans
            mettre à jour la liste de l'Union. Le libellé ne dit pas que
            l'application a obtenu une autorisation et ne crée pas une nouvelle
            entrée utilisable par les opérateurs.
          </>
        ),
      },
      {
        type: "paragraph",
        text: (
          <>
            L'article 10, paragraphe 6, du règlement (UE) 2015/2283 permet à la
            Commission de terminer une procédure lorsqu'elle estime que la mise à
            jour demandée n'est pas justifiée. La Commission informe alors le
            demandeur et les États membres des motifs, puis rend la demande
            concernée publique dans la liste des procédures terminées.
          </>
        ),
      },
      {
        type: "heading",
        id: "liste-union-signal-autorisation",
        text: "La liste de l'Union reste le repère d'autorisation",
      },
      {
        type: "paragraph",
        text: (
          <>
            Le cadre européen repose sur une liste positive des nouveaux aliments
            autorisés. La Commission rappelle qu'un nouvel aliment ajouté à cette
            liste est considéré comme autorisé, sous réserve de respecter ses
            spécifications, ses conditions d'utilisation et ses éventuelles
            exigences d'étiquetage. À l'inverse, une procédure terminée sans mise
            à jour ne crée pas cette inscription.
          </>
        ),
      },
      {
        type: "table",
        table: {
          caption: "Repères pour distinguer les principales étapes d'un dossier Novel Food.",
          headers: ["Étape", "Ce qu'elle indique", "Ce qu'elle ne prouve pas"],
          rows: [
            [
              "Détermination du statut",
              "L'opérateur vérifie si l'aliment relève du règlement Novel Food et peut consulter une autorité nationale en cas de doute.",
              "Une consultation de statut n'est pas une autorisation de mise sur le marché.",
            ],
            [
              "Dépôt d'une demande",
              "Un dossier est soumis pour un aliment défini, avec ses caractéristiques et les usages demandés.",
              "Le dépôt ou le numéro de dossier ne signifie pas que l'aliment est autorisé.",
            ],
            [
              "Évaluation et instruction",
              "Les éléments administratifs et scientifiques du dossier sont examinés selon la procédure applicable.",
              "Une procédure en cours n'est pas une inscription sur la liste de l'Union.",
            ],
            [
              "Mise à jour de la liste",
              "L'aliment autorisé est ajouté avec ses spécifications et conditions d'emploi.",
              "L'autorisation ne s'étend pas automatiquement à une matière de composition différente.",
            ],
            [
              "Procédure terminée sans mise à jour",
              "Le dossier concerné est clos et aucune nouvelle entrée n'est créée dans la liste de l'Union.",
              "Cette clôture ne permet pas de conclure, à elle seule, sur tous les aliments ou produits au CBD.",
            ],
          ],
        },
      },
      {
        type: "heading",
        id: "demande-autorisation-distinction",
        text: "Une demande n'est pas une autorisation",
      },
      {
        type: "paragraph",
        text: (
          <>
            Un numéro de demande permet d'identifier un dossier. Il ne suffit pas
            à démontrer qu'une matière peut être commercialisée comme denrée dans
            l'Union européenne. Pour lire correctement une annonce ou un document,
            il faut distinguer le statut du dossier, la substance décrite, les
            usages demandés et l'existence éventuelle d'une entrée correspondante
            dans la liste de l'Union.
          </>
        ),
      },
      {
        type: "list",
        items: [
          "identifier le numéro exact de la demande et la matière qu'elle décrit ;",
          "vérifier si la procédure est en cours, terminée ou suivie d'une autorisation ;",
          "chercher une inscription effective dans la liste de l'Union plutôt qu'un simple dépôt ;",
          "lire les spécifications et conditions d'utilisation propres à une entrée autorisée ;",
          "éviter d'étendre la conclusion d'un dossier individuel à toutes les formes de CBD.",
        ],
      },
      {
        type: "heading",
        id: "terminologie-commerciale-reglementaire",
        text: "Isolat et spectres : ne pas confondre commerce et réglementation",
      },
      {
        type: "paragraph",
        text: (
          <>
            « Isolat », « spectre large » et « spectre complet » sont des termes
            commerciaux non normalisés. Ils servent à présenter une composition
            annoncée, mais ne déterminent pas le statut réglementaire alimentaire
            du produit. Le guide consacré aux{" "}
            <Link to="/blog/isolat-spectre-large-complet-cbd">
              mentions isolat et spectres CBD
            </Link>{" "}
            explique comment les rapprocher d'une analyse de lot sans les
            transformer en preuve d'autorisation.
          </>
        ),
      },
      {
        type: "paragraph",
        text: (
          <>
            Deux matières portant le mot « isolat » peuvent différer par leur
            pureté, leur procédé, leurs impuretés, leur matrice et leur destination.
            Une décision portant sur NF 2021/2340 ne doit donc pas être présentée
            comme une décision automatique sur toute matière décrite commercialement
            par le même mot.
          </>
        ),
      },
      {
        type: "heading",
        id: "statut-novel-food",
        text: "Le statut Novel Food se vérifie pour l'aliment concerné",
      },
      {
        type: "paragraph",
        text: (
          <>
            La Commission indique que les opérateurs doivent vérifier si l'aliment
            qu'ils souhaitent mettre sur le marché relève du règlement sur les
            nouveaux aliments. En cas d'incertitude, ils peuvent consulter
            l'autorité compétente du pays de première mise sur le marché. Les
            consultations officielles publiées par la Commission comprennent
            notamment des conclusions Novel Food pour des isolats et extraits de
            CBD décrits dans des dossiers précis.
          </>
        ),
      },
      {
        type: "note",
        text: (
          <>
            Ce guide explique la lecture d'une procédure européenne à partir des
            sources officielles disponibles au 26 octobre 2026. Il ne remplace pas
            l'analyse réglementaire d'un produit, d'une composition ou d'un usage
            déterminé.
          </>
        ),
      },
      {
        type: "heading",
        id: "sources-officielles",
        text: "Sources officielles",
      },
      {
        type: "paragraph",
        text: "Sources consultées le 26 octobre 2026.",
      },
      {
        type: "list",
        items: [
          <a
            href="https://food.ec.europa.eu/food-safety/novel-food/decisions-terminating-procedure_en"
            target="_blank"
            rel="noopener noreferrer"
          >
            Commission européenne - Décisions mettant fin à une procédure Novel Food
          </a>,
          <a
            href="https://eur-lex.europa.eu/eli/reg/2015/2283/oj"
            target="_blank"
            rel="noopener noreferrer"
          >
            EUR-Lex - Règlement (UE) 2015/2283 relatif aux nouveaux aliments
          </a>,
          <a
            href="https://food.ec.europa.eu/food-safety/novel-food/legislation_en"
            target="_blank"
            rel="noopener noreferrer"
          >
            Commission européenne - Législation et liste de l'Union des nouveaux aliments
          </a>,
          <a
            href="https://food.ec.europa.eu/food-safety/novel-food/consultation-process-novel-food-status_en"
            target="_blank"
            rel="noopener noreferrer"
          >
            Commission européenne - Consultations sur le statut Novel Food
          </a>,
        ],
      },
      {
        type: "links",
        title: "Compléter la lecture",
        links: [
          {
            to: "/blog/isolat-spectre-large-complet-cbd",
            label: "Comprendre isolat, spectre large et spectre complet",
          },
          {
            to: "/blog/denominations-cbd-cbn-cbg",
            label: "Distinguer CBD, CBN et CBG",
          },
          {
            to: "/blog/comment-lire-analyse-cbd",
            label: "Lire un bulletin d'analyse CBD",
          },
          {
            to: "/qualite-conformite",
            label: "Consulter la démarche qualité Verdanza",
          },
        ],
      },
    ],
  },
  {
    slug: "chanvre-graines-fibres-feuilles-fleurs",
    title: "Chanvre : distinguer graines, fibres, feuilles et fleurs",
    seoTitle: "Chanvre : graines, fibres, feuilles et fleurs | Verdanza",
    description:
      "Apprenez à distinguer graines, fibres, feuilles et fleurs de chanvre, et à séparer la partie de plante du profil en cannabinoïdes annoncé.",
    excerpt:
      "Une partie de la plante, une matière transformée et un cannabinoïde ne désignent pas la même chose. Ce guide remet chaque mot à sa place.",
    category: "Guide CBD",
    authorName: "Rédaction Verdanza",
    datePublished: "2026-10-22T09:00:00+02:00",
    dateModified: "2026-10-22T09:00:00+02:00",
    readingTime: "8 min",
    status: "published",
    images: {
      square: "/images/blog/chanvre-graines-fibres-feuilles-fleurs-editorial-1x1.webp",
      landscape: "/images/blog/chanvre-graines-fibres-feuilles-fleurs-editorial-4x3.webp",
      wide: "/images/blog/chanvre-graines-fibres-feuilles-fleurs-editorial-16x9.webp",
    },
    relatedSlugs: [
      "denominations-cbd-cbn-cbg",
      "origine-variete-lot-cbd-differences",
      "aspect-fleur-cbd-couleur-structure",
      "comment-lire-analyse-cbd",
    ],
    links: [
      { to: "/fleurs-cbd", label: "Voir les fleurs CBD" },
      { to: "/qualite-conformite", label: "Qualité et conformité" },
      {
        to: "/blog/denominations-cbd-cbn-cbg",
        label: "Distinguer CBD, CBN et CBG",
      },
      {
        to: "/blog/comment-lire-analyse-cbd",
        label: "Lire une analyse CBD",
      },
    ],
    blocks: [
      {
        type: "paragraph",
        text: (
          <>
            Graine, fibre, feuille et fleur décrivent des parties ou des matières
            issues du chanvre. <strong>CBD</strong>, <strong>THC</strong>, CBN et
            CBG désignent, eux, des cannabinoïdes. Mélanger ces deux niveaux de
            vocabulaire conduit vite à attribuer à une partie de plante une
            composition qu'elle ne permet pas de prouver.
          </>
        ),
      },
      {
        type: "note",
        text: (
          <>
            Le nom de la partie végétale renseigne sur la matière présentée. Il ne
            remplace ni la liste des ingrédients, ni l'étiquette, ni le rapport
            d'analyse correspondant au lot.
          </>
        ),
      },
      {
        type: "heading",
        id: "deux-niveaux-vocabulaire",
        text: "Deux niveaux de vocabulaire à ne pas confondre",
      },
      {
        type: "paragraph",
        text: (
          <>
            Une partie botanique répond à la question « de quelle structure de la
            plante parle-t-on ? ». Un profil en cannabinoïdes répond à une autre
            question : « quels composés ont été recherchés et mesurés dans cet
            échantillon ? ». Entre les deux se trouvent parfois des étapes de tri,
            de séchage, de séparation ou de transformation qui doivent être
            décrites séparément.
          </>
        ),
      },
      {
        type: "table",
        table: {
          caption: "Repères pour distinguer les principales matières issues du chanvre.",
          headers: ["Terme", "Ce qu'il désigne", "Confusion à éviter"],
          rows: [
            [
              "Graine",
              "Le petit fruit sec du chanvre, couramment appelé graine.",
              "Le mot chanvre ne signifie pas qu'une teneur en CBD est établie.",
            ],
            [
              "Fibre",
              "Une matière extraite principalement des tissus de la tige.",
              "La fibre n'est ni une fleur ni un profil de cannabinoïdes.",
            ],
            [
              "Feuille",
              "Un organe végétal plat rattaché à la tige par un pétiole.",
              "Une silhouette de feuille ne décrit pas la composition d'un produit.",
            ],
            [
              "Fleur",
              "Un ensemble floral récolté, séché et préparé selon le produit annoncé.",
              "L'aspect ne permet pas de calculer les teneurs du lot.",
            ],
          ],
        },
      },
      {
        type: "heading",
        id: "graines-fruits-secs",
        text: "Graines de chanvre : un nom courant pour de petits fruits secs",
      },
      {
        type: "paragraph",
        text: (
          <>
            Dans le langage courant, on parle de graines de chanvre. En botanique,
            ces éléments sont des fruits secs souvent décrits comme des akènes. Ils
            possèdent une enveloppe, une forme arrondie à ovoïde et une couleur qui
            peut varier. Ces caractéristiques servent à reconnaître la matière,
            pas à déduire un profil en cannabinoïdes.
          </>
        ),
      },
      {
        type: "list",
        items: [
          "identifier le nom exact de la matière sur l'étiquette ;",
          "ne pas transformer la présence du mot chanvre en preuve de teneur en CBD ;",
          "séparer l'origine botanique d'une éventuelle composition mesurée ;",
          "vérifier le produit fini et son lot plutôt qu'une image générique de graines.",
        ],
      },
      {
        type: "heading",
        id: "fibres-tige",
        text: "Fibres : une matière liée à la structure de la tige",
      },
      {
        type: "paragraph",
        text: (
          <>
            La tige du chanvre comporte plusieurs tissus. Les fibres longues
            associées à sa partie externe peuvent être séparées et préparées pour
            former une matière fibreuse. Le mot fibre décrit donc une origine et
            une structure matérielle. Il ne décrit ni une fleur séchée, ni une
            résine, ni la concentration d'un cannabinoïde.
          </>
        ),
      },
      {
        type: "note",
        text: (
          <>
            Une présentation peut réunir des mots botaniques, techniques et
            commerciaux. Pour la comprendre, classez chaque terme : partie de
            plante, procédé, forme finale ou résultat d'analyse.
          </>
        ),
      },
      {
        type: "heading",
        id: "feuilles-repere-visuel",
        text: "Feuilles : un repère visuel qui ne résume pas le produit",
      },
      {
        type: "paragraph",
        text: (
          <>
            La feuille palmée est devenue un symbole très reconnaissable du
            chanvre. Cette silhouette reste pourtant un repère botanique. Sur un
            emballage ou une photographie, elle ne permet pas d'identifier la
            partie réellement utilisée, la variété, le lot, la teneur en CBD ni
            la présence ou l'absence d'autres cannabinoïdes.
          </>
        ),
      },
      {
        type: "paragraph",
        text: (
          <>
            Les feuilles visibles autour d'une fleur doivent aussi être distinguées
            de la fleur elle-même. Le guide sur la{" "}
            <Link to="/blog/manucure-fleurs-cbd-feuilles-tiges">
              manucure des fleurs CBD
            </Link>{" "}
            explique comment observer petites feuilles, tiges et préparation sans
            les transformer en verdict automatique de qualité.
          </>
        ),
      },
      {
        type: "heading",
        id: "fleurs-ensembles-floraux",
        text: "Fleurs : des ensembles floraux, pas un résultat d'analyse",
      },
      {
        type: "paragraph",
        text: (
          <>
            Une fleur commercialisée correspond à un ensemble floral préparé. On
            peut en décrire la forme, la couleur, la structure, la présence de
            petites feuilles ou l'aspect des trichomes. Ces observations donnent
            des repères descriptifs, mais aucune ne fournit à l'œil une mesure
            fiable du CBD, du THC, du CBN ou du CBG.
          </>
        ),
      },
      {
        type: "paragraph",
        text: (
          <>
            Pour garder cette limite claire, le guide sur{" "}
            <Link to="/blog/aspect-fleur-cbd-couleur-structure">
              l'aspect d'une fleur CBD
            </Link>{" "}
            traite l'observation visuelle, tandis que le guide{" "}
            <Link to="/blog/comment-lire-analyse-cbd">
              comment lire une analyse CBD
            </Link>{" "}
            explique où chercher l'échantillon, les unités et les résultats du lot.
          </>
        ),
      },
      {
        type: "heading",
        id: "cbd-compose-non-partie",
        text: "Le CBD est un composé, pas une cinquième partie de la plante",
      },
      {
        type: "paragraph",
        text: (
          <>
            Le cannabidiol est un cannabinoïde. Son nom peut apparaître dans une
            dénomination commerciale, une liste de constituants annoncés ou un
            rapport d'analyse. Dans chaque cas, il faut demander ce que le document
            affirme exactement : présence annoncée, quantité déclarée ou résultat
            mesuré sur un échantillon identifié.
          </>
        ),
      },
      {
        type: "list",
        items: [
          "une partie de plante n'est pas une unité de mesure ;",
          "une appellation commerciale n'est pas un résultat de laboratoire ;",
          "une photographie ne remplace pas l'identification du lot ;",
          "un résultat ne vaut que pour l'échantillon et le rapport auxquels il se rattache ;",
          "CBD, THC, CBN et CBG doivent être lus sur des lignes distinctes lorsqu'ils sont recherchés.",
        ],
      },
      {
        type: "paragraph",
        text: (
          <>
            Le guide sur les{" "}
            <Link to="/blog/denominations-cbd-cbn-cbg">
              dénominations CBD, CBN et CBG
            </Link>{" "}
            détaille cette différence entre nom commercial, profil annoncé et
            statut du produit, sans attribuer d'effet à ces molécules.
          </>
        ),
      },
      {
        type: "heading",
        id: "lire-fiche-etiquette-analyse",
        text: "Lire la fiche, l'étiquette et l'analyse dans le bon ordre",
      },
      {
        type: "table",
        table: {
          caption: "Associer chaque information au document qui peut la confirmer.",
          headers: ["Question", "Document utile", "Vérification"],
          rows: [
            [
              "Quelle matière est présentée ?",
              "Fiche et dénomination",
              "Graine, fibre, feuille, fleur ou produit transformé clairement nommé.",
            ],
            [
              "Quel produit ai-je reçu ?",
              "Étiquette",
              "Dénomination, format et numéro de lot cohérents avec la fiche.",
            ],
            [
              "Quels cannabinoïdes ont été mesurés ?",
              "Rapport d'analyse",
              "Échantillon, dates, unités et lignes de résultats rattachés au même lot.",
            ],
            [
              "Que montre la photo ?",
              "Image du produit",
              "Aspect général seulement, sans conclusion chiffrée sur la composition.",
            ],
          ],
        },
      },
      {
        type: "heading",
        id: "checklist-quatre-mots",
        text: "Une checklist simple pour remettre chaque mot à sa place",
      },
      {
        type: "list",
        items: [
          "repérer si le mot décrit une partie de plante, un procédé ou un composé ;",
          "identifier la forme réellement présentée au lieu de se fier au décor visuel ;",
          "retrouver le numéro de lot sur le contenant et les documents associés ;",
          "lire chaque cannabinoïde avec son unité et son résultat propres ;",
          "ne jamais déduire une teneur, une conformité ou une qualité du seul aspect botanique.",
        ],
      },
      {
        type: "heading",
        id: "retenir-parties-chanvre",
        text: "Ce qu'il faut retenir",
      },
      {
        type: "list",
        items: [
          "graines, fibres, feuilles et fleurs désignent des matières différentes ;",
          "le CBD, le THC, le CBN et le CBG sont des cannabinoïdes, pas des organes de la plante ;",
          "un symbole de feuille ne renseigne pas sur la composition du produit ;",
          "l'observation d'une fleur reste descriptive ;",
          "la fiche, l'étiquette et l'analyse doivent parler du même produit et du même lot.",
        ],
      },
      {
        type: "links",
        title: "Poursuivre la lecture du chanvre et des analyses",
        links: [
          { to: "/fleurs-cbd", label: "Voir les fleurs CBD" },
          { to: "/qualite-conformite", label: "Qualité et conformité" },
          {
            to: "/blog/denominations-cbd-cbn-cbg",
            label: "Distinguer CBD, CBN et CBG",
          },
          {
            to: "/blog/comment-lire-analyse-cbd",
            label: "Lire une analyse CBD",
          },
        ],
      },
    ],
  },
  {
    slug: "resines-cbd-tamisage-pressage-extraction",
    title: "Résines CBD : comprendre tamisage, pressage et extraction",
    seoTitle: "Résines CBD : tamisage, pressage et extraction | Verdanza",
    description:
      "Comprenez ce que désignent tamisage, pressage et extraction sur une résine CBD, ce que ces mentions indiquent et les vérifications qui restent nécessaires.",
    excerpt:
      "Ces trois mots décrivent des familles de procédés différentes. Ils aident à lire une fiche, sans suffire à établir la composition ou la qualité d'un lot.",
    category: "Guide produits",
    authorName: "Rédaction Verdanza",
    datePublished: "2026-10-15T12:31:00+02:00",
    dateModified: "2026-10-15T12:31:00+02:00",
    readingTime: "8 min",
    status: "published",
    images: {
      square: "/images/blog/resines-cbd-tamisage-pressage-extraction-editorial-1x1.webp",
      landscape: "/images/blog/resines-cbd-tamisage-pressage-extraction-editorial-4x3.webp",
      wide: "/images/blog/resines-cbd-tamisage-pressage-extraction-editorial-16x9.webp",
    },
    relatedSlugs: [
      "aspect-resine-cbd-texture-couleur",
      "fleur-cbd-ou-resine-cbd-differences",
      "isolat-spectre-large-complet-cbd",
      "comment-lire-analyse-cbd",
    ],
    links: [
      { to: "/resines-cbd", label: "Voir les résines CBD" },
      { to: "/qualite-conformite", label: "Qualité et conformité" },
      {
        to: "/blog/aspect-resine-cbd-texture-couleur",
        label: "Observer l'aspect d'une résine",
      },
      {
        to: "/blog/comment-lire-analyse-cbd",
        label: "Lire une analyse CBD",
      },
    ],
    blocks: [
      {
        type: "paragraph",
        text: (
          <>
            Sur une fiche de résine CBD, les mots <strong>tamisage</strong>,{" "}
            <strong>pressage</strong> et <strong>extraction</strong> peuvent sembler
            résumer tout le produit. Ils décrivent pourtant des familles de
            transformation différentes et ne donnent pas, à eux seuls, la
            composition exacte du lot.
          </>
        ),
      },
      {
        type: "note",
        text: (
          <>
            Ce vocabulaire commercial n'est pas une échelle automatique de
            qualité. Une mention de procédé doit rester cohérente avec la fiche,
            l'étiquette, le numéro de lot et le rapport d'analyse correspondant.
          </>
        ),
      },
      {
        type: "heading",
        id: "trois-familles-procedes",
        text: "Trois mots pour trois familles de procédés",
      },
      {
        type: "paragraph",
        text: (
          <>
            Le tamisage sépare des particules végétales par une action mécanique.
            Le pressage compacte une matière déjà préparée. L'extraction désigne
            une séparation plus poussée de certains constituants. Dans la pratique,
            plusieurs étapes peuvent être associées et les appellations varient
            selon les fabricants.
          </>
        ),
      },
      {
        type: "table",
        table: {
          caption: "Lecture prudente des principales mentions de procédé.",
          headers: ["Mention", "Ce qu'elle décrit généralement", "Ce qu'elle ne prouve pas"],
          rows: [
            [
              "Tamisage",
              "Une séparation mécanique de particules selon la maille et la préparation annoncées.",
              "La composition exacte, la pureté ou l'homogénéité de tout le lot.",
            ],
            [
              "Pressage",
              "La mise en forme d'une matière sous pression, parfois après un tamisage.",
              "Une teneur précise en cannabinoïdes ou une qualité supérieure.",
            ],
            [
              "Extraction",
              "Une famille large de procédés destinés à séparer certains constituants.",
              "Le procédé exact, sa maîtrise ou la composition finale sans autre document.",
            ],
          ],
        },
      },
      {
        type: "heading",
        id: "tamisage-separation-mecanique",
        text: "Tamisage : une séparation mécanique, pas une analyse",
      },
      {
        type: "paragraph",
        text: (
          <>
            Le tamisage repose sur le passage d'une matière végétale préparée à
            travers une maille. La fraction recueillie peut ensuite être conservée
            sous forme meuble ou être travaillée davantage. Le mot donne donc un
            indice sur la famille de fabrication, mais pas sur le détail du tri ni
            sur les résultats mesurés dans le produit fini.
          </>
        ),
      },
      {
        type: "list",
        items: [
          "la finesse visuelle ne permet pas d'identifier seule la maille utilisée ;",
          "une couleur uniforme ne démontre ni la pureté ni la composition ;",
          "deux produits annoncés comme tamisés peuvent avoir des textures différentes ;",
          "le rapport d'analyse doit concerner le lot effectivement présenté.",
        ],
      },
      {
        type: "heading",
        id: "pressage-mise-forme",
        text: "Pressage : une étape de mise en forme",
      },
      {
        type: "paragraph",
        text: (
          <>
            Le pressage rapproche et compacte les particules d'une matière déjà
            préparée. Son résultat peut être plus ou moins dense, souple, friable
            ou brillant selon la matière de départ et les conditions annoncées par
            le fabricant. Ces variations décrivent une présentation ; elles ne
            permettent pas de calculer une teneur en CBD ou en THC.
          </>
        ),
      },
      {
        type: "note",
        text: (
          <>
            Une texture peut aussi évoluer avec la température, le transport et le
            stockage. Il faut donc distinguer le procédé déclaré de l'état observé
            au moment de la réception.
          </>
        ),
      },
      {
        type: "heading",
        id: "extraction-terme-large",
        text: "Extraction : un terme trop large pour se suffire à lui-même",
      },
      {
        type: "paragraph",
        text: (
          <>
            Le mot extraction peut recouvrir des approches très différentes. Sans
            précision complémentaire, il ne permet pas d'identifier la matière de
            départ, les constituants recherchés, les étapes de purification ni la
            composition finale. Une présentation transparente doit séparer le nom
            commercial du procédé déclaré et des données réellement mesurées.
          </>
        ),
      },
      {
        type: "paragraph",
        text: (
          <>
            Les mentions isolat, spectre large ou spectre complet répondent encore
            à une autre question : elles décrivent la famille de constituants
            annoncée. Le guide sur les{" "}
            <Link to="/blog/isolat-spectre-large-complet-cbd">
              isolats et spectres CBD
            </Link>{" "}
            explique pourquoi ce vocabulaire commercial ne remplace ni une liste
            d'ingrédients ni une analyse de lot.
          </>
        ),
      },
      {
        type: "heading",
        id: "aspect-indices-limites",
        text: "Ce que l'aspect montre, et ce qu'il ne montre pas",
      },
      {
        type: "list",
        items: [
          "la forme indique si la matière est meuble, compactée ou conditionnée en portion ;",
          "la texture renseigne sur l'état observé à un instant donné ;",
          "la couleur peut varier avec la matière de départ, le procédé et la conservation ;",
          "aucun de ces repères ne fournit une mesure fiable des cannabinoïdes ;",
          "une photo ne permet pas de confirmer la conformité d'un lot.",
        ],
      },
      {
        type: "paragraph",
        text: (
          <>
            Pour décrire sans surinterpréter, commencez par la forme, la couleur et
            la texture visibles, puis revenez aux documents du lot. Le guide sur{" "}
            <Link to="/blog/aspect-resine-cbd-texture-couleur">
              l'aspect des résines CBD
            </Link>{" "}
            détaille cette observation sans transformer un indice visuel en preuve.
          </>
        ),
      },
      {
        type: "heading",
        id: "documents-bonne-question",
        text: "Associer chaque question au bon document",
      },
      {
        type: "table",
        table: {
          caption: "Documents utiles pour vérifier une présentation de résine CBD.",
          headers: ["Question", "Source à consulter", "Point de contrôle"],
          rows: [
            [
              "Comment le produit est-il présenté ?",
              "Fiche produit",
              "Dénomination, forme, procédé annoncé et description cohérente.",
            ],
            [
              "Quel lot ai-je reçu ?",
              "Étiquette et contenant",
              "Numéro de lot lisible et identique aux documents associés.",
            ],
            [
              "Qu'a mesuré le laboratoire ?",
              "Rapport d'analyse",
              "Échantillon, dates, unités, cannabinoïdes et résultats du lot.",
            ],
            [
              "Le produit a-t-il changé ?",
              "Observation à la réception",
              "Fermeture, aspect, odeur inhabituelle et conditions de transport.",
            ],
          ],
        },
      },
      {
        type: "heading",
        id: "checklist-fiche-resine",
        text: "Une checklist pour lire une fiche de résine",
      },
      {
        type: "list",
        items: [
          "repérer la dénomination exacte sans déduire le procédé à partir du seul nom ;",
          "chercher une explication claire de la fabrication annoncée ;",
          "vérifier que le numéro de lot relie le contenant et le rapport d'analyse ;",
          "lire séparément les cannabinoïdes, leurs unités et les limites de mesure ;",
          "comparer l'aspect reçu à la description sans en déduire une teneur ;",
          "conserver les références du lot en cas de question adressée au vendeur.",
        ],
      },
      {
        type: "paragraph",
        text: (
          <>
            Pour contrôler les résultats plutôt que l'apparence, le guide{" "}
            <Link to="/blog/comment-lire-analyse-cbd">
              comment lire une analyse CBD
            </Link>{" "}
            aide à retrouver l'échantillon, les dates, les unités et les lignes de
            cannabinoïdes avant toute comparaison.
          </>
        ),
      },
      {
        type: "heading",
        id: "retenir-procedes-resines",
        text: "Ce qu'il faut retenir",
      },
      {
        type: "list",
        items: [
          "tamisage, pressage et extraction ne décrivent pas la même transformation ;",
          "plusieurs étapes peuvent être associées dans un même produit ;",
          "ces termes commerciaux ne constituent pas une échelle de qualité ;",
          "l'aspect renseigne sur la présentation, pas sur la composition mesurée ;",
          "la fiche, l'étiquette et l'analyse doivent rester rattachées au même lot.",
        ],
      },
      {
        type: "links",
        title: "Poursuivre la lecture des résines CBD",
        links: [
          { to: "/resines-cbd", label: "Voir les résines CBD" },
          { to: "/qualite-conformite", label: "Qualité et conformité" },
          {
            to: "/blog/aspect-resine-cbd-texture-couleur",
            label: "Observer l'aspect d'une résine",
          },
          {
            to: "/blog/comment-lire-analyse-cbd",
            label: "Lire une analyse CBD",
          },
        ],
      },
    ],
  },
  {
    slug: "sechage-affinage-fleurs-cbd-reperes",
    title: "Séchage et affinage des fleurs CBD : comprendre les étapes",
    seoTitle: "Séchage et affinage des fleurs CBD | Verdanza",
    description:
      "Comprenez le séchage et l'affinage des fleurs CBD, leurs différences, les repères observables et les limites d'une vérification à l'œil ou au toucher.",
    excerpt:
      "Du séchage au conditionnement, plusieurs étapes influencent la présentation d'une fleur. Voici les repères utiles sans transformer l'apparence en preuve.",
    category: "Guide qualité",
    authorName: "Rédaction Verdanza",
    datePublished: "2026-10-12T09:00:00+02:00",
    dateModified: "2026-10-12T09:00:00+02:00",
    readingTime: "8 min",
    status: "published",
    images: {
      square: "/images/blog/sechage-affinage-fleurs-cbd-reperes-editorial-1x1.webp",
      landscape: "/images/blog/sechage-affinage-fleurs-cbd-reperes-editorial-4x3.webp",
      wide: "/images/blog/sechage-affinage-fleurs-cbd-reperes-editorial-16x9.webp",
    },
    relatedSlugs: [
      "trichomes-fleurs-cbd-observation",
      "signes-alteration-fleurs-resines-cbd",
      "conserver-fleurs-resines-cbd",
      "aspect-fleur-cbd-couleur-structure",
    ],
    links: [
      { to: "/fleurs-cbd", label: "Voir les fleurs CBD" },
      { to: "/qualite-conformite", label: "Qualité et conformité" },
      {
        to: "/blog/signes-alteration-fleurs-resines-cbd",
        label: "Repérer les signes d'altération",
      },
      {
        to: "/blog/conserver-fleurs-resines-cbd",
        label: "Conserver fleurs et résines CBD",
      },
    ],
    blocks: [
      {
        type: "paragraph",
        text: (
          <>
            Entre la récolte et le conditionnement, une fleur de chanvre passe
            par plusieurs étapes destinées à réduire puis à stabiliser son
            humidité. Les mots <strong>séchage</strong> et <strong>affinage</strong>{" "}
            décrivent deux moments différents. Ils donnent des repères sur la
            préparation du lot, mais ne permettent pas à eux seuls d'en déduire
            la composition ou la conformité.
          </>
        ),
      },
      {
        type: "note",
        text: (
          <>
            L'aspect, le toucher et l'odeur apportent des indices. Ils ne
            remplacent ni l'identification du lot, ni son étiquette, ni un
            rapport d'analyse correspondant exactement à ce lot.
          </>
        ),
      },
      {
        type: "heading",
        id: "recolte-conditionnement",
        text: "De la récolte au conditionnement : cinq étapes à distinguer",
      },
      {
        type: "paragraph",
        text: (
          <>
            Le vocabulaire varie selon les producteurs, mais la progression
            générale reste lisible. Chaque étape répond à un objectif distinct
            et aucune durée unique ne convient à tous les lots.
          </>
        ),
      },
      {
        type: "table",
        table: {
          caption: "Étapes courantes entre la récolte et le conditionnement.",
          headers: ["Étape", "Objectif principal", "Ce qu'elle ne prouve pas"],
          rows: [
            [
              "Récolte",
              "Séparer la matière végétale arrivée à maturité de la plante.",
              "La teneur exacte en cannabinoïdes du lot final.",
            ],
            [
              "Préparation",
              "Retirer les parties végétales qui ne seront pas conservées et organiser les branches ou fleurs.",
              "La qualité du séchage qui suivra.",
            ],
            [
              "Séchage",
              "Faire diminuer progressivement l'humidité de la matière végétale.",
              "Une stabilité durable une fois le produit conditionné.",
            ],
            [
              "Stabilisation ou affinage",
              "Laisser l'humidité résiduelle se répartir plus régulièrement dans un environnement maîtrisé.",
              "Une amélioration automatique de la composition ou de la conformité.",
            ],
            [
              "Conditionnement",
              "Protéger le lot et conserver ses références pendant le stockage et le transport.",
              "Le maintien des conditions si le contenant est ensuite mal refermé ou exposé.",
            ],
          ],
        },
      },
      {
        type: "heading",
        id: "role-sechage",
        text: "Ce que le séchage cherche à stabiliser",
      },
      {
        type: "paragraph",
        text: (
          <>
            Une fleur fraîche contient beaucoup d'eau. Le séchage vise une
            diminution progressive et régulière de cette humidité. Une perte
            trop rapide peut laisser une surface sèche alors que les parties
            plus denses restent plus souples. À l'inverse, un environnement peu
            renouvelé peut ralentir l'évolution du lot et favoriser des écarts
            entre les fleurs.
          </>
        ),
      },
      {
        type: "list",
        items: [
          "le volume et la densité des fleurs ;",
          "la présence de petites branches ou de tiges plus épaisses ;",
          "la circulation de l'air autour de la matière végétale ;",
          "la régularité de l'environnement pendant toute l'étape ;",
          "la manipulation du lot avant son conditionnement.",
        ],
      },
      {
        type: "paragraph",
        text: (
          <>
            Ces variables expliquent pourquoi une durée annoncée, prise
            isolément, ne suffit pas à qualifier un lot. Deux récoltes peuvent
            suivre un calendrier différent tout en aboutissant à une
            présentation cohérente.
          </>
        ),
      },
      {
        type: "heading",
        id: "affinage-definition",
        text: "Affinage : une phase de stabilisation, pas une garantie",
      },
      {
        type: "paragraph",
        text: (
          <>
            Après le séchage, certains producteurs conservent les fleurs dans
            des contenants propres et fermés afin d'homogénéiser progressivement
            leur humidité résiduelle et leur présentation. Cette phase est
            souvent appelée affinage. Le terme est largement utilisé dans le
            commerce, mais il ne décrit pas à lui seul un protocole normalisé,
            une durée fixe ou un résultat mesurable identique pour tous les lots.
          </>
        ),
      },
      {
        type: "paragraph",
        text: (
          <>
            Une mention comme « affinage long » doit donc être lue comme une
            information déclarative. Elle peut expliquer le choix du producteur,
            mais elle ne remplace pas les données de lot et ne permet pas de
            prédire un profil de cannabinoïdes.
          </>
        ),
      },
      {
        type: "heading",
        id: "indices-observables",
        text: "Les indices observables et leurs limites",
      },
      {
        type: "table",
        table: {
          caption: "Indices pratiques lors de l'ouverture d'un contenant.",
          headers: ["Indice", "Ce qu'il peut suggérer", "Limite de lecture"],
          rows: [
            [
              "Souplesse",
              "Une fleur qui conserve une légère élasticité n'est pas totalement cassante.",
              "Le toucher ne mesure pas l'humidité interne et dépend de la structure.",
            ],
            [
              "Friabilité",
              "Une matière très cassante peut avoir perdu beaucoup d'humidité.",
              "La variété, la taille et la manucure modifient aussi cette sensation.",
            ],
            [
              "Condensation",
              "Des gouttelettes dans un contenant fermé signalent un déséquilibre à examiner.",
              "Il faut isoler le lot et contacter le vendeur plutôt que conclure à distance.",
            ],
            [
              "Odeur homogène",
              "Un profil régulier peut indiquer que le contenant a protégé le lot.",
              "L'intensité aromatique ne révèle ni le taux de CBD ni celui de THC.",
            ],
            [
              "Couleur",
              "Une teinte régulière aide à comparer les fleurs d'un même lot.",
              "La couleur varie aussi avec la génétique, la culture et la lumière des photos.",
            ],
          ],
        },
      },
      {
        type: "paragraph",
        text: (
          <>
            Le guide consacré à l'{" "}
            <Link to="/blog/aspect-fleur-cbd-couleur-structure">
              aspect des fleurs CBD
            </Link>{" "}
            détaille la couleur et la structure. Celui sur les {" "}
            <Link to="/blog/trichomes-fleurs-cbd-observation">
              trichomes des fleurs
            </Link>{" "}
            explique pourquoi leur observation ne permet pas d'estimer une
            concentration.
          </>
        ),
      },
      {
        type: "heading",
        id: "confusions-eviter",
        text: "Quatre confusions à éviter",
      },
      {
        type: "list",
        items: [
          "un séchage annoncé n'est pas une analyse de composition ;",
          "une odeur intense ne mesure pas la teneur en CBD, THC ou autres cannabinoïdes ;",
          "une fleur souple n'est pas nécessairement trop humide ;",
          "une teinte sombre ne prouve pas à elle seule un vieillissement ou une altération.",
        ],
      },
      {
        type: "note",
        text: (
          <>
            En présence de condensation, de dépôts visibles, d'une odeur
            franchement inhabituelle ou d'un emballage endommagé, mettez le
            produit de côté et contactez le vendeur avec le numéro de lot. Le
            guide sur les {" "}
            <Link to="/blog/signes-alteration-fleurs-resines-cbd">
              signes d'altération
            </Link>{" "}
            aide à organiser cette vérification.
          </>
        ),
      },
      {
        type: "heading",
        id: "verification-reception",
        text: "Une vérification simple à la réception",
      },
      {
        type: "list",
        items: [
          "contrôler que le contenant et sa fermeture sont intacts ;",
          "identifier le numéro de lot avant de manipuler le produit ;",
          "observer l'absence de condensation ou de dépôt inhabituel ;",
          "comparer plusieurs fleurs du même lot plutôt qu'un seul fragment ;",
          "ne pas déduire la composition d'une sensation au toucher ou d'une odeur ;",
          "conserver des photos et les références du lot en cas de question.",
        ],
      },
      {
        type: "paragraph",
        text: (
          <>
            Après ouverture, les conditions de conservation prennent le relais
            du travail réalisé avant le conditionnement. Un contenant refermé,
            protégé de la lumière et des variations importantes aide à préserver
            la stabilité du produit. Le guide {" "}
            <Link to="/blog/conserver-fleurs-resines-cbd">
              comment conserver fleurs et résines CBD
            </Link>{" "}
            rassemble ces repères sans imposer une durée universelle.
          </>
        ),
      },
      {
        type: "heading",
        id: "retenir-sechage-affinage",
        text: "Ce qu'il faut retenir",
      },
      {
        type: "list",
        items: [
          "le séchage réduit progressivement l'humidité après la récolte ;",
          "l'affinage désigne généralement une phase ultérieure de stabilisation ;",
          "ces termes ne décrivent pas un protocole commercial unique ;",
          "l'apparence et le toucher donnent des indices, jamais une preuve de composition ;",
          "le numéro de lot, l'étiquette et l'analyse restent les références vérifiables.",
        ],
      },
      {
        type: "links",
        title: "Poursuivre les vérifications qualité",
        links: [
          { to: "/fleurs-cbd", label: "Voir les fleurs CBD" },
          { to: "/qualite-conformite", label: "Qualité et conformité" },
          {
            to: "/blog/signes-alteration-fleurs-resines-cbd",
            label: "Repérer les signes d'altération",
          },
          {
            to: "/blog/conserver-fleurs-resines-cbd",
            label: "Conserver fleurs et résines CBD",
          },
        ],
      },
    ],
  },
  {
    slug: "analyse-cbd-laboratoire-echantillon-rapport",
    title: "Analyse CBD : vérifier le laboratoire, l'échantillon et le rapport",
    seoTitle: "Analyse CBD : vérifier rapport et échantillon | Verdanza",
    description:
      "Apprenez à vérifier l'identité d'un rapport d'analyse CBD, son laboratoire, l'échantillon, les dates et la version avant de lire les résultats.",
    excerpt:
      "Avant de comparer des taux, il faut s'assurer que le rapport est complet, à jour et relié au bon échantillon comme au bon lot.",
    category: "Guide qualité",
    authorName: "Rédaction Verdanza",
    datePublished: "2026-10-08T09:12:00+02:00",
    dateModified: "2026-10-08T09:12:00+02:00",
    readingTime: "8 min",
    status: "published",
    images: {
      square: "/images/blog/analyse-cbd-laboratoire-echantillon-rapport-editorial-1x1.webp",
      landscape: "/images/blog/analyse-cbd-laboratoire-echantillon-rapport-editorial-4x3.webp",
      wide: "/images/blog/analyse-cbd-laboratoire-echantillon-rapport-editorial-16x9.webp",
    },
    relatedSlugs: [
      "comment-lire-analyse-cbd",
      "etiquette-numero-lot-cbd-tracabilite",
      "analyse-cbd-nd-lod-loq",
      "incertitude-mesure-arrondis-analyse-cbd",
    ],
    links: [
      { to: "/qualite-conformite", label: "Qualité et conformité" },
      {
        to: "/blog/comment-lire-analyse-cbd",
        label: "Lire les résultats d'une analyse CBD",
      },
      {
        to: "/blog/etiquette-numero-lot-cbd-tracabilite",
        label: "Relier l'analyse au numéro de lot",
      },
      {
        to: "/blog/analyse-cbd-nd-lod-loq",
        label: "Comprendre ND, LOD et LOQ",
      },
    ],
    blocks: [
      {
        type: "paragraph",
        text: (
          <>
            Un bulletin d'analyse ne se résume pas à un tableau de taux. Il doit
            d'abord permettre d'identifier le laboratoire, le document et
            l'échantillon examiné. Ces repères servent à vérifier que les
            résultats consultés correspondent bien au produit et au lot
            concernés.
          </>
        ),
      },
      {
        type: "note",
        text: (
          <>
            Une mise en page soignée, un logo ou un QR code ne suffisent pas à
            prouver qu'un rapport est authentique ou qu'il concerne le bon lot.
            Il faut croiser plusieurs informations présentes sur le document.
          </>
        ),
      },
      {
        type: "heading",
        id: "identifier-rapport",
        text: "Commencer par identifier le rapport",
      },
      {
        type: "paragraph",
        text: (
          <>
            La première page doit fournir assez d'éléments pour distinguer le
            rapport d'un autre document. Leur emplacement varie selon le
            laboratoire : en-tête, pied de page, cartouche ou zone réservée à
            l'échantillon.
          </>
        ),
      },
      {
        type: "table",
        table: {
          caption: "Repères utiles pour identifier un rapport d'analyse CBD.",
          headers: ["Repère", "Ce qu'il permet de vérifier", "Point d'attention"],
          rows: [
            [
              "Nom du laboratoire",
              "L'entité qui a émis le document et ses coordonnées.",
              "Ne pas se fier uniquement à un logo isolé.",
            ],
            [
              "Référence du rapport",
              "L'identifiant propre au document ou au dossier d'analyse.",
              "La même référence doit être cohérente sur toutes les pages.",
            ],
            [
              "Nombre de pages",
              "Le périmètre complet du rapport consulté.",
              "Une page manquante peut contenir la méthode, les notes ou une conclusion.",
            ],
            [
              "Émetteur ou signataire",
              "La personne ou le service qui a validé le rapport.",
              "Sa présence ne remplace pas la vérification de la référence du document.",
            ],
            [
              "Version ou révision",
              "L'état du document lorsqu'une correction a été publiée.",
              "Une version révisée peut remplacer un rapport antérieur.",
            ],
          ],
        },
      },
      {
        type: "heading",
        id: "relier-echantillon-produit",
        text: "Relier l'échantillon au bon produit et au bon lot",
      },
      {
        type: "paragraph",
        text: (
          <>
            Le laboratoire attribue souvent son propre code à l'échantillon. Ce
            code n'est pas toujours identique au numéro de lot commercial. Il
            faut donc rechercher la désignation du produit, la référence fournie
            par le client et, lorsqu'il est indiqué, le numéro de lot repris sur
            l'étiquette.
          </>
        ),
      },
      {
        type: "paragraph",
        text: (
          <>
            Le guide sur l'{" "}
            <Link to="/blog/etiquette-numero-lot-cbd-tracabilite">
              étiquette et le numéro de lot CBD
            </Link>{" "}
            détaille cette correspondance. Une ressemblance de nom ou de variété
            ne suffit pas lorsque deux lots distincts existent.
          </>
        ),
      },
      {
        type: "list",
        items: [
          "repérer le code interne attribué par le laboratoire ;",
          "chercher la désignation exacte de l'échantillon ;",
          "comparer le numéro de lot du rapport à celui de l'étiquette ;",
          "vérifier la forme analysée : fleur, résine, extrait ou autre matrice ;",
          "signaler toute différence de référence avant d'interpréter les résultats.",
        ],
      },
      {
        type: "heading",
        id: "distinguer-dates",
        text: "Distinguer les dates du document",
      },
      {
        type: "paragraph",
        text: (
          <>
            Plusieurs dates peuvent figurer sur un même rapport. Elles décrivent
            des étapes différentes et ne doivent pas être confondues avec une
            date de récolte, de fabrication ou de conditionnement qui ne serait
            pas explicitement mentionnée.
          </>
        ),
      },
      {
        type: "table",
        table: {
          caption: "Dates fréquemment rencontrées sur un rapport.",
          headers: ["Date", "Ce qu'elle décrit", "Ce qu'elle ne prouve pas seule"],
          rows: [
            [
              "Réception de l'échantillon",
              "L'arrivée du prélèvement au laboratoire.",
              "La date de récolte ou de fabrication du produit.",
            ],
            [
              "Début ou période d'analyse",
              "Le moment où les essais ont été réalisés.",
              "La date à laquelle le lot a été commercialisé.",
            ],
            [
              "Émission du rapport",
              "La publication du document par le laboratoire.",
              "L'absence de version plus récente.",
            ],
            [
              "Révision",
              "La date d'une modification apportée au rapport.",
              "La nature exacte du changement sans lire la note de révision.",
            ],
          ],
        },
      },
      {
        type: "heading",
        id: "version-pages",
        text: "Vérifier la version et toutes les pages",
      },
      {
        type: "paragraph",
        text: (
          <>
            Un rapport peut être corrigé après sa première émission. La version
            la plus récente doit alors être lue avec sa note de révision. Avant
            de conserver ou de partager un PDF, vérifiez que ses pages utilisent
            la même référence, la même version et une numérotation continue.
          </>
        ),
      },
      {
        type: "list",
        items: [
          "contrôler la référence dans l'en-tête ou le pied de chaque page ;",
          "vérifier que le nombre total de pages annoncé est présent ;",
          "repérer une mention de remplacement ou de révision ;",
          "ne pas assembler des pages provenant de rapports différents ;",
          "demander le fichier complet lorsqu'une capture d'écran ne montre qu'un extrait.",
        ],
      },
      {
        type: "heading",
        id: "perimetre-analyse",
        text: "Lire le périmètre réel de l'analyse",
      },
      {
        type: "paragraph",
        text: (
          <>
            Le rapport décrit les essais effectués sur l'échantillon reçu. Il ne
            faut pas lui attribuer des contrôles qui ne figurent pas dans la liste
            des paramètres. La méthode, l'unité, les limites de mesure et les
            éventuelles notes encadrent chaque résultat.
          </>
        ),
      },
      {
        type: "list",
        items: [
          "identifier précisément les cannabinoïdes ou autres paramètres recherchés ;",
          "lire la méthode associée à chaque groupe de résultats ;",
          "vérifier les unités et la base de calcul ;",
          "tenir compte des mentions ND, LOD et LOQ ;",
          "ne pas étendre un résultat à un autre produit ou à un autre lot.",
        ],
      },
      {
        type: "paragraph",
        text: (
          <>
            Une fois le document identifié, le guide {" "}
            <Link to="/blog/comment-lire-analyse-cbd">
              comment lire une analyse CBD
            </Link>{" "}
            permet de parcourir les résultats. Les guides consacrés aux {" "}
            <Link to="/blog/analyse-cbd-nd-lod-loq">mentions ND, LOD et LOQ</Link>{" "}
            et à l'{" "}
            <Link to="/blog/incertitude-mesure-arrondis-analyse-cbd">
              incertitude de mesure
            </Link>{" "}
            apportent ensuite les repères nécessaires pour éviter une précision
            excessive.
          </>
        ),
      },
      {
        type: "heading",
        id: "authenticite-indices",
        text: "Authenticité : croiser les indices sans se fier à un seul signe",
      },
      {
        type: "paragraph",
        text: (
          <>
            Certains rapports proposent un lien ou un QR code de vérification.
            Avant de l'utiliser, contrôlez l'adresse de destination et vérifiez
            qu'elle appartient bien au laboratoire indiqué. En l'absence de
            vérification directe, demandez le PDF complet au vendeur et comparez
            ses références avec celles du produit.
          </>
        ),
      },
      {
        type: "note",
        text: (
          <>
            Un QR code peut conduire vers une copie ou vers un domaine sans lien
            avec le laboratoire. Son existence est un moyen d'accès, pas une
            preuve isolée d'authenticité.
          </>
        ),
      },
      {
        type: "heading",
        id: "methode-verification",
        text: "Une méthode simple en sept étapes",
      },
      {
        type: "list",
        items: [
          "identifier le laboratoire et la référence du rapport ;",
          "vérifier que toutes les pages et la version sont présentes ;",
          "relier le code d'échantillon à la désignation du produit ;",
          "comparer le numéro de lot avec celui de l'étiquette ;",
          "distinguer réception, analyse, émission et éventuelle révision ;",
          "lire le périmètre des essais avant les valeurs ;",
          "demander une clarification lorsque deux références ne correspondent pas.",
        ],
      },
      {
        type: "links",
        title: "Poursuivre la vérification d'une analyse CBD",
        links: [
          {
            to: "/blog/comment-lire-analyse-cbd",
            label: "Lire les résultats du rapport",
          },
          {
            to: "/blog/etiquette-numero-lot-cbd-tracabilite",
            label: "Contrôler le numéro de lot",
          },
          {
            to: "/qualite-conformite",
            label: "Consulter les engagements qualité Verdanza",
          },
        ],
      },
    ],
  },
  {
    slug: "trichomes-fleurs-cbd-observation",
    title: "Trichomes des fleurs CBD : ce que l'on peut réellement observer",
    seoTitle: "Trichomes des fleurs CBD : guide d'observation | Verdanza",
    description:
      "Découvrez comment observer les trichomes d'une fleur CBD, les distinguer d'autres éléments visibles et comprendre les limites d'un examen à l'œil nu.",
    excerpt:
      "Les trichomes participent à l'aspect givré des fleurs, mais leur visibilité ne suffit pas à déterminer la composition, la fraîcheur ou la qualité d'un lot.",
    category: "Guide qualité",
    authorName: "Rédaction Verdanza",
    datePublished: "2026-10-01T13:47:00+02:00",
    dateModified: "2026-10-01T13:47:00+02:00",
    readingTime: "7 min",
    status: "published",
    images: {
      square: "/images/blog/trichomes-fleurs-cbd-observation-editorial-1x1.webp",
      landscape: "/images/blog/trichomes-fleurs-cbd-observation-editorial-4x3.webp",
      wide: "/images/blog/trichomes-fleurs-cbd-observation-editorial-16x9.webp",
    },
    relatedSlugs: [
      "aspect-fleur-cbd-couleur-structure",
      "photos-fleurs-cbd-lumiere-echelle",
      "comment-lire-analyse-cbd",
    ],
    links: [
      { to: "/fleurs-cbd", label: "Découvrir les fleurs CBD" },
      { to: "/qualite-conformite", label: "Qualité et conformité" },
      {
        to: "/blog/aspect-fleur-cbd-couleur-structure",
        label: "Observer la structure d'une fleur",
      },
      {
        to: "/blog/photos-fleurs-cbd-lumiere-echelle",
        label: "Lire une photo de fleur CBD",
      },
    ],
    blocks: [
      {
        type: "paragraph",
        text: (
          <>
            Sur une fleur CBD, de très petites structures peuvent produire un
            aspect brillant, poudreux ou givré. Une partie de ces structures
            correspond aux trichomes glandulaires de la plante. Leur observation
            apporte des informations visuelles, mais elle ne remplace ni
            l'identification du lot ni son analyse.
          </>
        ),
      },
      {
        type: "note",
        text: (
          <>
            Une fleur très brillante n'est pas automatiquement plus riche en CBD.
            La teneur en cannabinoïdes se vérifie sur une analyse reliée au lot,
            et non à partir d'une impression visuelle.
          </>
        ),
      },
      {
        type: "heading",
        id: "definition-trichomes",
        text: "Que sont les trichomes visibles sur une fleur ?",
      },
      {
        type: "paragraph",
        text: (
          <>
            Les trichomes sont des structures présentes à la surface de
            différentes parties de la plante. Certains sont glandulaires et
            présentent une petite tête portée par une tige. À l'œil nu, ils se
            fondent souvent dans un reflet général. Une loupe ou une photo macro
            permet davantage de distinguer leur forme.
          </>
        ),
      },
      {
        type: "paragraph",
        text: (
          <>
            Leur répartition n'est pas parfaitement uniforme. Les bractées et
            les petites feuilles proches de la fleur peuvent paraître plus
            couvertes que des tiges ou des zones davantage manipulées.
          </>
        ),
      },
      {
        type: "heading",
        id: "echelles-observation",
        text: "Ce que l'on voit selon le niveau de grossissement",
      },
      {
        type: "table",
        table: {
          caption: "Repères pour observer une fleur à différentes échelles.",
          headers: ["Observation", "Ce qui peut être visible", "Limite principale"],
          rows: [
            [
              "À l'œil nu",
              "Reflets, aspect givré et répartition générale sur la surface.",
              "Les structures individuelles restent difficiles à identifier.",
            ],
            [
              "Avec une loupe",
              "Petites têtes, tiges et zones où les trichomes sont plus nombreux.",
              "La lumière et la mise au point modifient fortement l'impression.",
            ],
            [
              "En photo macro",
              "Détails localisés et comparaison d'une même zone dans de bonnes conditions.",
              "Une image serrée ne représente pas nécessairement toute la fleur ni tout le lot.",
            ],
            [
              "Sur une photo produit",
              "Aspect général si l'échelle, la netteté et la lumière sont cohérentes.",
              "La compression, les retouches et les reflets peuvent masquer les détails.",
            ],
          ],
        },
      },
      {
        type: "heading",
        id: "lumiere",
        text: "La lumière change fortement l'aspect des trichomes",
      },
      {
        type: "paragraph",
        text: (
          <>
            Une lumière directe crée des points brillants, tandis qu'une lumière
            diffuse révèle plus régulièrement les reliefs. Une balance des blancs
            incorrecte peut aussi déplacer les teintes vers le jaune, le bleu ou
            le gris. Pour comparer deux images, il faut donc tenir compte de la
            source lumineuse, de l'angle et du grossissement.
          </>
        ),
      },
      {
        type: "list",
        items: [
          "observer sous une lumière neutre et régulière ;",
          "éviter de conclure à partir d'un reflet isolé ;",
          "comparer des zones similaires de la fleur ;",
          "conserver la même distance et le même grossissement ;",
          "regarder plusieurs fleurs lorsqu'un lot en contient plusieurs.",
        ],
      },
      {
        type: "heading",
        id: "confusions",
        text: "Trichomes, fibres, poussière et particules : éviter les confusions",
      },
      {
        type: "paragraph",
        text: (
          <>
            Les trichomes ne sont pas les seuls petits éléments visibles. Des
            fibres végétales, fragments de feuilles, grains de pollen, poussières
            ou particules provenant de l'emballage peuvent aussi apparaître sur
            une photographie. Leur forme, leur implantation et leur répartition
            donnent davantage d'indices que leur couleur seule.
          </>
        ),
      },
      {
        type: "table",
        table: {
          caption: "Différences visuelles à examiner sans tirer de conclusion hâtive.",
          headers: ["Élément observé", "Aspect possible", "Vérification utile"],
          rows: [
            [
              "Trichomes glandulaires",
              "Petites structures répétées, souvent fixées à la surface végétale.",
              "Observer plusieurs zones avec une loupe ou une macro nette.",
            ],
            [
              "Fibres végétales",
              "Filaments plus longs intégrés à la structure de la fleur.",
              "Suivre leur continuité avec les tissus végétaux.",
            ],
            [
              "Particules libres",
              "Points ou fragments posés de manière irrégulière.",
              "Examiner l'emballage et comparer différentes zones sans manipuler excessivement.",
            ],
            [
              "Duvet ou réseau inhabituel",
              "Structure diffuse, filamenteuse ou localisée qui ne ressemble pas aux reliefs habituels.",
              "Mettre le produit de côté et demander l'avis du vendeur en cas de doute.",
            ],
          ],
        },
      },
      {
        type: "note",
        text: (
          <>
            Une photographie ne permet pas d'identifier avec certitude une
            altération. En cas d'aspect inhabituel, il est plus prudent de
            conserver le lot et son emballage, puis de contacter le vendeur.
          </>
        ),
      },
      {
        type: "heading",
        id: "manipulation",
        text: "La manipulation peut modifier l'aspect de surface",
      },
      {
        type: "paragraph",
        text: (
          <>
            Les frottements contre l'emballage, le transport et les manipulations
            répétées peuvent détacher ou écraser une partie des structures de
            surface. Les zones externes ne présentent donc pas toujours le même
            aspect que les parties moins exposées. Cette différence visuelle ne
            permet pas, à elle seule, de reconstituer l'historique du produit.
          </>
        ),
      },
      {
        type: "heading",
        id: "limites-observation",
        text: "Ce que l'observation des trichomes ne permet pas de mesurer",
      },
      {
        type: "list",
        items: [
          "la teneur exacte en CBD, THC ou autres cannabinoïdes ;",
          "la conformité réglementaire du lot ;",
          "l'identité variétale avec certitude ;",
          "la date de récolte ou la durée de stockage ;",
          "l'absence de contaminants invisibles ;",
          "la qualité globale à partir d'une seule zone photographiée.",
        ],
      },
      {
        type: "paragraph",
        text: (
          <>
            Pour connaître la composition, il faut consulter un bulletin
            d'analyse correspondant au numéro de lot. Le guide sur la {" "}
            <Link to="/blog/comment-lire-analyse-cbd">
              lecture d'une analyse CBD
            </Link>{" "}
            explique les informations à rapprocher de l'étiquette.
          </>
        ),
      },
      {
        type: "heading",
        id: "checklist",
        text: "Une méthode simple pour observer sans surinterpréter",
      },
      {
        type: "list",
        items: [
          "commencer par l'aspect général de la fleur ;",
          "utiliser une lumière diffuse et une surface propre ;",
          "examiner plusieurs zones avec un grossissement modéré ;",
          "distinguer les éléments fixés des particules libres ;",
          "comparer avec les photos du même lot lorsqu'elles existent ;",
          "relier toute conclusion sur la composition à une analyse, pas à l'image ;",
          "documenter un aspect inhabituel avant de contacter le vendeur.",
        ],
      },
      {
        type: "links",
        title: "Approfondir l'observation des fleurs CBD",
        links: [
          { to: "/fleurs-cbd", label: "Explorer les fleurs CBD" },
          {
            to: "/blog/aspect-fleur-cbd-couleur-structure",
            label: "Couleur et structure d'une fleur",
          },
          {
            to: "/blog/photos-fleurs-cbd-lumiere-echelle",
            label: "Lumière et échelle sur les photos",
          },
        ],
      },
    ],
  },
  {
    slug: "incertitude-mesure-arrondis-analyse-cbd",
    title: "Analyse CBD : comprendre l'incertitude de mesure et les arrondis",
    seoTitle: "Analyse CBD : incertitude et arrondis | Verdanza",
    description:
      "Apprenez à lire l'incertitude de mesure, les chiffres significatifs et les arrondis d'une analyse CBD sans donner au résultat une précision excessive.",
    excerpt:
      "Un résultat analytique n'est pas une valeur parfaitement exacte. L'incertitude et les arrondis indiquent avec quelle prudence lire et comparer les chiffres.",
    category: "Guide qualité",
    authorName: "Rédaction Verdanza",
    datePublished: "2026-09-28T09:02:00+02:00",
    dateModified: "2026-09-28T09:02:00+02:00",
    readingTime: "8 min",
    status: "published",
    images: {
      square: "/images/blog/incertitude-mesure-arrondis-analyse-cbd-editorial-1x1.webp",
      landscape: "/images/blog/incertitude-mesure-arrondis-analyse-cbd-editorial-4x3.webp",
      wide: "/images/blog/incertitude-mesure-arrondis-analyse-cbd-editorial-16x9.webp",
    },
    relatedSlugs: [
      "analyse-cbd-nd-lod-loq",
      "pourcentage-mg-g-ppm-analyse-cbd",
      "comment-lire-analyse-cbd",
    ],
    links: [
      { to: "/qualite-conformite", label: "Qualité et conformité" },
      {
        to: "/blog/analyse-cbd-nd-lod-loq",
        label: "Comprendre ND, LOD et LOQ",
      },
      {
        to: "/blog/pourcentage-mg-g-ppm-analyse-cbd",
        label: "Comprendre %, mg/g et ppm",
      },
      {
        to: "/blog/comment-lire-analyse-cbd",
        label: "Lire une analyse CBD",
      },
    ],
    blocks: [
      {
        type: "paragraph",
        text: (
          <>
            Une analyse CBD fournit des résultats issus d'une méthode, d'un
            appareil, d'un échantillon et d'une série de calculs. Même lorsque le
            tableau affiche plusieurs décimales, la valeur ne doit pas être lue
            comme une mesure parfaitement exacte. L'incertitude et les règles
            d'arrondi aident à comprendre le niveau de précision réellement
            disponible.
          </>
        ),
      },
      {
        type: "note",
        text: (
          <>
            L'incertitude de mesure ne signifie pas que le résultat est faux.
            Elle décrit la dispersion raisonnablement associée au résultat selon
            la méthode et les conditions indiquées par le laboratoire.
          </>
        ),
      },
      {
        type: "heading",
        id: "resultat-mesure",
        text: "Un résultat de mesure n'est pas une valeur absolue",
      },
      {
        type: "paragraph",
        text: (
          <>
            Préparation de l'échantillon, étalonnage, répétabilité de l'appareil
            et calcul final peuvent chacun contribuer à la variabilité. Le
            laboratoire rassemble ces contributions selon sa procédure pour
            estimer l'incertitude associée à la mesure.
          </>
        ),
      },
      {
        type: "paragraph",
        text: (
          <>
            Cette information peut figurer directement à côté du résultat, dans
            une colonne dédiée, en note de bas de page ou dans une annexe. Son
            absence du tableau principal ne permet pas de supposer qu'elle est
            nulle.
          </>
        ),
      },
      {
        type: "heading",
        id: "lire-plus-moins",
        text: "Comment lire une valeur accompagnée du signe ±",
      },
      {
        type: "table",
        table: {
          caption: "Repères pour lire un résultat et son incertitude.",
          headers: ["Présentation", "Lecture prudente", "Erreur à éviter"],
          rows: [
            [
              "10,0 % ± 0,8 %",
              "Le résultat annoncé est 10,0 % et l'incertitude indiquée est 0,8 point de pourcentage.",
              "Transformer automatiquement l'expression en intervalle juridique ou en garantie absolue.",
            ],
            [
              "100 mg/g ± 8 mg/g",
              "Le résultat et l'incertitude utilisent la même unité massique.",
              "Comparer directement cette incertitude à une valeur exprimée en mg/kg sans conversion.",
            ],
            [
              "U = 6 %, relative",
              "L'incertitude est exprimée en proportion du résultat, si la note du laboratoire le confirme.",
              "Lire 6 % comme six points de pourcentage.",
            ],
            [
              "Incertitude non indiquée",
              "Consulter la légende, la méthode ou demander la précision au laboratoire.",
              "Conclure que la mesure est exacte ou que l'incertitude vaut zéro.",
            ],
          ],
        },
      },
      {
        type: "paragraph",
        text: (
          <>
            Le symbole ± doit toujours être rapproché de sa définition. Selon le
            document, l'incertitude peut être absolue ou relative. Le laboratoire
            peut aussi préciser un facteur d'élargissement ou un niveau de
            couverture. Sans cette légende, il faut éviter d'interpréter plus
            finement la valeur.
          </>
        ),
      },
      {
        type: "heading",
        id: "absolue-relative",
        text: "Incertitude absolue et incertitude relative",
      },
      {
        type: "paragraph",
        text: (
          <>
            Une incertitude absolue est donnée dans la même unité que le résultat.
            Par exemple, une valeur en mg/g accompagnée d'une incertitude en mg/g
            se lit directement dans cette unité. Une incertitude relative est
            exprimée en pourcentage de la valeur mesurée et demande un calcul
            pour obtenir l'écart dans l'unité du résultat.
          </>
        ),
      },
      {
        type: "note",
        text: (
          <>
            Un pourcentage relatif et un point de pourcentage ne désignent pas la
            même chose. La formulation et l'unité du bulletin doivent guider la
            lecture.
          </>
        ),
      },
      {
        type: "heading",
        id: "arrondis",
        text: "Pourquoi les arrondis comptent",
      },
      {
        type: "paragraph",
        text: (
          <>
            Le nombre de décimales affiché doit rester cohérent avec la précision
            de la méthode. Ajouter des chiffres après la virgule à partir d'une
            conversion ne crée pas d'information supplémentaire. Une valeur de
            10 % ne devient donc pas plus précise parce qu'elle est réécrite
            10,000 %.
          </>
        ),
      },
      {
        type: "list",
        items: [
          "conserver les unités et les décimales telles qu'elles sont présentées sur le bulletin ;",
          "effectuer les conversions avec suffisamment de chiffres pendant le calcul ;",
          "arrondir seulement le résultat final au niveau de précision pertinent ;",
          "ne pas déduire des décimales qui ne figurent pas dans la source ;",
          "vérifier si le laboratoire explique sa règle d'arrondi.",
        ],
      },
      {
        type: "heading",
        id: "comparer-resultats",
        text: "Deux résultats proches ne sont pas forcément différents",
      },
      {
        type: "paragraph",
        text: (
          <>
            Une petite différence entre deux valeurs peut être inférieure à la
            précision utile des mesures. Avant d'opposer deux bulletins, il faut
            comparer la méthode, l'unité, l'échantillon, la date, les limites
            analytiques et les incertitudes annoncées. La différence numérique
            seule ne suffit pas.
          </>
        ),
      },
      {
        type: "table",
        table: {
          caption: "Questions à poser avant de comparer deux analyses CBD.",
          headers: ["Vérification", "Pourquoi elle compte"],
          rows: [
            [
              "Même unité",
              "Une comparaison directe exige une base commune : %, mg/g, mg/kg ou ppm.",
            ],
            [
              "Même composé",
              "CBD, CBDA et CBD total ne désignent pas nécessairement la même ligne de résultat.",
            ],
            [
              "Méthode comparable",
              "Des méthodes ou préparations différentes peuvent avoir des performances différentes.",
            ],
            [
              "Limites annoncées",
              "LOD et LOQ précisent ce qui peut être détecté ou quantifié.",
            ],
            [
              "Incertitude connue",
              "Elle aide à replacer l'écart observé dans le niveau de précision de chaque mesure.",
            ],
          ],
        },
      },
      {
        type: "heading",
        id: "limites-detection",
        text: "Ne pas confondre incertitude, LOD et LOQ",
      },
      {
        type: "paragraph",
        text: (
          <>
            L'incertitude accompagne une valeur mesurée. La limite de détection
            indique le niveau à partir duquel un signal peut être distingué,
            tandis que la limite de quantification indique le niveau à partir
            duquel une valeur peut être chiffrée selon les critères de la
            méthode. Le guide sur {" "}
            <Link to="/blog/analyse-cbd-nd-lod-loq">
              ND, LOD et LOQ
            </Link>{" "}
            détaille ces notions.
          </>
        ),
      },
      {
        type: "heading",
        id: "checklist",
        text: "La checklist pour une lecture prudente",
      },
      {
        type: "list",
        items: [
          "identifier le résultat, son unité et le composé concerné ;",
          "chercher la définition de l'incertitude dans la légende ou l'annexe ;",
          "distinguer une incertitude absolue d'une incertitude relative ;",
          "respecter le nombre de chiffres significatifs annoncé ;",
          "éviter de comparer des valeurs converties avec une précision artificielle ;",
          "relier le bulletin au bon échantillon et au bon numéro de lot ;",
          "demander une clarification lorsque la notation reste ambiguë.",
        ],
      },
      {
        type: "paragraph",
        text: (
          <>
            La lecture d'une analyse est plus solide lorsque chaque nombre reste
            attaché à son unité, à sa méthode et à son contexte. L'incertitude ne
            retire pas sa valeur au résultat : elle empêche simplement de lui
            attribuer une exactitude que la mesure ne revendique pas.
          </>
        ),
      },
      {
        type: "links",
        title: "Approfondir la lecture d'une analyse CBD",
        links: [
          { to: "/qualite-conformite", label: "Qualité et conformité" },
          {
            to: "/blog/pourcentage-mg-g-ppm-analyse-cbd",
            label: "Comparer %, mg/g et ppm",
          },
          {
            to: "/blog/comment-lire-analyse-cbd",
            label: "Lire un bulletin d'analyse",
          },
        ],
      },
    ],
  },
  {
    slug: "emballage-cbd-contenant-fermeture",
    title: "Emballage CBD : comprendre le rôle du contenant et de la fermeture",
    seoTitle: "Emballage CBD : contenant et fermeture | Verdanza",
    description:
      "Pot, sachet, fermeture et opercule : comprenez le rôle de l'emballage CBD, les points à vérifier et les limites de ce qu'il peut garantir.",
    excerpt:
      "Un emballage limite les échanges avec l'air, la lumière et l'humidité, mais son efficacité dépend du matériau, de la fermeture et de son état réel.",
    category: "Guide qualité",
    authorName: "Rédaction Verdanza",
    datePublished: "2026-09-24T09:03:00+02:00",
    dateModified: "2026-09-24T09:03:00+02:00",
    readingTime: "7 min",
    status: "published",
    images: {
      square: "/images/blog/emballage-cbd-contenant-fermeture-editorial-1x1.webp",
      landscape: "/images/blog/emballage-cbd-contenant-fermeture-editorial-4x3.webp",
      wide: "/images/blog/emballage-cbd-contenant-fermeture-editorial-16x9.webp",
    },
    relatedSlugs: [
      "conserver-fleurs-resines-cbd",
      "reception-commande-cbd-verifications",
      "etiquette-numero-lot-cbd-tracabilite",
    ],
    links: [
      { to: "/qualite-conformite", label: "Qualité et conformité" },
      {
        to: "/blog/conserver-fleurs-resines-cbd",
        label: "Conserver fleurs et résines CBD",
      },
      {
        to: "/blog/reception-commande-cbd-verifications",
        label: "Vérifier une commande à la réception",
      },
      {
        to: "/blog/etiquette-numero-lot-cbd-tracabilite",
        label: "Lire l'étiquette et le numéro de lot",
      },
    ],
    blocks: [
      {
        type: "paragraph",
        text: (
          <>
            L'emballage d'une fleur ou d'une résine CBD ne sert pas seulement à
            présenter le produit. Il crée une barrière entre son contenu et son
            environnement. Le matériau du contenant, sa fermeture et son état
            participent ensemble à cette protection.
          </>
        ),
      },
      {
        type: "note",
        text: (
          <>
            Un contenant soigné ne prouve à lui seul ni la composition, ni la
            conformité, ni la qualité du lot. Ces informations se vérifient avec
            l'étiquette, la traçabilité et, lorsqu'elle est disponible, l'analyse
            correspondant au lot.
          </>
        ),
      },
      {
        type: "heading",
        id: "fonctions-emballage",
        text: "Les fonctions principales d'un emballage CBD",
      },
      {
        type: "paragraph",
        text: (
          <>
            Un emballage adapté cherche d'abord à limiter les variations subies
            par le produit pendant le transport et le stockage. Il protège aussi
            des contacts directs et porte les informations qui permettent
            d'identifier le contenu.
          </>
        ),
      },
      {
        type: "table",
        table: {
          caption: "Ce que les différentes parties de l'emballage peuvent limiter.",
          headers: ["Élément", "Rôle utile", "Point à vérifier"],
          rows: [
            [
              "Paroi du contenant",
              "Limite les contacts, les chocs légers et, selon le matériau, le passage de la lumière ou de l'humidité.",
              "Absence de fissure, trou, déformation ou zone décollée.",
            ],
            [
              "Fermeture",
              "Réduit les échanges d'air lorsque le couvercle, le zip ou le sertissage ferme correctement.",
              "Fermeture complète, propre et sans jeu anormal.",
            ],
            [
              "Opercule ou témoin d'ouverture",
              "Signale parfois une première ouverture ou complète la fermeture initiale.",
              "État cohérent avec un emballage neuf, sans déchirure inexpliquée.",
            ],
            [
              "Étiquette",
              "Identifie le produit, le lot et les informations prévues par le vendeur.",
              "Lisibilité, cohérence et correspondance avec la commande.",
            ],
          ],
        },
      },
      {
        type: "heading",
        id: "materiaux",
        text: "Pot, sachet ou boîte : le matériau ne suffit pas",
      },
      {
        type: "paragraph",
        text: (
          <>
            Un pot rigide résiste bien à l'écrasement, tandis qu'un sachet prend
            moins de place et peut intégrer plusieurs couches barrières. Un verre
            transparent laisse davantage passer la lumière qu'un contenant
            opaque. Ces différences comptent, mais la qualité de fermeture et les
            conditions de stockage restent tout aussi importantes.
          </>
        ),
      },
      {
        type: "paragraph",
        text: (
          <>
            La seule apparence du matériau ne permet pas d'évaluer précisément sa
            perméabilité. Deux sachets visuellement proches peuvent avoir des
            structures différentes. Il vaut donc mieux observer l'ensemble :
            paroi, soudures, zip, couvercle et usage prévu.
          </>
        ),
      },
      {
        type: "heading",
        id: "air-lumiere-humidite",
        text: "Air, lumière et humidité : trois facteurs à distinguer",
      },
      {
        type: "list",
        items: [
          "l'air circule plus facilement lorsque la fermeture est incomplète ou souvent ouverte ;",
          "la lumière atteint davantage le contenu à travers une paroi claire laissée dans un endroit exposé ;",
          "l'humidité peut varier si l'emballage est ouvert dans une pièce humide ou si sa barrière est endommagée ;",
          "la chaleur n'est pas bloquée par un simple contenant : l'emplacement de stockage reste déterminant.",
        ],
      },
      {
        type: "paragraph",
        text: (
          <>
            L'emballage ralentit certains échanges, sans créer un environnement
            immuable. Le guide sur la {" "}
            <Link to="/blog/conserver-fleurs-resines-cbd">
              conservation des fleurs et résines CBD
            </Link>{" "}
            détaille les précautions liées au lieu de stockage.
          </>
        ),
      },
      {
        type: "heading",
        id: "espace-vide",
        text: "L'espace vide dans le contenant n'est pas un défaut automatique",
      },
      {
        type: "paragraph",
        text: (
          <>
            Le volume d'un produit varie selon sa densité, sa structure et son
            calibre. Une même masse peut donc occuper plus ou moins d'espace. Un
            pot partiellement rempli ne permet pas, à lui seul, de conclure à une
            quantité incorrecte. La vérification repose sur la quantité annoncée
            et non sur le niveau visuel dans le contenant.
          </>
        ),
      },
      {
        type: "heading",
        id: "ouvertures-repetees",
        text: "Les ouvertures répétées changent les conditions de protection",
      },
      {
        type: "paragraph",
        text: (
          <>
            À chaque ouverture, l'air intérieur est renouvelé et le produit est
            exposé aux conditions de la pièce. Refermer rapidement et correctement
            le contenant aide à conserver le rôle de barrière prévu. Transvaser
            sans nécessité ajoute aussi des manipulations et peut faire perdre le
            lien direct avec l'étiquette d'origine.
          </>
        ),
      },
      {
        type: "heading",
        id: "reception",
        text: "Les contrôles utiles à la réception",
      },
      {
        type: "list",
        items: [
          "vérifier que le contenant correspond au produit commandé ;",
          "observer les parois, les angles et les soudures ;",
          "contrôler que la fermeture tient et se referme normalement ;",
          "repérer un éventuel opercule ou témoin d'ouverture endommagé ;",
          "lire l'étiquette avant de séparer le produit de son emballage ;",
          "conserver les références de lot utiles en cas de question ;",
          "signaler rapidement au vendeur une fuite, une ouverture ou une détérioration visible.",
        ],
      },
      {
        type: "note",
        text: (
          <>
            Une odeur perceptible autour d'un colis ne suffit pas à localiser une
            fuite. Il faut examiner l'emballage intérieur sans conclure avant
            d'avoir identifié son état réel.
          </>
        ),
      },
      {
        type: "heading",
        id: "limites",
        text: "Ce que l'emballage ne permet pas de conclure",
      },
      {
        type: "paragraph",
        text: (
          <>
            Un design premium, un pot lourd ou un sachet opaque ne remplacent pas
            les informations de traçabilité. À l'inverse, un emballage simple
            n'indique pas automatiquement un produit de moindre qualité. Pour une
            lecture cohérente, il faut rapprocher l'état du contenant, le numéro
            de lot, l'étiquette et les documents disponibles.
          </>
        ),
      },
      {
        type: "links",
        title: "Poursuivre les vérifications",
        links: [
          { to: "/qualite-conformite", label: "Qualité et conformité" },
          {
            to: "/blog/reception-commande-cbd-verifications",
            label: "Contrôler une commande à la réception",
          },
          {
            to: "/blog/etiquette-numero-lot-cbd-tracabilite",
            label: "Comprendre l'étiquette et le lot",
          },
        ],
      },
    ],
  },
  {
    slug: "analyse-cbd-nd-lod-loq",
    title: "Analyse CBD : comprendre ND, LOD et LOQ",
    seoTitle: "Analyse CBD : comprendre ND, LOD et LOQ | Verdanza",
    description:
      "ND, LOD, LOQ ou inférieur à la limite : apprenez à lire ces mentions sur une analyse CBD sans confondre non-détection, absence et résultat quantifié.",
    excerpt:
      "ND, LOD et LOQ précisent ce qu'une méthode analytique peut détecter ou quantifier. Ces repères évitent de transformer une non-détection en valeur nulle.",
    category: "Guide qualité",
    authorName: "Rédaction Verdanza",
    datePublished: "2026-09-21T15:50:00+02:00",
    dateModified: "2026-09-21T15:50:00+02:00",
    readingTime: "7 min",
    status: "published",
    images: {
      square: "/images/blog/analyse-cbd-nd-lod-loq-editorial-1x1.webp",
      landscape: "/images/blog/analyse-cbd-nd-lod-loq-editorial-4x3.webp",
      wide: "/images/blog/analyse-cbd-nd-lod-loq-editorial-16x9.webp",
    },
    relatedSlugs: [
      "pourcentage-mg-g-ppm-analyse-cbd",
      "comment-lire-analyse-cbd",
      "etiquette-numero-lot-cbd-tracabilite",
    ],
    links: [
      { to: "/qualite-conformite", label: "Qualité et conformité" },
      {
        to: "/blog/pourcentage-mg-g-ppm-analyse-cbd",
        label: "Comprendre %, mg/g et ppm",
      },
      {
        to: "/blog/comment-lire-analyse-cbd",
        label: "Lire une analyse CBD",
      },
      {
        to: "/blog/etiquette-numero-lot-cbd-tracabilite",
        label: "Vérifier l'étiquette et le lot",
      },
    ],
    blocks: [
      {
        type: "paragraph",
        text: (
          <>
            Un bulletin d'analyse ne présente pas toujours uniquement des
            valeurs chiffrées. Les mentions ND, LOD, LOQ, « inférieur à la
            limite » ou « non quantifié » indiquent les capacités et les limites
            de la méthode utilisée. Leur lecture est essentielle pour ne pas
            confondre une non-détection avec une absence certaine.
          </>
        ),
      },
      {
        type: "note",
        text: (
          <>
            Une valeur ND n'est pas automatiquement égale à zéro. Elle signifie
            que le composé n'a pas été détecté au-dessus de la limite annoncée
            pour cette analyse, dans cet échantillon et avec cette méthode.
          </>
        ),
      },
      {
        type: "heading",
        id: "trois-reperes",
        text: "ND, LOD et LOQ : trois repères différents",
      },
      {
        type: "paragraph",
        text: (
          <>
            Ces abréviations décrivent le niveau de confiance associé à un
            résultat. Elles ne remplacent ni l'unité ni la valeur de la limite,
            qui doivent être lues dans le tableau, sa légende ou les notes du
            laboratoire.
          </>
        ),
      },
      {
        type: "table",
        table: {
          caption: "Repères pour lire les limites d'une analyse CBD.",
          headers: ["Mention", "Signification générale", "Lecture prudente"],
          rows: [
            [
              "ND",
              "Non détecté au-dessus de la limite appliquée par la méthode.",
              "Ne pas traduire automatiquement par zéro ou absence absolue.",
            ],
            [
              "LOD",
              "Limite de détection : niveau minimal auquel la méthode distingue un signal.",
              "Un signal détectable n'est pas nécessairement quantifiable avec fiabilité.",
            ],
            [
              "LOQ",
              "Limite de quantification : niveau minimal auquel une valeur peut être chiffrée selon les critères du laboratoire.",
              "Sous cette limite, une présence peut être signalée sans valeur quantitative robuste.",
            ],
            [
              "< LOQ",
              "Résultat inférieur à la limite de quantification indiquée.",
              "La valeur exacte n'est pas à déduire du seul symbole.",
            ],
            [
              "Non testé",
              "Le composé ou le paramètre n'a pas été recherché dans le périmètre présenté.",
              "Cette mention ne fournit aucune conclusion sur sa présence ou son absence.",
            ],
          ],
        },
      },
      {
        type: "heading",
        id: "limite-detection",
        text: "La LOD indique ce que la méthode peut détecter",
      },
      {
        type: "paragraph",
        text: (
          <>
            La limite de détection correspond au plus faible niveau auquel un
            laboratoire peut distinguer le signal d'un composé du bruit de
            mesure, selon son protocole. Elle dépend notamment de la méthode, de
            l'appareil, de la préparation de l'échantillon et de la matrice
            analysée.
          </>
        ),
      },
      {
        type: "paragraph",
        text: (
          <>
            Une ligne ND doit donc être lue avec la LOD associée. Si deux
            bulletins utilisent des limites différentes, ils n'apportent pas le
            même niveau d'information, même lorsque les deux affichent « non
            détecté ».
          </>
        ),
      },
      {
        type: "heading",
        id: "limite-quantification",
        text: "La LOQ précise à partir de quel niveau une valeur est quantifiée",
      },
      {
        type: "paragraph",
        text: (
          <>
            La limite de quantification est généralement supérieure ou égale à
            la limite de détection. Entre ces deux repères, le laboratoire peut
            parfois observer un signal sans pouvoir annoncer une valeur avec le
            niveau de précision requis. Le résultat peut alors apparaître sous
            la forme « &lt; LOQ », « détecté, non quantifié » ou une formulation
            équivalente.
          </>
        ),
      },
      {
        type: "note",
        text: (
          <>
            Les abréviations et symboles varient selon les laboratoires. La
            légende du bulletin reste la référence pour comprendre la convention
            utilisée sur le document consulté.
          </>
        ),
      },
      {
        type: "heading",
        id: "unites",
        text: "Toujours rapprocher la limite de son unité",
      },
      {
        type: "paragraph",
        text: (
          <>
            Une LOD ou une LOQ n'a de sens que si son unité est connue : %, mg/g,
            mg/kg ou ppm, par exemple. Avant de comparer deux documents, il faut
            convertir les valeurs sur une même base et vérifier qu'elles
            concernent la même matrice. Le guide sur les {" "}
            <Link to="/blog/pourcentage-mg-g-ppm-analyse-cbd">
              unités utilisées dans les analyses CBD
            </Link>{" "}
            détaille ces équivalences.
          </>
        ),
      },
      {
        type: "table",
        table: {
          caption: "Exemples de résultats et conclusions possibles.",
          headers: ["Résultat affiché", "Ce que l'on peut dire", "Ce qu'il faut éviter"],
          rows: [
            [
              "ND, LOD 0,01 %",
              "Le composé n'a pas été détecté au-dessus de 0,01 % selon la méthode annoncée.",
              "Affirmer que sa concentration est exactement nulle.",
            ],
            [
              "< LOQ 0,02 %",
              "Le résultat se situe sous la limite de quantification de 0,02 %.",
              "Utiliser 0,02 % comme valeur mesurée de l'échantillon.",
            ],
            [
              "0,15 %",
              "Une valeur quantitative est rapportée dans l'unité indiquée.",
              "La comparer à une autre unité sans conversion.",
            ],
            [
              "Case vide",
              "Aucune conclusion sans consulter la légende ou le périmètre d'essai.",
              "Assimiler automatiquement la case à ND ou à zéro.",
            ],
          ],
        },
      },
      {
        type: "heading",
        id: "comparer-bulletins",
        text: "Pourquoi deux bulletins ND ne sont pas forcément équivalents",
      },
      {
        type: "paragraph",
        text: (
          <>
            Un laboratoire peut atteindre une limite plus basse qu'un autre, ou
            appliquer une méthode différente à une autre matrice. Pour comparer
            deux résultats ND, il faut donc vérifier la valeur de la limite,
            l'unité, le composé recherché et la nature de l'échantillon. La seule
            abréviation ne suffit pas.
          </>
        ),
      },
      {
        type: "heading",
        id: "verifications",
        text: "Les vérifications à faire avant d'interpréter le résultat",
      },
      {
        type: "list",
        items: [
          "relier le bulletin au numéro de lot du produit ;",
          "identifier la matrice analysée et la date de l'essai ;",
          "lire la légende propre au laboratoire ;",
          "repérer la LOD et la LOQ de chaque composé concerné ;",
          "confirmer l'unité et la base de calcul ;",
          "distinguer une case vide, un paramètre non testé et un résultat ND ;",
          "éviter toute conversion lorsque les informations nécessaires manquent.",
        ],
      },
      {
        type: "paragraph",
        text: (
          <>
            Cette méthode permet de décrire fidèlement le document sans lui
            faire dire davantage. Pour une lecture complète, il faut aussi
            vérifier l'identité du laboratoire, les références de l'échantillon
            et la cohérence entre l'étiquette et le bulletin.
          </>
        ),
      },
      {
        type: "links",
        title: "Compléter la lecture de l'analyse",
        links: [
          {
            to: "/blog/pourcentage-mg-g-ppm-analyse-cbd",
            label: "Comparer les unités d'analyse",
          },
          {
            to: "/blog/etiquette-numero-lot-cbd-tracabilite",
            label: "Relier le document au bon lot",
          },
          {
            to: "/qualite-conformite",
            label: "Consulter la démarche qualité Verdanza",
          },
        ],
      },
    ],
  },
  {
    slug: "isolat-spectre-large-complet-cbd",
    title: "Isolat, spectre large ou complet : comprendre les mentions CBD",
    seoTitle: "Isolat et spectres CBD : comprendre les mentions | Verdanza",
    description:
      "Isolat, spectre large et spectre complet : comprendre ces termes commerciaux non normalisés, leurs limites et leur distinction avec le statut Novel Food.",
    excerpt:
      "Isolat, spectre large et spectre complet sont des termes commerciaux non normalisés : ils ne remplacent ni une analyse de lot ni l'examen du cadre réglementaire applicable.",
    category: "Guide qualité",
    authorName: "Rédaction Verdanza",
    datePublished: "2026-09-17T12:40:00+02:00",
    dateModified: "2026-10-01T18:41:04+02:00",
    readingTime: "7 min",
    status: "published",
    images: {
      square: "/images/blog/isolat-spectre-large-complet-cbd-editorial-1x1.webp",
      landscape: "/images/blog/isolat-spectre-large-complet-cbd-editorial-4x3.webp",
      wide: "/images/blog/isolat-spectre-large-complet-cbd-editorial-16x9.webp",
    },
    relatedSlugs: [
      "comment-lire-analyse-cbd",
      "pourcentage-mg-g-ppm-analyse-cbd",
      "etiquette-numero-lot-cbd-tracabilite",
    ],
    links: [
      { to: "/qualite-conformite", label: "Qualité et conformité" },
      {
        to: "/blog/comment-lire-analyse-cbd",
        label: "Lire une analyse CBD",
      },
      {
        to: "/blog/pourcentage-mg-g-ppm-analyse-cbd",
        label: "Comprendre les unités d'analyse",
      },
      {
        to: "/blog/etiquette-numero-lot-cbd-tracabilite",
        label: "Vérifier l'étiquette et le lot",
      },
    ],
    blocks: [
      {
        type: "paragraph",
        text: (
          <>
            Les expressions « isolat », « spectre large » et « spectre complet »
            sont des termes commerciaux non normalisés. Leur usage peut varier
            d'un fabricant à l'autre. Elles donnent un premier repère sur la
            famille de constituants annoncée, mais ne décrivent pas à elles seules
            la composition exacte, la pureté ou la qualité d'un lot.
          </>
        ),
      },
      {
        type: "note",
        text: (
          <>
            Ces mentions commerciales ne constituent ni une analyse, ni une
            catégorie réglementaire, ni une autorisation de mise sur le marché.
            Pour vérifier un produit, il faut les rapprocher de sa destination,
            de sa liste d'ingrédients, de son numéro de lot et d'un bulletin
            d'analyse lié à ce même lot.
          </>
        ),
      },
      {
        type: "heading",
        id: "trois-mentions",
        text: "Trois mentions pour décrire la composition annoncée",
      },
      {
        type: "paragraph",
        text: (
          <>
            Ces termes servent surtout à distinguer un cannabinoïde isolé d'un
            extrait qui conserve plusieurs familles de composés. Leur emploi
            peut varier d'un fabricant à l'autre : le nom affiché doit donc être
            confirmé par les informations techniques du produit.
          </>
        ),
      },
      {
        type: "table",
        table: {
          caption: "Lecture prudente des mentions isolat, spectre large et spectre complet.",
          headers: ["Mention", "Ce qu'elle décrit généralement", "Ce qu'elle ne prouve pas"],
          rows: [
            [
              "Isolat",
              "Une matière fortement purifiée autour d'un cannabinoïde identifié, le plus souvent le CBD.",
              "La pureté exacte, l'absence de résidus ou l'identité du lot sans document d'analyse.",
            ],
            [
              "Spectre large",
              "Un extrait réunissant plusieurs constituants du chanvre, avec une revendication de THC retiré ou non détecté.",
              "Une absence absolue de THC ni la liste complète des molécules présentes.",
            ],
            [
              "Spectre complet",
              "Un extrait conservant une gamme plus étendue de constituants naturellement présents dans la matière végétale.",
              "Une proportion fixe de chaque composé, une qualité supérieure ou un résultat identique entre deux lots.",
            ],
          ],
        },
      },
      {
        type: "heading",
        id: "terminologie-statut-reglementaire",
        text: "Terminologie commerciale et statut réglementaire : deux questions distinctes",
      },
      {
        type: "paragraph",
        text: (
          <>
            Une dénomination comme « spectre large » décrit une composition
            annoncée. Elle ne détermine pas le statut réglementaire du produit.
            Ce statut dépend notamment de sa présentation, de sa destination et
            des règles applicables à la catégorie concernée.
          </>
        ),
      },
      {
        type: "paragraph",
        text: (
          <>
            Pour une denrée alimentaire ou un complément alimentaire, il faut
            examiner séparément le règlement européen relatif aux nouveaux
            aliments, dit « Novel Food ». Une consultation officielle publiée par
            la Commission européenne classe le CBD isolé et les extraits de CBD
            destinés à l'alimentation comme nouveaux aliments. En France, le
            ministère de l'Agriculture rappelle que les denrées incorporant du CBD
            ne disposent pas, à ce jour, d'une autorisation permettant leur mise
            sur le marché alimentaire. Le mot « isolat » ou la mention d'un
            spectre ne change pas cette analyse réglementaire.
          </>
        ),
      },
      {
        type: "heading",
        id: "isolat",
        text: "Isolat : une matière centrée sur un cannabinoïde",
      },
      {
        type: "paragraph",
        text: (
          <>
            Un isolat est obtenu par des étapes de séparation et de purification
            visant à concentrer une molécule. Une fiche peut annoncer un isolat
            de CBD, mais le pourcentage réel doit rester une valeur mesurée. Une
            mention telle que « 99 % » doit préciser son unité et être cohérente
            avec le bulletin du lot.
          </>
        ),
      },
      {
        type: "paragraph",
        text: (
          <>
            Le mot « isolat » ne renseigne pas, à lui seul, sur les solvants
            résiduels, les contaminants recherchés ou la méthode analytique. Il
            ne permet pas non plus de déduire la composition d'un produit fini
            dans lequel l'isolat a été incorporé avec d'autres ingrédients.
          </>
        ),
      },
      {
        type: "heading",
        id: "spectre-large",
        text: "Spectre large : plusieurs composés, avec une limite à vérifier",
      },
      {
        type: "paragraph",
        text: (
          <>
            Un extrait dit à spectre large est généralement présenté comme
            contenant plusieurs cannabinoïdes ou composés végétaux, tout en
            ayant fait l'objet d'une étape destinée à retirer le THC. La formule
            reste générale : deux extraits portant cette mention peuvent avoir
            des profils très différents.
          </>
        ),
      },
      {
        type: "note",
        text: (
          <>
            « Non détecté » signifie que le laboratoire n'a pas mesuré le
            composé au-dessus de sa limite de détection ou de quantification.
            Cette formulation n'est pas équivalente à la preuve d'une absence
            absolue.
          </>
        ),
      },
      {
        type: "heading",
        id: "spectre-complet",
        text: "Spectre complet : une composition plus étendue, pas une formule unique",
      },
      {
        type: "paragraph",
        text: (
          <>
            La mention spectre complet indique généralement que l'extrait
            conserve plusieurs constituants issus du chanvre. Elle ne fixe
            toutefois aucun profil universel : la matière première, le procédé
            d'extraction et les étapes de transformation influencent les valeurs
            observées dans le produit final.
          </>
        ),
      },
      {
        type: "paragraph",
        text: (
          <>
            La présence annoncée de plusieurs composés ne permet pas de conclure
            à une efficacité, à un ressenti ou à une qualité supérieurs. Pour une
            lecture factuelle, il faut revenir aux lignes mesurées et aux seuils
            indiqués sur l'analyse.
          </>
        ),
      },
      {
        type: "heading",
        id: "analyse-lot",
        text: "Comment vérifier la mention sur une analyse de lot",
      },
      {
        type: "paragraph",
        text: (
          <>
            Commencez par confirmer que le numéro de lot du document correspond
            au produit. Repérez ensuite la date, le laboratoire, la matrice
            analysée et les unités utilisées. Le guide consacré à la {" "}
            <Link to="/blog/pourcentage-mg-g-ppm-analyse-cbd">
              lecture des pourcentages, mg/g et ppm
            </Link>{" "}
            aide à comparer les résultats sur une même base.
          </>
        ),
      },
      {
        type: "list",
        items: [
          "vérifier l'identité du produit et le numéro de lot ;",
          "distinguer les valeurs mesurées des mentions commerciales ;",
          "repérer les unités et la base de calcul employées ;",
          "lire les limites de détection ou de quantification du laboratoire ;",
          "contrôler si le document concerne l'extrait ou le produit fini ;",
          "ne pas interpréter une ligne absente comme un résultat égal à zéro.",
        ],
      },
      {
        type: "heading",
        id: "produit-fini",
        text: "Ne pas confondre l'extrait et le produit fini",
      },
      {
        type: "paragraph",
        text: (
          <>
            Une matière première peut être décrite comme isolat ou extrait à
            spectre, puis être utilisée dans une formulation comprenant d'autres
            ingrédients. L'analyse de la matière première et celle du produit
            fini répondent alors à deux questions différentes. Pour contrôler
            ce qui est effectivement commercialisé, le document le plus utile
            est celui qui correspond à la référence et au lot du produit fini.
          </>
        ),
      },
      {
        type: "heading",
        id: "comparaison-fiable",
        text: "Comparer sans transformer une mention en classement",
      },
      {
        type: "paragraph",
        text: (
          <>
            Isolat, spectre large et spectre complet décrivent des choix de
            composition différents. Ils ne forment pas une échelle automatique
            du moins bon au meilleur. Une comparaison utile repose sur des
            documents cohérents, des lots identifiés et des résultats exprimés
            dans des unités comparables.
          </>
        ),
      },
      {
        type: "heading",
        id: "sources-officielles",
        text: "Sources officielles",
      },
      {
        type: "paragraph",
        text: "Sources consultées le 1er octobre 2026.",
      },
      {
        type: "list",
        items: [
          <a
            href="https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32015R2283"
            target="_blank"
            rel="noopener noreferrer"
          >
            EUR-Lex - Règlement (UE) 2015/2283 relatif aux nouveaux aliments
          </a>,
          <a
            href="https://food.ec.europa.eu/document/download/59f11822-d51b-4f43-a6af-1453c8120b60_en?filename=novel-food_consult-status_cbd-isolate-extract.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            Commission européenne - Statut Novel Food du CBD isolé et des extraits de CBD
          </a>,
          <a
            href="https://agriculture.gouv.fr/node/110883"
            target="_blank"
            rel="noopener noreferrer"
          >
            Ministère de l'Agriculture - Denrées alimentaires contenant du CBD
          </a>,
          <a
            href="https://agriculture.gouv.fr/les-nouveaux-aliments-definition-et-procedure-dautorisation"
            target="_blank"
            rel="noopener noreferrer"
          >
            Ministère de l'Agriculture - Définition et autorisation des nouveaux aliments
          </a>,
        ],
      },
      {
        type: "links",
        title: "Compléter la lecture",
        links: [
          {
            to: "/blog/comment-lire-analyse-cbd",
            label: "Lire un bulletin d'analyse CBD",
          },
          {
            to: "/blog/etiquette-numero-lot-cbd-tracabilite",
            label: "Relier l'étiquette au bon lot",
          },
          {
            to: "/qualite-conformite",
            label: "Consulter la démarche qualité Verdanza",
          },
        ],
      },
    ],
  },
  {
    slug: "reception-commande-cbd-verifications",
    title: "Réception d'une commande CBD : les vérifications utiles",
    seoTitle: "Réception d'une commande CBD : vérifications | Verdanza",
    description:
      "Colis, emballage, étiquette, lot et aspect : une méthode factuelle pour vérifier une commande CBD à sa réception et documenter un éventuel écart.",
    excerpt:
      "À la réception d'une commande CBD, quelques contrôles simples permettent de rapprocher le colis, les produits et les informations annoncées.",
    category: "Guide pratique",
    authorName: "Rédaction Verdanza",
    datePublished: "2026-09-14T09:30:00+02:00",
    dateModified: "2026-09-14T09:30:00+02:00",
    readingTime: "7 min",
    status: "published",
    images: {
      square: "/images/blog/reception-commande-cbd-verifications-editorial-1x1.webp",
      landscape: "/images/blog/reception-commande-cbd-verifications-editorial-4x3.webp",
      wide: "/images/blog/reception-commande-cbd-verifications-editorial-16x9.webp",
    },
    relatedSlugs: [
      "etiquette-numero-lot-cbd-tracabilite",
      "signes-alteration-fleurs-resines-cbd",
      "conserver-fleurs-resines-cbd",
    ],
    links: [
      { to: "/livraison", label: "Modes de livraison Verdanza" },
      { to: "/qualite-conformite", label: "Qualité et conformité" },
      {
        to: "/blog/etiquette-numero-lot-cbd-tracabilite",
        label: "Vérifier l'étiquette et le lot",
      },
      {
        to: "/blog/signes-alteration-fleurs-resines-cbd",
        label: "Repérer les signes d'altération",
      },
      {
        to: "/blog/conserver-fleurs-resines-cbd",
        label: "Conserver fleurs et résines CBD",
      },
    ],
    blocks: [
      {
        type: "paragraph",
        text: (
          <>
            La réception d'une commande est le bon moment pour rapprocher les
            produits livrés des informations annoncées. Il ne s'agit pas de
            tirer une conclusion à partir d'un seul détail, mais de vérifier
            méthodiquement le colis, l'emballage, l'étiquette, le numéro de lot
            et la présentation générale.
          </>
        ),
      },
      {
        type: "note",
        text: (
          <>
            Conservez l'emballage d'expédition et les contenants jusqu'à la fin
            des vérifications. Ils réunissent les références utiles si un écart
            doit être signalé au vendeur ou au transporteur.
          </>
        ),
      },
      {
        type: "heading",
        id: "avant-ouverture",
        text: "Commencer par l'état extérieur du colis",
      },
      {
        type: "paragraph",
        text: (
          <>
            Avant d'ouvrir, observez les faces du colis et sa fermeture. Une
            marque légère liée au transport n'a pas la même portée qu'une
            déchirure ouverte, une zone fortement écrasée ou une trace
            d'humidité. Vérifiez aussi que le colis correspond bien au
            destinataire et à l'expédition attendue.
          </>
        ),
      },
      {
        type: "list",
        items: [
          "photographier le colis fermé si un dommage est visible ;",
          "noter l'emplacement précis d'une déchirure ou d'une zone humide ;",
          "conserver l'étiquette de transport sans la publier en ligne ;",
          "ouvrir proprement afin de ne pas créer de dommage supplémentaire ;",
          "garder les protections intérieures pendant le contrôle du contenu.",
        ],
      },
      {
        type: "heading",
        id: "rapprocher-commande",
        text: "Rapprocher le contenu de la commande",
      },
      {
        type: "paragraph",
        text: (
          <>
            Comparez les dénominations, les formats et le nombre de produits
            avec le récapitulatif de commande. Cette étape doit rester séparée
            de l'appréciation visuelle : elle répond d'abord à une question
            simple, celle de savoir si les références reçues sont celles qui
            étaient prévues.
          </>
        ),
      },
      {
        type: "table",
        table: {
          caption: "Contrôles utiles lors de la réception d'une commande CBD.",
          headers: ["Point contrôlé", "Ce qu'il faut relever", "Limite de l'observation"],
          rows: [
            [
              "Colis extérieur",
              "Fermeture, déchirure, écrasement ou humidité visible.",
              "L'état extérieur ne décrit pas toujours celui des contenants internes.",
            ],
            [
              "Contenant",
              "Fermeture intacte, absence de fuite et étiquette lisible.",
              "Un emballage propre ne prouve pas à lui seul la composition du produit.",
            ],
            [
              "Référence",
              "Nom et format correspondant au récapitulatif de commande.",
              "Deux produits proches peuvent avoir des lots différents.",
            ],
            [
              "Numéro de lot",
              "Code présent sur le contenant et les documents associés.",
              "Le code doit être relié au bon bulletin pour être utile.",
            ],
            [
              "Aspect général",
              "Présentation cohérente, absence de condensation ou d'anomalie évidente.",
              "Une photo ou un contrôle visuel ne remplace pas une analyse.",
            ],
          ],
        },
      },
      {
        type: "heading",
        id: "emballage-etiquette",
        text: "Vérifier le contenant et l'étiquette",
      },
      {
        type: "paragraph",
        text: (
          <>
            Le contenant doit pouvoir être refermé comme prévu et son étiquette
            doit rester lisible. Relevez le nom du produit, le format, le numéro
            de lot et les informations de l'opérateur lorsqu'elles figurent sur
            l'emballage. Le guide sur l'{" "}
            <Link to="/blog/etiquette-numero-lot-cbd-tracabilite">
              étiquette et la traçabilité d'un lot CBD
            </Link>{" "}
            explique comment relier ces éléments sans les confondre.
          </>
        ),
      },
      {
        type: "paragraph",
        text: (
          <>
            Si un document d'analyse est fourni ou accessible, vérifiez qu'il
            mentionne la même référence de lot. Une analyse portant sur un autre
            lot reste un document différent, même si le nom commercial du
            produit est identique.
          </>
        ),
      },
      {
        type: "heading",
        id: "observation-visuelle",
        text: "Observer le produit sans surinterpréter son apparence",
      },
      {
        type: "paragraph",
        text: (
          <>
            Regardez l'ensemble sous une lumière neutre, sans filtre photo. Pour
            des fleurs ou des résines, la forme, la couleur et la répartition
            peuvent varier naturellement dans un lot. En revanche, une
            condensation inhabituelle, une odeur nettement anormale ou une zone
            dont l'aspect évoque une altération justifient de suspendre le
            rangement avec les autres produits et de demander une vérification.
          </>
        ),
      },
      {
        type: "note",
        text: (
          <>
            N'essayez pas d'identifier une altération à partir de la seule
            couleur d'une photographie. Le cadrage, l'éclairage et l'écran
            modifient le rendu ; plusieurs observations concordantes sont plus
            utiles qu'un détail isolé.
          </>
        ),
      },
      {
        type: "heading",
        id: "documenter-ecart",
        text: "Comment documenter un écart de façon factuelle",
      },
      {
        type: "paragraph",
        text: (
          <>
            Commencez par une vue générale du colis et de son contenu, puis
            photographiez le détail concerné. Ajoutez un repère d'échelle si la
            taille est importante et gardez le numéro de lot lisible sur une
            image séparée. Évitez les filtres, les retouches et les conclusions
            définitives dans le premier signalement.
          </>
        ),
      },
      {
        type: "list",
        items: [
          "indiquer le numéro de commande sans le publier publiquement ;",
          "nommer précisément la référence et le format concernés ;",
          "joindre une vue d'ensemble et un gros plan net ;",
          "décrire ce qui est observé sans supposer son origine ;",
          "conserver le produit, son contenant et son lot pendant l'échange.",
        ],
      },
      {
        type: "heading",
        id: "apres-verification",
        text: "Après le contrôle, refermer et ranger correctement",
      },
      {
        type: "paragraph",
        text: (
          <>
            Lorsque les vérifications sont terminées, refermez chaque contenant
            et suivez les indications de conservation associées. Protégez les
            produits de la lumière, de l'humidité et des variations de
            température, et évitez les ouvertures répétées. Le guide consacré à
            la {" "}
            <Link to="/blog/conserver-fleurs-resines-cbd">
              conservation des fleurs et résines CBD
            </Link>{" "}
            détaille ces repères.
          </>
        ),
      },
      {
        type: "links",
        title: "Compléter les vérifications",
        links: [
          {
            to: "/blog/etiquette-numero-lot-cbd-tracabilite",
            label: "Contrôler l'étiquette et le numéro de lot",
          },
          {
            to: "/blog/signes-alteration-fleurs-resines-cbd",
            label: "Reconnaître les signes qui demandent une vérification",
          },
          {
            to: "/livraison",
            label: "Consulter les modes de livraison Verdanza",
          },
        ],
      },
    ],
  },
  {
    slug: "pourcentage-mg-g-ppm-analyse-cbd",
    title: "Analyse CBD : comprendre %, mg/g et ppm sans se tromper",
    seoTitle: "Analyse CBD : comprendre %, mg/g et ppm | Verdanza",
    description:
      "Pourcentage, mg/g, mg/kg et ppm : apprenez à comparer les unités d'une analyse CBD, à vérifier leur base de calcul et à éviter les conversions trompeuses.",
    excerpt:
      "Une même concentration peut être exprimée en %, mg/g ou ppm. Ce guide explique les équivalences utiles et les vérifications à faire avant toute comparaison.",
    category: "Guide qualité",
    authorName: "Rédaction Verdanza",
    datePublished: "2026-09-10T12:40:00+02:00",
    dateModified: "2026-09-10T12:40:00+02:00",
    readingTime: "8 min",
    status: "published",
    images: {
      square: "/images/blog/pourcentage-mg-g-ppm-analyse-cbd-editorial-1x1.webp",
      landscape: "/images/blog/pourcentage-mg-g-ppm-analyse-cbd-editorial-4x3.webp",
      wide: "/images/blog/pourcentage-mg-g-ppm-analyse-cbd-editorial-16x9.webp",
    },
    relatedSlugs: [
      "comment-lire-analyse-cbd",
      "etiquette-numero-lot-cbd-tracabilite",
      "denominations-cbd-cbn-cbg",
    ],
    links: [
      { to: "/qualite-conformite", label: "Qualité et conformité" },
      {
        to: "/blog/comment-lire-analyse-cbd",
        label: "Lire une analyse CBD",
      },
      {
        to: "/blog/etiquette-numero-lot-cbd-tracabilite",
        label: "Vérifier le numéro de lot",
      },
      {
        to: "/blog/denominations-cbd-cbn-cbg",
        label: "Comprendre CBD, CBN et CBG",
      },
    ],
    blocks: [
      {
        type: "paragraph",
        text: (
          <>
            Un bulletin d'analyse peut exprimer une concentration en
            pourcentage, en milligrammes par gramme, en milligrammes par
            kilogramme ou en parties par million. Ces écritures ne se lisent
            pas de la même manière, mais elles peuvent décrire une même
            proportion lorsque la base de calcul est identique.
          </>
        ),
      },
      {
        type: "note",
        text: (
          <>
            Une conversion d'unité ne rend pas deux résultats comparables par
            elle-même. Il faut aussi vérifier le produit analysé, le numéro de
            lot, la méthode, la date, la base de calcul et la molécule concernée.
          </>
        ),
      },
      {
        type: "heading",
        id: "unites-concentration",
        text: "Ce que mesurent les unités d'une analyse CBD",
      },
      {
        type: "paragraph",
        text: (
          <>
            Une concentration massique met en relation la masse d'un composé
            avec la masse de l'échantillon. Le symbole % signifie ici « pour
            cent », tandis que mg/g indique un nombre de milligrammes par
            gramme. mg/kg rapporte le résultat à un kilogramme, et ppm signifie
            « parties par million ».
          </>
        ),
      },
      {
        type: "table",
        table: {
          caption: "Équivalences de concentration massique lorsque la base de calcul est la même.",
          headers: ["Écriture", "Équivalence", "Lecture"],
          rows: [
            ["1 %", "10 mg/g", "Une part sur cent de la masse analysée."],
            ["0,1 %", "1 mg/g", "Une part sur mille de la masse analysée."],
            ["1 mg/g", "1 000 mg/kg", "Un milligramme par gramme d'échantillon."],
            ["1 mg/kg", "1 ppm", "Une partie par million sur une base massique."],
            ["1 %", "10 000 ppm", "Dix mille parties par million."],
          ],
        },
      },
      {
        type: "heading",
        id: "conversion-pourcentage-mg-g",
        text: "Passer du pourcentage aux mg/g",
      },
      {
        type: "paragraph",
        text: (
          <>
            Pour une concentration exprimée sur une même base massique, il
            suffit de multiplier le pourcentage par 10 pour obtenir des mg/g.
            Ainsi, 4 % correspondent à 40 mg/g. Dans l'autre sens, 25 mg/g
            correspondent à 2,5 %. Cette opération décrit uniquement un
            changement d'unité, pas une nouvelle mesure.
          </>
        ),
      },
      {
        type: "list",
        items: [
          "multiplier le pourcentage par 10 pour obtenir des mg/g ;",
          "diviser les mg/g par 10 pour retrouver le pourcentage ;",
          "conserver les décimales utiles au lieu d'arrondir trop tôt ;",
          "vérifier que les deux résultats portent sur la même molécule ;",
          "ne pas additionner des lignes dont les bases de calcul diffèrent.",
        ],
      },
      {
        type: "heading",
        id: "ppm-mg-kg",
        text: "Comprendre le lien entre ppm et mg/kg",
      },
      {
        type: "paragraph",
        text: (
          <>
            Sur une base massique, 1 ppm correspond à 1 mg/kg. Cette unité est
            pratique pour présenter de faibles concentrations. Pour passer des
            mg/kg aux mg/g, il faut diviser par 1 000. Un résultat de 500 mg/kg
            correspond donc à 0,5 mg/g, soit 0,05 % si toutes les valeurs
            reposent sur la même base.
          </>
        ),
      },
      {
        type: "note",
        text: (
          <>
            Le terme ppm peut être utilisé avec d'autres bases dans certains
            domaines. Sur un bulletin, l'unité complète, la matrice et les notes
            de méthode restent prioritaires sur une équivalence mémorisée.
          </>
        ),
      },
      {
        type: "heading",
        id: "base-calcul",
        text: "Pourquoi la base de calcul change la comparaison",
      },
      {
        type: "paragraph",
        text: (
          <>
            Certains laboratoires présentent les résultats sur le produit tel
            qu'il a été reçu. D'autres tableaux peuvent mentionner une matière
            sèche ou une correction particulière. Deux nombres convertis dans
            la même unité peuvent donc rester différents parce qu'ils ne
            décrivent pas exactement la même base.
          </>
        ),
      },
      {
        type: "list",
        items: [
          "rechercher les mentions « tel quel », « matière sèche » ou leur équivalent ;",
          "lire les notes placées sous le tableau de résultats ;",
          "vérifier si l'incertitude de mesure est indiquée ;",
          "comparer des analyses portant sur une matrice similaire ;",
          "demander une précision au vendeur ou au laboratoire en cas d'ambiguïté.",
        ],
      },
      {
        type: "heading",
        id: "total-molecule",
        text: "Ne pas confondre une molécule et une valeur totale",
      },
      {
        type: "paragraph",
        text: (
          <>
            Une ligne « CBD » ne désigne pas nécessairement la même chose
            qu'une ligne « CBD total ». Une valeur totale peut intégrer une
            forme acide selon une formule précisée par le laboratoire. La
            conversion de % vers mg/g ne résout pas cette différence de
            définition. Le guide sur les {" "}
            <Link to="/blog/denominations-cbd-cbn-cbg">
              dénominations CBD, CBN et CBG
            </Link>{" "}
            aide à identifier les lignes avant de comparer les chiffres.
          </>
        ),
      },
      {
        type: "heading",
        id: "nd-loq-lod",
        text: "ND, LOD et LOQ : des mentions qui encadrent le résultat",
      },
      {
        type: "paragraph",
        text: (
          <>
            La limite de détection, souvent abrégée LOD, indique le niveau à
            partir duquel la méthode distingue un signal. La limite de
            quantification, ou LOQ, correspond au niveau à partir duquel un
            résultat chiffré peut être établi selon les critères de la méthode.
            La mention ND signifie généralement « non détecté » dans ces
            conditions ; elle ne doit pas être automatiquement traduite par un
            zéro absolu.
          </>
        ),
      },
      {
        type: "heading",
        id: "methode-comparaison",
        text: "Une méthode rapide pour comparer deux bulletins",
      },
      {
        type: "list",
        items: [
          "confirmer que chaque bulletin correspond au bon produit et au bon lot ;",
          "repérer la molécule ou la valeur totale réellement comparée ;",
          "noter l'unité et la base de calcul de chaque résultat ;",
          "convertir ensuite les valeurs vers une unité commune ;",
          "tenir compte des LOD, LOQ, arrondis et incertitudes indiqués.",
        ],
      },
      {
        type: "paragraph",
        text: (
          <>
            Pour replacer ces unités dans l'ensemble du document, commencez par
            le guide {" "}
            <Link to="/blog/comment-lire-analyse-cbd">
              comment lire une analyse CBD
            </Link>. Le numéro de lot visible sur le bulletin doit également
            correspondre à l'étiquette du produit afin que la comparaison soit
            pertinente.
          </>
        ),
      },
      {
        type: "links",
        title: "Compléter la lecture d'une analyse",
        links: [
          {
            to: "/blog/comment-lire-analyse-cbd",
            label: "Lire les rubriques d'une analyse CBD",
          },
          {
            to: "/blog/etiquette-numero-lot-cbd-tracabilite",
            label: "Relier l'analyse au numéro de lot",
          },
          {
            to: "/qualite-conformite",
            label: "Consulter les engagements qualité Verdanza",
          },
        ],
      },
    ],
  },
  {
    slug: "manucure-fleurs-cbd-feuilles-tiges",
    title: "Manucure des fleurs CBD : que montrent feuilles, tiges et coupe ?",
    seoTitle: "Manucure des fleurs CBD : feuilles, tiges et coupe | Verdanza",
    description:
      "Feuilles, tiges, coupe et régularité : comprendre ce que la manucure décrit sur une fleur CBD, ses variations et les conclusions à éviter.",
    excerpt:
      "La coupe d'une fleur CBD laisse parfois apparaître de petites feuilles ou une tige. Voici comment lire ces détails sans les confondre avec une preuve de qualité.",
    category: "Guide produits",
    authorName: "Rédaction Verdanza",
    datePublished: "2026-09-07T19:05:00+02:00",
    dateModified: "2026-09-07T19:05:00+02:00",
    readingTime: "7 min",
    status: "published",
    images: {
      square: "/images/blog/manucure-fleurs-cbd-feuilles-tiges-editorial-1x1.webp",
      landscape: "/images/blog/manucure-fleurs-cbd-feuilles-tiges-editorial-4x3.webp",
      wide: "/images/blog/manucure-fleurs-cbd-feuilles-tiges-editorial-16x9.webp",
    },
    relatedSlugs: [
      "aspect-fleur-cbd-couleur-structure",
      "calibre-fleurs-cbd-taille-tetes",
      "photos-fleurs-cbd-lumiere-echelle",
    ],
    links: [
      { to: "/fleurs-cbd", label: "Voir les fleurs CBD" },
      { to: "/qualite-conformite", label: "Qualité et conformité" },
      {
        to: "/blog/aspect-fleur-cbd-couleur-structure",
        label: "Comprendre l'aspect d'une fleur CBD",
      },
      {
        to: "/blog/calibre-fleurs-cbd-taille-tetes",
        label: "Comprendre le calibre des fleurs",
      },
      {
        to: "/blog/photos-fleurs-cbd-lumiere-echelle",
        label: "Lire les photos de fleurs CBD",
      },
    ],
    blocks: [
      {
        type: "paragraph",
        text: (
          <>
            La manucure désigne la coupe réalisée autour d'une fleur après la
            récolte et le séchage. Elle façonne sa présentation en retirant une
            partie des petites feuilles et en raccourcissant les tiges visibles.
            Son résultat peut être serré, plus souple ou légèrement irrégulier
            selon la structure naturelle de la fleur et le travail effectué.
          </>
        ),
      },
      {
        type: "note",
        text: (
          <>
            La manucure décrit une finition visuelle. Elle ne permet pas, à elle
            seule, de connaître la composition, l'humidité, la conformité ou le
            profil aromatique d'un lot CBD.
          </>
        ),
      },
      {
        type: "heading",
        id: "definition-manucure",
        text: "Ce que recouvre la manucure d'une fleur CBD",
      },
      {
        type: "paragraph",
        text: (
          <>
            Une fleur porte naturellement de petites feuilles autour de sa
            structure et repose sur une tige centrale. La manucure consiste à
            réduire ces parties apparentes pour obtenir une présentation plus
            nette. Elle peut être réalisée avec différents outils et à des
            degrés variables, mais une photographie ne suffit pas à identifier
            avec certitude la méthode employée.
          </>
        ),
      },
      {
        type: "paragraph",
        text: (
          <>
            Il faut aussi distinguer la coupe de la forme générale. Une fleur
            compacte peut conserver quelques pointes de feuilles, tandis qu'une
            fleur plus aérée peut présenter un contour régulier. Le guide sur
            l'{" "}
            <Link to="/blog/aspect-fleur-cbd-couleur-structure">
              aspect, la couleur et la structure des fleurs CBD
            </Link>{" "}
            aide à séparer ces observations.
          </>
        ),
      },
      {
        type: "heading",
        id: "details-visibles",
        text: "Feuilles, tiges et coupe : comment lire les détails visibles",
      },
      {
        type: "table",
        table: {
          caption: "Repères visuels liés à la manucure d'une fleur CBD.",
          headers: ["Détail observé", "Ce qu'il peut décrire", "Conclusion à éviter"],
          rows: [
            [
              "Petites feuilles visibles",
              "Une coupe moins serrée ou une forme végétale préservée.",
              "Déduire automatiquement que le lot est mauvais ou non conforme.",
            ],
            [
              "Tige centrale apparente",
              "Le support naturel de la fleur, plus visible selon sa forme.",
              "Transformer sa seule présence en mesure de composition ou de qualité.",
            ],
            [
              "Contour très net",
              "Une finition rapprochée autour de la fleur.",
              "Considérer cette présentation comme une garantie sur toutes les autres caractéristiques.",
            ],
            [
              "Coupe légèrement irrégulière",
              "Des variations de forme ou de finition au sein du lot.",
              "Conclure à partir d'une seule zone ou d'une seule fleur.",
            ],
            [
              "Petits fragments dans l'emballage",
              "Des éléments détachés pendant la manipulation ou le transport.",
              "Les confondre avec le calibre annoncé sans examiner l'ensemble.",
            ],
          ],
        },
      },
      {
        type: "heading",
        id: "variations-lot",
        text: "Pourquoi la finition varie dans un même lot",
      },
      {
        type: "paragraph",
        text: (
          <>
            Les fleurs ne présentent pas toutes la même ramification ni la même
            densité. Leur position sur la plante, leur taille et leur forme
            influencent la manière dont les feuilles et la tige restent
            visibles après la coupe. Une variation modérée entre plusieurs
            pièces peut donc relever de cette diversité naturelle.
          </>
        ),
      },
      {
        type: "list",
        items: [
          "observer plusieurs fleurs plutôt qu'un seul exemplaire ;",
          "séparer la quantité de petites feuilles de la forme de la fleur ;",
          "tenir compte du calibre annoncé et de la répartition des tailles ;",
          "comparer les détails avec la description du même lot ;",
          "ne pas attribuer une méthode de coupe à partir d'une photo seule.",
        ],
      },
      {
        type: "heading",
        id: "comparer-presentations",
        text: "Comparer deux présentations sans fausser la lecture",
      },
      {
        type: "paragraph",
        text: (
          <>
            Pour comparer deux fleurs, utilisez des vues prises à une échelle et
            sous une lumière proches. Examinez d'abord le contour général, puis
            la présence de petites feuilles, la longueur de tige visible et la
            régularité de la coupe. Le {" "}
            <Link to="/blog/calibre-fleurs-cbd-taille-tetes">
              calibre des fleurs CBD
            </Link>{" "}
            doit être lu séparément : une petite tête bien coupée reste une
            petite tête, et une fleur volumineuse peut conserver une tige plus
            apparente.
          </>
        ),
      },
      {
        type: "paragraph",
        text: (
          <>
            Les images produit fournissent un repère utile, mais le cadrage et
            le zoom modifient la perception des détails. Avant de comparer,
            consultez aussi le guide consacré à la {" "}
            <Link to="/blog/photos-fleurs-cbd-lumiere-echelle">
              lecture des photos de fleurs CBD
            </Link>.
          </>
        ),
      },
      {
        type: "heading",
        id: "limites-observation",
        text: "Ce que la manucure ne permet pas de vérifier",
      },
      {
        type: "paragraph",
        text: (
          <>
            Une finition visuellement régulière ne remplace ni l'étiquette ni
            les documents du lot. Elle ne mesure pas les cannabinoïdes, ne
            confirme pas l'absence de contaminants et ne renseigne pas avec
            précision sur l'humidité ou les arômes. Ces éléments reposent sur
            des informations de traçabilité et, lorsqu'elles existent, sur des
            analyses correspondant au lot concerné.
          </>
        ),
      },
      {
        type: "heading",
        id: "verification-reception",
        text: "Les vérifications utiles à la réception",
      },
      {
        type: "paragraph",
        text: (
          <>
            À la réception, regardez l'ensemble du contenu sous une lumière
            neutre. Vérifiez la cohérence avec les photos et la description,
            puis conservez l'emballage et le numéro de lot. Si la présentation
            reçue diffère nettement de celle annoncée, photographiez une vue
            générale et quelques détails sans filtre avant de contacter le
            vendeur.
          </>
        ),
      },
      {
        type: "links",
        title: "Pour poursuivre votre lecture",
        links: [
          {
            to: "/blog/aspect-fleur-cbd-couleur-structure",
            label: "Comprendre la couleur et la structure d'une fleur",
          },
          {
            to: "/blog/calibre-fleurs-cbd-taille-tetes",
            label: "Comprendre la taille des têtes",
          },
          {
            to: "/blog/photos-fleurs-cbd-lumiere-echelle",
            label: "Lire les photos de fleurs CBD",
          },
        ],
      },
    ],
  },
  {
    slug: "photos-fleurs-cbd-lumiere-echelle",
    title: "Photos de fleurs CBD : comment les lire sans surinterpréter ?",
    seoTitle: "Photos de fleurs CBD : lumière, échelle et détails | Verdanza",
    description:
      "Lumière, cadrage, zoom et écran : comprendre ce qu'une photo de fleur CBD permet d'observer, et les limites à garder en tête avant de comparer.",
    excerpt:
      "Une photo aide à lire la présentation d'une fleur CBD, mais son rendu dépend aussi de la lumière, de l'échelle et du cadrage. Voici les bons repères.",
    category: "Guide produits",
    authorName: "Rédaction Verdanza",
    datePublished: "2026-09-03T15:35:00+02:00",
    dateModified: "2026-09-03T15:35:00+02:00",
    readingTime: "7 min",
    status: "published",
    images: {
      square: "/images/blog/photos-fleurs-cbd-lumiere-echelle-editorial-1x1.webp",
      landscape: "/images/blog/photos-fleurs-cbd-lumiere-echelle-editorial-4x3.webp",
      wide: "/images/blog/photos-fleurs-cbd-lumiere-echelle-editorial-16x9.webp",
    },
    relatedSlugs: [
      "aspect-fleur-cbd-couleur-structure",
      "calibre-fleurs-cbd-taille-tetes",
      "origine-variete-lot-cbd-differences",
    ],
    links: [
      { to: "/fleurs-cbd", label: "Voir les fleurs CBD" },
      { to: "/qualite-conformite", label: "Qualité et conformité" },
      {
        to: "/blog/aspect-fleur-cbd-couleur-structure",
        label: "Lire l'aspect d'une fleur CBD",
      },
      {
        to: "/blog/calibre-fleurs-cbd-taille-tetes",
        label: "Comprendre le calibre des fleurs",
      },
      {
        to: "/blog/origine-variete-lot-cbd-differences",
        label: "Distinguer origine, variété et lot",
      },
    ],
    blocks: [
      {
        type: "paragraph",
        text: (
          <>
            Une photo de fleur CBD permet d'observer une présentation, une
            structure générale et certains détails de surface. Elle reste
            pourtant une image prise dans des conditions précises : éclairage,
            cadrage, distance, appareil et écran influencent le résultat. La
            lire correctement consiste donc à distinguer ce qui est visible de
            ce qui ne peut pas être conclu à partir d'une image seule.
          </>
        ),
      },
      {
        type: "note",
        text: (
          <>
            Une photo est un repère de présentation. Elle ne mesure ni la
            composition, ni l'humidité, ni le profil aromatique d'un lot. Ces
            informations doivent être recherchées dans la fiche, l'étiquette et
            les documents associés au bon lot.
          </>
        ),
      },
      {
        type: "heading",
        id: "photo-et-lot",
        text: "Une photo montre un échantillon, pas chaque fleur du lot",
      },
      {
        type: "paragraph",
        text: (
          <>
            Les fleurs d'une même plante et d'un même lot ne sont pas toutes
            identiques. Leur taille, leur forme et la présence d'une tige
            visible peuvent varier. Une image produit représente donc une ou
            plusieurs pièces choisies pour décrire la référence, sans pouvoir
            reproduire exactement chaque élément d'un emballage.
          </>
        ),
      },
      {
        type: "paragraph",
        text: (
          <>
            Pour savoir ce qui doit rester cohérent, il faut rapprocher la photo
            de la description écrite : type de culture indiqué, calibre,
            structure annoncée, profil aromatique et numéro de lot lorsqu'il est
            disponible. Le guide sur l'{" "}
            <Link to="/blog/origine-variete-lot-cbd-differences">
              origine, la variété et le lot CBD
            </Link>{" "}
            explique pourquoi ces repères ne doivent pas être confondus.
          </>
        ),
      },
      {
        type: "heading",
        id: "lumiere-couleur",
        text: "Comment la lumière modifie le rendu des couleurs",
      },
      {
        type: "paragraph",
        text: (
          <>
            La couleur affichée dépend de la source lumineuse et de la balance
            des blancs choisie par l'appareil. Une lumière chaude accentue les
            tons jaunes ou ambrés. Une lumière froide peut tirer le vert vers le
            bleu. Un flash ou un éclairage latéral renforce certains reliefs et
            points brillants, tandis qu'une lumière diffuse réduit les ombres.
          </>
        ),
      },
      {
        type: "table",
        table: {
          caption: "Effets fréquents de la prise de vue sur une photo de fleur CBD.",
          headers: ["Condition", "Effet possible sur l'image", "Précaution de lecture"],
          rows: [
            [
              "Lumière chaude",
              "Tons jaunes, bruns ou ambrés plus présents.",
              "Ne pas attribuer automatiquement cette teinte à la fleur elle-même.",
            ],
            [
              "Lumière froide",
              "Verts plus bleutés et contraste parfois renforcé.",
              "Comparer avec une vue prise sous une lumière plus neutre si elle existe.",
            ],
            [
              "Flash ou lumière directe",
              "Reflets et détails de surface davantage visibles.",
              "Un point brillant n'indique pas à lui seul une caractéristique précise.",
            ],
            [
              "Lumière diffuse",
              "Ombres atténuées et volumes moins marqués.",
              "La densité apparente peut sembler différente d'une vue contrastée.",
            ],
            [
              "Fond sombre ou clair",
              "Perception du contraste et de la saturation modifiée.",
              "Observer la fleur plutôt que déduire sa teinte à partir du fond.",
            ],
          ],
        },
      },
      {
        type: "heading",
        id: "echelle-cadrage",
        text: "Échelle, zoom et cadrage : retrouver les bonnes proportions",
      },
      {
        type: "paragraph",
        text: (
          <>
            Un gros plan remplit l'écran et peut donner l'impression d'une fleur
            volumineuse, même lorsqu'aucun repère de taille n'est visible. À
            l'inverse, une vue large montre mieux la répartition des pièces mais
            masque certains détails. Le cadrage doit donc être lu séparément du
            {" "}<Link to="/blog/calibre-fleurs-cbd-taille-tetes">calibre annoncé</Link>.
          </>
        ),
      },
      {
        type: "list",
        items: [
          "chercher une vue d'ensemble en complément du gros plan ;",
          "vérifier si un emballage ou un élément connu fournit une échelle ;",
          "ne pas comparer la taille de deux fleurs photographiées à des distances différentes ;",
          "tenir compte des bords coupés par le cadrage ;",
          "distinguer une vue agrandie d'une photographie à taille comparable.",
        ],
      },
      {
        type: "heading",
        id: "macro-details",
        text: "Ce qu'une photographie macro permet réellement d'observer",
      },
      {
        type: "paragraph",
        text: (
          <>
            Une vue macro peut rendre visibles la structure végétale, la coupe,
            les petites feuilles, les fibres et des points clairs en surface.
            Elle aide à examiner la régularité d'une zone, mais elle amplifie
            aussi les poussières, les reflets et les écarts minuscules. Une
            conclusion fiable demande une vue d'ensemble et, si nécessaire, la
            vérification physique du produit reçu.
          </>
        ),
      },
      {
        type: "heading",
        id: "ecran-retouche",
        text: "Pourquoi deux écrans peuvent afficher des teintes différentes",
      },
      {
        type: "paragraph",
        text: (
          <>
            La luminosité, le contraste, le mode nuit et le profil colorimétrique
            d'un téléphone ou d'un ordinateur modifient l'affichage. La
            compression d'une image peut aussi réduire les détails fins. Ces
            variations expliquent pourquoi une teinte perçue à l'écran ne doit
            pas devenir, seule, un critère définitif de conformité ou de qualité.
          </>
        ),
      },
      {
        type: "heading",
        id: "comparer-photos",
        text: "Une méthode simple pour comparer deux présentations",
      },
      {
        type: "paragraph",
        text: (
          <>
            Commencez par comparer des vues de même nature : ensemble avec
            ensemble, gros plan avec gros plan. Regardez ensuite la forme
            générale, la répartition des tailles et la coupe, puis croisez ces
            observations avec la fiche. Le guide consacré à l'{" "}
            <Link to="/blog/aspect-fleur-cbd-couleur-structure">
              aspect des fleurs CBD
            </Link>{" "}
            complète cette lecture sans transformer un détail visuel en preuve.
          </>
        ),
      },
      {
        type: "list",
        items: [
          "comparer des images prises sous des angles et des cadrages proches ;",
          "séparer les observations de couleur, de structure et de calibre ;",
          "lire la légende et la description associées à chaque photo ;",
          "vérifier que les informations concernent bien la même référence ou le même lot ;",
          "éviter de conclure à partir d'un seul détail agrandi.",
        ],
      },
      {
        type: "heading",
        id: "verification-reception",
        text: "Que vérifier à la réception",
      },
      {
        type: "paragraph",
        text: (
          <>
            À la réception, examinez l'ensemble sous une lumière neutre et
            conservez l'emballage ainsi que le numéro de lot. Si un écart marqué
            apparaît entre la présentation annoncée et le produit reçu,
            photographiez une vue générale puis un détail, sans filtre et avec
            un repère d'échelle. Ces éléments facilitent une vérification factuelle
            avec le vendeur.
          </>
        ),
      },
      {
        type: "links",
        title: "Compléter la lecture des fleurs CBD",
        links: [
          {
            to: "/blog/aspect-fleur-cbd-couleur-structure",
            label: "Lire la couleur et la structure d'une fleur",
          },
          {
            to: "/blog/calibre-fleurs-cbd-taille-tetes",
            label: "Comprendre la taille des têtes",
          },
          {
            to: "/blog/origine-variete-lot-cbd-differences",
            label: "Distinguer origine, variété et lot",
          },
          { to: "/qualite-conformite", label: "Qualité et conformité" },
          { to: "/fleurs-cbd", label: "Voir les fleurs CBD" },
        ],
      },
    ],
  },
  {
    slug: "calibre-fleurs-cbd-taille-tetes",
    title: "Calibre des fleurs CBD : que dit vraiment la taille des têtes ?",
    seoTitle: "Calibre des fleurs CBD : lire la taille des têtes | Verdanza",
    description:
      "Petites, moyennes ou grosses têtes : comprendre ce que le calibre décrit sur une fleur CBD, ses limites et les autres repères à comparer.",
    excerpt:
      "Le calibre décrit d'abord la taille et la présentation des fleurs. Il ne suffit pas à juger leur qualité : lot, structure, conservation et analyse restent à croiser.",
    category: "Guide produits",
    authorName: "Rédaction Verdanza",
    datePublished: "2026-08-31T11:05:00+02:00",
    dateModified: "2026-08-31T11:05:00+02:00",
    readingTime: "7 min",
    status: "published",
    images: {
      square: "/images/blog/calibre-fleurs-cbd-taille-tetes-editorial-1x1.webp",
      landscape: "/images/blog/calibre-fleurs-cbd-taille-tetes-editorial-4x3.webp",
      wide: "/images/blog/calibre-fleurs-cbd-taille-tetes-editorial-16x9.webp",
    },
    relatedSlugs: [
      "aspect-fleur-cbd-couleur-structure",
      "origine-variete-lot-cbd-differences",
      "terpenes-profils-aromatiques-cbd",
    ],
    links: [
      { to: "/fleurs-cbd", label: "Voir les fleurs CBD" },
      { to: "/qualite-conformite", label: "Qualité et conformité" },
      {
        to: "/blog/aspect-fleur-cbd-couleur-structure",
        label: "Lire l'aspect d'une fleur CBD",
      },
      {
        to: "/blog/origine-variete-lot-cbd-differences",
        label: "Comprendre l'origine, la variété et le lot",
      },
      {
        to: "/blog/terpenes-profils-aromatiques-cbd",
        label: "Comprendre les profils aromatiques",
      },
    ],
    blocks: [
      {
        type: "paragraph",
        text: (
          <>
            Sur une fiche de fleurs CBD, les termes petites têtes, fleurs de
            calibre moyen ou grosses têtes décrivent avant tout une présentation.
            Ils donnent une indication sur les dimensions des fleurs présentes
            dans le lot, mais ne constituent pas à eux seuls une mesure de
            qualité, de composition ou de profil aromatique.
          </>
        ),
      },
      {
        type: "note",
        text: (
          <>
            Le calibre répond à la question « quelle taille ont les fleurs ? ».
            Pour comparer deux références, il faut aussi regarder leur structure,
            leur lot, leur état de conservation et les informations disponibles
            sur la fiche.
          </>
        ),
      },
      {
        type: "heading",
        id: "definition-calibre",
        text: "Ce que signifie le calibre d'une fleur CBD",
      },
      {
        type: "paragraph",
        text: (
          <>
            Le calibre classe les fleurs selon leurs dimensions visibles. Une
            petite tête peut être naturellement compacte, provenir d'une partie
            plus basse de la plante ou résulter du tri d'un lot. Une grosse tête
            correspond généralement à une fleur plus volumineuse, parfois formée
            autour d'une tige plus présente. Entre les deux, le calibre moyen
            regroupe des fleurs de dimensions intermédiaires.
          </>
        ),
      },
      {
        type: "paragraph",
        text: (
          <>
            Il n'existe pas toujours une frontière universelle entre ces
            catégories. Les appellations dépendent du tri réalisé et de la
            présentation retenue par le vendeur. C'est pourquoi le terme doit
            être lu comme un repère descriptif, et non comme une norme suffisante
            pour comparer tous les produits du marché.
          </>
        ),
      },
      {
        type: "table",
        table: {
          caption: "Ce que le calibre permet de décrire, et ce qu'il ne prouve pas.",
          headers: ["Présentation", "Ce que l'on peut observer", "Conclusion à éviter"],
          rows: [
            [
              "Petites têtes",
              "Fleurs de dimensions réduites, parfois plus nombreuses et régulières dans le lot.",
              "La petite taille ne signifie pas automatiquement une qualité inférieure.",
            ],
            [
              "Calibre moyen",
              "Fleurs intermédiaires, avec un équilibre variable entre matière végétale et tige.",
              "Le calibre moyen ne garantit pas une homogénéité parfaite du lot.",
            ],
            [
              "Grosses têtes",
              "Fleurs plus volumineuses, dont la structure et la tige sont souvent plus visibles.",
              "Le volume ne prouve ni une composition particulière ni une qualité supérieure.",
            ],
            [
              "Fragments",
              "Morceaux issus de la manipulation, du transport ou du fond de l'emballage.",
              "Un fragment ne doit pas être confondu systématiquement avec une petite fleur entière.",
            ],
          ],
        },
      },
      {
        type: "heading",
        id: "facteurs-taille",
        text: "Pourquoi les fleurs d'un même lot n'ont-elles pas toutes la même taille ?",
      },
      {
        type: "paragraph",
        text: (
          <>
            Une plante ne forme pas toutes ses fleurs dans les mêmes conditions.
            Leur position, l'exposition à la lumière, la structure des branches et
            le développement végétal produisent naturellement des volumes
            différents. Le séchage, la manucure et le tri modifient ensuite la
            présentation finale sans rendre chaque pièce identique.
          </>
        ),
      },
      {
        type: "list",
        items: [
          "la position de la fleur sur la plante ;",
          "la structure propre à la variété et au lot ;",
          "la coupe et la manucure réalisées après récolte ;",
          "le tri par dimensions avant conditionnement ;",
          "les manipulations pendant l'emballage et le transport ;",
          "la présence plus ou moins importante d'une tige centrale.",
        ],
      },
      {
        type: "heading",
        id: "calibre-qualite",
        text: "Taille et qualité : deux lectures différentes",
      },
      {
        type: "paragraph",
        text: (
          <>
            Une grosse fleur attire davantage le regard, mais sa taille ne décrit
            pas seule sa couleur, sa densité réelle, son humidité, sa conservation
            ou sa composition. À l'inverse, une petite fleur peut présenter une
            structure nette et cohérente avec le reste du lot. Le guide consacré
            à l'{" "}
            <Link to="/blog/aspect-fleur-cbd-couleur-structure">
              aspect des fleurs CBD
            </Link>{" "}
            détaille les critères visuels sans les transformer en promesse de
            qualité.
          </>
        ),
      },
      {
        type: "paragraph",
        text: (
          <>
            Le même principe vaut pour le profil aromatique. La taille d'une tête
            ne permet pas de prévoir à elle seule une dominante végétale, fruitée,
            boisée ou épicée. Ces indications doivent être lues sur la fiche et
            replacées dans le contexte du lot, comme l'explique le guide sur les{" "}
            <Link to="/blog/terpenes-profils-aromatiques-cbd">
              terpènes et profils aromatiques
            </Link>.
          </>
        ),
      },
      {
        type: "heading",
        id: "petites-tetes-fragments",
        text: "Distinguer petites têtes et fragments",
      },
      {
        type: "paragraph",
        text: (
          <>
            Une petite tête conserve généralement une forme complète autour de
            sa structure végétale. Un fragment présente plutôt une cassure nette
            et une forme partielle. Quelques morceaux peuvent apparaître pendant
            le transport, surtout lorsque les fleurs sont sèches ou manipulées.
            Leur présence ponctuelle ne décrit pas nécessairement tout le lot.
          </>
        ),
      },
      {
        type: "note",
        text: (
          <>
            Pour examiner une livraison, observez l'ensemble du contenu plutôt
            qu'une seule pièce : répartition des tailles, intégrité des fleurs,
            fond de l'emballage et cohérence avec la présentation annoncée.
          </>
        ),
      },
      {
        type: "heading",
        id: "comparer-fleurs",
        text: "Comment comparer deux fleurs sans se limiter au calibre",
      },
      {
        type: "paragraph",
        text: (
          <>
            Une comparaison utile commence par des informations de même nature.
            Le calibre se compare avec le calibre, le profil aromatique avec le
            profil aromatique, et les données d'analyse avec des documents liés au
            bon lot. L'{" "}
            <Link to="/blog/origine-variete-lot-cbd-differences">
              origine, la variété et le numéro de lot
            </Link>{" "}
            apportent des repères distincts qu'il vaut mieux ne pas fusionner.
          </>
        ),
      },
      {
        type: "list",
        items: [
          "vérifier que la présentation reçue correspond au calibre annoncé ;",
          "observer l'homogénéité générale sans attendre des fleurs identiques ;",
          "distinguer les fleurs entières des fragments liés à la manipulation ;",
          "croiser la taille avec la structure, la couleur et l'état de conservation ;",
          "relier les informations d'analyse au numéro de lot concerné ;",
          "consulter les indications de conservation portées sur l'emballage.",
        ],
      },
      {
        type: "heading",
        id: "reception",
        text: "Les vérifications utiles à la réception",
      },
      {
        type: "paragraph",
        text: (
          <>
            À la réception, gardez l'emballage et le numéro de lot le temps de
            vérifier la référence. Regardez si les fleurs sont globalement
            conformes à la présentation de la fiche, si la fermeture est intacte
            et si aucun signe inhabituel n'apparaît. En cas d'écart marqué,
            documentez l'ensemble sous une lumière neutre avant de contacter le
            vendeur.
          </>
        ),
      },
      {
        type: "links",
        title: "Compléter la lecture d'une fleur CBD",
        links: [
          {
            to: "/blog/aspect-fleur-cbd-couleur-structure",
            label: "Lire la couleur et la structure d'une fleur",
          },
          {
            to: "/blog/origine-variete-lot-cbd-differences",
            label: "Distinguer origine, variété et lot",
          },
          {
            to: "/blog/terpenes-profils-aromatiques-cbd",
            label: "Comprendre les profils aromatiques",
          },
          { to: "/qualite-conformite", label: "Qualité et conformité" },
          { to: "/fleurs-cbd", label: "Voir les fleurs CBD" },
        ],
      },
    ],
  },
  {
    slug: "origine-variete-lot-cbd-differences",
    title: "Origine, variété et lot CBD : trois informations à ne pas confondre",
    seoTitle: "Origine, variété et lot CBD : comprendre la fiche | Verdanza",
    description:
      "Comprendre la différence entre origine, variété et numéro de lot sur une fiche CBD, pour lire les informations produit sans raccourci.",
    excerpt:
      "Origine, variété, lot : ces trois repères ne racontent pas la même chose. Voici comment les lire séparément avant de comparer deux références CBD.",
    category: "Guide qualité",
    authorName: "Rédaction Verdanza",
    datePublished: "2026-08-27T18:14:00+02:00",
    dateModified: "2026-08-27T18:14:00+02:00",
    readingTime: "7 min",
    status: "published",
    images: {
      square: "/images/blog/origine-variete-lot-cbd-differences-editorial-1x1.webp",
      landscape: "/images/blog/origine-variete-lot-cbd-differences-editorial-4x3.webp",
      wide: "/images/blog/origine-variete-lot-cbd-differences-editorial-16x9.webp",
    },
    relatedSlugs: [
      "etiquette-numero-lot-cbd-tracabilite",
      "comment-lire-analyse-cbd",
      "aspect-fleur-cbd-couleur-structure",
    ],
    links: [
      { to: "/qualite-conformite", label: "Qualité et conformité" },
      {
        to: "/blog/etiquette-numero-lot-cbd-tracabilite",
        label: "Étiquette et traçabilité",
      },
      { to: "/blog/comment-lire-analyse-cbd", label: "Lire une analyse CBD" },
      { to: "/fleurs-cbd", label: "Voir les fleurs CBD" },
      { to: "/resines-cbd", label: "Voir les résines CBD" },
    ],
    blocks: [
      {
        type: "paragraph",
        text: (
          <>
            Une fiche CBD peut mentionner une origine, une variété, une référence
            commerciale et un numéro de lot. Ces informations se complètent, mais
            elles ne veulent pas dire la même chose. Les confondre peut conduire
            à comparer deux produits sur de mauvais critères ou à tirer une
            conclusion trop rapide sur leur qualité.
          </>
        ),
      },
      {
        type: "note",
        text: (
          <>
            Repère simple : l'origine situe un cadre de production, la variété
            décrit un type de plante ou une référence, et le lot identifie une
            production précise à un moment donné.
          </>
        ),
      },
      {
        type: "heading",
        id: "origine",
        text: "Ce que l'origine indique",
      },
      {
        type: "paragraph",
        text: (
          <>
            L'origine aide à situer le produit dans une zone de production ou un
            circuit d'approvisionnement. Elle peut donner un contexte utile, mais
            elle ne suffit pas à évaluer une fleur ou une résine. Deux références
            d'une même origine peuvent avoir un aspect, une texture, un profil
            aromatique et des informations de lot différents.
          </>
        ),
      },
      {
        type: "heading",
        id: "variete",
        text: "Ce que la variété permet de lire",
      },
      {
        type: "paragraph",
        text: (
          <>
            La variété ou le nom de référence sert à reconnaître une famille de
            produit. Il peut évoquer un profil aromatique, une structure de fleur
            ou une présentation attendue. Pour autant, le nom seul ne remplace
            pas la fiche complète : culture, conservation, coupe, texture et
            analyse doivent rester dans la lecture.
          </>
        ),
      },
      {
        type: "table",
        table: {
          caption: "Origine, variété et lot : trois niveaux de lecture.",
          headers: ["Repère", "Ce que cela indique", "Limite de lecture"],
          rows: [
            [
              "Origine",
              "Un cadre géographique ou un circuit d'approvisionnement.",
              "Ne garantit pas à elle seule la qualité d'une référence.",
            ],
            [
              "Variété",
              "Un nom de plante, de profil ou de référence commerciale.",
              "Ne remplace pas les informations visibles sur la fiche.",
            ],
            [
              "Lot",
              "Une production identifiée à une date ou une période donnée.",
              "Doit être relié aux documents disponibles pour ce lot.",
            ],
            [
              "Analyse",
              "Des mesures réalisées dans un contexte précis.",
              "Ne décrit pas tout l'aspect, la texture ou les arômes.",
            ],
          ],
        },
      },
      {
        type: "heading",
        id: "lot",
        text: "Pourquoi le lot est central",
      },
      {
        type: "paragraph",
        text: (
          <>
            Le numéro de lot relie un produit à une production précise. C'est un
            repère important quand une analyse, une étiquette ou une information
            de traçabilité est disponible. Un même nom de référence peut exister
            sur plusieurs lots : il faut donc lire le lot au lieu de généraliser
            une information ancienne à toutes les versions futures.
          </>
        ),
      },
      {
        type: "list",
        items: [
          "vérifier que le lot affiché correspond au produit consulté ;",
          "relier l'analyse au bon lot lorsque le document est disponible ;",
          "ne pas appliquer automatiquement une ancienne fiche à un nouveau lot ;",
          "tenir compte de la date du document consulté ;",
          "comparer les produits avec le même niveau d'information.",
        ],
      },
      {
        type: "heading",
        id: "fiche-produit",
        text: "Comment lire une fiche produit sans raccourci",
      },
      {
        type: "paragraph",
        text: (
          <>
            Une lecture fiable commence par les informations stables : catégorie,
            origine indiquée, nom de référence, lot, profil aromatique, aspect,
            texture et données mesurées lorsqu'elles sont présentes. La page{" "}
            <Link to="/qualite-conformite">qualité et conformité</Link> présente
            aussi les repères généraux de Verdanza.
          </>
        ),
      },
      {
        type: "heading",
        id: "comparaison",
        text: "Comparer deux références",
      },
      {
        type: "paragraph",
        text: (
          <>
            Comparer deux références demande de rester au même niveau de lecture.
            Une fleur ne se compare pas seulement à partir de son nom, et une
            résine ne se résume pas à sa couleur. Pour éviter les conclusions
            rapides, rapprochez la catégorie, la fiche, l'aspect, le lot et les
            documents disponibles.
          </>
        ),
      },
      {
        type: "links",
        title: "Poursuivre la vérification",
        links: [
          {
            to: "/blog/etiquette-numero-lot-cbd-tracabilite",
            label: "Lire l'étiquette et le numéro de lot",
          },
          { to: "/blog/comment-lire-analyse-cbd", label: "Comprendre une analyse" },
          {
            to: "/blog/aspect-fleur-cbd-couleur-structure",
            label: "Lire l'aspect d'une fleur",
          },
        ],
      },
    ],
  },
  {
    slug: "signes-alteration-fleurs-resines-cbd",
    title: "Fleurs et résines CBD : repérer les signes d'altération",
    seoTitle: "CBD : repérer les signes d'altération | Verdanza",
    description:
      "Aspect, odeur, humidité et emballage : des repères simples pour distinguer une variation normale d'un signe d'altération sur fleurs et résines CBD.",
    excerpt:
      "Couleur, texture, odeur et humidité évoluent parfois sans anomalie. Ce guide aide à reconnaître les écarts qui méritent une vérification du lot.",
    category: "Guide qualité",
    authorName: "Rédaction Verdanza",
    datePublished: "2026-08-24T12:40:00+02:00",
    dateModified: "2026-08-24T12:40:00+02:00",
    readingTime: "7 min",
    status: "published",
    images: {
      square: "/images/blog/signes-alteration-fleurs-resines-cbd-editorial-1x1.webp",
      landscape: "/images/blog/signes-alteration-fleurs-resines-cbd-editorial-4x3.webp",
      wide: "/images/blog/signes-alteration-fleurs-resines-cbd-editorial-16x9.webp",
    },
    relatedSlugs: [
      "conserver-fleurs-resines-cbd",
      "etiquette-numero-lot-cbd-tracabilite",
      "aspect-fleur-cbd-couleur-structure",
    ],
    links: [
      { to: "/qualite-conformite", label: "Qualité et conformité" },
      {
        to: "/blog/conserver-fleurs-resines-cbd",
        label: "Conserver fleurs et résines CBD",
      },
      {
        to: "/blog/etiquette-numero-lot-cbd-tracabilite",
        label: "Vérifier l'étiquette et le lot",
      },
      { to: "/fleurs-cbd", label: "Découvrir les fleurs CBD" },
      { to: "/resines-cbd", label: "Découvrir les résines CBD" },
    ],
    blocks: [
      {
        type: "paragraph",
        text: (
          <>
            Une fleur ou une résine CBD peut varier légèrement d'un lot à
            l'autre. La teinte, la densité, la souplesse et l'intensité
            aromatique dépendent notamment de la matière végétale, de la
            fabrication et de la conservation. Ces différences ne signalent
            pas automatiquement une anomalie : il faut regarder plusieurs
            indices ensemble.
          </>
        ),
      },
      {
        type: "note",
        text: (
          <>
            Un seul détail visuel ne suffit pas à conclure. En cas de doute,
            gardez le produit séparé, conservez son emballage et son numéro de
            lot, puis demandez une vérification au vendeur.
          </>
        ),
      },
      {
        type: "heading",
        id: "variation-ou-alteration",
        text: "Variation naturelle ou altération : quelle différence ?",
      },
      {
        type: "paragraph",
        text: (
          <>
            Une variation naturelle reste cohérente avec le type de produit et
            se retrouve de façon assez homogène : fleurs plus ou moins
            compactes, nuances de vert ou de brun, résine souple ou friable
            selon sa présentation. Une altération se manifeste plutôt par une
            évolution inhabituelle, localisée ou associée à plusieurs signaux,
            par exemple une zone humide, un dépôt irrégulier et une odeur qui
            ne correspond plus au profil annoncé.
          </>
        ),
      },
      {
        type: "table",
        table: {
          caption: "Repères à croiser lors de l'examen d'une fleur ou d'une résine CBD.",
          headers: ["Repère", "Variation possible", "Point à faire vérifier"],
          rows: [
            [
              "Couleur",
              "Nuances liées au lot, à la matière végétale ou à la lumière.",
              "Tache localisée, voile inhabituel ou changement rapide et marqué.",
            ],
            [
              "Texture",
              "Fleur plus dense ou résine plus souple selon le format.",
              "Zone anormalement humide, collante ou très différente du reste.",
            ],
            [
              "Odeur",
              "Intensité aromatique variable après ouverture.",
              "Odeur de renfermé, de moisi ou décalée par rapport à la fiche.",
            ],
            [
              "Surface",
              "Trichomes, fibres végétales ou grain propres au produit.",
              "Dépôt poudreux irrégulier, filaments ou zones duveteuses.",
            ],
            [
              "Emballage",
              "Légère compression liée au transport.",
              "Fermeture endommagée, condensation ou fuite visible.",
            ],
          ],
        },
      },
      {
        type: "heading",
        id: "observer-surface",
        text: "Observer la surface sans surinterpréter",
      },
      {
        type: "paragraph",
        text: (
          <>
            Sur une fleur, les trichomes peuvent former de petits points clairs
            et brillants. Des fibres végétales peuvent aussi être visibles.
            Sur une résine, le grain, les inclusions végétales et les variations
            de teinte dépendent du tamisage et du pressage. Ces caractéristiques
            régulières ne doivent pas être confondues avec un voile diffus, des
            filaments ou un dépôt qui apparaît seulement sur une zone.
          </>
        ),
      },
      {
        type: "paragraph",
        text: (
          <>
            Une lumière neutre aide à comparer l'ensemble du produit, ses
            bords et le fond de l'emballage. Le guide sur l'{" "}
            <Link to="/blog/aspect-fleur-cbd-couleur-structure">
              aspect d'une fleur CBD
            </Link>{" "}
            détaille les limites d'une lecture fondée uniquement sur la couleur
            ou la densité.
          </>
        ),
      },
      {
        type: "heading",
        id: "humidite-condensation",
        text: "Humidité et condensation : deux signaux à replacer dans leur contexte",
      },
      {
        type: "paragraph",
        text: (
          <>
            La souplesse ne signifie pas nécessairement qu'un produit est trop
            humide. En revanche, une sensation humide localisée, des éléments
            qui s'agglomèrent de façon nouvelle ou des gouttelettes à
            l'intérieur de l'emballage justifient une vérification. La
            condensation peut résulter d'un écart de température pendant le
            transport ; elle indique surtout que les conditions de stockage et
            l'intégrité de la fermeture doivent être contrôlées.
          </>
        ),
      },
      {
        type: "heading",
        id: "odeur-inhabituelle",
        text: "Que peut indiquer une odeur inhabituelle ?",
      },
      {
        type: "paragraph",
        text: (
          <>
            L'intensité aromatique peut diminuer avec le temps ou varier après
            l'ouverture. Ce changement est différent d'une odeur franchement
            humide, moisie, rance ou étrangère au profil présenté. Une odeur
            seule ne permet pas d'identifier la cause, mais elle devient un
            repère utile lorsqu'elle accompagne une modification de surface,
            de texture ou d'emballage.
          </>
        ),
      },
      {
        type: "heading",
        id: "controle-reception",
        text: "Les vérifications utiles à la réception",
      },
      {
        type: "list",
        items: [
          "contrôler que l'emballage est fermé, sec et conforme à la commande ;",
          "repérer le numéro de lot avant de jeter ou de transférer l'emballage ;",
          "observer l'ensemble sous une lumière neutre, sans se limiter à une zone ;",
          "comparer la couleur, la texture et le profil aromatique à la fiche fournie ;",
          "photographier immédiatement une anomalie visible ou une condensation ;",
          "garder le produit séparé si plusieurs repères paraissent incohérents.",
        ],
      },
      {
        type: "paragraph",
        text: (
          <>
            Le numéro de lot permet de relier la demande au bon produit. Le
            guide sur l'{" "}
            <Link to="/blog/etiquette-numero-lot-cbd-tracabilite">
              étiquette et la traçabilité CBD
            </Link>{" "}
            explique comment croiser cet identifiant avec la fiche et les
            documents disponibles.
          </>
        ),
      },
      {
        type: "heading",
        id: "agir-en-cas-de-doute",
        text: "Que faire lorsqu'un doute persiste ?",
      },
      {
        type: "paragraph",
        text: (
          <>
            Évitez de mélanger le produit concerné avec un autre lot. Conservez
            l'emballage, le numéro de lot et des photographies prises sous une
            lumière claire, puis contactez le vendeur en décrivant les faits :
            date de réception, état de la fermeture, zone observée, odeur et
            évolution éventuelle. Cette démarche permet une réponse précise
            sans attribuer trop vite une cause au changement.
          </>
        ),
      },
      {
        type: "note",
        text: (
          <>
            Une photographie peut documenter une couleur ou un dépôt, mais pas
            confirmer à elle seule la nature d'une altération. Le lot et les
            conditions de conservation restent indispensables à la vérification.
          </>
        ),
      },
      {
        type: "heading",
        id: "prevenir-evolutions",
        text: "Limiter les évolutions après ouverture",
      },
      {
        type: "paragraph",
        text: (
          <>
            Après contrôle, suivez en priorité les indications portées sur
            l'emballage. Un contenant fermé, un endroit sec, une température
            stable et une protection contre la lumière limitent les variations
            inutiles. Le guide consacré à la{" "}
            <Link to="/blog/conserver-fleurs-resines-cbd">
              conservation des fleurs et résines CBD
            </Link>{" "}
            rassemble ces repères pratiques.
          </>
        ),
      },
      {
        type: "links",
        title: "Compléter vos repères qualité",
        links: [
          {
            to: "/blog/conserver-fleurs-resines-cbd",
            label: "Conserver fleurs et résines CBD",
          },
          {
            to: "/blog/etiquette-numero-lot-cbd-tracabilite",
            label: "Vérifier l'étiquette et le lot",
          },
          {
            to: "/blog/aspect-fleur-cbd-couleur-structure",
            label: "Lire l'aspect d'une fleur CBD",
          },
          { to: "/qualite-conformite", label: "Qualité et conformité" },
        ],
      },
    ],
  },

  {
    slug: "infusions-feuilles-chanvre-reglement-ue-2027",
    title: "Infusions de feuilles de chanvre : ce que change le règlement européen en 2027",
    seoTitle: "Infusions de chanvre : règlement UE 2027 | Verdanza",
    description:
      "Le règlement UE 2026/1828 fixe dès 2027 des teneurs maximales de THC pour les feuilles de chanvre à infuser et les infusions prêtes à boire.",
    excerpt:
      "Champ d'application, seuils, calendrier et mentions d'étiquetage : les repères utiles pour lire ce nouveau cadre sans l'étendre aux fleurs, résines ou extraits CBD.",
    category: "Actualité réglementaire",
    authorName: "Rédaction Verdanza",
    datePublished: "2026-08-20T17:15:00+02:00",
    dateModified: "2026-08-20T17:15:00+02:00",
    readingTime: "7 min",
    status: "published",
    images: {
      square: "/images/blog/infusions-feuilles-chanvre-reglement-ue-2027-editorial-1x1.webp",
      landscape: "/images/blog/infusions-feuilles-chanvre-reglement-ue-2027-editorial-4x3.webp",
      wide: "/images/blog/infusions-feuilles-chanvre-reglement-ue-2027-editorial-16x9.webp",
    },
    relatedSlugs: [
      "comment-lire-analyse-cbd",
      "etiquette-numero-lot-cbd-tracabilite",
      "denominations-cbd-cbn-cbg",
    ],
    links: [
      { to: "/qualite-conformite", label: "Qualité et conformité" },
      {
        to: "/blog/comment-lire-analyse-cbd",
        label: "Lire une analyse CBD",
      },
      {
        to: "/blog/etiquette-numero-lot-cbd-tracabilite",
        label: "Vérifier l'étiquette et le lot",
      },
      {
        to: "/blog/denominations-cbd-cbn-cbg",
        label: "Comprendre CBD, CBN et CBG",
      },
    ],
    blocks: [
      {
        type: "paragraph",
        text: (
          <>
            Le règlement (UE) 2026/1828 du 28 juillet 2026 ajoute des teneurs
            maximales pour la somme du delta-9-THC et du delta-9-THCA dans deux
            catégories précises : les feuilles de chanvre destinées à une
            infusion dans l'eau et les infusions de feuilles de chanvre prêtes
            à boire. Publié le 29 juillet 2026, le texte s'appliquera à partir
            du 1er janvier 2027.
          </>
        ),
      },
      {
        type: "note",
        text: (
          <>
            Point essentiel : ce règlement alimentaire ne fixe pas une règle
            générale pour toutes les fleurs, résines, huiles ou extraits CBD.
            Son périmètre est limité aux deux catégories d'infusion qu'il
            désigne, sans écarter d'éventuelles règles nationales plus strictes.
          </>
        ),
      },
      {
        type: "heading",
        id: "ce-que-fixe-reglement",
        text: "Ce que fixe précisément le règlement européen",
      },
      {
        type: "paragraph",
        text: (
          <>
            Le texte complète la section consacrée aux équivalents de
            delta-9-THC dans le règlement (UE) 2023/915 sur les contaminants
            présents dans les denrées alimentaires. La valeur contrôlée n'est
            pas le CBD : il s'agit de la somme du delta-9-THC et du
            delta-9-THCA, exprimée en équivalents de delta-9-THC.
          </>
        ),
      },
      {
        type: "table",
        table: {
          caption: "Nouvelles teneurs maximales applicables à partir du 1er janvier 2027.",
          headers: ["Catégorie visée", "Teneur maximale", "Précision du texte"],
          rows: [
            [
              "Feuilles de chanvre destinées à l'infusion dans l'eau",
              "40 mg/kg",
              "Des mentions spécifiques doivent figurer dans le champ visuel principal de l'étiquette.",
            ],
            [
              "Infusions de feuilles de chanvre prêtes à boire",
              "0,02 mg/kg",
              "Le seuil inclut les infusions prêtes à boire qui ne reposent pas exclusivement sur des feuilles de chanvre.",
            ],
          ],
        },
      },
      {
        type: "paragraph",
        text: (
          <>
            Dans ce cadre, les « équivalents de delta-9-THC » correspondent à
            l'addition du delta-9-THC et de 0,877 fois la teneur en
            delta-9-THCA lorsque les deux substances sont mesurées séparément.
            Cette méthode de calcul explique pourquoi il faut lire à la fois
            les cannabinoïdes recherchés, les unités et la manière dont le
            résultat est exprimé sur une analyse.
          </>
        ),
      },
      {
        type: "heading",
        id: "produits-concernes",
        text: "Quels produits sont concernés ?",
      },
      {
        type: "paragraph",
        text: (
          <>
            Le considérant 6 vise les feuilles de chanvre pour infusion dans
            l'eau lorsqu'elles ne sont pas accompagnées de sommités florifères
            ou fructifères. Le second cas concerne les boissons prêtes à boire
            préparées avec des feuilles de chanvre, y compris lorsqu'elles
            contiennent aussi d'autres plantes.
          </>
        ),
      },
      {
        type: "list",
        items: [
          "les feuilles de chanvre vendues spécifiquement pour préparer une infusion dans l'eau ;",
          "les infusions de feuilles de chanvre déjà préparées et prêtes à boire ;",
          "les mélanges prêts à boire dans lesquels les feuilles de chanvre ne sont pas l'unique plante ;",
          "uniquement les catégories et usages décrits par le règlement.",
        ],
      },
      {
        type: "heading",
        id: "ce-que-texte-ne-change-pas",
        text: "Ce que ce texte ne permet pas de conclure",
      },
      {
        type: "paragraph",
        text: (
          <>
            Les seuils de 40 mg/kg et 0,02 mg/kg ne doivent pas être repris
            comme des seuils généraux pour les fleurs CBD, les résines, les
            huiles, les cosmétiques ou les extraits. Le règlement ne crée pas
            non plus une autorisation générale de mise sur le marché : il
            précise expressément que des règles nationales plus restrictives
            peuvent continuer à s'appliquer dans certains États membres.
          </>
        ),
      },
      {
        type: "note",
        text: (
          <>
            Un seuil de contaminant et le statut de mise sur le marché répondent
            à des questions différentes. Respecter une teneur maximale ne suffit
            donc pas, à lui seul, à établir qu'un produit remplit toutes les
            règles qui lui sont applicables.
          </>
        ),
      },
      {
        type: "heading",
        id: "mentions-etiquetage",
        text: "Quelles mentions d'étiquetage sont prévues ?",
      },
      {
        type: "paragraph",
        text: (
          <>
            Pour les feuilles destinées à l'infusion, le règlement impose des
            mentions dans le champ visuel principal. Elles doivent indiquer que
            le produit est réservé à une infusion dans l'eau, qu'il ne doit pas
            être consommé par les nourrissons et les enfants en bas âge, et
            qu'aucun ingrédient gras ne doit être ajouté pendant le trempage.
            Ces formulations sont des obligations d'étiquetage prévues par le
            texte, pas une recommandation générale applicable à d'autres
            produits au chanvre.
          </>
        ),
      },
      {
        type: "heading",
        id: "calendrier-2026-2027",
        text: "Le calendrier à retenir",
      },
      {
        type: "table",
        table: {
          caption: "Les principales dates du règlement (UE) 2026/1828.",
          headers: ["Date", "Étape", "Conséquence"],
          rows: [
            [
              "29 juillet 2026",
              "Publication au Journal officiel de l'Union européenne",
              "Le texte officiel devient accessible dans toutes les langues de l'Union.",
            ],
            [
              "18 août 2026",
              "Entrée en vigueur",
              "Vingt jours après la publication au Journal officiel.",
            ],
            [
              "1er janvier 2027",
              "Début d'application des nouvelles teneurs",
              "Les seuils et mentions prévus pour les catégories visées deviennent applicables.",
            ],
          ],
        },
      },
      {
        type: "paragraph",
        text: (
          <>
            Le règlement prévoit aussi une transition : les denrées légalement
            mises sur le marché avant le 1er janvier 2027 peuvent y rester
            jusqu'à leur date de durabilité minimale ou leur date limite de
            consommation. Cette disposition transitoire ne remplace pas les
            autres contrôles applicables au produit.
          </>
        ),
      },
      {
        type: "heading",
        id: "lire-etiquette-analyse",
        text: "Comment lire une étiquette et une analyse sans confondre les cadres ?",
      },
      {
        type: "list",
        items: [
          "identifier d'abord la catégorie exacte du produit et sa présentation ;",
          "vérifier si le document concerne des feuilles seules ou une infusion prête à boire ;",
          "repérer le numéro de lot qui relie l'emballage au document d'analyse ;",
          "contrôler les unités avant de comparer une valeur au seuil correspondant ;",
          "distinguer le CBD du delta-9-THC, du delta-9-THCA et de leur somme exprimée en équivalents ;",
          "éviter d'appliquer ces seuils à une fleur, une résine ou un extrait non visé par le texte.",
        ],
      },
      {
        type: "paragraph",
        text: (
          <>
            Le guide Verdanza sur la{" "}
            <Link to="/blog/comment-lire-analyse-cbd">
              lecture d'une analyse CBD
            </Link>{" "}
            détaille les colonnes, les unités et les limites de mesure. Pour
            vérifier que le document correspond au bon produit, consultez aussi
            le guide sur l'{" "}
            <Link to="/blog/etiquette-numero-lot-cbd-tracabilite">
              étiquette et le numéro de lot
            </Link>
            .
          </>
        ),
      },
      {
        type: "heading",
        id: "sources-officielles",
        text: "Sources officielles consultées",
      },
      {
        type: "paragraph",
        text: (
          <>
            Cette synthèse s'appuie sur le{" "}
            <a
              href="https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32026R1828"
              target="_blank"
              rel="noopener noreferrer"
            >
              règlement (UE) 2026/1828
            </a>{" "}
            et sur le{" "}
            <a
              href="https://eur-lex.europa.eu/legal-content/FR/ALL/?uri=CELEX:32023R0915"
              target="_blank"
              rel="noopener noreferrer"
            >
              règlement (UE) 2023/915
            </a>{" "}
            qui définit le calcul des équivalents de delta-9-THC. Les textes
            officiels restent la référence en cas de mise à jour ou de doute
            sur leur portée.
          </>
        ),
      },
      {
        type: "links",
        title: "Approfondir les vérifications",
        links: [
          { to: "/blog/comment-lire-analyse-cbd", label: "Lire une analyse CBD" },
          {
            to: "/blog/etiquette-numero-lot-cbd-tracabilite",
            label: "Vérifier l'étiquette et le lot",
          },
          {
            to: "/blog/denominations-cbd-cbn-cbg",
            label: "Comprendre les dénominations",
          },
          { to: "/qualite-conformite", label: "Qualité et conformité" },
        ],
      },
    ],
  },
  {
    slug: "etiquette-numero-lot-cbd-tracabilite",
    title: "Étiquette et numéro de lot CBD : comment vérifier la traçabilité ?",
    seoTitle: "Étiquette et numéro de lot CBD : guide | Verdanza",
    description:
      "Savoir repérer le numéro de lot, relier l'étiquette à l'analyse CBD et vérifier la cohérence des informations de traçabilité avant de comparer un produit.",
    excerpt:
      "Numéro de lot, dénomination, analyse et coordonnées : ce guide aide à relier les informations utiles sans confondre emballage soigné et preuve de conformité.",
    category: "Guide qualité",
    authorName: "Rédaction Verdanza",
    datePublished: "2026-08-13T15:30:00+02:00",
    dateModified: "2026-08-13T15:30:00+02:00",
    readingTime: "7 min",
    status: "published",
    images: {
      square: "/images/blog/etiquette-numero-lot-cbd-tracabilite-editorial-1x1.webp",
      landscape: "/images/blog/etiquette-numero-lot-cbd-tracabilite-editorial-4x3.webp",
      wide: "/images/blog/etiquette-numero-lot-cbd-tracabilite-editorial-16x9.webp",
    },
    relatedSlugs: [
      "comment-lire-analyse-cbd",
      "denominations-cbd-cbn-cbg",
      "conserver-fleurs-resines-cbd",
    ],
    links: [
      { to: "/qualite-conformite", label: "Qualité et conformité" },
      {
        to: "/blog/comment-lire-analyse-cbd",
        label: "Lire une analyse CBD",
      },
      {
        to: "/blog/denominations-cbd-cbn-cbg",
        label: "Comprendre CBD, CBN et CBG",
      },
      {
        to: "/blog/conserver-fleurs-resines-cbd",
        label: "Conserver fleurs et résines CBD",
      },
    ],
    blocks: [
      {
        type: "paragraph",
        text: (
          <>
            Une étiquette de produit CBD rassemble plusieurs repères :
            dénomination, numéro de lot, composition annoncée, responsable du
            produit et parfois un lien vers une analyse. Les lire ensemble aide
            à identifier le produit consulté et à retrouver les informations
            qui correspondent réellement au lot.
          </>
        ),
      },
      {
        type: "note",
        text: (
          <>
            Repère Verdanza : la présentation de l'emballage ne prouve pas à
            elle seule la composition ou la conformité. La vérification repose
            sur la cohérence entre l'étiquette, la fiche, le numéro de lot et
            l'analyse disponible.
          </>
        ),
      },
      {
        type: "heading",
        id: "role-numero-lot",
        text: "À quoi sert le numéro de lot ?",
      },
      {
        type: "paragraph",
        text: (
          <>
            Le numéro de lot est un identifiant attribué à un ensemble de
            produits issus d'une même série. Il permet de rattacher un
            emballage à des documents et à un suivi précis. Deux sachets portant
            le même nom commercial peuvent provenir de lots différents : leurs
            photographies, leurs dates ou leurs valeurs mesurées ne doivent donc
            pas être supposées identiques.
          </>
        ),
      },
      {
        type: "table",
        table: {
          caption: "Les principaux repères à croiser sur un produit CBD.",
          headers: ["Information", "Ce qu'elle permet de vérifier", "Point d'attention"],
          rows: [
            [
              "Dénomination",
              "Le type et le nom du produit présenté.",
              "Ne pas la confondre avec une mesure de composition.",
            ],
            [
              "Numéro de lot",
              "Le rattachement à une série et à son analyse.",
              "L'identifiant doit être lisible et cohérent entre les supports.",
            ],
            [
              "Composition annoncée",
              "Les ingrédients ou caractéristiques déclarés.",
              "Vérifier les unités et la portée exacte des valeurs.",
            ],
            [
              "Responsable du produit",
              "L'interlocuteur indiqué pour une demande de vérification.",
              "Chercher des coordonnées suffisamment précises.",
            ],
            [
              "Conditions de conservation",
              "Les précautions prévues pour préserver le produit.",
              "Les appliquer sans les remplacer par une règle générale.",
            ],
          ],
        },
      },
      {
        type: "heading",
        id: "retrouver-identifiant",
        text: "Où chercher l'identifiant de lot ?",
      },
      {
        type: "paragraph",
        text: (
          <>
            Selon le conditionnement, l'identifiant peut être imprimé sur une
            étiquette, apposé près d'une fermeture, inscrit au dos du sachet ou
            associé à un code donnant accès à un document. Les mentions
            « lot », « batch » ou une suite alphanumérique sont fréquentes. Un
            code QR n'est toutefois qu'un moyen d'accès : il faut encore
            vérifier le document ouvert et le lot auquel il se rapporte.
          </>
        ),
      },
      {
        type: "heading",
        id: "relier-analyse",
        text: "Relier l'étiquette à l'analyse correspondante",
      },
      {
        type: "paragraph",
        text: (
          <>
            Une analyse utile doit pouvoir être rapprochée du produit consulté.
            Commencez par comparer l'identifiant de lot, puis la dénomination et
            les dates lorsqu'elles sont indiquées. Le guide sur la{" "}
            <Link to="/blog/comment-lire-analyse-cbd">
              lecture d'une analyse CBD
            </Link>{" "}
            détaille ensuite les unités, les cannabinoïdes recherchés et les
            limites de mesure.
          </>
        ),
      },
      {
        type: "list",
        items: [
          "comparer le numéro de lot de l'emballage et celui du document ;",
          "vérifier que la dénomination correspond au produit consulté ;",
          "identifier la date de l'analyse et le laboratoire mentionné ;",
          "lire les unités avant de rapprocher deux valeurs ;",
          "distinguer une valeur mesurée d'une simple mention commerciale.",
        ],
      },
      {
        type: "heading",
        id: "coherence-denominations-unites",
        text: "Dénominations et unités : contrôler la cohérence",
      },
      {
        type: "paragraph",
        text: (
          <>
            Les sigles CBD, CBN, CBG ou THC désignent des cannabinoïdes
            différents. Une valeur associée à l'un ne décrit pas les autres.
            De même, un pourcentage et une valeur en milligrammes ne se
            comparent pas directement sans connaître la base de calcul. Le
            guide sur les{" "}
            <Link to="/blog/denominations-cbd-cbn-cbg">
              dénominations CBD, CBN et CBG
            </Link>{" "}
            aide à séparer les sigles de leurs valeurs mesurées.
          </>
        ),
      },
      {
        type: "heading",
        id: "informations-divergentes",
        text: "Que faire si les informations ne correspondent pas ?",
      },
      {
        type: "paragraph",
        text: (
          <>
            Si le lot est absent, illisible ou différent de celui de l'analyse,
            il vaut mieux suspendre la comparaison et demander une précision au
            vendeur. Conserver une photo de l'étiquette, du produit et du
            document consulté permet de formuler une demande factuelle. Une
            différence n'explique pas à elle seule son origine : elle signale
            d'abord qu'une vérification est nécessaire.
          </>
        ),
      },
      {
        type: "note",
        text: (
          <>
            Un nom commercial identique ne garantit pas que deux documents
            concernent le même lot. L'identifiant du lot reste le point de
            rapprochement prioritaire.
          </>
        ),
      },
      {
        type: "heading",
        id: "checklist-reception",
        text: "Checklist de traçabilité à la réception",
      },
      {
        type: "list",
        items: [
          "repérer la dénomination exacte et le numéro de lot ;",
          "vérifier que l'emballage est lisible et correspond à la commande ;",
          "retrouver l'analyse associée lorsque celle-ci est fournie ;",
          "croiser le lot, les dates, les unités et les cannabinoïdes indiqués ;",
          "conserver l'emballage et l'identifiant en cas de question ;",
          "contacter le vendeur si un repère manque ou reste incohérent.",
        ],
      },
      {
        type: "paragraph",
        text: (
          <>
            Après cette vérification, les indications propres au produit
            restent prioritaires pour son stockage. Le guide consacré à la{" "}
            <Link to="/blog/conserver-fleurs-resines-cbd">
              conservation des fleurs et résines CBD
            </Link>{" "}
            permet de compléter ces repères sans remplacer les mentions de
            l'emballage.
          </>
        ),
      },
      {
        type: "links",
        title: "Compléter la vérification",
        links: [
          { to: "/blog/comment-lire-analyse-cbd", label: "Lire une analyse CBD" },
          {
            to: "/blog/denominations-cbd-cbn-cbg",
            label: "Comprendre CBD, CBN et CBG",
          },
          {
            to: "/blog/conserver-fleurs-resines-cbd",
            label: "Conserver fleurs et résines CBD",
          },
          { to: "/qualite-conformite", label: "Qualité et conformité" },
        ],
      },
    ],
  },
  {
    slug: "aspect-resine-cbd-texture-couleur",
    title: "Résine CBD : comment lire texture, couleur et présentation ?",
    seoTitle: "Aspect d'une résine CBD : texture et couleur | Verdanza",
    description:
      "Apprendre à décrire une résine CBD par sa texture, sa couleur et son grain, sans confondre apparence, composition mesurée et qualité du lot.",
    excerpt:
      "Souple, friable, crémeuse, claire ou foncée : l'apparence d'une résine donne des repères descriptifs, mais ne remplace ni la fiche du produit ni l'analyse du lot.",
    category: "Guide produits",
    authorName: "Rédaction Verdanza",
    datePublished: "2026-08-10T11:00:00+02:00",
    dateModified: "2026-08-10T11:00:00+02:00",
    readingTime: "7 min",
    status: "published",
    images: {
      square: "/images/blog/aspect-resine-cbd-texture-couleur-editorial-1x1.webp",
      landscape: "/images/blog/aspect-resine-cbd-texture-couleur-editorial-4x3.webp",
      wide: "/images/blog/aspect-resine-cbd-texture-couleur-editorial-16x9.webp",
    },
    relatedSlugs: [
      "fleur-cbd-ou-resine-cbd-differences",
      "conserver-fleurs-resines-cbd",
      "comment-lire-analyse-cbd",
    ],
    links: [
      { to: "/resines-cbd", label: "Voir les résines CBD" },
      { to: "/qualite-conformite", label: "Qualité et conformité" },
      {
        to: "/blog/comment-lire-analyse-cbd",
        label: "Lire une analyse CBD",
      },
      {
        to: "/blog/conserver-fleurs-resines-cbd",
        label: "Conserver fleurs et résines CBD",
      },
    ],
    blocks: [
      {
        type: "paragraph",
        text: (
          <>
            L'aspect d'une <Link to="/resines-cbd">résine CBD</Link> peut être
            décrit avec des mots simples : couleur, grain, souplesse, caractère
            friable ou surface plus homogène. Ces observations aident à comparer
            des présentations. Elles ne suffisent pas à déterminer la composition,
            la conformité ou la qualité globale d'un lot.
          </>
        ),
      },
      {
        type: "note",
        text: (
          <>
            Repère Verdanza : une photo montre la présentation d'un produit à un
            instant donné. Les teneurs annoncées et les informations de
            traçabilité doivent être vérifiées sur la fiche et l'analyse du lot.
          </>
        ),
      },
      {
        type: "heading",
        id: "pourquoi-aspect-varie",
        text: "Pourquoi l'aspect d'une résine CBD varie-t-il ?",
      },
      {
        type: "paragraph",
        text: (
          <>
            La matière végétale utilisée, le tamisage ou la filtration annoncée,
            la pression, la température de travail et la conservation participent
            à la présentation finale. Une même référence peut aussi évoluer
            légèrement d'un lot à l'autre. La température ambiante compte : une
            résine peut paraître plus ferme au frais et plus souple lorsqu'elle se
            réchauffe.
          </>
        ),
      },
      {
        type: "table",
        table: {
          caption: "Repères pour décrire une résine sans conclure trop vite.",
          headers: ["Élément observé", "Ce qu'il décrit", "Ce qu'il ne prouve pas"],
          rows: [
            [
              "Couleur",
              "Une teinte claire, dorée, brune, sombre ou nuancée.",
              "La teneur en CBD ou la conformité du lot.",
            ],
            [
              "Texture",
              "Un aspect friable, souple, dense, malléable ou crémeux.",
              "La méthode de fabrication exacte à elle seule.",
            ],
            [
              "Grain",
              "Une structure fine, poudreuse, granuleuse ou homogène.",
              "La pureté ou la concentration mesurée.",
            ],
            [
              "Surface",
              "Un rendu mat, satiné, lisse ou irrégulier.",
              "Un profil aromatique ou une qualité supérieure.",
            ],
          ],
        },
      },
      {
        type: "heading",
        id: "couleur-nuances",
        text: "Couleur et nuances : tenir compte de la lumière",
      },
      {
        type: "paragraph",
        text: (
          <>
            Une résine peut présenter des tons beige, blond, doré, caramel ou
            brun, parfois avec un cœur différent de la surface. L'éclairage, la
            balance des blancs et l'écran changent fortement le rendu d'une
            photo. Une couleur claire n'établit pas automatiquement une
            filtration plus fine, pas plus qu'une couleur sombre ne signale à
            elle seule un défaut.
          </>
        ),
      },
      {
        type: "heading",
        id: "vocabulaire-texture",
        text: "Friable, souple ou crémeuse : un vocabulaire descriptif",
      },
      {
        type: "paragraph",
        text: (
          <>
            Les mots employés sur une fiche servent d'abord à décrire la façon
            dont la résine se présente. Ils ne constituent ni une échelle de
            qualité universelle ni une mesure de laboratoire. Pour comparer deux
            références, il faut vérifier que les descriptions portent sur des
            produits conservés dans des conditions proches.
          </>
        ),
      },
      {
        type: "list",
        items: [
          "friable : le bloc se divise facilement en fragments ;",
          "souple ou malléable : la forme change sous une légère pression ;",
          "dense ou compacte : la matière présente peu d'espaces visibles ;",
          "poudreuse ou granuleuse : le grain reste perceptible en surface ;",
          "crémeuse : la présentation paraît lisse et très souple.",
        ],
      },
      {
        type: "note",
        text: (
          <>
            Ces termes décrivent un état observé, sensible notamment à la
            température et au stockage. Ils ne permettent pas d'estimer un taux
            de cannabinoïdes.
          </>
        ),
      },
      {
        type: "heading",
        id: "fabrication-et-apparence",
        text: "Ce que l'apparence dit de la fabrication — et ses limites",
      },
      {
        type: "paragraph",
        text: (
          <>
            Des mentions comme tamisage, filtration, pressage ou affinage
            décrivent des étapes annoncées par le fabricant. L'aspect peut être
            cohérent avec ce vocabulaire, mais il ne permet pas de reconstituer
            seul le procédé. Une information de fabrication fiable doit rester
            rattachée à la fiche, au fournisseur et au lot concerné.
          </>
        ),
      },
      {
        type: "heading",
        id: "variation-ou-alteration",
        text: "Variation normale ou signe d'altération ?",
      },
      {
        type: "paragraph",
        text: (
          <>
            Une variation de couleur ou de fermeté peut être naturelle ou liée à
            la température. En revanche, une zone cotonneuse, un dépôt inhabituel,
            une odeur anormale ou une humidité manifestement excessive appellent
            à ne pas utiliser le produit et à contacter le vendeur. Conserver
            l'emballage et le numéro de lot facilite alors la vérification.
          </>
        ),
      },
      {
        type: "heading",
        id: "croiser-informations",
        text: "Croiser l'aspect, la fiche et l'analyse du lot",
      },
      {
        type: "paragraph",
        text: (
          <>
            Une lecture complète combine la photo pour la présentation, la fiche
            pour le vocabulaire de texture et de fabrication, puis l'analyse pour
            les valeurs mesurées. Le guide sur la{" "}
            <Link to="/blog/comment-lire-analyse-cbd">lecture d'une analyse CBD</Link>{" "}
            aide à vérifier le lot, les unités et les limites de mesure. Celui sur
            la{" "}
            <Link to="/blog/conserver-fleurs-resines-cbd">
              conservation des fleurs et résines
            </Link>{" "}
            détaille les précautions de stockage utiles après réception.
          </>
        ),
      },
      {
        type: "heading",
        id: "checklist-visuelle",
        text: "Checklist pour lire une résine sans surinterpréter",
      },
      {
        type: "list",
        items: [
          "décrire la couleur sans lui attribuer automatiquement un niveau de qualité ;",
          "noter la texture à température comparable ;",
          "distinguer le grain visible d'une mesure de pureté ;",
          "vérifier que la photo correspond bien à la référence consultée ;",
          "croiser l'apparence avec la fiche, le lot et l'analyse disponible ;",
          "signaler au vendeur tout dépôt, odeur ou humidité inhabituels.",
        ],
      },
      {
        type: "links",
        title: "Compléter vos repères",
        links: [
          { to: "/blog/comment-lire-analyse-cbd", label: "Lire une analyse CBD" },
          {
            to: "/blog/fleur-cbd-ou-resine-cbd-differences",
            label: "Comparer fleur et résine",
          },
          {
            to: "/blog/conserver-fleurs-resines-cbd",
            label: "Bien conserver fleurs et résines",
          },
          { to: "/qualite-conformite", label: "Qualité et conformité" },
        ],
      },
    ],
  },
  {
    slug: "aspect-fleur-cbd-couleur-structure",
    title: "Fleur CBD : comment lire son aspect sans surinterpréter ?",
    seoTitle: "Aspect d'une fleur CBD : couleur et structure | Verdanza",
    description:
      "Apprendre à observer une fleur CBD : couleur, structure, manucure et densité apparente, sans confondre aspect visuel et preuve de qualité.",
    excerpt:
      "Couleur, forme, feuilles et densité donnent des repères descriptifs. Ce guide aide à les lire sans en tirer de conclusions que seule une analyse de lot peut confirmer.",
    category: "Guide produits",
    authorName: "Rédaction Verdanza",
    datePublished: "2026-08-03T11:00:00+02:00",
    dateModified: "2026-08-03T11:00:00+02:00",
    readingTime: "7 min",
    status: "published",
    images: {
      square: "/images/blog/aspect-fleur-cbd-couleur-structure-editorial-1x1.webp",
      landscape: "/images/blog/aspect-fleur-cbd-couleur-structure-editorial-4x3.webp",
      wide: "/images/blog/aspect-fleur-cbd-couleur-structure-editorial-16x9.webp",
    },
    relatedSlugs: [
      "indoor-greenhouse-hydroponique-differences",
      "comment-lire-analyse-cbd",
      "conserver-fleurs-resines-cbd",
    ],
    links: [
      { to: "/fleurs-cbd", label: "Voir les fleurs CBD" },
      { to: "/qualite-conformite", label: "Qualité et conformité" },
      {
        to: "/blog/comment-lire-analyse-cbd",
        label: "Lire une analyse CBD",
      },
      {
        to: "/blog/conserver-fleurs-resines-cbd",
        label: "Conserver fleurs et résines CBD",
      },
    ],
    blocks: [
      {
        type: "paragraph",
        text: (
          <>
            L'aspect d'une <Link to="/fleurs-cbd">fleur CBD</Link> donne des
            repères utiles pour la décrire : couleur dominante, forme,
            présence de petites feuilles, densité apparente ou régularité de la
            manucure. Ces observations restent visuelles. Elles ne permettent
            pas, à elles seules, de connaître la composition, la conformité ou
            la qualité globale d'un lot.
          </>
        ),
      },
      {
        type: "note",
        text: (
          <>
            Repère Verdanza : une photo et un examen visuel décrivent un produit.
            Pour vérifier des teneurs en cannabinoïdes ou la conformité d'un
            lot, il faut consulter les informations de traçabilité et l'analyse
            correspondante.
          </>
        ),
      },
      {
        type: "heading",
        id: "pourquoi-aspect-varie",
        text: "Pourquoi l'aspect d'une fleur CBD varie-t-il ?",
      },
      {
        type: "paragraph",
        text: (
          <>
            Deux fleurs peuvent présenter des silhouettes très différentes sans
            que l'une soit automatiquement meilleure que l'autre. La variété,
            l'environnement de culture, la position de la fleur sur la plante,
            le séchage, le tri et la conservation participent à l'aspect final.
            Des écarts peuvent également exister entre deux lots d'une même
            référence, car il s'agit d'un produit végétal.
          </>
        ),
      },
      {
        type: "table",
        table: {
          caption: "Repères pour décrire une fleur sans conclure trop vite.",
          headers: ["Élément observé", "Ce qu'il décrit", "Ce qu'il ne prouve pas"],
          rows: [
            [
              "Couleur",
              "La teinte dominante et ses nuances.",
              "Le taux de CBD ou la conformité du lot.",
            ],
            [
              "Structure",
              "Une fleur compacte, allongée, aérée ou irrégulière.",
              "La méthode de culture à elle seule.",
            ],
            [
              "Manucure",
              "La quantité visible de petites feuilles et de tiges.",
              "La composition mesurée du produit.",
            ],
            [
              "Aspect résineux",
              "La présence visible de trichomes en surface.",
              "Une teneur précise en cannabinoïdes ou en terpènes.",
            ],
          ],
        },
      },
      {
        type: "heading",
        id: "couleur-nuances",
        text: "Couleur et nuances : décrire avant d'interpréter",
      },
      {
        type: "paragraph",
        text: (
          <>
            Une fleur peut aller du vert clair au vert profond, avec parfois des
            nuances violettes, orangées, brunes ou dorées. Les pistils peuvent
            aussi créer des contrastes. L'éclairage, la balance des couleurs de
            l'appareil et l'écran modifient fortement le rendu : une photo de
            catalogue ne doit donc pas servir de référence colorimétrique
            absolue.
          </>
        ),
      },
      {
        type: "heading",
        id: "structure-densite",
        text: "Structure et densité apparente",
      },
      {
        type: "paragraph",
        text: (
          <>
            Une structure compacte rassemble les parties de la fleur dans un
            volume serré. Une structure plus aérée laisse davantage d'espace
            entre elles. Cette différence peut accompagner la morphologie de la
            variété ou son environnement de culture. Elle ne permet pas de
            déduire un taux de CBD, une intensité aromatique ou une méthode de
            culture avec certitude.
          </>
        ),
      },
      {
        type: "heading",
        id: "manucure-trichomes",
        text: "Manucure, petites feuilles et trichomes",
      },
      {
        type: "paragraph",
        text: (
          <>
            La manucure désigne le retrait des feuilles et des tiges les plus
            visibles autour de la fleur. Une présentation très nette et une
            présentation plus végétale peuvent toutes deux être décrites sans
            jugement automatique. Les trichomes, qui donnent parfois un aspect
            poudré ou brillant, restent eux aussi un indice visuel : leur
            présence ne remplace pas une mesure de laboratoire.
          </>
        ),
      },
      {
        type: "list",
        items: [
          "observer la proportion de fleur, de petites feuilles et de tige ;",
          "distinguer un détail naturel d'un signe d'altération ;",
          "éviter d'estimer une teneur à partir d'une surface brillante ;",
          "tenir compte du cadrage et du grossissement de la photo ;",
          "comparer des images prises dans des conditions proches.",
        ],
      },
      {
        type: "heading",
        id: "fraicheur-alteration",
        text: "Aspect normal ou signe d'altération ?",
      },
      {
        type: "paragraph",
        text: (
          <>
            Les variations naturelles ne doivent pas être confondues avec une
            altération. Une zone cotonneuse, un dépôt inhabituel, une odeur
            anormale ou une humidité manifestement excessive appellent à ne pas
            utiliser le produit et à contacter le vendeur. À l'inverse, une
            teinte sombre ou une structure irrégulière n'est pas, isolément, une
            preuve de défaut.
          </>
        ),
      },
      {
        type: "note",
        text: (
          <>
            En cas de doute à la réception, conservez l'emballage et les
            informations de lot, prenez des photos sous une lumière neutre et
            contactez Verdanza avant toute autre manipulation.
          </>
        ),
      },
      {
        type: "heading",
        id: "croiser-informations",
        text: "Croiser l'image avec la fiche et l'analyse",
      },
      {
        type: "paragraph",
        text: (
          <>
            La lecture la plus fiable combine plusieurs niveaux d'information :
            la photo pour la présentation, la fiche pour la variété, le profil
            aromatique et la culture annoncée, puis l'analyse pour les données
            mesurées. Le guide sur les{" "}
            <Link to="/blog/indoor-greenhouse-hydroponique-differences">
              méthodes de culture
            </Link>{" "}
            aide à comprendre le vocabulaire, tandis que celui sur la{" "}
            <Link to="/blog/comment-lire-analyse-cbd">lecture d'une analyse CBD</Link>{" "}
            détaille les unités, le lot et les limites de mesure.
          </>
        ),
      },
      {
        type: "heading",
        id: "checklist-visuelle",
        text: "Checklist de lecture visuelle",
      },
      {
        type: "list",
        items: [
          "décrire la couleur sans l'associer automatiquement à la qualité ;",
          "noter si la structure paraît compacte, aérée ou irrégulière ;",
          "observer la manucure sans en déduire la composition ;",
          "vérifier que la photo correspond bien à la référence consultée ;",
          "croiser l'aspect avec la fiche, le lot et l'analyse disponible ;",
          "appliquer de bonnes conditions de conservation après réception.",
        ],
      },
      {
        type: "links",
        title: "Compléter vos repères",
        links: [
          { to: "/blog/comment-lire-analyse-cbd", label: "Lire une analyse CBD" },
          {
            to: "/blog/conserver-fleurs-resines-cbd",
            label: "Bien conserver fleurs et résines",
          },
          { to: "/qualite-conformite", label: "Qualité et conformité" },
        ],
      },
    ],
  },
  {
    slug: "terpenes-profils-aromatiques-cbd",
    title: "Terpènes et profils aromatiques CBD : comment les lire ?",
    seoTitle: "Terpènes CBD et profils aromatiques : guide de lecture | Verdanza",
    description:
      "Comprendre les terpènes et les profils aromatiques d'une fleur ou d'une résine CBD : notes, intensité, équilibre et limites de lecture.",
    excerpt:
      "Un guide simple pour lire les notes aromatiques d'une fiche CBD sans confondre description sensorielle, qualité globale et promesse d'effet.",
    category: "Guide produits",
    authorName: "Rédaction Verdanza",
    datePublished: "2026-07-30T09:00:00+02:00",
    dateModified: "2026-07-30T09:00:00+02:00",
    readingTime: "7 min",
    status: "published",
    images: {
      square: "/images/blog/terpenes-profils-aromatiques-cbd-editorial-1x1.webp",
      landscape: "/images/blog/terpenes-profils-aromatiques-cbd-editorial-4x3.webp",
      wide: "/images/blog/terpenes-profils-aromatiques-cbd-editorial-16x9.webp",
    },
    relatedSlugs: [
      "choisir-fleur-cbd-profil-aromatique",
      "fleur-cbd-ou-resine-cbd-differences",
      "comment-lire-analyse-cbd",
    ],
    links: [
      { to: "/fleurs-cbd", label: "Voir les fleurs CBD" },
      { to: "/resines-cbd", label: "Voir les résines CBD" },
      {
        to: "/blog/choisir-fleur-cbd-profil-aromatique",
        label: "Choisir une fleur par profil aromatique",
      },
      { to: "/blog/comment-lire-analyse-cbd", label: "Lire une analyse CBD" },
      { to: "/qualite-conformite", label: "Qualité et conformité" },
    ],
    blocks: [
      {
        type: "paragraph",
        text: (
          <>
            Sur une fiche CBD, les terpènes et les notes aromatiques servent à
            décrire l'identité sensorielle d'une référence. Ils aident à lire un
            produit avec plus de précision, mais ils ne remplacent ni une analyse
            de lot, ni l'observation de la texture, ni les informations de
            conformité. Ce guide explique comment utiliser ces indications sans
            leur donner un rôle qu'elles n'ont pas.
          </>
        ),
      },
      {
        type: "note",
        text: (
          <>
            Repère Verdanza : un profil aromatique décrit des odeurs, des notes
            et un équilibre général. Il ne doit pas être lu comme une promesse
            d'effet, une garantie de qualité ou une indication médicale.
          </>
        ),
      },
      {
        type: "heading",
        id: "terpenes-definition",
        text: "Que sont les terpènes ?",
      },
      {
        type: "paragraph",
        text: (
          <>
            Les terpènes sont des composés aromatiques présents dans de nombreux
            végétaux. Dans l'univers du chanvre, ils participent aux notes
            perçues autour d'une fleur ou d'une résine : agrumes, pin, épices,
            fruits, notes végétales, terreuses ou gourmandes selon les lots et
            les références.
          </>
        ),
      },
      {
        type: "heading",
        id: "profil-aromatique",
        text: "Qu'est-ce qu'un profil aromatique ?",
      },
      {
        type: "paragraph",
        text: (
          <>
            Un profil aromatique rassemble les impressions principales d'une
            référence. Il peut être court, avec deux ou trois notes dominantes,
            ou plus détaillé lorsqu'une fiche distingue l'attaque, le fond et
            l'équilibre global. Pour comparer deux produits, il faut lire ces
            mots comme une description, pas comme une mesure scientifique.
          </>
        ),
      },
      {
        type: "table",
        table: {
          caption: "Exemples de familles aromatiques souvent utilisées.",
          headers: ["Famille", "Exemples de notes", "Lecture utile"],
          rows: [
            [
              "Fruitée",
              "agrumes, fruits jaunes, fruits mûrs",
              "Souvent utilisée pour décrire une impression vive ou ronde.",
            ],
            [
              "Végétale",
              "herbe fraîche, chlorophylle, chanvre",
              "À lire avec l'aspect et le mode de culture indiqués.",
            ],
            [
              "Boisée",
              "pin, résineux, bois sec",
              "Peut apparaître sur des fleurs comme sur certaines résines.",
            ],
            [
              "Épicée",
              "poivre, notes chaudes, fond plus marqué",
              "Ne signifie pas automatiquement intensité globale plus forte.",
            ],
            [
              "Gourmande",
              "crémeux, biscuité, douceur aromatique",
              "Dépend beaucoup de la référence et du vocabulaire de fiche.",
            ],
          ],
        },
      },
      {
        type: "heading",
        id: "intensite-equilibre",
        text: "Intensité, équilibre et dominante",
      },
      {
        type: "paragraph",
        text: (
          <>
            Trois mots reviennent souvent : intensité, équilibre et dominante.
            L'intensité indique qu'une note est plus ou moins présente.
            L'équilibre décrit la manière dont les notes se répondent. La
            dominante signale l'axe principal de lecture, par exemple fruité,
            végétal ou boisé.
          </>
        ),
      },
      {
        type: "list",
        items: [
          "une dominante ne résume pas tout le produit ;",
          "une note secondaire peut changer la lecture générale ;",
          "une intensité aromatique n'est pas un taux de CBD ;",
          "deux fiches peuvent utiliser des mots proches pour des profils différents ;",
          "le lot, la conservation et la présentation influencent aussi la perception.",
        ],
      },
      {
        type: "heading",
        id: "fleurs-resines",
        text: "Fleurs et résines : même logique de lecture ?",
      },
      {
        type: "paragraph",
        text: (
          <>
            Les <Link to="/fleurs-cbd">fleurs CBD</Link> sont souvent décrites à
            partir de leur variété, de leur aspect, de leur culture et de leurs
            notes dominantes. Les <Link to="/resines-cbd">résines CBD</Link>{" "}
            peuvent mettre davantage l'accent sur la texture, la préparation et
            une impression aromatique plus compacte ou plus ronde. Dans les deux
            cas, la fiche reste la référence principale.
          </>
        ),
      },
      {
        type: "heading",
        id: "limites",
        text: "Ce que les terpènes ne disent pas",
      },
      {
        type: "paragraph",
        text: (
          <>
            Un profil terpénique ou aromatique ne suffit pas à conclure sur la
            qualité globale d'un produit. Il ne remplace pas la{" "}
            <Link to="/blog/comment-lire-analyse-cbd">lecture d'une analyse CBD</Link>,
            les informations de conformité, l'origine, le mode de culture ou la
            présentation réelle du lot.
          </>
        ),
      },
      {
        type: "heading",
        id: "lire-fiche",
        text: "Comment lire une fiche Verdanza",
      },
      {
        type: "list",
        items: [
          "repérer la catégorie : fleur, résine ou autre format ;",
          "lire les notes aromatiques comme une description sensorielle ;",
          "distinguer les arômes des taux mesurés ;",
          "vérifier les informations de lot quand elles sont disponibles ;",
          "comparer les références avec le même niveau de prudence.",
        ],
      },
      {
        type: "links",
        title: "Compléter la lecture",
        links: [
          {
            to: "/blog/choisir-fleur-cbd-profil-aromatique",
            label: "Choisir une fleur par profil aromatique",
          },
          {
            to: "/blog/fleur-cbd-ou-resine-cbd-differences",
            label: "Comparer fleur et résine",
          },
          { to: "/qualite-conformite", label: "Qualité et conformité" },
        ],
      },
    ],
  },
  {
    slug: "cbd-conduite-france",
    title: "CBD et conduite en France : ce qu'il faut savoir",
    seoTitle: "CBD et conduite en France : loi, THC et précautions - Verdanza",
    description:
      "Le CBD est-il compatible avec la conduite en France ? Comprendre la réglementation, le risque lié au THC et les précautions avant de prendre le volant.",
    excerpt:
      "Un produit CBD peut être légal à la vente, mais la conduite reste risquée si du THC est détecté lors d'un contrôle. Voici les repères à connaître avant de prendre le volant.",
    category: "Guide CBD",
    authorName: "Rédaction Verdanza",
    datePublished: "2026-07-23T16:27:36+02:00",
    dateModified: "2026-10-01T18:41:04+02:00",
    readingTime: "7 min",
    status: "published",
    images: {
      square: "/images/blog/cbd-conduite-france-editorial-1x1.webp",
      landscape: "/images/blog/cbd-conduite-france-editorial-4x3.webp",
      wide: "/images/blog/cbd-conduite-france-editorial-16x9.webp",
    },
    relatedSlugs: [
      "denominations-cbd-cbn-cbg",
      "comment-lire-analyse-cbd",
      "conserver-fleurs-resines-cbd",
    ],
    links: [
      { to: "/qualite-conformite", label: "Qualité et conformité" },
      { to: "/blog/denominations-cbd-cbn-cbg", label: "Comprendre CBD, CBN et CBG" },
      { to: "/blog/comment-lire-analyse-cbd", label: "Lire une analyse CBD" },
      { to: "/contact", label: "Contacter Verdanza" },
    ],
    blocks: [
      {
        type: "paragraph",
        text: (
          <>
            La question revient souvent : le CBD est-il compatible avec la
            conduite ? La réponse doit rester prudente. En France, un produit CBD
            peut être légal à la vente sous certaines conditions, mais cela ne
            signifie pas que conduire après consommation soit sans risque. Le
            droit routier s'intéresse notamment à la détection de substances
            classées comme stupéfiants, dont le THC.
          </>
        ),
      },
      {
        type: "note",
        text: (
          <>
            Repère simple : CBD légal ne veut pas dire conduite sans risque. Si
            du THC est détecté lors d'un contrôle, la situation peut devenir
            juridiquement sensible, même lorsque le produit consommé était
            présenté comme un produit CBD conforme.
          </>
        ),
      },
      {
        type: "heading",
        id: "cbd-legal-france",
        text: "Le CBD est-il légal en France ?",
      },
      {
        type: "paragraph",
        text: (
          <>
            Les produits issus du chanvre peuvent être commercialisés sous
            conditions. L'arrêté du 30 décembre 2021 fixe notamment un seuil
            maximal de 0,30 % de delta-9-THC pour les extraits de chanvre et les
            produits qui les intègrent. Ce seuil concerne la conformité du
            produit. Il ne doit pas être confondu avec une autorisation de
            conduire après consommation.
          </>
        ),
      },
      {
        type: "heading",
        id: "pourquoi-conduite-probleme",
        text: "Pourquoi la conduite sous CBD peut poser problème ?",
      },
      {
        type: "paragraph",
        text: (
          <>
            Certains produits CBD peuvent contenir des traces de THC. Même en
            présence d'un produit conforme à la réglementation commerciale, un
            contrôle routier peut rechercher la présence de THC. Il ne faut donc
            pas confondre deux sujets : la légalité d'un produit à la vente et la
            sécurité juridique du conducteur au moment d'un contrôle.
          </>
        ),
      },
      {
        type: "list",
        items: [
          "un produit CBD conforme peut contenir des traces de THC ;",
          "un test routier ne sert pas à valider une fiche produit ;",
          "le conducteur reste exposé si l'usage de stupéfiants est établi par analyse ;",
          "aucun délai universel ne permet de garantir l'absence de risque.",
        ],
      },
      {
        type: "heading",
        id: "code-route",
        text: "Que dit le Code de la route ?",
      },
      {
        type: "paragraph",
        text: (
          <>
            L'article L235-1 du Code de la route vise la conduite lorsqu'il
            résulte d'une analyse sanguine ou salivaire que la personne a fait
            usage de substances ou plantes classées comme stupéfiants. Le texte
            prévoit des sanctions importantes, notamment jusqu'à trois ans
            d'emprisonnement et 9 000 euros d'amende. Le refus de se soumettre
            aux vérifications prévues par l'article L235-2 est sanctionné
            distinctement : jusqu'à deux ans d'emprisonnement et 4 500 euros
            d'amende.
          </>
        ),
      },
      {
        type: "table",
        table: {
          caption: "Repères à connaître en cas de contrôle routier.",
          headers: ["Sujet", "Point de vigilance"],
          rows: [
            [
              "Dépistage",
              "Les contrôles peuvent commencer par des épreuves de dépistage.",
            ],
            [
              "Confirmation",
              "L'usage peut être établi par analyse salivaire ou sanguine selon le cadre prévu.",
            ],
            [
              "Sanctions",
              "Les sanctions peuvent inclure amende, retrait de points, suspension ou autres peines selon la situation.",
            ],
            [
              "Refus",
              "Le refus de vérification peut être sanctionné distinctement.",
            ],
          ],
        },
      },
      {
        type: "heading",
        id: "justice-cbd-thc",
        text: "CBD légal et THC détecté : ce qu'a rappelé la justice",
      },
      {
        type: "paragraph",
        text: (
          <>
            Dans une décision du 21 juin 2023, la Cour de cassation a rappelé
            que l'autorisation de commercialisation de certains produits à base de
            CBD contenant une teneur admise en THC est sans incidence sur
            l'incrimination de conduite après usage de stupéfiants lorsque
            l'infraction est constituée par la présence de THC. Autrement dit, le
            seuil réglementaire applicable aux produits CBD n'est pas un seuil
            d'incrimination routière, et le fait d'avoir consommé un produit
            présenté comme CBD légal ne suffit pas nécessairement à écarter le
            risque juridique.
          </>
        ),
      },
      {
        type: "heading",
        id: "risques-controle",
        text: "Quels risques en cas de contrôle ?",
      },
      {
        type: "paragraph",
        text: (
          <>
            En cas de contrôle positif ou de procédure, les conséquences peuvent
            être sérieuses : retrait de points, immobilisation possible du
            véhicule, suspension du permis, amende ou autres suites selon le
            dossier. Chaque situation dépend des faits, des analyses et de la
            procédure. En cas de poursuites, il faut demander conseil à un
            professionnel du droit.
          </>
        ),
      },
      {
        type: "heading",
        id: "conseils-prudence",
        text: "Nos conseils de prudence",
      },
      {
        type: "list",
        items: [
          "ne pas conduire après avoir consommé un produit CBD ;",
          "éviter toute consommation avant un trajet prévu ;",
          "ne pas mélanger CBD, alcool ou médicaments ;",
          "lire les informations produit et les données de conformité disponibles ;",
          "ne pas prendre le volant en cas de somnolence, gêne, baisse de vigilance ou doute ;",
          "reporter le trajet si la situation n'est pas claire.",
        ],
      },
      {
        type: "heading",
        id: "a-retenir",
        text: "À retenir",
      },
      {
        type: "list",
        items: [
          "CBD légal ne veut pas dire conduite sans risque ;",
          "le THC, même en traces, peut poser problème lors d'un contrôle ;",
          "la prudence consiste à ne pas conduire après consommation ;",
          "il ne faut pas se fier à un délai garanti avant de reprendre le volant ;",
          "en cas de doute, il vaut mieux reporter le trajet.",
        ],
      },
      {
        type: "paragraph",
        text: (
          <>
            Chez Verdanza, nous privilégions une information claire : les produits
            CBD sont destinés à des adultes, dans un cadre responsable. Pour la
            conduite, la règle de prudence est simple : ne prenez pas le volant
            après consommation.
          </>
        ),
      },
      {
        type: "heading",
        id: "sources-officielles",
        text: "Sources officielles",
      },
      {
        type: "paragraph",
        text: "Sources consultées le 1er octobre 2026.",
      },
      {
        type: "list",
        items: [
          <a
            href="https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000044793213"
            target="_blank"
            rel="noopener noreferrer"
          >
            Légifrance - Arrêté du 30 décembre 2021 relatif au chanvre
          </a>,
          <a
            href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000039099666"
            target="_blank"
            rel="noopener noreferrer"
          >
            Légifrance - Code de la route, article L235-1
          </a>,
          <a
            href="https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006074228/LEGISCTA000006159522/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Légifrance - Code de la route, articles L235-1 à L235-5
          </a>,
          <a
            href="https://www.courdecassation.fr/decision/6492974417c95e05dbf9ded3"
            target="_blank"
            rel="noopener noreferrer"
          >
            Cour de cassation - Chambre criminelle, 21 juin 2023
          </a>,
          <a
            href="https://www.service-public.fr/particuliers/vosdroits/F2886"
            target="_blank"
            rel="noopener noreferrer"
          >
            Service Public - Drogue au volant : sanctions
          </a>,
          <a
            href="https://ansm.sante.fr/actualites/melanger-cbd-et-medicaments-ce-nest-jamais-anodin"
            target="_blank"
            rel="noopener noreferrer"
          >
            ANSM - CBD et médicaments : précautions d'usage
          </a>,
        ],
      },
    ],
  },
  {
    slug: "denominations-cbd-cbn-cbg",
    title: "CBD, CBN, CBG : comprendre les dénominations",
    seoTitle: "CBD, CBN, CBG : comprendre les dénominations | Verdanza",
    description:
      "Guide simple pour distinguer CBD, CBG, CBN, THC, formes acides, profil cannabinoïde et cadre alimentaire Novel Food.",
    excerpt:
      "CBD, CBN, CBG, THC, CBDA ou THCA : ces sigles ne disent pas tous la même chose. Voici comment les lire sans confondre nom, taux et promesse d'effet.",
    category: "Guide CBD",
    authorName: "Rédaction Verdanza",
    datePublished: "2026-07-21T09:00:00+02:00",
    dateModified: "2026-10-01T18:41:04+02:00",
    readingTime: "6 min",
    status: "published",
    images: {
      square: "/images/blog/denominations-cbd-cbn-cbg-editorial-1x1.webp",
      landscape: "/images/blog/denominations-cbd-cbn-cbg-editorial-4x3.webp",
      wide: "/images/blog/denominations-cbd-cbn-cbg-editorial-16x9.webp",
    },
    relatedSlugs: [
      "comment-lire-analyse-cbd",
      "fleur-cbd-ou-resine-cbd-differences",
      "indoor-greenhouse-hydroponique-differences",
    ],
    links: [
      { to: "/qualite-conformite", label: "Démarche qualité Verdanza" },
      { to: "/blog/comment-lire-analyse-cbd", label: "Lire une analyse CBD" },
      { to: "/fleurs-cbd", label: "Voir les fleurs CBD" },
      { to: "/resines-cbd", label: "Voir les résines CBD" },
    ],
    blocks: [
      {
        type: "paragraph",
        text: (
          <>
            Les produits CBD utilisent souvent des sigles courts : CBD, CBG,
            CBN, THC, CBDA ou THCA. Ils peuvent impressionner au premier regard,
            alors qu'ils servent surtout à identifier des familles de molécules,
            des valeurs mesurées ou des repères présents sur une fiche produit.
            L'objectif est de comprendre ce que ces dénominations indiquent, sans
            leur faire dire plus que ce qu'elles montrent réellement.
          </>
        ),
      },
      {
        type: "heading",
        id: "pourquoi-autant-sigles",
        text: "Pourquoi autant de sigles ?",
      },
      {
        type: "paragraph",
        text: (
          <>
            Le chanvre contient naturellement plusieurs cannabinoïdes. Chaque
            sigle désigne une molécule ou une forme associée. Dans une boutique,
            ces noms aident à lire une fiche produit, à comparer des références
            et à comprendre les analyses quand elles sont disponibles. Ils ne
            doivent pas être lus comme une promesse d'effet.
          </>
        ),
      },
      {
        type: "table",
        table: {
          caption: "Repères simples pour lire les principales dénominations.",
          headers: ["Sigle", "Nom courant", "Comment le lire"],
          rows: [
            [
              "CBD",
              "Cannabidiol",
              "Le repère le plus courant sur les produits CBD. Il peut être affiché en pourcentage, en mg/g ou simplement comme caractéristique principale.",
            ],
            [
              "CBG",
              "Cannabigérol",
              "Un autre cannabinoïde. Il est parfois mis en avant dans certaines fleurs ou résines lorsque le fournisseur communique une valeur.",
            ],
            [
              "CBN",
              "Cannabinol",
              "Un cannabinoïde que l'on peut retrouver dans certains profils. Sa présence ne suffit pas à conclure sur l'usage ou le ressenti d'un produit.",
            ],
            [
              "THC",
              "Tétrahydrocannabinol",
              "Un cannabinoïde classé comme stupéfiant. La matrice, la valeur mesurée et la règle applicable doivent être identifiées sans transposer un seuil d'un usage à un autre.",
            ],
            [
              "CBDA / THCA",
              "Formes acides",
              "Des formes que l'on peut voir sur certaines analyses. Elles se lisent comme des données techniques du lot.",
            ],
            [
              "Terpènes",
              "Composés aromatiques",
              "Ils ne sont pas des cannabinoïdes. Ils servent surtout à décrire le profil aromatique : fruité, boisé, épicé, floral ou résineux.",
            ],
          ],
        },
      },
      {
        type: "note",
        text: (
          <>
            Un sigle n'est pas une promesse. Il indique une information de
            composition ou de lecture produit. Pour choisir, il faut aussi
            regarder l'origine, la culture, l'état du lot et les informations de
            conformité disponibles.
          </>
        ),
      },
      {
        type: "heading",
        id: "nom-taux-profil",
        text: "Nom, taux et profil : trois choses différentes",
      },
      {
        type: "paragraph",
        text: (
          <>
            Le nom d'un cannabinoïde indique la famille de molécule concernée. Le
            taux indique une mesure, lorsqu'elle est communiquée. Le profil, lui,
            décrit l'ensemble du produit : aspect, texture, arômes, culture,
            origine et présentation. Deux produits peuvent donc afficher le même
            sigle sans avoir le même profil aromatique ni la même lecture en
            boutique.
          </>
        ),
      },
      {
        type: "heading",
        id: "profil-cannabinoide-cadre-alimentaire",
        text: "Profil cannabinoïde et cadre alimentaire : deux lectures séparées",
      },
      {
        type: "paragraph",
        text: (
          <>
            Un profil cannabinoïde décrit les molécules recherchées et les valeurs
            mesurées dans un échantillon. Il ne constitue pas une autorisation pour
            présenter le produit comme une denrée alimentaire ou un complément
            alimentaire. Pour ces usages, le statut doit être vérifié au regard du
            règlement européen sur les nouveaux aliments.
          </>
        ),
      },
      {
        type: "note",
        text: (
          <>
            Le règlement Novel Food ne classe pas un produit selon le seul sigle
            CBD, CBN ou CBG affiché sur une fiche. La substance, le procédé, la
            destination alimentaire et l'existence d'une autorisation doivent être
            examinés ensemble. Une dénomination commerciale ne suffit pas.
          </>
        ),
      },
      {
        type: "heading",
        id: "fiche-produit",
        text: "Ce qu'il faut regarder sur une fiche produit",
      },
      {
        type: "list",
        items: [
          "la catégorie : fleur CBD, résine CBD ou autre format ;",
          "le ou les cannabinoïdes annoncés par le fournisseur ;",
          "la valeur de THC, son unité, la matrice analysée et la règle applicable ;",
          "l'origine et le mode de culture lorsqu'ils sont renseignés ;",
          "les arômes décrits, qui aident souvent davantage au choix que les seuls sigles.",
        ],
      },
      {
        type: "heading",
        id: "rester-prudent",
        text: "Pourquoi les sigles ne décrivent-ils pas un effet ?",
      },
      {
        type: "paragraph",
        text: (
          <>
            Les dénominations comme CBD, CBN ou CBG ne suffisent pas à prédire un
            ressenti ou un résultat. L'ANSM rappelle par ailleurs que le CBD est
            susceptible d'interagir avec des médicaments. Cette information de
            sécurité ne constitue pas une promesse d'effet : en cas de prise de
            médicaments ou de doute, il convient de solliciter un professionnel
            de santé.
          </>
        ),
      },
      {
        type: "heading",
        id: "choisir-simplement",
        text: "Choisir plus simplement",
      },
      {
        type: "paragraph",
        text: (
          <>
            Pour un achat en boutique, la meilleure lecture reste souvent la plus
            simple : commencer par la catégorie, lire le profil aromatique, puis
            consulter les informations techniques et de conformité disponibles.
            Les sigles apportent un repère utile, mais ils ne remplacent pas une
            fiche produit claire ni l'examen du statut réglementaire correspondant.
          </>
        ),
      },
      {
        type: "heading",
        id: "sources-officielles",
        text: "Sources officielles",
      },
      {
        type: "paragraph",
        text: "Sources consultées le 1er octobre 2026.",
      },
      {
        type: "list",
        items: [
          <a
            href="https://ansm.sante.fr/actualites/melanger-cbd-et-medicaments-ce-nest-jamais-anodin"
            target="_blank"
            rel="noopener noreferrer"
          >
            ANSM - CBD et médicaments : risques d'interactions
          </a>,
          <a
            href="https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32015R2283"
            target="_blank"
            rel="noopener noreferrer"
          >
            EUR-Lex - Règlement (UE) 2015/2283 relatif aux nouveaux aliments
          </a>,
          <a
            href="https://agriculture.gouv.fr/node/110883"
            target="_blank"
            rel="noopener noreferrer"
          >
            Ministère de l'Agriculture - Denrées alimentaires contenant du CBD
          </a>,
          <a
            href="https://food.ec.europa.eu/food-safety/novel-food/novel-food-status-catalogue_en?prefLang=fr"
            target="_blank"
            rel="noopener noreferrer"
          >
            Commission européenne - Catalogue du statut des nouveaux aliments
          </a>,
        ],
      },
      {
        type: "links",
        title: "Poursuivre la lecture",
        links: [
          { to: "/blog/comment-lire-analyse-cbd", label: "Comment lire une analyse CBD" },
          {
            to: "/blog/fleur-cbd-ou-resine-cbd-differences",
            label: "Fleur CBD ou résine CBD",
          },
          { to: "/qualite-conformite", label: "Qualité et conformité" },
        ],
      },
    ],
  },
  {
    slug: "conserver-fleurs-resines-cbd",
    title: "Comment conserver fleurs et résines CBD ?",
    seoTitle: "Conserver fleurs et résines CBD : guide pratique | Verdanza",
    description:
      "Guide pratique pour conserver fleurs et résines CBD : lumière, air, humidité, contenant, manipulation et signes d’altération à surveiller.",
    excerpt:
      "Lumière, air, humidité et manipulations influencent l’état d’une fleur ou d’une résine CBD. Voici les repères utiles pour organiser leur conservation.",
    category: "Guide qualité",
    authorName: "Rédaction Verdanza",
    datePublished: "2026-07-20T22:00:00+02:00",
    dateModified: "2026-07-20T22:00:00+02:00",
    readingTime: "7 min",
    status: "published",
    images: {
      square: "/images/blog/conserver-fleurs-resines-cbd-editorial-1x1.webp",
      landscape: "/images/blog/conserver-fleurs-resines-cbd-editorial-4x3.webp",
      wide: "/images/blog/conserver-fleurs-resines-cbd-editorial-16x9.webp",
    },
    relatedSlugs: [
      "comment-lire-analyse-cbd",
      "fleur-cbd-ou-resine-cbd-differences",
      "choisir-fleur-cbd-profil-aromatique",
    ],
    links: [
      { to: "/qualite-conformite", label: "Découvrir la démarche qualité" },
      { to: "/fleurs-cbd", label: "Consulter les fleurs CBD" },
      { to: "/resines-cbd", label: "Consulter les résines CBD" },
      { to: "/blog/comment-lire-analyse-cbd", label: "Lire une analyse" },
      { to: "/livraison-postale", label: "Informations de livraison" },
    ],
    blocks: [
      {
        type: "paragraph",
        text: (
          <>
            Conserver une fleur ou une résine CBD consiste surtout à limiter les
            variations inutiles autour du produit. La lumière directe, l’air,
            l’humidité et les manipulations répétées peuvent faire évoluer son
            aspect, sa texture ou son profil aromatique. Une routine simple aide
            à garder des repères stables, sans transformer la conservation en
            protocole compliqué.
          </>
        ),
      },
      {
        type: "heading",
        id: "pourquoi-conservation-compte",
        text: "Pourquoi la conservation compte-t-elle ?",
      },
      {
        type: "paragraph",
        text: (
          <>
            Une fiche décrit un produit et un lot à un moment donné. Après
            réception, les conditions de rangement peuvent modifier ce que vous
            observez : une matière peut sécher, devenir plus souple ou perdre en
            netteté aromatique. L’objectif n’est pas de figer le produit, mais
            d’éviter les expositions répétées qui accélèrent ces changements.
          </>
        ),
      },
      {
        type: "heading",
        id: "quatre-facteurs",
        text: "Les quatre facteurs à surveiller",
      },
      {
        type: "table",
        table: {
          caption: "Repères simples pour organiser le rangement d’un produit CBD.",
          headers: ["Facteur", "Ce qui peut se passer", "Repère pratique"],
          rows: [
            [
              "Lumière",
              "Une exposition directe et prolongée peut faire évoluer l’aspect du produit.",
              "Choisir un rangement fermé, à l’écart du soleil direct.",
            ],
            [
              "Air",
              "Des ouvertures fréquentes renouvellent l’air autour du produit.",
              "Refermer le contenant après chaque vérification.",
            ],
            [
              "Humidité",
              "Un environnement trop humide ou très variable peut altérer la matière.",
              "Conserver dans un endroit sec et surveiller tout changement inhabituel.",
            ],
            [
              "Chaleur",
              "Une source chaude ou des écarts répétés peuvent modifier la texture.",
              "Éloigner le contenant des radiateurs, fenêtres et surfaces chauffées.",
            ],
          ],
        },
      },
      {
        type: "heading",
        id: "choisir-contenant",
        text: "Choisir et utiliser le contenant",
      },
      {
        type: "paragraph",
        text: (
          <>
            Le contenant doit d’abord rester propre, sec et correctement fermé.
            L’emballage reçu peut convenir lorsqu’il est refermable et intact.
            Si vous utilisez un autre contenant, choisissez un format adapté au
            volume afin de limiter les manipulations et gardez une étiquette qui
            permet d’identifier la référence et le lot.
          </>
        ),
      },
      {
        type: "list",
        items: [
          "vérifier que le contenant est propre et parfaitement sec ;",
          "conserver le nom de la référence et le numéro de lot lorsqu’il est disponible ;",
          "éviter de mélanger plusieurs produits ou plusieurs lots ;",
          "refermer sans laisser de matière sur la zone de fermeture ;",
          "ranger le contenant hors de portée des enfants et des animaux.",
        ],
      },
      {
        type: "heading",
        id: "fleurs-resines-differences",
        text: "Fleurs et résines : mêmes principes, points d’attention différents",
      },
      {
        type: "table",
        table: {
          caption: "Différences de surveillance entre fleurs et résines CBD.",
          headers: ["Format", "À observer", "À éviter"],
          rows: [
            [
              "Fleurs CBD",
              "Structure, souplesse, odeur habituelle et éventuelles traces anormales.",
              "Écrasements répétés et ouvertures inutiles du contenant.",
            ],
            [
              "Résines CBD",
              "Texture, homogénéité, surface et évolution inhabituelle de l’odeur.",
              "Contact prolongé avec une source de chaleur ou manipulation excessive.",
            ],
          ],
        },
      },
      {
        type: "paragraph",
        text: (
          <>
            Une fleur et une résine ne vieillissent pas visuellement de la même
            manière. Il est donc plus utile de comparer chaque produit à son état
            initial que d’appliquer un seul critère à toute la catégorie. Le guide
            <Link to="/blog/fleur-cbd-ou-resine-cbd-differences"> fleur ou résine CBD</Link>{" "}
            détaille les différences de présentation et de texture.
          </>
        ),
      },
      {
        type: "heading",
        id: "routine-simple",
        text: "Une routine de conservation simple",
      },
      {
        type: "list",
        items: [
          "identifier le produit et son lot à la réception ;",
          "choisir un emplacement sec, stable et protégé de la lumière directe ;",
          "limiter les ouvertures à ce qui est nécessaire ;",
          "utiliser des mains propres et sèches lors de la manipulation ;",
          "refermer puis remettre le contenant au même endroit ;",
          "contrôler l’aspect et l’odeur en cas de changement notable.",
        ],
      },
      {
        type: "heading",
        id: "signes-alteration",
        text: "Quels signes d’altération surveiller ?",
      },
      {
        type: "paragraph",
        text: (
          <>
            Un changement léger de texture n’a pas la même portée qu’une trace
            anormale ou une odeur franchement différente. Avant toute conclusion,
            observez le produit à la lumière naturelle, sans le mélanger à un autre
            lot. En cas de doute, isolez le contenant et contactez le vendeur avec
            le nom de la référence, le lot et des photos lisibles.
          </>
        ),
      },
      {
        type: "list",
        items: [
          "présence de taches, filaments ou dépôts inhabituels ;",
          "odeur nettement différente de celle observée à la réception ;",
          "humidité visible à l’intérieur du contenant ;",
          "emballage endommagé ou fermeture qui ne joue plus son rôle ;",
          "mélange accidentel entre références ou lots.",
        ],
      },
      {
        type: "note",
        text: (
          <>
            Une photo, une description commerciale ou un taux ne permettent pas
            à eux seuls d’évaluer l’état réel d’un produit. Le lot, son emballage
            et les conditions observées restent des éléments essentiels.
          </>
        ),
      },
      {
        type: "heading",
        id: "reception-et-livraison",
        text: "À la réception d’une livraison",
      },
      {
        type: "paragraph",
        text: (
          <>
            À l’ouverture du colis, vérifiez que l’emballage est intact et que la
            référence reçue correspond à la commande. Notez le lot lorsqu’il est
            indiqué, puis rangez le produit sans le laisser durablement dans un
            véhicule, sur un rebord de fenêtre ou près d’une source de chaleur.
            Les modalités générales sont détaillées sur la page{" "}
            <Link to="/livraison-postale">livraison postale</Link>.
          </>
        ),
      },
      {
        type: "heading",
        id: "points-a-retenir",
        text: "Points à retenir",
      },
      {
        type: "list",
        items: [
          "protéger le produit de la lumière directe, de la chaleur et de l’humidité ;",
          "utiliser un contenant propre, sec, fermé et correctement identifié ;",
          "ne pas mélanger les références ou les lots ;",
          "comparer l’évolution du produit à son état initial ;",
          "isoler le contenant et contacter le vendeur en cas d’anomalie visible.",
        ],
      },
      {
        type: "links",
        title: "Compléter vos repères qualité",
        links: [
          { to: "/qualite-conformite", label: "Démarche qualité Verdanza" },
          { to: "/blog/comment-lire-analyse-cbd", label: "Lire une analyse CBD" },
          { to: "/fleurs-cbd", label: "Voir les fleurs CBD" },
          { to: "/resines-cbd", label: "Voir les résines CBD" },
        ],
      },
    ],
  },
  {
    slug: "comment-lire-analyse-cbd",
    title: "Comment lire une analyse de CBD ?",
    seoTitle: "Comment lire une analyse de CBD ? Guide pratique | Verdanza",
    description:
      "Apprenez à lire une analyse de CBD : cannabinoïdes, THC, unités, numéro de lot, date, laboratoire et limites du document.",
    excerpt:
      "Un guide simple pour comprendre un certificat d’analyse, repérer les informations mesurées et distinguer les données techniques du texte commercial.",
    category: "Guide qualité",
    authorName: "Rédaction Verdanza",
    datePublished: "2026-07-14T09:00:00+02:00",
    dateModified: "2026-07-14T09:00:00+02:00",
    readingTime: "8 min",
    status: "published",
    images: {
      square: "/images/blog/comment-lire-analyse-cbd-editorial-1x1.webp",
      landscape: "/images/blog/comment-lire-analyse-cbd-editorial-4x3.webp",
      wide: "/images/blog/comment-lire-analyse-cbd-editorial-16x9.webp",
    },
    relatedSlugs: [
      "fleur-cbd-ou-resine-cbd-differences",
      "indoor-greenhouse-hydroponique-differences",
    ],
    links: [
      { to: "/qualite-conformite", label: "Découvrir la démarche qualité" },
      { to: "/fleurs-cbd", label: "Consulter les fleurs CBD" },
      { to: "/resines-cbd", label: "Consulter les résines CBD" },
      { to: "/blog/fleur-cbd-ou-resine-cbd-differences", label: "Fleur ou résine" },
      {
        to: "/blog/indoor-greenhouse-hydroponique-differences",
        label: "Indoor, greenhouse ou hydroponique",
      },
    ],
    blocks: [
      {
        type: "paragraph",
        text: (
          <>
            Une analyse de CBD, ou certificat d’analyse, sert à lire un lot à un
            instant donné. Le document ne raconte pas toute l’histoire d’un
            produit : il indique surtout ce qui a été mesuré, quand cela a été
            mesuré, et dans quel cadre. Pour le lire correctement, commencez par
            identifier le document avant de regarder les chiffres.
          </>
        ),
      },
      {
        type: "heading",
        id: "identifier-document",
        text: "Identifier le document",
      },
      {
        type: "paragraph",
        text: (
          <>
            Avant de regarder les valeurs, vérifiez que le document décrit bien
            le produit concerné. Les repères utiles sont généralement le nom de
            la référence, le numéro de lot, la date du document, le laboratoire
            mentionné et, quand il existe, le type d’échantillon.
          </>
        ),
      },
      {
        type: "list",
        items: [
          "nom du produit ou de l’échantillon ;",
          "numéro de lot ;",
          "date d’émission ou d’analyse ;",
          "laboratoire indiqué sur le document ;",
          "nature de l’échantillon lorsqu’elle est précisée.",
        ],
      },
      {
        type: "heading",
        id: "cannabinoides",
        text: "Lire les cannabinoïdes",
      },
      {
        type: "paragraph",
        text: (
          <>
            Les lignes consacrées aux cannabinoïdes indiquent les composés
            mesurés dans l’échantillon. Selon la présentation du document, vous
            pouvez voir des formes actives, des formes acides ou une valeur
            totale. L’important est de lire l’intitulé exact plutôt que de
            supposer que toutes les lignes décrivent la même chose.
          </>
        ),
      },
      {
        type: "table",
        table: {
          caption: "Repères de lecture fréquents dans une analyse.",
          headers: ["Mention", "Lecture simple", "Point d’attention"],
          rows: [
            [
              "CBD",
              "Valeur mesurée ou annoncée pour le cannabidiol.",
              "Lire l’unité et l’intitulé complet du document.",
            ],
            [
              "CBDA",
              "Forme acide du CBD lorsqu’elle est affichée.",
              "Ne pas la confondre avec la valeur totale.",
            ],
            [
              "THC",
              "Valeur mesurée pour le tétrahydrocannabinol.",
              "L’intitulé exact peut varier selon le laboratoire.",
            ],
            [
              "Total",
              "Addition ou estimation globale présentée par le document.",
              "Vérifier ce que le total inclut réellement.",
            ],
          ],
        },
      },
      {
        type: "heading",
        id: "thc",
        text: "Repérer le THC",
      },
      {
        type: "paragraph",
        text: (
          <>
            Le THC mérite une lecture attentive, parce que le document peut
            afficher plusieurs variantes d’écriture. Il peut s’agir d’un THC
            mesuré, d’un THC total ou d’une autre formulation liée au mode de
            calcul. Le bon réflexe consiste à lire l’unité, le libellé et le
            contexte du résultat avant toute conclusion.
          </>
        ),
      },
      {
        type: "heading",
        id: "unites",
        text: "Comprendre les unités",
      },
      {
        type: "paragraph",
        text: (
          <>
            Les analyses n’utilisent pas toutes la même unité. Une valeur peut
            apparaître en pourcentage, en milligrammes par gramme ou dans une
            unité plus technique selon la méthode utilisée. Il faut donc garder
            la ligne complète sous les yeux et éviter de comparer deux documents
            si les unités ne sont pas identiques.
          </>
        ),
      },
      {
        type: "table",
        table: {
          caption: "Unités et mentions courantes.",
          headers: ["Mention", "Ce que cela indique", "Lecture utile"],
          rows: [
            [
              "%",
              "Proportion du composé dans l’échantillon.",
              "Comparer uniquement des valeurs exprimées dans la même unité.",
            ],
            [
              "mg/g",
              "Quantité mesurée par gramme d’échantillon.",
              "Lire la valeur avec la méthode et le contexte du document.",
            ],
            [
              "ppm",
              "Part par million, selon le format du rapport.",
              "Éviter de comparer directement avec un pourcentage sans conversion.",
            ],
            [
              "N.D.",
              "Non détecté dans la condition de mesure affichée.",
              "Ne signifie pas absence absolue.",
            ],
            [
              "LOD / LOQ",
              "Limites de détection ou de quantification.",
              "Aident à comprendre jusqu’où la mesure reste lisible.",
            ],
          ],
        },
      },
      {
        type: "heading",
        id: "lot-date-methode",
        text: "Lot, date et méthode",
      },
      {
        type: "paragraph",
        text: (
          <>
            Un certificat utile ne se lit pas seulement sur ses résultats. La
            méthode de mesure, la date, le lot et le type d’échantillon donnent
            le contexte du résultat. Sans ces éléments, il devient difficile de
            savoir à quoi correspond exactement le document.
          </>
        ),
      },
      {
        type: "list",
        items: [
          "vérifier que le lot affiché correspond bien au produit consulté ;",
          "repérer la date du document pour situer la mesure ;",
          "identifier la méthode employée si elle est mentionnée ;",
          "noter les limites de détection ou de quantification ;",
          "garder le type d’échantillon en tête si le rapport le précise.",
        ],
      },
      {
        type: "heading",
        id: "limites",
        text: "Comprendre les limites de détection",
      },
      {
        type: "paragraph",
        text: (
          <>
            Les mentions “non détecté”, “inférieur à la limite de détection” ou
            “inférieur à la limite de quantification” indiquent qu’une valeur
            n’a pas été lisible dans le cadre de la méthode utilisée. Cela ne
            veut pas dire que la substance est absente en toute circonstance ;
            cela veut dire que le document ne la mesure pas au-delà du seuil
            affiché.
          </>
        ),
      },
      {
        type: "heading",
        id: "ce-que-l-analyse-ne-dit-pas",
        text: "Ce que l’analyse ne dit pas toujours",
      },
      {
        type: "list",
        items: [
          "le profil aromatique complet ;",
          "la texture réelle du produit ;",
          "la qualité globale au sens large ;",
          "la valeur du lot suivant ;",
          "une conclusion pratique ou réglementaire.",
        ],
      },
      {
        type: "paragraph",
        text: (
          <>
            Une analyse est donc un repère technique, pas une promesse globale.
            Pour une lecture cohérente avec le reste du site, vous pouvez aussi{" "}
            <Link to="/qualite-conformite">consulter la démarche qualité</Link>,
            puis comparer les catégories{" "}
            <Link to="/fleurs-cbd">fleurs CBD</Link> et{" "}
            <Link to="/resines-cbd">résines CBD</Link>.
          </>
        ),
      },
      {
        type: "heading",
        id: "checklist",
        text: "Checklist avant de lire un rapport",
      },
      {
        type: "list",
        items: [
          "le produit est correctement identifié ;",
          "le lot est visible ;",
          "la date est lisible ;",
          "le laboratoire est mentionné ;",
          "les unités sont comprises ;",
          "le THC et les autres cannabinoïdes sont repérés ;",
          "les limites de détection ou de quantification sont lues ;",
          "les mesures sont distinguées du texte commercial.",
        ],
      },
      {
        type: "links",
        title: "Poursuivre la lecture",
        links: [
          { to: "/blog/fleur-cbd-ou-resine-cbd-differences", label: "Fleur ou résine" },
          {
            to: "/blog/indoor-greenhouse-hydroponique-differences",
            label: "Indoor, greenhouse ou hydroponique",
          },
          { to: "/qualite-conformite", label: "Démarche qualité" },
        ],
      },
    ],
  },
  {
    slug: "fleur-cbd-ou-resine-cbd-differences",
    title: "Fleur CBD ou résine CBD : quelles différences ?",
    seoTitle:
      "Fleur CBD ou résine CBD : différences et critères de choix | Verdanza",
    description:
      "Comprendre les différences entre fleur CBD et résine CBD : présentation, texture, profils, fiches produit et critères de comparaison sans promesse médicale.",
    excerpt:
      "Un guide factuel pour comparer une fleur CBD et une résine CBD selon leur forme, leur texture, leurs profils et les informations visibles sur les fiches produit.",
    category: "Guide produits",
    authorName: "Rédaction Verdanza",
    datePublished: "2026-07-11T21:00:00+02:00",
    dateModified: "2026-07-11T21:00:00+02:00",
    readingTime: "7 min",
    status: "published",
    images: {
      square: "/images/blog/fleur-cbd-ou-resine-cbd-differences-editorial-1x1.webp",
      landscape: "/images/blog/fleur-cbd-ou-resine-cbd-differences-editorial-4x3.webp",
      wide: "/images/blog/fleur-cbd-ou-resine-cbd-differences-editorial-16x9.webp",
    },
    relatedSlugs: [
      "indoor-greenhouse-hydroponique-differences",
      "comment-lire-analyse-cbd",
    ],
    links: [
      { to: "/fleurs-cbd", label: "Voir les fleurs CBD" },
      { to: "/resines-cbd", label: "Voir les résines CBD" },
      { to: "/blog/comment-lire-analyse-cbd", label: "Lire une analyse" },
      { to: "/qualite-conformite", label: "Qualité et conformité" },
      { to: "/livraison-postale", label: "Livraison postale" },
      { to: "/livraison-locale", label: "Livraison locale Aix" },
      { to: "/boutique", label: "Parcourir la boutique" },
    ],
    blocks: [
      {
        type: "paragraph",
        text: (
          <>
            Dans un catalogue CBD, la différence entre une fleur et une résine ne
            se limite pas au nom de la catégorie. Elle concerne la présentation
            du produit, sa texture, les informations disponibles sur la fiche et
            la manière de comparer deux références. Ce guide reste volontairement
            factuel : les caractéristiques varient selon chaque produit, chaque
            lot et les informations disponibles pour la référence.
          </>
        ),
      },
      {
        type: "heading",
        id: "fleur-cbd",
        text: "Qu’est-ce qu’une fleur CBD ?",
      },
      {
        type: "paragraph",
        text: (
          <>
            Une fleur CBD correspond à la partie végétale présentée comme telle
            sur une fiche produit. Elle peut être décrite par son origine, son
            mode de culture, son aspect, sa structure et son profil aromatique.
            La page <Link to="/fleurs-cbd">fleurs CBD</Link> rassemble les
            fiches de la catégorie, tandis qu’un certificat d’analyse permet de
            lire les taux mesurés indépendamment du texte commercial.
          </>
        ),
      },
      {
        type: "heading",
        id: "resine-cbd",
        text: "Qu’est-ce qu’une résine CBD ?",
      },
      {
        type: "paragraph",
        text: (
          <>
            Une résine CBD est une préparation dont la texture, la présentation
            et les informations déclarées dépendent de la référence. Certaines
            fiches mettent en avant une texture compacte, souple, crémeuse ou
            plus friable. La page{" "}
            <Link to="/resines-cbd">résines CBD</Link> permet de comparer ces
            profils sans présumer qu’une résine ressemble automatiquement à une
            autre.
          </>
        ),
      },
      {
        type: "heading",
        id: "principales-differences",
        text: "Les principales différences",
      },
      {
        type: "table",
        table: {
          caption:
            "Comparaison factuelle entre une fleur CBD et une résine CBD.",
          headers: ["Critère", "Fleur CBD", "Résine CBD"],
          rows: [
            [
              "Forme du produit",
              "Matière végétale présentée en fleurs ou petites têtes selon la référence.",
              "Préparation présentée en morceau, mousse ou texture compacte selon la fiche.",
            ],
            [
              "Texture",
              "Structure végétale plus ou moins dense, compacte ou aérée.",
              "Texture variable : souple, friable, crémeuse ou compacte selon la référence.",
            ],
            [
              "Présentation",
              "La fiche insiste souvent sur la culture, l’origine et le profil aromatique.",
              "La fiche peut détailler la texture, la composition déclarée et les taux mesurés.",
            ],
            [
              "Diversité aromatique",
              "Notes végétales, fruitées, boisées ou gourmandes selon la fleur.",
              "Notes végétales, terreuses, épicées ou plus rondes selon la résine.",
            ],
            [
              "Lecture complémentaire",
              "La fiche précise les informations communiquées pour cette référence.",
              "Ne pas généraliser à toute la catégorie.",
            ],
            [
              "Liens utiles",
              "Consulter la catégorie fleurs et chaque fiche produit.",
              "Consulter la catégorie résines et chaque fiche produit.",
            ],
          ],
        },
      },
      {
        type: "heading",
        id: "aspect-texture",
        text: "Aspect et texture",
      },
      {
        type: "paragraph",
        text: (
          <>
            L’aspect est souvent le premier repère visuel. Une fleur comme{" "}
            <Link to="/produits/cookie-kush-indoor">Cookie Kush Indoor</Link>{" "}
            illustre une présentation végétale, tandis que{" "}
            <Link to="/produits/golden-static">Golden Static</Link> montre une
            résine à la texture crémeuse indiquée sur sa fiche. Ces exemples
            servent à comprendre les catégories, pas à établir une hiérarchie.
          </>
        ),
      },
      {
        type: "heading",
        id: "profils-aromatiques",
        text: "Profils aromatiques",
      },
      {
        type: "paragraph",
        text: (
          <>
            Les profils aromatiques doivent être lus référence par référence. Une
            fleur peut être décrite comme gourmande, boisée, fraîche ou fruitée.
            Une résine peut afficher des notes végétales, terreuses ou épicées.
            La fiche produit reste la source la plus précise, car les données ne
            sont pas génériques à toute une catégorie.
          </>
        ),
      },
      {
        type: "heading",
        id: "fiches-produit",
        text: "Informations affichées sur les fiches produit",
      },
      {
        type: "list",
        items: [
          "nom de la référence et catégorie ;",
          "origine lorsqu’elle est indiquée ;",
          "mode de culture ou méthode de présentation lorsqu’ils sont connus ;",
          "taux mesurés ou indiqués, uniquement lorsqu’ils sont renseignés pour la référence ;",
          "statut de la fiche et informations de lecture utiles.",
        ],
      },
      {
        type: "heading",
        id: "lecture-des-fiches",
        text: "Lecture des fiches",
      },
      {
        type: "paragraph",
        text: (
          <>
            Pour comparer deux produits, regardez d’abord la catégorie, la
            description, les taux mesurés lorsqu’ils sont indiqués et le
            certificat d’analyse. La lecture doit partir de la fiche, pas d’un
            raccourci commercial.
          </>
        ),
      },
      {
        type: "heading",
        id: "comparer-preferences",
        text: "Comment comparer selon ses préférences ?",
      },
      {
        type: "paragraph",
        text: (
          <>
            Pour comparer sans raccourci, partez de critères concrets : texture,
            profil aromatique, origine, culture et lecture des fiches. Si vous
            hésitez entre catégories, ouvrez une fiche fleur et une fiche résine
            côte à côte, puis vérifiez les informations affichées plutôt que de
            raisonner à partir d’idées générales.
          </>
        ),
      },
      {
        type: "links",
        title: "Consulter les fleurs et résines Verdanza",
        links: [
          { to: "/fleurs-cbd", label: "Comparer les fleurs CBD" },
          { to: "/resines-cbd", label: "Comparer les résines CBD" },
          { to: "/qualite-conformite", label: "Lire les engagements qualité" },
          { to: "/livraison-postale", label: "Voir la livraison postale" },
          { to: "/livraison-locale", label: "Voir la livraison locale" },
        ],
      },
      {
        type: "heading",
        id: "points-a-retenir",
        text: "Points à retenir",
      },
      {
        type: "list",
        items: [
          "une fleur CBD et une résine CBD ne se comparent pas sur un seul critère ;",
          "la texture et la présentation changent selon chaque référence ;",
          "les taux et indications ne doivent pas être généralisés ;",
          "la fiche produit reste la référence avant tout choix.",
        ],
      },
    ],
  },
  {
    slug: "choisir-fleur-cbd-profil-aromatique",
    title: "Comment choisir une fleur CBD selon son profil aromatique ?",
    seoTitle:
      "Comment choisir une fleur CBD selon son profil aromatique ? | Verdanza",
    description:
      "Méthode pratique pour choisir une fleur CBD selon ses préférences aromatiques, comparer deux fiches et vérifier les informations utiles.",
    excerpt:
      "Une méthode en quatre étapes pour transformer une préférence aromatique en critères de comparaison concrets, sans promesse d'effet.",
    category: "Guide fleurs",
    authorName: "Rédaction Verdanza",
    datePublished: "2026-07-14T19:22:37+02:00",
    dateModified: "2026-10-01T18:41:04+02:00",
    readingTime: "7 min",
    status: "published",
    images: {
      square: "/images/blog/choisir-fleur-cbd-profil-aromatique-editorial-1x1.webp",
      landscape: "/images/blog/choisir-fleur-cbd-profil-aromatique-editorial-4x3.webp",
      wide: "/images/blog/choisir-fleur-cbd-profil-aromatique-editorial-16x9.webp",
    },
    relatedSlugs: [
      "terpenes-profils-aromatiques-cbd",
      "fleur-cbd-ou-resine-cbd-differences",
      "comment-lire-analyse-cbd",
    ],
    links: [
      { to: "/fleurs-cbd", label: "Voir les fleurs CBD" },
      {
        to: "/blog/terpenes-profils-aromatiques-cbd",
        label: "Comprendre les terpènes et profils aromatiques",
      },
      { to: "/blog/fleur-cbd-ou-resine-cbd-differences", label: "Comparer fleur et résine" },
      { to: "/blog/comment-lire-analyse-cbd", label: "Lire une analyse" },
      { to: "/qualite-conformite", label: "Qualité et conformité" },
    ],
    blocks: [
      {
        type: "paragraph",
        text: (
          <>
            Ce guide sert à passer d'une préférence aromatique à un choix pratique
            entre plusieurs fleurs CBD. Pour comprendre ce que sont les terpènes,
            les familles de notes et les limites de cette lecture, consultez
            d'abord le guide de référence sur les {" "}
            <Link to="/blog/terpenes-profils-aromatiques-cbd">
              terpènes et profils aromatiques CBD
            </Link>.
          </>
        ),
      },
      {
        type: "note",
        text: (
          <>
            Ici, l'objectif n'est pas d'expliquer à nouveau les familles
            aromatiques. Il s'agit de construire une courte liste de critères,
            puis de comparer les fiches produit sur une base cohérente. Aucun
            arôme ne permet de prévoir un effet.
          </>
        ),
      },
      {
        type: "heading",
        id: "etape-1-preference",
        text: "Étape 1 : formuler votre préférence en trois critères",
      },
      {
        type: "paragraph",
        text: (
          <>
            Avant d'ouvrir le catalogue, notez une direction dominante, un niveau
            d'intensité et un contraste souhaité. Par exemple : une dominante
            agrumée, une intensité nette et un fond végétal discret. Cette phrase
            courte évite de choisir uniquement à partir d'un nom de variété ou
            d'un taux affiché.
          </>
        ),
      },
      {
        type: "table",
        table: {
          caption: "Trois critères pratiques à fixer avant de comparer des fleurs CBD.",
          headers: ["Critère", "Question à se poser", "Exemple de formulation"],
          rows: [
            [
              "Direction dominante",
              "Quelle famille doit apparaître en premier dans la description ?",
              "Agrumée, florale, boisée, terreuse ou gourmande.",
            ],
            [
              "Intensité",
              "Préférez-vous une description franche ou plus nuancée ?",
              "Nette, modérée ou discrète.",
            ],
            [
              "Contraste",
              "Souhaitez-vous une seule direction ou une note secondaire marquée ?",
              "Agrumée avec un fond boisé, ou florale sans contraste prononcé.",
            ],
          ],
        },
      },
      {
        type: "heading",
        id: "etape-2-selection",
        text: "Étape 2 : présélectionner sur la description, pas sur le nom",
      },
      {
        type: "paragraph",
        text: (
          <>
            Les noms de variétés ne forment pas un vocabulaire sensoriel stable.
            Retenez deux ou trois références dont la description correspond à vos
            critères, puis vérifiez si les notes annoncées sont suffisamment
            précises pour être comparées. Une formule vague ne doit pas être
            complétée par supposition.
          </>
        ),
      },
      {
        type: "heading",
        id: "etape-3-verifications",
        text: "Étape 3 : vérifier les informations qui complètent le choix",
      },
      {
        type: "list",
        items: [
          "confirmer qu'il s'agit bien d'une fleur et identifier le lot ou la référence ;",
          "lire l'origine et le mode de culture lorsqu'ils sont renseignés ;",
          "observer la structure et la présentation sans en déduire une qualité automatique ;",
          "séparer les données mesurées du vocabulaire commercial ;",
          "vérifier la cohérence entre la fiche, l'étiquette et l'analyse disponible.",
        ],
      },
      {
        type: "heading",
        id: "etape-4-comparaison",
        text: "Étape 4 : départager deux références comparables",
      },
      {
        type: "paragraph",
        text: (
          <>
            Ouvrez les deux fiches côte à côte. Commencez par la direction
            aromatique dominante, puis comparez l'intensité annoncée et les notes
            secondaires. Utilisez ensuite l'origine, la culture, l'aspect et les
            documents de lot comme critères de vérification, pas comme promesses
            de résultat.
          </>
        ),
      },
      {
        type: "heading",
        id: "erreurs-eviter",
        text: "Trois erreurs à éviter au moment du choix",
      },
      {
        type: "list",
        items: [
          "déduire un effet à partir d'un arôme ou d'un terpène ;",
          "considérer qu'un taux plus élevé garantit un meilleur profil aromatique ;",
          "transformer le mode de culture, la densité ou la couleur en classement automatique.",
        ],
      },
      {
        type: "links",
        title: "Aller plus loin",
        links: [
          {
            to: "/blog/terpenes-profils-aromatiques-cbd",
            label: "Comprendre les terpènes et profils aromatiques",
          },
          { to: "/fleurs-cbd", label: "Comparer les fleurs CBD" },
          { to: "/blog/comment-lire-analyse-cbd", label: "Lire une analyse" },
          { to: "/blog/fleur-cbd-ou-resine-cbd-differences", label: "Fleur ou résine" },
          { to: "/qualite-conformite", label: "Qualité et conformité" },
        ],
      },
      {
        type: "heading",
        id: "points-a-retenir",
        text: "Points à retenir",
      },
      {
        type: "list",
        items: [
          "formuler trois critères avant d'ouvrir le catalogue rend la comparaison plus cohérente ;",
          "la description de la fiche compte davantage que le seul nom de variété ;",
          "les données de lot servent à vérifier la fiche, pas à prédire un effet ;",
          "le guide sur les terpènes reste la référence pour comprendre le vocabulaire aromatique.",
        ],
      },
    ],
  },
  {
    slug: "indoor-greenhouse-hydroponique-differences",
    title:
      "Indoor, greenhouse ou hydroponique : comprendre les méthodes de culture",
    seoTitle: "Indoor, greenhouse et hydroponique : quelles différences ? | Verdanza",
    description:
      "Guide factuel pour comprendre indoor, greenhouse et hydroponique sur les fiches CBD Verdanza, avec distinction entre environnement et méthode de culture.",
    excerpt:
      "Indoor, greenhouse et hydroponique ne décrivent pas toujours le même niveau d’information. Ce guide aide à lire ces termes dans les fiches produit.",
    category: "Guide culture",
    authorName: "Rédaction Verdanza",
    datePublished: "2026-07-11T21:00:00+02:00",
    dateModified: "2026-07-11T21:00:00+02:00",
    readingTime: "8 min",
    status: "published",
    images: {
      square: "/images/blog/indoor-greenhouse-hydroponique-differences-editorial-1x1.webp",
      landscape: "/images/blog/indoor-greenhouse-hydroponique-differences-editorial-4x3.webp",
      wide: "/images/blog/indoor-greenhouse-hydroponique-differences-editorial-16x9.webp",
    },
    relatedSlugs: [
      "fleur-cbd-ou-resine-cbd-differences",
      "comment-lire-analyse-cbd",
    ],
    links: [
      { to: "/fleurs-cbd", label: "Voir les fleurs CBD" },
      { to: "/qualite-conformite", label: "Qualité et conformité" },
      { to: "/blog/fleur-cbd-ou-resine-cbd-differences", label: "Fleur ou résine" },
      { to: "/blog/comment-lire-analyse-cbd", label: "Lire une analyse" },
      { to: "/blog", label: "Tous les guides" },
      { to: "/boutique", label: "Parcourir la boutique" },
    ],
    blocks: [
      {
        type: "paragraph",
        text: (
          <>
            Les termes indoor, greenhouse et hydroponique apparaissent souvent
            dans les catalogues CBD. Ils ne décrivent pas tous exactement la
            même chose. Indoor et greenhouse parlent d’abord de l’environnement
            de culture ; hydroponique décrit une méthode sans sol classique,
            avec une solution nutritive et un support adapté.
          </>
        ),
      },
      {
        type: "heading",
        id: "pourquoi-termes-fiches",
        text: "Pourquoi ces termes apparaissent-ils sur les fiches CBD ?",
      },
      {
        type: "paragraph",
        text: (
          <>
            Ces informations aident à situer une référence dans le catalogue.
            Elles peuvent éclairer la manière dont le lot est présenté,
            mais elles ne garantissent pas à elles seules une qualité, une
            richesse en CBD ou un profil aromatique précis. Les informations
            doivent toujours être lues avec le reste de la fiche.
          </>
        ),
      },
      {
        type: "heading",
        id: "culture-indoor",
        text: "La culture indoor",
      },
      {
        type: "paragraph",
        text: (
          <>
            Indoor désigne une culture en environnement intérieur. Cette mention
            indique que les paramètres comme la lumière, l’air ou l’organisation
            de l’espace sont gérés dans un cadre fermé.{" "}
            <Link to="/produits/cookie-kush-indoor">Cookie Kush Indoor</Link>{" "}
            illustre cette catégorie dans le catalogue Verdanza.
          </>
        ),
      },
      {
        type: "heading",
        id: "culture-greenhouse",
        text: "La culture greenhouse",
      },
      {
        type: "paragraph",
        text: (
          <>
            Greenhouse correspond à une culture sous serre. Elle s’appuie sur un
            environnement protégé, souvent associé à une part de lumière
            naturelle selon les conditions de production. Les fiches{" "}
            <Link to="/produits/petites-tetes-og-kush">Petites Têtes OG Kush</Link>{" "}
            et <Link to="/produits/harlequin-greenhouse">Harlequin Greenhouse</Link>{" "}
            sont des exemples sous serre.
          </>
        ),
      },
      {
        type: "heading",
        id: "culture-hydroponique",
        text: "La culture hydroponique",
      },
      {
        type: "paragraph",
        text: (
          <>
            Hydroponique décrit une méthode de culture sans sol classique. La
            plante repose sur un support adapté et reçoit son alimentation via
            une solution nutritive. Ce terme ne s’oppose pas toujours strictement
            à indoor ou greenhouse : une culture hydroponique peut être conduite
            dans différents environnements.
          </>
        ),
      },
      {
        type: "table",
        table: {
          caption:
            "Différence entre environnement de culture et méthode de culture.",
          headers: ["Terme", "Ce que le terme décrit", "Point de lecture"],
          rows: [
            [
              "Indoor",
              "Un environnement intérieur.",
              "Indique le cadre de culture, pas une garantie automatique.",
            ],
            [
              "Greenhouse",
              "Un environnement sous serre.",
              "Indique une culture protégée, avec des conditions variables selon la référence.",
            ],
            [
              "Hydroponique",
              "Une méthode sans sol classique avec solution nutritive.",
              "Peut exister dans plusieurs environnements de culture.",
            ],
          ],
        },
      },
      {
        type: "heading",
        id: "distinction-utile",
        text: "Environnement de culture et méthode de culture : une distinction utile",
      },
      {
        type: "paragraph",
        text: (
          <>
            La distinction évite de présenter les trois termes comme des cases
            parfaitement exclusives. Indoor et greenhouse situent le lieu ou le
            cadre de production. Hydroponique décrit davantage la façon dont la
            plante est alimentée et soutenue pendant sa culture. Pour vérifier
            ce qu’un document mesure réellement,{" "}
            <Link to="/blog/comment-lire-analyse-cbd">lire une analyse de CBD</Link>{" "}
            aide à séparer les données techniques des descriptions de culture.
          </>
        ),
      },
      {
        type: "heading",
        id: "ce-que-ces-methodes-peuvent-modifier",
        text: "Ce que ces méthodes peuvent modifier",
      },
      {
        type: "list",
        items: [
          "le niveau de contrôle de l’environnement ;",
          "la part de lumière naturelle ou artificielle ;",
          "le support de culture utilisé ;",
          "la manière dont l’eau et les nutriments sont apportés ;",
          "la régularité potentielle d’un lot.",
        ],
      },
      {
        type: "heading",
        id: "ce-quelles-ne-garantissent-pas",
        text: "Ce qu’elles ne permettent pas de garantir",
      },
      {
        type: "paragraph",
        text: (
          <>
            Une méthode ne garantit pas automatiquement qu’un produit sera
            meilleur, plus travaillé, plus riche en CBD ou plus aromatique qu’un
            autre. La lecture doit rester globale : origine, fiche produit,
            informations mesurées et aspect sont à considérer ensemble.
          </>
        ),
      },
      {
        type: "heading",
        id: "lire-fiche-verdanza",
        text: "Comment lire une fiche produit Verdanza",
      },
      {
        type: "paragraph",
        text: (
          <>
            Sur une fiche, commencez par la catégorie, puis regardez le mode de
            culture, l’origine, les arômes déclarés, les taux lorsqu’ils sont
            communiqués. Quand un lot comporte aussi une analyse, reliez la
            lecture du document au reste de la fiche et{" "}
            <Link to="/blog/comment-lire-analyse-cbd">vérifiez les valeurs</Link>{" "}
            avant de conclure.
          </>
        ),
      },
      {
        type: "heading",
        id: "exemples-catalogue",
        text: "Exemples présents dans le catalogue",
      },
      {
        type: "links",
        title: "Exemples à comparer",
        links: [
          { to: "/produits/cookie-kush-indoor", label: "Cookie Kush Indoor" },
          { to: "/produits/harlequin-greenhouse", label: "Harlequin Greenhouse" },
          { to: "/produits/mango-haze-cbd", label: "Mango Haze CBD" },
          { to: "/fleurs-cbd", label: "Voir toutes les fleurs" },
        ],
      },
      {
        type: "heading",
        id: "points-a-retenir",
        text: "Points à retenir",
      },
      {
        type: "list",
        items: [
          "indoor décrit une culture en intérieur ;",
          "greenhouse décrit une culture sous serre ;",
          "hydroponique décrit une méthode sans sol classique ;",
          "ces termes ne sont pas toujours exclusifs ;",
          "la fiche produit complète reste la source de comparaison.",
        ],
      },
    ],
  },
];

export const publishedBlogArticles = blogArticles.filter(
  (article) => article.status === "published",
);

export function getBlogArticleBySlug(slug: string) {
  return blogArticles.find((article) => article.slug === slug);
}

export function getPublishedBlogArticleBySlug(slug: string) {
  return publishedBlogArticles.find((article) => article.slug === slug);
}

export function blogArticlePath(article: Pick<BlogArticle, "slug">) {
  return `/blog/${article.slug}`;
}
