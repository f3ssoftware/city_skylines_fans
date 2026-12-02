import type { Messages } from '../schema'

const fr: Messages = {
  meta: {
    title: 'Cities: Skylines',
    description:
      'Un guide fait par des fans de Cities: Skylines (2015) : ce qu’est le jeu, où l’acheter, et où se trouvent les mods et les codes.',
  },
  cover: {
    kicker: 'Un guide fait par des fans',
    credit: 'Développé par Colossal Order. Publié par Paradox Interactive.',
    disclaimer:
      'Un guide fait par des fans. Ce site n’est affilié ni à Colossal Order ni à Paradox Interactive.',
    lede: 'Un guide pour une première rencontre avec le jeu, et un repère pour celles et ceux qui y jouent déjà.',
  },
  nav: {
    contents: 'Sommaire',
    skip: 'Passer au premier chapitre',
    progress: 'Progression de la lecture',
  },
  ui: {
    chapter: 'Chapitre {n}',
    checked: 'Vérifié le {date}',
    opinion: 'Avis',
    storePage: 'Page de la boutique',
    modPage: 'Page du mod',
    furtherReading: 'Pour aller plus loin',
    editionDated: 'Cette édition du livre est datée du {date}.',
  },
  chapters: {
    cover: 'Couverture et sommaire',
    whatItIs: 'Qu’est-ce que Cities: Skylines',
    firstHour: 'Votre première heure',
    howACityWorks: 'Comment une ville fonctionne',
    editions: 'Éditions et extensions',
    download: 'Téléchargement et boutiques',
    mods: 'Mods',
    cheats: 'Triches et commandes',
    tips: 'Conseils quand une ville commence à flancher',
    colophon: 'Colophon',
  },
  whatItIs: {
    p0: 'Cities: Skylines (2015) est un jeu de gestion de ville. Vous décidez de ce qui se construit, de la façon dont les gens se déplacent, et si la ville peut se payer. Une zone est le type de bâtiment autorisé sur une parcelle : logements, commerces ou lieux de travail. Un service est quelque chose que la ville offre à ses habitants, comme l’électricité, l’eau, une école ou une caserne de pompiers. Le budget, c’est l’argent qui entre et l’argent que vous dépensez.',
    p1: 'Vous commencez avec un terrain. Vous tracez des routes, vous zonez des logements et des emplois, vous gardez les gens en mouvement, et une skyline apparaît. C’est le fantasme du jeu.',
    p2: 'Pendant la première heure, vous placez des routes et vous peignez des zones. La première soirée peut sembler douce. En dessous, c’est une simulation profonde, qui demande du temps, de la patience, et de l’intérêt pour la façon dont les systèmes s’emboîtent.',
    p3: 'On reste pour le trafic, les mods, l’allure d’une ville qui est clairement la sienne, et la longue habitude d’ajouter encore un quartier. Le trafic est le casse-tête de la circulation des gens et des marchandises sur les routes que vous avez construites. Un mod est un ajout fait par des fans, comme une route, un bâtiment ou un outil. Une extension est un complément officiel qui apporte un nouvel ensemble de systèmes. Sur PC, le Workshop est la bibliothèque Steam de ces mods.',
    p4: 'Ce livre reste sur ce jeu : comment une ville fonctionne, où l’acheter, et les mods et commandes que les joueurs cherchent.',
  },
  firstHour: {
    label: 'Première heure',
    intro:
      'Ce parcours est celui de Cities: Skylines (2015). Choisissez une étape. Elles suivent l’ordre de la première heure.',
    steps: {
      start: {
        title: 'Départ',
        text: 'Vous lancez une ville sur une carte vide. La carte est le terrain que la ville va occuper, et rien n’y est encore construit.',
      },
      roads: {
        title: 'Routes',
        text: 'Vous placez une route. Une route est la ligne que regardent les bâtiments, et le chemin des gens et des marchandises.',
      },
      zones: {
        title: 'Zones',
        text: 'Vous zonez des logements et des emplois le long de cette route. Une zone est le type de bâtiment autorisé sur une parcelle, donc des maisons peuvent pousser sur un tronçon et des lieux de travail sur un autre.',
      },
      services: {
        title: 'Services',
        text: 'Vous ajoutez les premiers services. Un service est quelque chose que la ville fournit et paie. L’électricité et l’eau viennent d’abord, parce que les bâtiments restent vides sans eux.',
      },
      arrival: {
        title: 'Arrivée',
        text: 'Vous regardez les gens arriver et le trafic commencer. Le trafic, ce sont ces habitants et ces livraisons qui empruntent les routes que vous avez placées.',
      },
      steady: {
        title: 'Stable',
        text: 'Vous vous en sortez bien à la fin de cette heure quand les ménages ont emménagé, que le budget — les recettes et les dépenses de la ville — tient encore, et que les routes sont animées plutôt que bloquées. Vous pouvez mettre en pause et choisir où ira le prochain quartier.',
      },
    },
  },
  systems: {
    label: 'Systèmes de la ville',
    intro:
      'Cities: Skylines (2015) repose sur cinq systèmes que vous touchez lors d’une soirée ordinaire. Choisissez-en un. La note dit ce que vous en faites.',
    items: {
      roads: {
        title: 'Routes',
        text: 'Vous tracez d’abord les routes. Une route est la ligne que regardent les bâtiments et le chemin des gens et des marchandises. Une route courte avec un carrefour suffit pour commencer. Les routes suivantes décident si la ville semble facile à traverser ou embouteillée.',
      },
      zones: {
        title: 'Zones',
        text: 'Une zone est le type de bâtiment autorisé sur une parcelle : logements, commerces ou lieux de travail. Vous peignez des zones le long de la route, et les bâtiments poussent tout seuls quand les gens les veulent. Vous ne placez pas chaque maison.',
      },
      services: {
        title: 'Services',
        text: 'Un service est quelque chose que la ville fournit, comme l’électricité, l’eau, une école ou une caserne de pompiers. Vous placez le bâtiment et vous le payez. Si la couverture s’arrête avant un quartier, ces bâtiments se plaignent.',
      },
      budget: {
        title: 'Budget',
        text: 'Le budget, c’est l’argent qui entre et l’argent qui sort. Les impôts viennent des zones que vous avez peintes. Les services dépensent cet argent chaque mois. Une ville qui construit des services plus vite qu’elle ne gagne de ménages se retrouve à court.',
      },
      traffic: {
        title: 'Circulation',
        text: 'La circulation est le casse-tête du déplacement des gens et des marchandises sur les routes que vous avez construites. Un bouchon veut dire trop de trajets sur le même carrefour. La réponse est un autre itinéraire, une autre route, ou des zones qui n’alimentent pas toutes le même croisement.',
      },
    },
  },
  editions: {
    intro:
      'Chaque fiche est une édition ou une extension officielle de Cities: Skylines. Ce livre la décrit. L’achat se fait sur la page de la boutique. Les extensions majeures sont ajoutées ici après vérification de la page de la boutique. Les prix sont laissés de côté exprès.',
    base: {
      summary:
        'Le jeu de base de 2015 : une carte vide, des routes, des zones, des services, un budget et de la circulation.',
      audience: 'Quelqu’un qui achète le jeu pour la première fois.',
    },
  },
  download: {
    n0: 'Sur PC, vous pouvez ajouter des mods, des changements faits par des fans qui se chargent avec votre ville. Sur une console, vous jouez l’édition que cette plateforme vend, et le Workshop ne fait pas partie de cette édition.',
    n1: 'Le Workshop est la bibliothèque de mods Steam pour Cities: Skylines sur PC. Vous vous abonnez à un mod là-bas, et il devient disponible dans le jeu.',
    opinion:
      'Achetez l’édition PC si vous voulez le Workshop. C’est la version à laquelle les joueurs continuent d’ajouter pendant des années. Une édition console est le jeu publié sur cette plateforme, sans cette bibliothèque.',
  },
  mods: {
    label: 'Types de mods',
    p0: 'Un mod est un changement fait par des fans dans Cities: Skylines : une route en plus, un bâtiment, un outil de carte, ou un décalage dans la simulation. Ce chapitre est une liste courte pour une seule lecture. La page du Workshop est la bibliothèque complète.',
    p1: 'Les mods de ce jeu se trouvent sur le Steam Workshop.',
    howTo: 'Comment installer un mod',
    s0: 'Ouvrez le Steam Workshop de Cities: Skylines et abonnez-vous au mod.',
    s1: 'Lancez le jeu et activez le mod.',
    s2: 'Si ces écrans ont bougé, la page du Workshop liée plus haut est le guide.',
    empty: 'Cette édition n’a pas encore de choix.',
    purposes: { traffic: 'Circulation', graphics: 'Graphismes', gameplay: 'Gameplay' },
  },
  cheats: {
    label: 'Triches et commandes',
    warning:
      'Les commandes et les mods de triche peuvent affecter les succès et les sauvegardes. Lisez cette note sur chaque entrée avant de vous en servir.',
    commandWarning:
      'Les entrées de ce groupe citent des commandes que le joueur tape. Elles peuvent affecter les succès et les sauvegardes.',
    empty: 'Cities: Skylines n’a pas encore d’entrées dans ce groupe.',
    modNote:
      'Les mods qui changent l’argent, les déblocages ou la simulation sont listés dans le chapitre des mods une fois un choix vérifié. D’ici là, ce groupe reste vide.',
    saveNote: 'Cela peut affecter les succès et les sauvegardes.',
    kinds: {
      builtIn: 'Options et jalons du jeu',
      command: 'Commandes de développeur et de console',
      mod: 'Mods',
    },
  },
  tips: {
    label: 'Quand une ville commence à flancher',
    budget: {
      title: 'Budget',
      failure:
        'La ville manque d’argent quand les services que vous avez placés coûtent chaque mois plus que ce que les impôts rapportent.',
      tryThis:
        'Mettez en pause les nouveaux chantiers et cherchez un service plus grand que le nombre de gens qui s’en servent.',
    },
    traffic: {
      title: 'Circulation',
      failure: 'Les bouchons s’accumulent là où trop de trajets passent par le même carrefour.',
      tryThis: 'Donnez à cette circulation un second itinéraire, au lieu d’élargir encore la même route.',
    },
    services: {
      title: 'Services',
      failure:
        'Les maisons se plaignent quand l’électricité, l’eau ou un service proche ne les atteint pas.',
      tryThis:
        'Suivez les bâtiments mécontents jusqu’au trou dans la couverture, et prolongez le service par-dessus.',
    },
  },
  reading: {
    wiki: 'Wiki de Cities: Skylines',
    patches: 'Notes de mise à jour de Cities: Skylines',
  },
  figures: {
    credit: 'Capture officielle de la boutique. Colossal Order / Paradox Interactive.',
    shore: 'Des maisons et des arbres au premier plan, et une skyline de gratte-ciel de l’autre côté de l’eau.',
    skyline: 'Des tours éclairées le long d’une rue au bord de l’eau, la nuit.',
    walkway: 'Une passerelle parmi les arbres, entre des immeubles de hauteur moyenne.',
    young: 'Une ville jeune, avec des bâtiments bas, des chemins de terre et des arbres.',
    bus: 'Un bus et des voitures à un arrêt, sur une large avenue.',
    routes: 'La carte de la ville, avec des lignes de trajet en couleur sur les rues.',
    roads: 'Des autoroutes, un rond-point et des îlots vus d’en haut.',
    station: 'Une gare avec un train rouge, des bus et des passerelles.',
    traffic: 'La vue du trafic, avec des routes du vert au jaune puis au rouge.',
    nightRoad: 'Des voitures sur une voie surélevée la nuit, avec des tours éclairées derrière.',
  },
  colophon: {
    disclaimer:
      'Ce site est fait par des fans. Il n’est pas affilié à Colossal Order ni à Paradox Interactive, il ne les cautionne pas et ne parle pas en leur nom.',
    imageRule:
      'Les images de ce livre se limitent aux captures du projet, aux visuels de presse utilisés dans leurs conditions, ou à des liens vers des pages officielles.',
    imageCredit: 'Les images de cette édition sont des captures officielles de la boutique de Cities: Skylines.',
  },
}

export default fr
