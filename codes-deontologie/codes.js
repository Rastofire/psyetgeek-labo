/* Données de la page. Pour corriger une fiche, modifiez le texte entre guillemets.
   niv : 0 = non traité, 1 = traité en partie, 2 = règle explicite.
   Pensez à mettre à jour "releve" (date du relevé). */
var DATA = {
  "releve": "11 décembre 2026",
  "constats": [
    {
      "chiffre": "16",
      "texte": "codes comparés, de l'EFPA aux pays nordiques"
    },
    {
      "chiffre": "4",
      "texte": "principes communs repris presque partout : respect, compétence, responsabilité, intégrité"
    },
    {
      "chiffre": "5",
      "texte": "codes seulement posent des règles explicites sur le numérique"
    },
    {
      "chiffre": "0",
      "texte": "code en vigueur lu ici ne traite de l'intelligence artificielle"
    }
  ],
  "themes": [
    {
      "id": "secret",
      "nom": "Secret professionnel",
      "court": "Secret"
    },
    {
      "id": "mineurs",
      "nom": "Consentement et mineurs",
      "court": "Mineurs"
    },
    {
      "id": "relations",
      "nom": "Relations duales et sexuelles",
      "court": "Relations"
    },
    {
      "id": "numerique",
      "nom": "Numérique, distance, IA",
      "court": "Numérique"
    },
    {
      "id": "sanctions",
      "nom": "Plaintes et sanctions",
      "court": "Sanctions"
    }
  ],
  "categories": {
    "europe": "Cadre européen",
    "loi": "Loi ou régulateur",
    "ordre": "Ordre ou collège",
    "asso": "Association professionnelle"
  },
  "codes": [
    {
      "id": "efpa-meta",
      "zone": "Europe (EFPA)",
      "court": "EFPA, Meta-Code",
      "nom": "Meta-Code of Ethics, Fédération européenne des associations de psychologues (EFPA)",
      "version": "Révision approuvée le 3 juin 2025 (versions antérieures : 1995, 2005)",
      "annee": 2025,
      "anciennes": [
        1995,
        2005
      ],
      "cat": "europe",
      "lien": "https://www.efpa.eu/wp-content/uploads/2025/06/2025-06-03_efpa-meta-code-of-ethics-1.pdf",
      "portee": "Pas un code en soi : cadre que les codes nationaux des membres de plein droit doivent respecter (condition d'adhésion).",
      "structure": "Introduction (10 paragraphes), 4 principes, guide de contenu 2.1 à 2.4",
      "principes": "Respect de la dignité et des droits ; compétence ; responsabilité ; intégrité",
      "secret": "Limiter l'information au but poursuivi, sécuriser les dossiers, informer des limites légales, ne transmettre au juge que le pertinent.",
      "mineurs": "Consentement continu, qui couvre l'usage des technologies. Pas de règle propre aux mineurs : l'autodétermination dépend de l'âge de développement.",
      "relations": "Relations duales à éviter si elles créent conflit d'intérêts ou exploitation ; le déséquilibre de pouvoir peut survivre à la fin de la relation.",
      "numerique": "Technologies à inclure dans le consentement, prudence avec les méthodes nouvelles. IA non mentionnée.",
      "sanctions": "Les associations membres doivent disposer d'une procédure d'enquête, de médiation et de sanctions proportionnées.",
      "singulier": "Ancrage explicite dans la Déclaration universelle et la Convention européenne des droits de l'homme.",
      "niv": {
        "secret": 2,
        "mineurs": 1,
        "relations": 1,
        "numerique": 1,
        "sanctions": 1
      }
    },
    {
      "id": "efpa-model",
      "zone": "Europe (EFPA)",
      "court": "EFPA, Model Code",
      "nom": "Model Code of Ethics, EFPA (Board of Ethics)",
      "version": "2015",
      "annee": 2015,
      "anciennes": [],
      "cat": "europe",
      "lien": "https://www.efpa.eu/wp-content/uploads/2015/07/2015-07_model-code-of-ethics_0.pdf",
      "portee": "Code modèle non contraignant : base possible pour les codes nationaux, les lois ou les procédures disciplinaires.",
      "structure": "Introduction, 4 principes (normes en chiffres romains), conclusion, annexe A (gouvernance et sanctions), annexe B (décision éthique)",
      "principes": "Respect des droits et de la dignité ; compétence ; responsabilité ; intégrité",
      "secret": "Levée si le client ou un tiers est clairement en danger ; limites légales expliquées dès le premier contact.",
      "mineurs": "Consentement éclairé, y compris en recherche. Mineur ou incapable : autonomie prise en compte, consentement de l'autorité appropriée.",
      "relations": "Relations sexuelles avec un client interdites ; relations extraprofessionnelles à éviter.",
      "numerique": "Non traité.",
      "sanctions": "Plainte écrite, contradictoire, sanctions graduées jusqu'à la radiation et la perte de l'enregistrement EuroPsy ; médiation recommandée.",
      "singulier": "Démarche de décision en 17 étapes ; s'excuser ne vaut pas aveu de responsabilité ; visée de convergence européenne d'ici 2030.",
      "niv": {
        "secret": 2,
        "mineurs": 1,
        "relations": 2,
        "numerique": 0,
        "sanctions": 2
      }
    },
    {
      "id": "france",
      "zone": "France",
      "court": "France",
      "nom": "Code de déontologie des psychologues, 21 organisations réunies dans le CERéDéPsy (dont AEPU, FFPP, SFP, SNP)",
      "version": "Version consolidée au 9 septembre 2021 (signée le 5 juin 2021 ; textes antérieurs 1961, 1996, 2012)",
      "annee": 2021,
      "anciennes": [
        1961,
        1996,
        2012
      ],
      "cat": "asso",
      "lien": "https://www.codededeontologiedespsychologues.fr/IMG/pdf/Code_deontologie_psychologue_9-09-2021.pdf",
      "portee": "Pas de force juridique propre : code adopté par les organisations professionnelles. Seul le titre est protégé par la loi de 1985.",
      "structure": "Préambule, 6 principes, 56 articles en 3 titres : exercice professionnel, formation, recherche",
      "principes": "Respect des droits fondamentaux ; vie privée, secret, confidentialité ; intégrité et probité ; compétence ; responsabilité et autonomie professionnelle ; rigueur et respect du cadre",
      "secret": "Secret sur tout ce qui est appris dans l'exercice (art. 7). En cas de risque, évaluer la conduite à tenir avec les obligations de signalement et consulter des pairs (art. 17).",
      "mineurs": "Consentement libre et éclairé, y compris sur le coût (art. 9). Mineurs et majeurs protégés : consentement recherché et autorisation des représentants légaux (art. 11).",
      "relations": "Pas d'intervention auprès de proches, récusation en cas de conflit d'intérêts (art. 16) ; pas d'usage de sa position à des fins personnelles ni de prosélytisme (art. 14).",
      "numerique": "Présentiel privilégié. À distance : identification claire, échanges sécurisés, prise en compte des limites de la cyberpsychologie (art. 24).",
      "sanctions": "Aucune procédure de plainte ni sanction dans le texte. La CNCDP rend des avis consultatifs, hors code.",
      "singulier": "Le respect de la dimension psychique posé comme droit inaliénable ; écriture inclusive ; pluralité théorique dans l'enseignement (art. 35) ; tromperie en recherche admise sous conditions (art. 49).",
      "niv": {
        "secret": 2,
        "mineurs": 1,
        "relations": 1,
        "numerique": 2,
        "sanctions": 0
      }
    },
    {
      "id": "belgique",
      "zone": "Belgique",
      "court": "Belgique",
      "nom": "Arrêté royal fixant les règles de déontologie du psychologue, Commission des psychologues (ComPsy)",
      "version": "En vigueur depuis le 26 mai 2014, modifié par l'arrêté royal du 4 avril 2018",
      "annee": 2014,
      "anciennes": [],
      "modifs": [
        2018
      ],
      "cat": "loi",
      "lien": "https://www.compsy.be/en_GB/le-code-de-deontologie",
      "portee": "Contraignant (arrêté royal) pour toute personne portant le titre de psychologue ; non dérogeable par contrat.",
      "structure": "4 chapitres, articles 1 à 51 (articles 6 à 13 abrogés)",
      "principes": "Dignité, autonomie et droits fondamentaux ; responsabilité ; compétence ; intégrité et honnêteté ; obligation de moyens et non de résultat",
      "secret": "Renvoi à l'article 458 du Code pénal. Secret partagé possible à 4 conditions : information préalable, accord, strict nécessaire, destinataires tenus au secret.",
      "mineurs": "Consentement libre et informé ; mission imposée par une autorité : même information pour le tiers et la personne. Mineurs : discernement de l'enfant, accord du représentant légal.",
      "relations": "Relations sexuelles strictement proscrites ; une seule activité professionnelle avec la même personne.",
      "numerique": "Pas de disposition spécifique (enregistrements et transferts de données, art. 19).",
      "sanctions": "Procédure disciplinaire non décrite dans le texte ; la ComPsy propose un service de plainte et de médiation.",
      "singulier": "Assurance obligatoire ; présenter un client en personne à des fins d'enseignement est interdit ; devenu majeur, l'enfant doit autoriser l'usage des enregistrements faits pendant sa minorité.",
      "niv": {
        "secret": 2,
        "mineurs": 2,
        "relations": 2,
        "numerique": 0,
        "sanctions": 1
      }
    },
    {
      "id": "suisse",
      "zone": "Suisse",
      "court": "Suisse",
      "nom": "Code de déontologie, directives d'éthique professionnelle des membres de la FSP (Fédération suisse des psychologues)",
      "version": "État au 1er août 2024 (adopté en 2011, révisé le 22 juin 2024)",
      "annee": 2024,
      "anciennes": [
        2011
      ],
      "cat": "asso",
      "lien": "https://www.psychologie.ch/storage/images/6171/X0QlemIm05mu8dzH.pdf",
      "portee": "Contraignant pour les membres de la FSP ; prime sur les codes des associations affiliées ; les lois fédérales et cantonales priment.",
      "structure": "40 articles : dispositions introductives, règles générales, règles spéciales (psychothérapie, conseil, expertises, recherche), dispositions finales",
      "principes": "Principes du Meta-Code EFPA : dignité et droits, compétence, responsabilité, intégrité",
      "secret": "Secret maintenu après la fin du contrat et le décès, y compris envers proches, collègues et supérieurs. Exceptions : consentement prouvé, loi, levée par l'autorité, urgence aiguë.",
      "mineurs": "Information compréhensible ; enregistrements sur accord écrit. Pas d'article propre aux mineurs (renvoi à la Convention des droits de l'enfant).",
      "relations": "En psychothérapie : ni relation sexuelle, ni exploitation financière, ni influence idéologique ou religieuse, pendant et au moins 2 ans après le traitement.",
      "numerique": "Pas de règle spécifique (sécurité des données, sites et annuaires).",
      "sanctions": "Plainte à la Commission de déontologie, qui peut agir d'office ; refuser de coopérer est sanctionnable ; sanctions fixées par un règlement distinct.",
      "singulier": "Distance exigée envers les théories complotistes et interdiction de diffuser des contre-vérités non scientifiques ; dossiers gardés 10 ans ; refuser de rendre un dossier pour impayé est illicite ; conciliation obligatoire entre membres.",
      "niv": {
        "secret": 2,
        "mineurs": 0,
        "relations": 2,
        "numerique": 0,
        "sanctions": 2
      }
    },
    {
      "id": "allemagne",
      "zone": "Allemagne",
      "court": "Allemagne",
      "nom": "Berufsethische Richtlinien des BDP und der DGPs (zugleich Berufsordnung des BDP)",
      "version": "Adoptées par le BDP le 8 mai 2022 et par la DGPs le 14 septembre 2022",
      "annee": 2022,
      "anciennes": [],
      "cat": "asso",
      "lien": "https://uni-bielefeld.de/uni/einrichtungen-organisation/zentrale-organisation/kommissionen/ethik/informationen-und-beratun/BER-Foederation-20230426-Web-1.pdf",
      "portee": "Obligatoires pour les membres du BDP et de la DGPs et pour les titulaires de certificats ; subordonnées à la loi.",
      "structure": "11 chapitres, environ 50 sous-sections",
      "principes": "Principes EFPA ; la dignité et les droits humains priment en cas de conflit entre principes.",
      "secret": "§ 203 StGB, y compris envers famille et supérieurs ; levée sur consentement éclairé ; dossiers conservés 5 ans (10 ans en thérapie).",
      "mineurs": "Consentement détaillé pour les prestations et la recherche. Pas de section propre aux mineurs.",
      "relations": "Aucune relation intime pendant ni après la thérapie (renvoi au § 174c StGB) ; pas de thérapie payante pour ses propres étudiants.",
      "numerique": "Ni VoIP ni cloud non sécurisés ; thérapie, conseil et recherche en ligne seulement par procédés chiffrés.",
      "sanctions": "Ehrengericht de la DGPs ou du BDP, conciliation et médiation ; sanctions renvoyées à un règlement.",
      "singulier": "Règles de recherche adaptées des normes de l'APA ; obligation de dénoncer les violations des droits humains ; domaines d'activité annoncés seulement après 2 ans d'expérience.",
      "niv": {
        "secret": 2,
        "mineurs": 0,
        "relations": 2,
        "numerique": 2,
        "sanctions": 2
      }
    },
    {
      "id": "autriche",
      "zone": "Autriche",
      "court": "Autriche",
      "nom": "Ethikrichtlinie (psychologie clinique et psychologie de la santé), ministère fédéral de la Santé (BMSGPK)",
      "version": "Non datée dans le document ; le BÖP en diffuse une version datée d'août 2018",
      "annee": 2018,
      "anciennes": [],
      "cat": "loi",
      "lien": "https://www.sozialministerium.gv.at/dam/jcr:5d665b4e-af99-4191-9d7c-af62cf8b59db/Ethikrichtlinie.pdf",
      "portee": "Précise les devoirs de la loi sur les psychologues (Psychologengesetz 2013) ; présentée comme norme de diligence à fort caractère contraignant.",
      "structure": "5 chapitres, 11 sous-sections",
      "principes": "Principes du Meta-Code EFPA",
      "secret": "Secret étendu aux stagiaires ; levée seulement pour écarter un danger actuel ou imminent, après pesée des intérêts.",
      "mineurs": "Information sur méthodes, risques, coûts et conséquences d'un refus. Pas de disposition propre aux mineurs.",
      "relations": "Relations multiples à éviter ; se servir du patient pour ses besoins émotionnels ou sexuels est qualifié d'abus.",
      "numerique": "Pas de règle spécifique (objectivité sur internet et les réseaux sociaux).",
      "sanctions": "Règlement d'abord avec les associations, puis les autorités ; sanctions non détaillées.",
      "singulier": "Commissions pour orientation de patients nulles ; publicité agressive exclue ; séparation nette avec les pratiques ésotériques.",
      "niv": {
        "secret": 2,
        "mineurs": 0,
        "relations": 2,
        "numerique": 0,
        "sanctions": 1
      }
    },
    {
      "id": "italie",
      "zone": "Italie",
      "court": "Italie",
      "nom": "Codice Deontologico delle Psicologhe e degli Psicologi Italiani (CDPI), Ordine degli Psicologi",
      "version": "Révision en vigueur depuis le 1er décembre 2023 (référendum de septembre 2023)",
      "annee": 2023,
      "anciennes": [],
      "cat": "ordre",
      "lien": "https://copia.ordinepsicologi.piemonte.it/wp-content/uploads/2024/04/CDPI_2023.pdf",
      "portee": "Contraignant pour tous les inscrits à l'Albo ; sanctions selon la loi 56/1989.",
      "structure": "42 articles en 5 capi",
      "principes": "Responsabilité sociale, respect et laïcité, compétence, autonomie professionnelle, validité des données",
      "secret": "Secret strict ; dérogation au témoignage sur consentement démontrable ; levée en cas de risque grave pour la vie ou la santé.",
      "mineurs": "Consentement documenté par écrit ou vidéo. Mineurs : titulaires de l'autorité parentale, volonté du mineur prise en compte, désaccord tranché par le juge.",
      "relations": "Relation affective ou sexuelle avec une personne suivie : faute grave, y compris si elle préexiste.",
      "numerique": "Mêmes règles pour les prestations à distance et par internet (art. 1).",
      "sanctions": "Signalement au Conseil de l'Ordre ; Osservatoire permanent qui suit la jurisprudence disciplinaire.",
      "singulier": "Respect des animaux ; ne pas se former en continu est une faute disciplinaire ; enseigner les outils psychologiques à des non-psychologues est une faute grave.",
      "niv": {
        "secret": 2,
        "mineurs": 2,
        "relations": 2,
        "numerique": 2,
        "sanctions": 2
      }
    },
    {
      "id": "espagne",
      "zone": "Espagne",
      "court": "Espagne",
      "nom": "Código Deontológico del Psicólogo, Consejo General de la Psicología (version du Colegio Oficial de la Psicología de Madrid)",
      "version": "Texte de 1987, ratifié en 1993, modifié en 2010, 2014 et 2015 ; COP Madrid : modification du 31 mars 2022",
      "annee": 2022,
      "anciennes": [
        1987,
        1993,
        2010,
        2014,
        2015
      ],
      "cat": "ordre",
      "aSurveiller": true,
      "lien": "https://web.copmadrid.org/docs/files/el-colegio/codigo-deontologico-copmadrid.pdf",
      "portee": "Norme déontologique des collèges professionnels. Un nouveau code national est en cours d'adoption (avis de la CNMC du 1er juillet 2026).",
      "structure": "59 articles : titre préliminaire et 8 chapitres, plus le règlement de la Commission déontologique",
      "principes": "Respect de la personne, droits humains, responsabilité, honnêteté, prudence, compétence, fondement scientifique",
      "secret": "Secret levable seulement par consentement exprès ; maintenu après le décès ; communication aux tiers limitée au nécessaire.",
      "mineurs": "Information préalable. Parents ou tuteurs informés, et autorisant la participation à une recherche.",
      "relations": "Pas de règle explicite sur les relations sexuelles ; interdiction d'abuser de sa position, rôles ambigus à éviter.",
      "numerique": "Non traité (sécurité des registres électroniques seulement).",
      "sanctions": "La Commission déontologique (5 membres minimum) instruit, la Junta de Gobierno sanctionne ; délai de 6 mois.",
      "singulier": "Interdiction de toute participation à la torture, sans justification possible ; devoir de signaler les violations des droits humains ; critique des étiquettes « normal / anormal ».",
      "niv": {
        "secret": 2,
        "mineurs": 1,
        "relations": 1,
        "numerique": 0,
        "sanctions": 2
      }
    },
    {
      "id": "portugal",
      "zone": "Portugal",
      "court": "Portugal",
      "nom": "Código Deontológico, Ordem dos Psicólogos Portugueses (OPP)",
      "version": "Règlement n.º 898/2024, Diário da República du 14 août 2024, en vigueur le 19 août 2024 (remplace 2011)",
      "annee": 2024,
      "anciennes": [
        2011
      ],
      "cat": "ordre",
      "lien": "https://www.ordemdospsicologos.pt/ficheiros/documentos/opp_codigodeontologico_2024.pdf",
      "portee": "Contraignant pour les membres de l'Ordre (statut de l'OPP, loi 72/2023).",
      "structure": "Préambule, principes A à E, normes spécifiques en 8 domaines (environ 100 points)",
      "principes": "Dignité et droits ; compétence ; responsabilité, y compris sociale et environnementale ; intégrité ; bienfaisance et non-malfaisance",
      "secret": "Exceptions : danger grave, maltraitance d'enfants ou d'adultes vulnérables, demande légale limitée à l'essentiel, défense du psychologue.",
      "mineurs": "Consentement présumé en urgence, écrit pour image, son et recherche. Mineur consentant seul dès 16 ans en clinique ; consultation des deux parents séparés.",
      "relations": "Relations romantiques ou sexuelles interdites avec les clients, leurs proches (si conflit prévisible) et les étudiants.",
      "numerique": "Risques du distanciel à expliquer, identité vérifiable, formation en cybersécurité ; évaluation à distance non préférentielle.",
      "sanctions": "Saisine écrite du Conseil juridictionnel de l'OPP ; procédure hors du texte.",
      "singulier": "Humilité culturelle ; matériel d'évaluation protégé ; signaler au client l'usage d'informations publiques le concernant.",
      "niv": {
        "secret": 2,
        "mineurs": 2,
        "relations": 2,
        "numerique": 2,
        "sanctions": 1
      }
    },
    {
      "id": "pays-bas",
      "zone": "Pays-Bas",
      "court": "Pays-Bas",
      "nom": "Beroepscode voor psychologen 2024, Nederlands Instituut van Psychologen (NIP)",
      "version": "En vigueur depuis le 1er avril 2024 (remplace 2015)",
      "annee": 2024,
      "anciennes": [
        2015
      ],
      "cat": "asso",
      "lien": "https://nip.nl/wp-content/uploads/pdfs/NIP_beroepscode_2024_ENG_def.pdf",
      "portee": "Obligatoire pour les membres et inscrits aux registres du NIP ; sert de référence aux tribunaux disciplinaires de santé de l'État.",
      "structure": "109 articles : dispositions générales, 4 principes, lignes directrices par principe",
      "principes": "Responsabilité, intégrité, respect, expertise",
      "secret": "Levée en dernier recours face à un danger direct, ou sur obligation légale ou décision du juge ; prévenir la personne ; invoquer le droit de ne pas témoigner.",
      "mineurs": "Liste détaillée des informations à donner. Moins de 12 ans : représentants ; 12 à 15 ans : enfant et représentants ; 16 ans et plus : l'enfant seul.",
      "relations": "Pas de relation sexuelle pendant ni juste après ; une relation ultérieure suppose de pouvoir démontrer sa diligence.",
      "numerique": "Non traité explicitement (communications électroniques, sécurité du dossier).",
      "sanctions": "Interpeller d'abord le collègue, puis plainte ; commissions de surveillance et d'appel du NIP.",
      "singulier": "Droit du client de lire et de bloquer un rapport destiné à un tiers ; destruction du dossier sur demande ; dérogation exceptionnelle avec consultation préalable et justification écrite.",
      "niv": {
        "secret": 2,
        "mineurs": 2,
        "relations": 2,
        "numerique": 0,
        "sanctions": 2
      }
    },
    {
      "id": "nordiques",
      "zone": "Pays nordiques",
      "court": "Pays nordiques",
      "nom": "Ethical Principles for Nordic Psychologists, associations de psychologues du Danemark, de Finlande, d'Islande, de Norvège et de Suède",
      "version": "Version de septembre 2021 (principes communs depuis les années 1980, révisés en 1997 et 2020)",
      "annee": 2021,
      "anciennes": [
        1997,
        2020
      ],
      "cat": "asso",
      "lien": "https://sal.is/wp-content/uploads/2023/04/Ethical-Principles-for-Nordic-Psychologists-EPNP-final-version-Sept-2021B.pdf",
      "portee": "Autorégulation : chaque association nationale examine les plaintes et décide des sanctions.",
      "structure": "Préambule, introduction, 4 principes, mise en œuvre",
      "principes": "Respect ; compétence professionnelle ; responsabilité ; intégrité professionnelle",
      "secret": "Levée si le client ou un tiers est clairement en danger, ou si la loi l'exige ; client informé des limites.",
      "mineurs": "Information adaptée à la capacité de compréhension. Pas de disposition propre aux mineurs.",
      "relations": "Relations extraprofessionnelles et sexuelles interdites.",
      "numerique": "Non traité.",
      "sanctions": "Discussion avec le collègue avant toute saisine du comité d'éthique.",
      "singulier": "Interdiction de participer à des pratiques visant à extorquer des aveux ou à modifier des convictions ; les conflits entre principes sont reconnus.",
      "niv": {
        "secret": 2,
        "mineurs": 0,
        "relations": 2,
        "numerique": 0,
        "sanctions": 1
      }
    },
    {
      "id": "bps",
      "zone": "Royaume-Uni (BPS)",
      "court": "Royaume-Uni, BPS",
      "nom": "Code of Ethics and Conduct, British Psychological Society (BPS)",
      "version": "Page datée du 8 décembre 2021 ; texte de juillet 2018 (remplace 2009)",
      "annee": 2018,
      "anciennes": [
        2009
      ],
      "cat": "asso",
      "lien": "https://www.bps.org.uk/guideline/code-ethics-and-conduct",
      "portee": "Obligatoire pour les membres via les Member Conduct Rules ; l'aptitude à exercer relève du HCPC.",
      "structure": "Introduction, 4 principes avec déclaration de valeurs et 25 points à considérer",
      "principes": "Respect ; compétence ; responsabilité ; intégrité",
      "secret": "Simple point à considérer ; le détail est renvoyé aux guides de pratique.",
      "mineurs": "Point à considérer ; la recherche est renvoyée au Code of Human Research Ethics (2021).",
      "relations": "Mention des « limites personnelles et professionnelles », sans règle sur les relations sexuelles.",
      "numerique": "Non traité.",
      "sanctions": "Renvoi aux Member Conduct Rules et au HCPC.",
      "singulier": "Section sur les biais cognitifs et les pressions qui pèsent sur la décision éthique ; responsabilité envers les non-humains et le climat.",
      "niv": {
        "secret": 1,
        "mineurs": 0,
        "relations": 1,
        "numerique": 0,
        "sanctions": 1
      }
    },
    {
      "id": "hcpc",
      "zone": "Royaume-Uni (HCPC)",
      "court": "Royaume-Uni, HCPC",
      "nom": "Standards of conduct, performance and ethics, Health and Care Professions Council (HCPC)",
      "version": "En vigueur depuis le 1er septembre 2024",
      "annee": 2024,
      "anciennes": [],
      "cat": "loi",
      "lien": "https://www.hcpc-uk.org/globalassets/resources/standards/standards-of-conduct-performance-and-ethics.pdf",
      "portee": "Régulateur légal : opposable à tous les inscrits, dont les practitioner psychologists.",
      "structure": "10 rubriques d'égale importance, 58 normes",
      "principes": "Intérêts des usagers, communication, compétence, confidentialité, gestion des risques, signalement, honnêteté, transparence",
      "secret": "Divulgation avec permission, si la loi l'autorise, dans l'intérêt de l'usager ou dans l'intérêt public.",
      "mineurs": "Consentement valide avant tout soin. Signalement rapide des risques pour enfants et adultes vulnérables.",
      "relations": "Jamais de relation personnelle, sexuelle, émotionnelle ou financière qui abuse de sa position.",
      "numerique": "Usage responsable des réseaux sociaux, limites professionnelles en ligne.",
      "sanctions": "Procédure de fitness to practise ; obligation d'informer le régulateur d'une condamnation ou d'une sanction.",
      "singulier": "Devoir de candeur (dire et s'excuser en cas d'erreur) ; EDI proactive ; santé du praticien.",
      "niv": {
        "secret": 2,
        "mineurs": 1,
        "relations": 2,
        "numerique": 2,
        "sanctions": 2
      }
    },
    {
      "id": "irlande",
      "zone": "Irlande",
      "court": "Irlande",
      "nom": "Code of Professional Ethics, Psychological Society of Ireland (PSI)",
      "version": "5e révision, principe 4 modifié le 23 août 2025",
      "annee": 2025,
      "anciennes": [],
      "cat": "asso",
      "aSurveiller": true,
      "lien": "https://www.psychologicalsociety.ie/source/Governance/Code%20of%20Professional%20Ethics%20%28Aug%202025%29.pdf",
      "portee": "Lie les membres de la PSI. Le texte ne mentionne pas l'enregistrement légal que prépare CORU.",
      "structure": "4 principes, environ 128 clauses ; annexes : décision éthique en 7 étapes, typologie des parties prenantes",
      "principes": "Respect des droits et de la dignité ; compétence ; responsabilité ; intégrité",
      "secret": "Levée si la loi l'exige ou en cas de risque grave de préjudice ou de mort ; limites légales annoncées.",
      "mineurs": "Consentement vu comme un processus ; action sans consentement en urgence (menace suicidaire). Pas de section mineurs, seulement la capacité diminuée.",
      "relations": "Exploitation sexuelle interdite pendant et après ; relations doubles évitées ou encadrées.",
      "numerique": "Non traité (stockage et destruction des dossiers informatiques).",
      "sanctions": "Pas de procédure dans le texte ; le Board of Professional Conduct a été supprimé en 2019.",
      "singulier": "Procédure de décision inspirée du code canadien ; typologie des parties prenantes (bénéficiaire direct, sujet, etc.).",
      "niv": {
        "secret": 2,
        "mineurs": 0,
        "relations": 2,
        "numerique": 0,
        "sanctions": 0
      }
    },
    {
      "id": "pologne",
      "zone": "Pologne",
      "court": "Pologne",
      "nom": "Kodeks Etyczny Psychologa, Polskie Towarzystwo Psychologiczne (PTP)",
      "version": "Adopté le 2 décembre 2018 (remplace le code de 1991)",
      "annee": 2018,
      "anciennes": [
        1991
      ],
      "cat": "asso",
      "lien": "https://psych.org.pl/dla-psychologow/kodeks-etyczny",
      "portee": "Autorégulation : membres du PTP et signataires. Premier niveau d'un système à 3 niveaux (code de diagnostic adopté en 2023).",
      "structure": "4 chapitres, 17 articles, glossaire",
      "principes": "Bien de la personne (primum non nocere), dignité et autonomie, compétence, responsabilité, honnêteté, solidarité professionnelle",
      "secret": "Couvre jusqu'au fait même de consulter ; levée si danger grave ou obligation légale ; maintenu après le décès.",
      "mineurs": "Consentement libre et éclairé, représentant légal si capacité limitée. Pas de disposition propre aux mineurs.",
      "relations": "Pas de relation sexuelle pendant la relation professionnelle.",
      "numerique": "Non traité (sécurité des données électroniques).",
      "sanctions": "Droit d'être entendu ; procédure non décrite.",
      "singulier": "Le psychologue se pense comme son propre outil de travail ; droit du bénéficiaire de ne rien dire de lui-même ; le bien inclut l'appartenance culturelle.",
      "niv": {
        "secret": 2,
        "mineurs": 0,
        "relations": 2,
        "numerique": 0,
        "sanctions": 1
      }
    }
  ],
  "surveiller": [
    "Espagne : un nouveau code national est en préparation, avec des chapitres annoncés sur l'IA (avis de la CNMC du 1er juillet 2026).",
    "Irlande : un enregistrement légal des psychologues se prépare auprès de CORU, avec son propre code de conduite.",
    "EFPA : le Meta-Code révisé en 2025 annonce des révisions des codes nationaux."
  ],
  "nonCouverts": "Luxembourg (aucun code propre trouvé), Grèce, République tchèque, Hongrie, Roumanie, pays baltes et Balkans."
};
