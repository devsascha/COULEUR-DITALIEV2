/* =====================================================================
   CARTE DE LA PIZZERIA « COULEUR D'ITALIE »
   ---------------------------------------------------------------------
   C'est le SEUL fichier à modifier pour changer la carte.

   Pour changer un prix : trouvez le plat (Ctrl+F dans votre éditeur),
   changez le nombre, enregistrez, puis rechargez la page.

   Règles simples :
   - Les prix s'écrivent avec un POINT : 12.50 (et pas 12,50).
   - Pizzas : [24 cm, 30 cm].
     Mettez null quand une taille n'existe pas (ex. Calzone).
   - Hors pizzas, prix: null affiche « Prix à demander ».
   - Plusieurs prix avec un nom : { "1/4": 3.00, "1/2": 5.00 }
   - vege: true  => la pizza apparaît avec le filtre « Végétarien ».
   - allergenes : affichés sur la page allergenes.html.
     null affiche « Demandez à l'équipe ».
   - icone : le petit dessin (emoji) affiché à côté de la catégorie.
   - Gardez bien les guillemets " " et les virgules en fin de ligne.
   ===================================================================== */

const RESTAURANT = {
  nom: "Couleur d'Italie",
  sousTitre: "Pizzeria",
  telephone: "05 61 26 42 56",
  adresse: "Centre commercial Clos Jacquin, rue du Gl Giraud, 31200 Toulouse",
  horaires: [
    "Ouvert 7j/7 sauf dimanche midi",
    "11h30 – 14h30 et 18h30 – 23h30"
  ],
  infos: [
    "Salle climatisée et terrasse",
    "Pâte à pizza faite maison tous les jours",
  ],
  // Mettez true SEULEMENT quand toute la liste des allergènes a été vérifiée
  // avec les recettes et les étiquettes : l'avertissement disparaît alors.
  allergenesVerifies: false,
  nouveau: "" // écrivez une annonce entre les guillemets pour afficher le bandeau
};

const CARTE = {

  surPlace: [
    {
      titre: "Formules midi « éco »",
      icone: "☀️",
      note: "Du lundi au samedi. Plat : steak ou escalope de poulet au choix.",
      plats: [
        { nom: "Salade verte + pizza Ø24 + café", prix: 13.00 },
        { nom: "Salade au choix (hors salade LOLO) + dessert OU café gourmand", prix: 13.00 },
        { nom: "Pizza Ø24 + dessert, OU plat + dessert, OU plat + 1/4 vin + café", prix: 16.00 },
        { nom: "Salade verte + 1/4 vin + pizza Ø24 OU plat + dessert + café", prix: 17.50 },
        { nom: "Salade au choix + pizza Ø24 OU plat + dessert OU café gourmand", prix: 17.50 }
      ]
    },
    {
      titre: "Formules midi « duo »",
      icone: "🍽️",
      note: "Du lundi au samedi.",
      plats: [
        { nom: "Croque et salade composée", description: "croque monsieur uniquement, +0,50 € pour les autres", prix: 11.50 },
        { nom: "Omelette et salade composée", prix: 11.50 },
        { nom: "1/2 pizza Ø30 et salade composée", prix: 14.00 }
      ]
    },
    {
      titre: "Pizzas",
      icone: "🍕",
      pizzas: true,
      tailles: ["24 cm", "30 cm"],
      groupes: [
        {
          titre: "Les traditionnelles",
          plats: [
            { nom: "Regina",   description: "tomate, jambon, emmental, olives", prix: [11.00, 14.00], allergenes: "gluten, lait" },
            { nom: "Royale",   description: "tomate, jambon, champignons, emmental, olives", prix: [12.00, 14.00], allergenes: "gluten, lait" },
            { nom: "Romaine",  description: "tomate, jambon, oeuf, emmental, olives", prix: [11.50, 14.00], allergenes: "gluten, lait, oeufs" },
            { nom: "Calzone",  description: "tomate, jambon, champignons, oeuf, emmental (chausson)", prix: [null, 14.00], allergenes: "gluten, lait, oeufs" },
            { nom: "Paysanne", description: "crème fraîche, oignon, lardons, emmental, olives", prix: [11.50, 14.00], allergenes: "gluten, lait" },
            { nom: "Ninie",    description: "crème fraîche, oignon, jambon, emmental, olives", prix: [11.50, 14.00], allergenes: "gluten, lait" }
          ]
        },
        {
          titre: "Les végétariennes",
          plats: [
            { nom: "Forestière", description: "tomate, champignons, ail, persil, emmental, olives", prix: [11.00, 13.50], vege: true, allergenes: "gluten, lait" },
            { nom: "Provençale", description: "tomate, champignons, poivron, aubergine, emmental, olives", prix: [12.00, 14.50], vege: true, allergenes: "gluten, lait" },
            { nom: "Margarita",  description: "tomate, emmental, olives", prix: [10.00, 12.50], vege: true, allergenes: "gluten, lait" },
            { nom: "Artichaut",  description: "tomate, artichaut, poivron, champignons, emmental, olives", prix: [11.50, 14.00], vege: true, allergenes: "gluten, lait" }
          ]
        },
        {
          titre: "Les fromagères",
          plats: [
            { nom: "Roquefort",  description: "crème fraîche, roquefort, noix, emmental, olives", prix: [12.00, 14.50], vege: true, allergenes: "gluten, lait, fruits à coque" },
            { nom: "Romano",     description: "crème fraîche, chèvre, champignons, emmental, olives", prix: [12.00, 14.50], vege: true, allergenes: "gluten, lait" },
            { nom: "3 Fromages", description: "crème fraîche, reblochon, mozzarella, emmental, olives", prix: [12.00, 14.50], vege: true, allergenes: "gluten, lait" },
            { nom: "4 Fromages", description: "crème fraîche, roquefort, mozzarella, chèvre, emmental, olives", prix: [12.50, 15.00], vege: true, allergenes: "gluten, lait" },
            { nom: "Savoyarde",  description: "crème fraîche, pommes de terre, oignon, lardons, reblochon, emmental, olives", prix: [13.00, 15.50], allergenes: "gluten, lait" },
            { nom: "Seguin",     description: "crème fraîche, chèvre, miel, emmental, olives", prix: [12.00, 14.50], vege: true, allergenes: "gluten, lait" },
            { nom: "Antonio",    description: "crème fraîche, chèvre, jambon, oignon, emmental, olives", prix: [12.00, 14.50], allergenes: "gluten, lait" }
          ]
        },
        {
          titre: "Les pizzas de la mer",
          plats: [
            { nom: "Sicilienne",    description: "tomate, anchois, oignon, emmental, olives", prix: [11.50, 14.00], allergenes: "gluten, lait, poisson" },
            { nom: "Napolitano",    description: "tomate, anchois, câpres, emmental, olives", prix: [11.00, 13.50], allergenes: "gluten, lait, poisson" },
            { nom: "Pétoncle",      description: "crème fraîche, tomate, noix de pétoncles, ail, persil, emmental, olives", prix: [13.00, 15.50], allergenes: "gluten, lait, mollusques" },
            { nom: "Thon",          description: "tomate, thon, oignon, emmental, olives", prix: [11.50, 14.00], allergenes: "gluten, lait, poisson" },
            { nom: "Fruits de mer", description: "tomate, crème fraîche, fruits de mer, ail, persil, emmental, olives", prix: [12.50, 15.00], allergenes: "gluten, lait, crustacés, mollusques, poisson" },
            { nom: "Saumon",        description: "crème fraîche, tomate, saumon fumé, emmental, olives", prix: [12.00, 14.50], allergenes: "gluten, lait, poisson" }
          ]
        },
        {
          titre: "Les spéciales",
          plats: [
            { nom: "Gersoise",    description: "crème fraîche, pomme de terre, oignon, gésiers, emmental, olives", prix: [12.50, 15.00], allergenes: "gluten, lait" },
            { nom: "Chorizo",     description: "tomate, chorizo, poivron, emmental, olives", prix: [11.50, 14.50], allergenes: "gluten, lait" },
            { nom: "Orientale",   description: "tomate, oignon, poivron, merguez, emmental, olives", prix: [11.50, 14.00], allergenes: "gluten, lait" },
            { nom: "Alsacienne",  description: "crème fraîche, oignon, lardons, pomme de terre, emmental, olives", prix: [12.50, 15.00], allergenes: "gluten, lait" },
            { nom: "Indienne",    description: "crème fraîche, curry, oignon, poulet, emmental, olives", prix: [12.50, 15.00], allergenes: "gluten, lait, moutarde, céleri" },
            { nom: "Hawaïenne",   description: "crème fraîche, poulet, ananas, emmental, olives", prix: [12.50, 15.00], allergenes: "gluten, lait" },
            { nom: "Bolognaise",  description: "tomate, bœuf haché, oignon, oeuf, emmental, olives", prix: [12.50, 15.00], allergenes: "gluten, lait, oeufs" },
            { nom: "Parmentière", description: "crème fraîche, bœuf haché, pomme de terre, oignon, emmental, olives", prix: [12.50, 15.00], allergenes: "gluten, lait" },
            { nom: "Fermière",    description: "crème fraîche, oignon, poivron, poulet, emmental, olives", prix: [12.50, 15.00], allergenes: "gluten, lait" },
            { nom: "Kebab",       description: "crème fraîche, oignon, kebab, emmental, olives", prix: [12.50, 15.00], allergenes: "gluten, lait, soja, moutarde" },
            { nom: "Gasconne",    description: "crème fraîche, pomme de terre, magret fumé maison, lardons, ail, persil, emmental, olives", prix: [12.50, 15.00], allergenes: "gluten, lait" }
          ]
        }
      ]
    },
    {
      titre: "Salades",
      icone: "🥗",
      plats: [
        { nom: "Salade verte", prix: 3.50, allergenes: "moutarde" },
        { nom: "Salade composée", description: "salade, thon, tomate, oeuf", prix: 10.00, allergenes: "oeufs, poisson, moutarde" },
        { nom: "Salade de chèvre chaud", description: "salade, oeuf, noix, olives noires, toast de chèvre", prix: 10.50, allergenes: "gluten, lait, oeufs, fruits à coque, moutarde" },
        { nom: "Salade César", description: "salade, tomate, oeuf, parmesan, tenders de poulet maison, sauce aigre-douce", prix: 12.00, allergenes: "gluten, lait, oeufs, soja, moutarde" },
        { nom: "Salade gersoise", description: "salade verte, tomate, oeuf, gésiers, magret fumé maison", prix: 12.00, allergenes: "oeufs, moutarde" },
        { nom: "Salade de nems", description: "salade verte, tomate, oeuf, nems poulet Vache qui rit, sauce aigre-douce", prix: 12.00, allergenes: "gluten, lait, oeufs, soja, moutarde" },
        { nom: "Salade LOLO", description: "salade, tomate, oeuf, 2 tenders maison, 1 nem maison, sauce aigre-douce", prix: 12.50, allergenes: "gluten, lait, oeufs, soja, moutarde" }
      ]
    },
    {
      titre: "Croques & petites faims",
      icone: "🥪",
      note: "Supplément salade verte avec un croque : +2,50 €",
      plats: [
        { nom: "Croque monsieur", prix: 4.00, allergenes: "gluten, lait" },
        { nom: "Croque madame / saumon / chèvre / roquefort", prix: 4.50, allergenes: "gluten, lait, oeufs (madame), poisson (saumon)" },
        { nom: "Nems poulet Vache qui rit", description: "l'unité", prix: 2.00, allergenes: "gluten, lait" },
        { nom: "Tenders de poulet", description: "l'unité", prix: 2.00, allergenes: "gluten, oeufs, lait" },
        { nom: "Portion de frites maison", description: "et sa mayonnaise maison", prix: 4.00, allergenes: "oeufs, moutarde" }
      ]
    },
    {
      titre: "Omelettes",
      icone: "🍳",
      note: "Supplément salade verte : +2,50 €",
      plats: [
        { nom: "Omelette nature", prix: 4.00, allergenes: "oeufs, lait" },
        { nom: "Omelette lardons, oignon, emmental", prix: 6.00, allergenes: "oeufs, lait" },
        { nom: "Omelette jambon, emmental", prix: 6.00, allergenes: "oeufs, lait" }
      ]
    },
    {
      titre: "Plats",
      icone: "🥩",
      note: "Accompagnement en plus : +2 €",
      plats: [
        { nom: "Plat du jour", description: "voir ardoise", prix: 15.00, allergenes: null },
        { nom: "Entrecôte de bœuf", description: "accompagnement au choix : riz, pâtes, frites ou haricots verts", prix: 19.50, allergenes: null },
        { nom: "Escalope de poulet à la plancha", description: "accompagnement au choix : riz, pâtes, frites ou haricots verts", prix: 14.00, allergenes: null },
        { nom: "Milanaise de poulet", description: "accompagnement au choix : riz, pâtes, frites ou haricots verts", prix: 15.00, allergenes: "gluten, oeufs" },
        { nom: "Hamburger steak haché frais", description: "frites maison", prix: 12.00, allergenes: "gluten, lait, oeufs, sésame, moutarde" },
        { nom: "Steak haché frais", description: "frites maison", prix: 12.00, allergenes: null },
        { nom: "Sauce forestière", description: "en supplément", prix: 2.00, allergenes: "lait" },
        { nom: "Sauce pesto", description: "en supplément", prix: 2.00, allergenes: "lait, fruits à coque" }
      ]
    },
    {
      titre: "Desserts",
      icone: "🍰",
      plats: [
        { nom: "Tiramisu", prix: 4.00, allergenes: "gluten, lait, oeufs" },
        { nom: "Banoffee", prix: 4.00, allergenes: "gluten, lait" },
        { nom: "Mousse au chocolat", prix: 4.00, allergenes: "lait, oeufs, soja" },
        { nom: "Crème brûlée", prix: 4.00, allergenes: "lait, oeufs" },
        { nom: "Brioche perdue", description: "au choix : Nutella, confiture de lait, miel ou sucre", prix: 4.00, allergenes: "gluten, lait, oeufs, fruits à coque et soja (Nutella)" },
        { nom: "Fondant au chocolat", prix: 4.00, allergenes: "gluten, lait, oeufs, soja" },
        { nom: "Assiette de fromage", description: "chèvre, reblochon, roquefort", prix: 4.00, allergenes: "lait" }
      ]
    },
    {
      titre: "Apéritifs",
      icone: "🍸",
      plats: [
        { nom: "Whisky 4 cl", prix: 4.50, allergenes: null },
        { nom: "Martini rouge 4 cl", prix: 3.00, allergenes: "sulfites" },
        { nom: "Martini blanc 4 cl", prix: 3.00, allergenes: "sulfites" },
        { nom: "Pastis, Ricard 2 cl", prix: 3.00, allergenes: null }
      ]
    },
    {
      titre: "Bières",
      icone: "🍺",
      plats: [
        { nom: "Desperados 33 cl", prix: null, allergenes: "gluten" },
        { nom: "Super Bock ou Heineken 25 cl", prix: 2.50, allergenes: "gluten" },
        { nom: "Bière pression (bière artisanale belge) 25 cl", prix: 3.50, allergenes: "gluten" }
      ]
    },
    {
      titre: "Boissons",
      icone: "🥤",
      plats: [
        { nom: "Red Bull", prix: 3.00, allergenes: null },
        { nom: "Lambrusco (rouge ou rosé)", prix: 12.00, allergenes: "sulfites" },
        { nom: "Vin rouge ou rosé (bouteille 75 cl)", prix: 12.00, allergenes: "sulfites" },
        { nom: "Vin rouge au pichet", prix: { "1/4": 3.00, "1/2": 5.00 }, allergenes: "sulfites" },
        { nom: "Vin rosé au pichet", prix: { "1/4": 3.00, "1/2": 5.00 }, allergenes: "sulfites" },
        { nom: "Soda, jus de fruits, eau gazeuse (boîte 33 cl)", prix: 2.00, allergenes: null },
        { nom: "Café", prix: 1.50, allergenes: null },
        { nom: "Verre de vin", prix: 2.50, allergenes: "sulfites" }
      ]
    }
  ]
};
