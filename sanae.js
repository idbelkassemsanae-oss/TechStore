const produits = [
  { nom: "Robe Fleurie", categorie: "robes", tailles: ["S", "M", "L"] ,prix: 300,image:"https://th.bing.com/th/id/OIP.G8HGEVPBdIkxL06-aRfwiwAAAA?rs=1&pid=ImgDetMain"},
  { nom: "Robe Noire Classique", categorie: "robes",prix: 300, tailles: ["S", "M", "L"] ,image:"https://laudinne.com/images5/0816/robe-noire-classique-chic/robe-noire-classique-chic-19_7.jpg" },
  { nom: "Robe de Soirée", categorie: "robes",prix: 500, tailles: ["M", "L", "XL"],image:"https://th.bing.com/th/id/OIP.kYZHAZLubq9lXSttqFL-kQHaLH?rs=1&pid=ImgDetMain" },

  // T-shirts
  { nom: "T-shirt Blanc", categorie: "t-shirts",prix: 120, tailles: ["S", "M", "L", "XL"],image:"https://img.kwcdn.com/product/fancy/e5f2c409-22d6-474c-9a08-a59bd1110b60.jpg?imageView2/2/w/800/q/70/format/webp" },
  { nom: "T-shirt Graphique", categorie: "t-shirts",prix: 180, tailles: ["M", "L"],image:"https://i.pinimg.com/736x/20/07/54/2007549d444e74eb7c9590ed06179f1f.jpg" },
  { nom: "T-shirt Oversize", categorie: "t-shirts",prix: 180, tailles: ["L", "XL"],image:"https://i.pinimg.com/736x/40/2a/20/402a20ee898b764bc2cf572b4035b8ce.jpg" },

  // Pantalons
  { nom: "Pantalon Taille Haute", categorie: "pantalons", prix: 280,tailles: ["36", "38", "40"],image:"https://i.pinimg.com/736x/4a/35/9b/4a359b09352422fa2b96d7e3ff7729c2.jpg" },
  { nom: "Pantalon Jeans", categorie: "pantalons", prix: 250,tailles: ["36", "38", "40"],image:"https://i.pinimg.com/736x/6e/47/bb/6e47bb07b0a3550251749f86fe46fd5d.jpg" },
  { nom: "Pantalon Taille Haute En Tissu", categorie: "pantalons",prix: 240, tailles: ["38", "40", "42"],image:"https://i.pinimg.com/736x/69/fc/62/69fc6253959e3b83c8b2016c4f7c243b.jpg" },
  // Chemises
  { nom: "Chemise Blanche", categorie: "chemises",prix: 180, tailles: ["S", "M"],image:"https://i.pinimg.com/736x/1d/00/5c/1d005cc4696bb342fa5bfc9899b5c8e2.jpg" },
  { nom: "Chemise Satinée", categorie: "chemises", prix: 150,tailles: ["M", "L"],image:"https://i.pinimg.com/736x/a4/2f/24/a42f2442644251abac5ffd1accce3f6b.jpg"},

  // Ensembles
  { nom: "Ensemble Lin Beige", categorie: "ensembles",prix: 250, tailles: ["S", "M", "L"],image:"https://i.pinimg.com/736x/9e/3c/91/9e3c91873029ef0b8bbcdea6b45f0f4a.jpg"},
  { nom: "Ensemble Streetwear", categorie: "ensembles", prix: 300,tailles: ["M", "L"],image:"https://i.pinimg.com/736x/12/58/03/1258035ddf67cedebaa2240360e32c5a.jpg" },

  // Pyjamas
  { nom: "Pyjama Satin Rose", categorie: "pyjamas",prix: 230, tailles: ["S", "M"],image:"https://i.pinimg.com/736x/99/6c/45/996c45e6c1907359a3e0796979d383a8.jpg" },
  { nom: "Pyjama Douillet", categorie: "pyjamas", prix: 200,tailles: ["L", "XL"],image:"https://i.pinimg.com/736x/61/fe/5a/61fe5a99d1707b8d862c1952c9325ed7.jpg" },

  // Tailleurs
  { nom: "Tailleur Rose Poudré", categorie: "tailleurs",prix: 300, tailles: ["36", "38"],image:"https://i.pinimg.com/736x/29/ce/a2/29cea2e613115ad231dceab287816e91.jpg"},
  { nom: "Tailleur Noir", categorie: "tailleurs", prix: 350,tailles: ["38", "40", "42"],image:"https://i.pinimg.com/736x/41/36/29/413629c3d14950ecf0f5efc17dd92d87.jpg"},

  // Manteaux
  { nom: "Manteau Long Camel", categorie: "manteaux",prix: 300, tailles: ["M", "L", "XL"],image:"https://i.pinimg.com/736x/7d/e0/3e/7de03ef11fe27bf739b5c372554c4d4f.jpg" },
  { nom: "Manteau Court Laine", categorie: "manteaux",prix: 280,tailles: ["S", "M", "L"],image:"https://i.pinimg.com/736x/f8/f9/4f/f8f94ffb734032b293bfb8d9c3a5cacf.jpg"},

  // Vestes
  { nom: "Veste en Jean", categorie: "vestes",prix: 250, tailles: ["S", "M", "L"],image:"https://i.pinimg.com/736x/c9/8a/04/c98a041cbf86b956463709ae510d022b.jpg" },
  { nom: "Veste Simili Cuir", categorie: "vestes",prix: 250, tailles: ["M", "L"],image:"https://i.pinimg.com/736x/e3/a5/b8/e3a5b8281fbf6a8091ab50fa5c70631f.jpg" },

  // Sweats
  { nom: "Sweat Col Rond", categorie: "sweats",prix: 180, tailles: ["S", "M", "L"],image:"https://i.pinimg.com/736x/ae/3e/15/ae3e15c4ac8018b565203793f3a3c9c3.jpg" },
  { nom: "Sweat à Capuche", categorie: "sweats",prix: 230, tailles: ["L", "XL"],image:"https://i.pinimg.com/736x/ac/e0/54/ace054947c76424c8f6ccc24cb80343e.jpg"},
  // Jupes
  { nom: "Jupe Plisée", categorie: "jupes",prix: 250, tailles: ["S", "M", "L"],image:"https://i.pinimg.com/736x/f3/f6/ee/f3f6ee71f7900d2d1a6296f0002b9a47.jpg" },
  { nom: "Jupe En Jean", categorie: "jupes",prix: 200, tailles: ["S", "M"],image:"https://i.pinimg.com/736x/30/94/5b/30945bf4e529c4b8c18175b88922dca3.jpg"},
  // Combinaisons
  { nom: "Combinaison Noire", categorie: "combinaisons", prix: 300,tailles: ["S", "M", "L"],image:"https://i.pinimg.com/736x/02/6b/87/026b87d472b23d42bb4415f89f1766aa.jpg" },
  {nom: "Combinaison Fluide", categorie: "combinaisons",prix: 300, tailles: ["M", "L", "XL"],image:"https://i.pinimg.com/736x/57/af/4a/57af4a840097ec2cae6814fe66fd8383.jpg"}
];


let panier = [];

function afficherCatalogue() {
  document.getElementById("accueil").style.display = "none";
  document.getElementById("main-catalogue").style.display = "block";
  document.getElementById("categories").style.display = "block";
  document.getElementById("produits").style.display = "none";
  document.getElementById("panier").style.display = "none";
  document.getElementById("connexion").style.display = "none";
}

function filtrerCategorie(categorie) {
  const section = document.getElementById("produits");
  section.innerHTML = "";

  const filtres = produits.filter(p => p.categorie === categorie);

  filtres.forEach(p => {
    const div = document.createElement("div");
    div.className = "produit";
    div.innerHTML = `
      <img src="${p.image || 'placeholder.jpg'}" alt="${p.nom}">
      <h4>${p.nom}</h4>
      <label for="taille">Taille :</label>
      <select>
        ${p.tailles.map(taille => `<option>${taille}</option>`).join("")}
      </select>
      <p><strong>Prix :</strong> ${p.prix} dhs</p>
      <button onclick="ajouterAuPanier('${p.nom}', '${p.categorie}')">Ajouter au panier</button>
    `;
    section.appendChild(div);
  });

  section.style.display = "flex";
}

function ajouterAuPanier(nom, categorie) {
  const produit = produits.find(p => p.nom === nom && p.categorie === categorie);
  if (produit) {
    panier.push({
      nom: produit.nom,
      categorie: produit.categorie,
      prix: parseFloat(produit.prix)
    });
    alert(`${produit.nom} ajouté au panier.`);
  }
}

function afficherAcceuil() {
  document.getElementById("accueil").style.display = "block";
  document.getElementById("main-catalogue").style.display = "none";
  document.getElementById("panier").style.display = "none";
  document.getElementById("produits").style.display = "none";
  document.getElementById("connexion").style.display = "none";
}

function afficherPanier() {
  document.getElementById("accueil").style.display = "none";
  document.getElementById("main-catalogue").style.display = "none";
  document.getElementById("connexion").style.display = "none";
  document.getElementById("produits").style.display = "none";
  document.getElementById("panier").style.display = "block";

  const conteneur = document.getElementById("panier-contenu");
  conteneur.innerHTML = "";

  if (panier.length === 0) {
    conteneur.innerHTML = "<p>Votre panier est vide.</p>";
  } else {
    panier.forEach(item => {
      const div = document.createElement("div");
      div.textContent = `${item.nom} (${item.categorie}) - ${item.prix} dhs`;
      conteneur.appendChild(div);
    });
  }

  const total = panier.reduce((sum, item) => sum + item.prix, 0);
  document.getElementById("total-somme").textContent = `Total: ${total} dhs`;
}

function afficherConnexion() {
  document.getElementById("accueil").style.display = "none";
  document.getElementById("main-catalogue").style.display = "none";
  document.getElementById("panier").style.display = "none";
  document.getElementById("produits").style.display = "none";
  document.getElementById("connexion").style.display = "block";
}