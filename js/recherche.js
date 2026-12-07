 
/* =========================================
   GHETTODZ — RECHERCHE GLOBALE
   FRANÇAIS / ANGLAIS / ARABE
========================================= */

(function () {
    "use strict";

    // =====================================
    // CATALOGUE DES PRODUITS
    // =====================================

    const produits = [

        // COLLECTION HOMME

        {
            id: "homme-urban",
            page: "2homme.html",
            image: "IMAGE/ensemble-01-noir.JPG",
            nom: "Ensemble Urban",
            prix: 6500,
            categorie: "Ensemble Homme",
            mots: "urban tracksuit men set طقم رجالي"
        },

        {
            id: "homme-street",
            page: "2homme.html",
            image: "IMAGE/ensemble-02.JPG",
            nom: "Ensemble Street",
            prix: 4900,
            categorie: "Ensemble Homme",
            mots: "streetwear tracksuit men set طقم"
        },

        {
            id: "homme-classic",
            page: "2homme.html",
            image: "IMAGE/ensemble-03.JPG",
            nom: "Ensemble Classic",
            prix: 7500,
            categorie: "Ensemble Homme",
            mots: "classic tracksuit men set طقم"
        },

        {
            id: "homme-premium",
            page: "2homme.html",
            image: "IMAGE/ensemble-04.JPG",
            nom: "Ensemble Premium",
            prix: 5500,
            categorie: "Ensemble Homme",
            mots: "premium tracksuit men set طقم فاخر"
        },

        {
            id: "homme-sport",
            page: "2homme.html",
            image: "IMAGE/ensemble-05.JPG",
            nom: "Ensemble Sport",
            prix: 3900,
            categorie: "Ensemble Sport Homme",
            mots: "sport tracksuit men set رياضي"
        },

        {
            id: "homme-tshirt-oversize",
            page: "2homme.html",
            image: "IMAGE/tshirt-01.jpg",
            nom: "T-shirt Oversize",
            prix: 3000,
            categorie: "T-shirt Homme",
            mots: "tee shirt tshirt oversized تي شيرت"
        },

        {
            id: "homme-basic",
            page: "2homme.html",
            image: "IMAGE/tshirt-02-noir.jpg",
            nom: "T-shirt Basic",
            prix: 2500,
            categorie: "T-shirt Homme",
            mots: "tee shirt tshirt basic تي شيرت"
        },

        {
            id: "homme-tshirt-premium",
            page: "2homme.html",
            image: "IMAGE/tshirt-03.jpg",
            nom: "T-shirt Premium",
            prix: 3500,
            categorie: "T-shirt Homme",
            mots: "tee shirt tshirt premium تي شيرت"
        },

        {
            id: "homme-cargo-urban",
            page: "2homme.html",
            image: "IMAGE/cargo-01.jpg",
            nom: "Cargo Urban",
            prix: 3500,
            categorie: "Pantalon Cargo Homme",
            mots: "cargo pants trousers pantalon سروال"
        },

        {
            id: "homme-cargo-classic",
            page: "2homme.html",
            image: "IMAGE/cargo-02.jpg",
            nom: "Cargo Classic",
            prix: 4000,
            categorie: "Pantalon Cargo Homme",
            mots: "cargo pants trousers pantalon سروال"
        },

        {
            id: "homme-cargo-premium",
            page: "2homme.html",
            image: "IMAGE/cargo-03.jpg",
            nom: "Cargo Premium",
            prix: 3500,
            categorie: "Pantalon Cargo Homme",
            mots: "cargo pants trousers pantalon سروال"
        },

        {
            id: "homme-hoodie-oversize",
            page: "2homme.html",
            image: "IMAGE/hoodie-01.jpg",
            nom: "Hoodie Oversize",
            prix: 3000,
            categorie: "Hoodie Homme",
            mots: "sweat sweatshirt pull capuche هودي"
        },

        {
            id: "homme-hoodie-premium",
            page: "2homme.html",
            image: "IMAGE/hoodie-02.jpg",
            nom: "Hoodie Premium",
            prix: 3500,
            categorie: "Hoodie Homme",
            mots: "sweat sweatshirt pull capuche هودي"
        },

        {
            id: "homme-sneakers-urban",
            page: "2homme.html",
            image: "IMAGE/sneakers-01.jpg",
            nom: "Sneakers Urban",
            prix: 6000,
            categorie: "Chaussures Homme",
            mots: "shoes sneakers baskets chaussures حذاء أحذية"
        },

        {
            id: "homme-sneakers-premium",
            page: "2homme.html",
            image: "IMAGE/sneakers-02.jpg",
            nom: "Sneakers Premium",
            prix: 6500,
            categorie: "Chaussures Homme",
            mots: "shoes sneakers baskets chaussures حذاء أحذية"
        },


        // COLLECTION FEMME

        {
            id: "femme-01",
            page: "3femme.html",
            image: "IMAGE/femme-ensemble-01.jpg",
            nom: "Ensemble Urban Chic",
            prix: 7500,
            categorie: "Ensemble Femme",
            mots: "women set outfit طقم نسائي"
        },

        {
            id: "femme-02",
            page: "3femme.html",
            image: "IMAGE/femme-ensemble-02.jpg",
            nom: "Ensemble Élégance Chocolat",
            prix: 5000,
            categorie: "Ensemble Femme",
            mots: "women set brown chocolate outfit طقم بني"
        },

        {
            id: "femme-03",
            page: "3femme.html",
            image: "IMAGE/femme-ensemble-03.jpg",
            nom: "Ensemble Casual Comfort",
            prix: 4500,
            categorie: "Ensemble Femme",
            mots: "women set casual outfit طقم نسائي"
        },

        {
            id: "femme-04",
            page: "3femme.html",
            image: "IMAGE/femme-ensemble-04.jpg",
            nom: "Ensemble Pure White",
            prix: 4900,
            categorie: "Ensemble Femme",
            mots: "women white set outfit طقم أبيض"
        },

        {
            id: "femme-05",
            page: "3femme.html",
            image: "IMAGE/femme-robe-05.jpg",
            nom: "Robe Élégance Bordeaux",
            prix: 5800,
            categorie: "Robe Femme",
            mots: "dress women bordeaux red فستان"
        },

        {
            id: "femme-06",
            page: "3femme.html",
            image: "IMAGE/femme-robe-06.jpg",
            nom: "Robe Pure Élégance",
            prix: 6500,
            categorie: "Robe Femme",
            mots: "dress women فستان"
        },

        {
            id: "femme-07",
            page: "3femme.html",
            image: "IMAGE/femme-robe-07.jpg",
            nom: "Robe Grace",
            prix: 6500,
            categorie: "Robe Femme",
            mots: "dress women فستان"
        },

        {
            id: "femme-08",
            page: "3femme.html",
            image: "IMAGE/femme-robe-08.jpg",
            nom: "Look Beige Prestige",
            prix: 6800,
            categorie: "Tenue Femme",
            mots: "beige outfit women look طقم بيج"
        },

        {
            id: "femme-09",
            page: "3femme.html",
            image: "IMAGE/femme-pantalon-09.jpg",
            nom: "Pantalon Urban Style",
            prix: 4500,
            categorie: "Pantalon Femme",
            mots: "trousers pants women سروال نسائي"
        },

        {
            id: "femme-10",
            page: "3femme.html",
            image: "IMAGE/femme-pantalon-10.jpg",
            nom: "Pantalon Wide Leg Chocolat",
            prix: 5800,
            categorie: "Pantalon Femme",
            mots: "wide leg pants trousers brown سروال"
        },

        {
            id: "femme-11",
            page: "3femme.html",
            image: "IMAGE/femme-pantalon-11.jpg",
            nom: "Ensemble Black Edition",
            prix: 6500,
            categorie: "Ensemble Femme",
            mots: "black outfit women set طقم أسود"
        },

        {
            id: "femme-12",
            page: "3femme.html",
            image: "IMAGE/femme-pantalon-12.jpg",
            nom: "Pantalon Blue Classic",
            prix: 6000,
            categorie: "Pantalon Femme",
            mots: "blue pants trousers سروال أزرق"
        },


        // NOUVEAUTÉS

        {
            id: "nouveaute-01",
            page: "4nouveautes.html",
            image: "IMAGE/nouvel-ensemble.jpg",
            nom: "Nouvel Ensemble",
            prix: 6500,
            categorie: "Nouveauté",
            mots: "new collection new set outfit طقم جديد"
        },

        {
            id: "nouveaute-02",
            page: "4nouveautes.html",
            image: "IMAGE/nouvelle-robe.jpg",
            nom: "Nouvelle Robe",
            prix: 7800,
            categorie: "Nouvelle Robe",
            mots: "new dress latest فستان جديد"
        },

        {
            id: "nouveaute-03",
            page: "4nouveautes.html",
            image: "IMAGE/nouvelle-veste.jpg",
            nom: "Nouvelle Veste",
            prix: 5000,
            categorie: "Nouvelle Veste",
            mots: "new jacket coat جاكيت جديد"
        },

        {
            id: "nouveaute-04",
            page: "4nouveautes.html",
            image: "IMAGE/nouveau-cargo.jpg",
            nom: "Nouveau Cargo",
            prix: 4900,
            categorie: "Nouveau Cargo",
            mots: "new cargo pants trousers سروال جديد"
        },


        // PROMOTIONS

        {
            id: "promo-01",
            page: "5promotions.html",
            image: "IMAGE/promo-tshirt.jpg",
            nom: "T-shirt Streetwear Homme",
            prix: 2000,
            ancien: 2500,
            categorie: "Promotion Homme",
            mots: "sale discount tee shirt tshirt تخفيض"
        },

        {
            id: "promo-02",
            page: "5promotions.html",
            image: "IMAGE/promo-hoodie.jpg",
            nom: "Hoodie Premium Homme",
            prix: 3500,
            ancien: 5000,
            categorie: "Promotion Homme",
            mots: "sale discount sweatshirt pull capuche تخفيض"
        },

        {
            id: "promo-03",
            page: "5promotions.html",
            image: "IMAGE/promo-cargo.jpg",
            nom: "Cargo Street Homme",
            prix: 3400,
            ancien: 4000,
            categorie: "Promotion Homme",
            mots: "sale discount pants trousers تخفيض سروال"
        },

        {
            id: "promo-04",
            page: "5promotions.html",
            image: "IMAGE/promo-tshirt-femme.jpg",
            nom: "T-shirt Streetwear Femme",
            prix: 2800,
            ancien: 3500,
            categorie: "Promotion Femme",
            mots: "sale discount women tee shirt تخفيض"
        },

        {
            id: "promo-05",
            page: "5promotions.html",
            image: "IMAGE/promo-hoodie-femme.jpg",
            nom: "Hoodie Premium Femme",
            prix: 3200,
            ancien: 4000,
            categorie: "Promotion Femme",
            mots: "sale discount women sweatshirt تخفيض"
        },

        {
            id: "promo-06",
            page: "5promotions.html",
            image: "IMAGE/promo-cargo-femme.jpg",
            nom: "Cargo Street Femme",
            prix: 3500,
            ancien: 4500,
            categorie: "Promotion Femme",
            mots: "sale discount women pants تخفيض سروال"
        }

    ];


    // =====================================
    // NORMALISATION DES MOTS
    // =====================================

    function normaliser(texte) {

        return String(texte || "")
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/[أإآ]/g, "ا")
            .replace(/ى/g, "ي")
            .replace(/ة/g, "ه")
            .replace(/[^\p{L}\p{N}]+/gu, " ")
            .trim();

    }


    // =====================================
    // TEXTES SELON LA LANGUE
    // =====================================

    const textes = {

        fr: {
            titre: "Résultats de recherche",
            vide: "Aucun produit trouvé.",
            placeholder: "Rechercher un produit..."
        },

        en: {
            titre: "Search results",
            vide: "No products found.",
            placeholder: "Search for a product..."
        },

        ar: {
            titre: "نتائج البحث",
            vide: "لم يتم العثور على منتجات.",
            placeholder: "ابحث عن منتج..."
        }

    };


    function obtenirLangue() {

        return localStorage.getItem("langueGHETTODZ") || "fr";

    }


    // =====================================
    // STYLE DE LA RECHERCHE
    // =====================================

    const style = document.createElement("style");

    style.textContent = `

        .gdz-search-results {

            position: absolute;
            z-index: 99999;
            top: calc(100% + 9px);
            left: 0;
            right: 0;

            max-height: 560px;
            overflow-y: auto;

            background: #101010;
            border: 1px solid #b99a42;
            border-radius: 12px;

            box-shadow: 0 12px 35px #000b;

            padding: 10px;

            display: none;

            color: #f5f1e6;

        }


        .gdz-search-results.ouvert {

            display: block;

        }


        .gdz-search-title {

            color: #d4af37;
            font-weight: 700;
            font-size: 13px;

            padding: 5px 7px 10px;

        }


        .gdz-search-item {

            display: flex;
            align-items: center;
            gap: 12px;

            padding: 9px;

            border-radius: 8px;
            text-decoration: none;

            color: inherit;

            border-bottom: 1px solid #ffffff18;

        }


        .gdz-search-item:hover {

            background: #ffffff12;
            outline: 1px solid #b99a42;

        }


        .gdz-search-item img {

            width: 62px;
            height: 70px;

            object-fit: contain;

            background: #191919;

            border-radius: 6px;

            flex-shrink: 0;

        }


        .gdz-search-info {

            display: flex;
            flex-direction: column;
            gap: 4px;

            min-width: 0;

        }


        .gdz-search-name {

            font-weight: 700;
            font-size: 14px;

        }


        .gdz-search-meta {

            font-size: 12px;
            color: #c9c2ae;

        }


        .gdz-search-price {

            color: #d4af37;
            font-weight: 700;
            font-size: 14px;

        }


        .gdz-search-empty {

            padding: 16px 8px;
            text-align: center;

            color: #d6d0c1;

        }


        .recherche {

            position: relative;

        }


        @media(max-width:480px) {

            .gdz-search-results {

                max-height: 60vh;

            }

            .gdz-search-item img {

                width: 52px;
                height: 60px;

            }

            .gdz-search-name {

                font-size: 13px;

            }

        }

    `;

    document.head.appendChild(style);


    // =====================================
    // INITIALISATION
    // =====================================

    function initialiserRecherche() {

        const input = document.getElementById("recherche-produit");

        const bouton =
            document.getElementById("bouton-recherche") ||
            document.querySelector(".recherche button");

        if (!input) return;

        const zone = input.closest(".recherche");

        if (!zone) return;

        if (zone.dataset.gdzSearchReady === "oui") return;

        zone.dataset.gdzSearchReady = "oui";


        // Zone des résultats

        const panel = document.createElement("div");

        panel.className = "gdz-search-results";

        panel.setAttribute("role", "listbox");

        zone.appendChild(panel);


        // Fermer les résultats

        function fermerRecherche() {

            panel.classList.remove("ouvert");

        }


        // =================================
        // AFFICHER LES RÉSULTATS
        // =================================

        function afficherResultats() {

            const recherche = normaliser(input.value);

            const langue = obtenirLangue();

            const traduction = textes[langue] || textes.fr;

            panel.replaceChildren();

            if (!recherche) {

                fermerRecherche();

                return;

            }


            const mots = recherche.split(/\s+/);


            const resultats = produits.filter(function (produit) {

                const contenu = normaliser(

                    produit.nom + " " +
                    produit.categorie + " " +
                    produit.mots + " " +
                    produit.prix

                );

                return mots.every(function (mot) {

                    return contenu.includes(mot);

                });

            });


            // Titre

            const titre = document.createElement("div");

            titre.className = "gdz-search-title";

            titre.textContent = traduction.titre;

            panel.appendChild(titre);


            // Aucun résultat

            if (resultats.length === 0) {

                const message = document.createElement("div");

                message.className = "gdz-search-empty";

                message.textContent = traduction.vide;

                panel.appendChild(message);

            }


            // Produits trouvés

            resultats.slice(0, 12).forEach(function (produit) {

                const lien = document.createElement("a");

                lien.className = "gdz-search-item";

                lien.href = "./" + produit.page + "#" + produit.id;


                // Image

                const image = document.createElement("img");

                image.src = produit.image;

                image.alt = produit.nom;

                image.loading = "lazy";


                // Informations

                const informations = document.createElement("span");

                informations.className = "gdz-search-info";


                const nom = document.createElement("span");

                nom.className = "gdz-search-name";

                nom.textContent = produit.nom;


                const categorie = document.createElement("span");

                categorie.className = "gdz-search-meta";

                categorie.textContent = produit.categorie;


                const prix = document.createElement("span");

                prix.className = "gdz-search-price";

                prix.textContent = produit.prix.toLocaleString("fr-FR") + " DA";


                informations.appendChild(nom);

                informations.appendChild(categorie);

                informations.appendChild(prix);


                lien.appendChild(image);

                lien.appendChild(informations);


                panel.appendChild(lien);

            });


            panel.classList.add("ouvert");

        }


        // =================================
        // ÉVÉNEMENTS
        // =================================

        input.addEventListener("input", afficherResultats);


        input.addEventListener("keydown", function (event) {

            if (event.key === "Escape") {

                fermerRecherche();

            }


            if (event.key === "Enter") {

                const premier = panel.querySelector("a");

                if (premier) {

                    event.preventDefault();

                    window.location.href = premier.href;

                }

            }

        });


        if (bouton) {

            bouton.addEventListener("click", afficherResultats);

        }


        document.addEventListener("click", function (event) {

            if (!zone.contains(event.target)) {

                fermerRecherche();

            }

        });


        // =================================
        // LANGUE
        // =================================

        const selectLangue = document.getElementById("choix-langue");

        function actualiserLangue() {

            const langue = obtenirLangue();

            const traduction = textes[langue] || textes.fr;

            input.placeholder = traduction.placeholder;

            if (input.value.trim()) {

                afficherResultats();

            }

        }


        if (selectLangue) {

            selectLangue.addEventListener("change", actualiserLangue);

        }

        actualiserLangue();


        // =================================
        // IDENTIFIANTS DES CARTES PRODUITS
        // =================================

        produits.forEach(function (produit) {

            const pageActuelle = location.pathname.split("/").pop();

            if (pageActuelle !== produit.page) return;


            const images = document.querySelectorAll(".ensemble-carte img");

            images.forEach(function (image) {

                if (
                    image.getAttribute("src") &&
                    image.getAttribute("src").toLowerCase() ===
                    produit.image.toLowerCase()
                ) {

                    const article = image.closest("article");

                    if (article && !article.id) {

                        article.id = produit.id;

                    }

                }

            });

        });


        // Aller à la carte du produit après ouverture de la page

        if (location.hash) {

            const id = decodeURIComponent(location.hash.substring(1));

            requestAnimationFrame(function () {

                const carte = document.getElementById(id);

                if (carte) {

                    carte.scrollIntoView({

                        behavior: "smooth",
                        block: "center"

                    });

                }

            });

        }

    }


    // =====================================
    // LANCEMENT
    // =====================================

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initialiserRecherche
        );

    } else {

        initialiserRecherche();

    }

})();
