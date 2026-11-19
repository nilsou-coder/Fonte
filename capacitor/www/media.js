/**
 * Fonte — média des exercices (démonstrations RepDB, chargées au clic)
 * ---------------------------------------------------------------------------
 * Fichier généré : fusionne ExerciseMediaService + ExerciseGifViewer (voir
 * leur documentation respective ci-dessous, conservée telle quelle) et la
 * configuration des 113/146 exercices couverts par une image RepDB
 * (repdb.co), chargée par le réseau (jamais stockée dans l'app — voir
 * demande explicite du 2026-11-19). 33 exercices restent sans média
 * ("Illustration indisponible"), fallback déjà géré par ExerciseGifViewer.
 *
 * Attribution obligatoire (licence RepDB Free-Tier v1.0) : affichée dans
 * l'onglet Profil (voir renderProfil, carte "Crédits").
 */

/**
 * ExerciseMediaService
 * ---------------------------------------------------------------------------
 * Service indépendant de toute source de médias. Son rôle : à partir d'un
 * identifiant d'exercice Fonte, résoudre une URL de média (GIF, image ou
 * vidéo) à afficher — sans jamais embarquer, télécharger en masse, ni
 * redistribuer une bibliothèque entière.
 *
 * Ce fichier ne contient AUCUNE URL de média réelle. Toutes les URLs
 * viennent du fichier de configuration (exercise_media_config.json), que
 * vous remplissez vous-même selon la source que vous choisissez et dont
 * vous acceptez les conditions.
 *
 * Changer de fournisseur (provider) ne nécessite aucune modification de ce
 * fichier ni de la correspondance d'exercices déjà réalisée : seul le JSON
 * de configuration change.
 */

(function (global) {
  "use strict";

  // ---------------------------------------------------------------------
  // Cache LRU minimal avec expiration (TTL)
  // ---------------------------------------------------------------------
  class LruTtlCache {
    constructor(maxEntries, ttlMs) {
      this.maxEntries = maxEntries;
      this.ttlMs = ttlMs;
      this.map = new Map(); // conserve l'ordre d'insertion/accès
    }

    get(key) {
      const entry = this.map.get(key);
      if (!entry) return undefined;
      if (Date.now() - entry.storedAt > this.ttlMs) {
        this.map.delete(key);
        return undefined;
      }
      // Remonter l'entrée en fin de Map = "récemment utilisée"
      this.map.delete(key);
      this.map.set(key, entry);
      return entry.value;
    }

    set(key, value) {
      if (this.map.has(key)) this.map.delete(key);
      this.map.set(key, { value, storedAt: Date.now() });
      while (this.map.size > this.maxEntries) {
        const oldestKey = this.map.keys().next().value;
        this.map.delete(oldestKey);
      }
    }

    clear() {
      this.map.clear();
    }
  }

  // ---------------------------------------------------------------------
  // Adaptateurs de fournisseur. Chacun expose resolve(exerciseId, config)
  // -> Promise<{ mediaType, url, source } | null>
  // Ajouter un nouveau fournisseur = ajouter un adaptateur ici, sans
  // toucher au reste du service.
  // ---------------------------------------------------------------------
  const PROVIDERS = {
    /**
     * "custom_urls" : les URLs sont déjà présentes dans le fichier de
     * configuration (clé par exercise_id). Aucun appel réseau n'est fait
     * par ce provider lui-même — l'URL sera simplement chargée par le
     * composant visuel (ExerciseGifViewer), comme n'importe quelle image.
     */
    custom_urls: {
      async resolve(exerciseId, config) {
        const entry = (config.exercises || {})[exerciseId];
        if (!entry || !entry.gif_url) return null;
        return {
          mediaType: entry.media_type || "gif",
          url: entry.gif_url,
          source: entry.gif_url_source || "non documentée",
        };
      },
    },

    /**
     * "musclewiki" : exemple d'adaptateur pour un fournisseur avec API
     * (clé API, endpoint). Nécessite config.apiKey et config.baseUrl.
     * Les détails exacts d'authentification/format de réponse doivent être
     * vérifiés auprès de MuscleWiki avant activation (voir rapport de
     * licences séparé) — ce squelette montre juste où brancher la logique.
     */
    musclewiki: {
      async resolve(exerciseId, config) {
        if (!config.apiKey || !config.baseUrl) {
          throw new Error("Configuration MuscleWiki incomplète (apiKey/baseUrl manquants)");
        }
        const mapping = (config.exercises || {})[exerciseId];
        if (!mapping || !mapping.remote_id) return null;
        const url = `${config.baseUrl}/exercises/${mapping.remote_id}/video`;
        return {
          mediaType: "video",
          url,
          source: "MuscleWiki API (streaming, pas de téléchargement local)",
        };
      },
    },

    /** "none" : aucun fournisseur actif — utile pour tester le fallback. */
    none: {
      async resolve() {
        return null;
      },
    },

    /**
     * "repdb_images" : fournisseur additionnel (n'affecte pas les autres).
     * Affiche une ou deux images STATIQUES ORIGINALES RepDB (repdb.co),
     * sous licence écrite gratuite (usage personnel/commercial en app,
     * attribution obligatoire — voir LICENSE-DATA.md du dépôt RepDB).
     * Aucune image n'est modifiée, recadrée, recolorée ni transformée en
     * GIF : elles sont servies exactement comme fournies par RepDB.
     * config.exercises[exerciseId] = { media_type: "image"|"image_pair",
     *   media_url: [{position, url}, ...], media_source, license_status }
     */
    repdb_images: {
      async resolve(exerciseId, config) {
        const entry = (config.exercises || {})[exerciseId];
        if (!entry || !entry.media_url || entry.media_url.length === 0) return null;
        return {
          mediaType: entry.media_type, // "image" ou "image_pair"
          url: entry.media_url, // liste de {position, url}
          source: entry.media_source || "RepDB (repdb.co)",
          licenseStatus: entry.license_status,
          attributionRequired: !!entry.attribution_required,
        };
      },
    },

    /**
     * "original_svg" : fournisseur additionnel (n'affecte pas les autres).
     * Affiche une animation SVG ORIGINALE (dessinée par nous, pas de média
     * tiers) représentant la famille de mouvement de l'exercice (squat,
     * charnière de hanche, etc.), quand aucun vrai GIF n'est disponible.
     * config.exercises[exerciseId].movement_family doit pointer vers une clé
     * de config.movementFamilySvg (chemin ou data-URI du SVG).
     */
    original_svg: {
      async resolve(exerciseId, config) {
        const entry = (config.exercises || {})[exerciseId];
        const family = entry && entry.movement_family;
        const svgMap = config.movementFamilySvg || {};
        if (!family || !svgMap[family]) return null;
        return {
          mediaType: "svg",
          url: svgMap[family],
          source: "Animation schématique originale (famille de mouvement : " + family + ")",
        };
      },
    },
  };

  class ExerciseMediaService {
    /**
     * @param {object} config - contenu de exercise_media_config.json
     */
    constructor(config) {
      this.config = config || {};
      const cacheCfg = this.config.cache || {};
      this.cache = new LruTtlCache(
        cacheCfg.maxEntries || 30,
        cacheCfg.ttlMs || 24 * 60 * 60 * 1000
      );
      this.inFlight = new Map(); // évite les doubles requêtes simultanées
    }

    /**
     * Charge la configuration depuis une URL ou un chemin local (fetch).
     */
    static async fromConfigUrl(url) {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`Impossible de charger la configuration média (${res.status})`);
      const config = await res.json();
      return new ExerciseMediaService(config);
    }

    /**
     * Change de fournisseur à chaud (ex: bascule custom_urls -> musclewiki)
     * sans recréer le service ni toucher au cache des autres exercices.
     */
    setProvider(providerName, extraConfig) {
      this.config = Object.assign({}, this.config, { provider: providerName }, extraConfig || {});
      this.cache.clear();
    }

    /**
     * Résout le média d'un exercice. Toujours résout (ne rejette jamais) :
     * en cas d'erreur ou d'absence, retourne un objet "fallback" exploitable
     * directement par le visualiseur.
     */
    async getMedia(exerciseId) {
      const cached = this.cache.get(exerciseId);
      if (cached) return cached;

      if (this.inFlight.has(exerciseId)) {
        return this.inFlight.get(exerciseId);
      }

      const promise = this._resolveWithFallback(exerciseId);
      this.inFlight.set(exerciseId, promise);
      try {
        const result = await promise;
        if (result.status === "ok") {
          this.cache.set(exerciseId, result);
        }
        return result;
      } finally {
        this.inFlight.delete(exerciseId);
      }
    }

    async _resolveWithFallback(exerciseId) {
      const providerName = this.config.provider || "none";
      const adapter = PROVIDERS[providerName];
      if (!adapter) {
        return this._fallback(exerciseId, `Fournisseur média inconnu : "${providerName}"`);
      }
      try {
        const resolved = await adapter.resolve(exerciseId, this.config);
        if (!resolved) {
          return this._fallback(exerciseId, "Aucun média configuré pour cet exercice");
        }
        return {
          status: "ok",
          exerciseId,
          mediaType: resolved.mediaType,
          url: resolved.url, // string (gif/video/svg) OU tableau [{position,url}] pour image_pair
          source: resolved.source,
          licenseStatus: resolved.licenseStatus,
          attributionRequired: resolved.attributionRequired,
        };
      } catch (err) {
        return this._fallback(exerciseId, `Erreur de résolution média : ${err.message}`);
      }
    }

    _fallback(exerciseId, reason) {
      const fb = this.config.fallback || {};
      return {
        status: "fallback",
        exerciseId,
        mediaType: "placeholder",
        message: fb.message || "Démonstration non disponible",
        reason,
      };
    }
  }

  global.ExerciseMediaService = ExerciseMediaService;
})(typeof window !== "undefined" ? window : globalThis);


/**
 * ExerciseGifViewer
 * ---------------------------------------------------------------------------
 * Composant d'affichage. Ne charge AUCUN média au chargement de la page :
 * le chargement se déclenche uniquement à l'ouverture de la fiche d'un
 * exercice (appel explicite de .open(exerciseId)), jamais en préchargement
 * massif. Ne télécharge jamais la bibliothèque complète : un seul média à
 * la fois, à la demande.
 *
 * Dépend de ExerciseMediaService (indépendant de la source du média).
 */

(function (global) {
  "use strict";

  class ExerciseGifViewer {
    /**
     * @param {HTMLElement} container - élément DOM où injecter le visualiseur
     * @param {ExerciseMediaService} mediaService
     */
    constructor(container, mediaService) {
      this.container = container;
      this.mediaService = mediaService;
      this.currentExerciseId = null;
      this.container.classList.add("exercise-gif-viewer");
      this._renderIdle();
    }

    _setContent(html) {
      this.container.innerHTML = html;
    }

    _renderIdle() {
      this._setContent(
        `<div class="egv-idle" aria-hidden="true"></div>`
      );
    }

    _renderLoading() {
      this._setContent(
        `<div class="egv-loading" role="status" aria-live="polite">
           <div class="egv-spinner"></div>
           <p>Chargement de la démonstration…</p>
         </div>`
      );
    }

    _renderFallback(message) {
      this._setContent(
        `<div class="egv-fallback" role="status">
           <div class="egv-fallback-icon">🏋️</div>
           <p>${this._escape(message || "Démonstration non disponible pour le moment.")}</p>
         </div>`
      );
    }

    _renderMedia(media) {
      // Bug corrigé : chaque appel ajoutait un nouvel écouteur
      // "egv-media-error" sur this.container SANS retirer celui d'un appel
      // précédent (le conteneur persiste entre deux ouvertures, seul son
      // contenu est remplacé) — un exercice ouvert puis un autre dont le
      // média échoue pouvait déclencher le fallback de PLUSIEURS exercices
      // à la fois (écouteurs accumulés). On retire l'ancien avant d'en
      // attacher un nouveau à chaque rendu.
      if (this._errorHandler) {
        this.container.removeEventListener("egv-media-error", this._errorHandler);
        this._errorHandler = null;
      }
      // Cas additionnel : une ou deux images statiques originales (RepDB),
      // affichées exactement telles que fournies (aucune transformation).
      if (media.mediaType === "image_pair" && Array.isArray(media.url)) {
        const figures = media.url
          .map((item) => {
            const label = item.position ? `<p class="egv-position-label">${this._escape(item.position)}</p>` : "";
            return `<div class="egv-pair-item">
                       <img class="egv-media egv-media-pair" src="${this._escape(item.url)}" alt="${this._escape(item.position || "Démonstration")}"
                            onerror="var c=this.closest('.exercise-gif-viewer'); if (c) c.dispatchEvent(new Event('egv-media-error'))" />
                       ${label}
                     </div>`;
          })
          .join("");
        this._setContent(
          `<div class="egv-pair-container">${figures}</div>
           <p class="egv-source">Source : ${this._escape(media.source || "non précisée")}${media.attributionRequired ? " (attribution requise)" : ""}</p>`
        );
        this._errorHandler = () => this._renderFallback("Le média n'a pas pu être chargé (lien invalide ou indisponible).");
        this.container.addEventListener("egv-media-error", this._errorHandler, { once: true });
        return;
      }
      if (media.mediaType === "image" && Array.isArray(media.url)) {
        const single = media.url[0];
        this._setContent(
          `<img class="egv-media" src="${this._escape(single.url)}" alt="Démonstration de l'exercice"
                onerror="var c=this.closest('.exercise-gif-viewer'); if (c) c.dispatchEvent(new Event('egv-media-error'))" />
           <p class="egv-source">Source : ${this._escape(media.source || "non précisée")}${media.attributionRequired ? " (attribution requise)" : ""}</p>`
        );
        this._errorHandler = () => this._renderFallback("Le média n'a pas pu être chargé (lien invalide ou indisponible).");
        this.container.addEventListener("egv-media-error", this._errorHandler, { once: true });
        return;
      }

      const srcAttr = this._escape(media.url);
      if (media.mediaType === "video") {
        this._setContent(
          `<video class="egv-media" src="${srcAttr}" autoplay loop muted playsinline
                  onerror="var c=this.closest('.exercise-gif-viewer'); if (c) c.dispatchEvent(new Event('egv-media-error'))">
           </video>
           <p class="egv-source">Source : ${this._escape(media.source || "non précisée")}</p>`
        );
      } else {
        // gif ou image : une balise <img> suffit, le navigateur anime le GIF nativement
        this._setContent(
          `<img class="egv-media" src="${srcAttr}" alt="Démonstration animée de l'exercice"
                onerror="var c=this.closest('.exercise-gif-viewer'); if (c) c.dispatchEvent(new Event('egv-media-error'))" />
           <p class="egv-source">Source : ${this._escape(media.source || "non précisée")}</p>`
        );
      }
      this._errorHandler = () => this._renderFallback("Le média n'a pas pu être chargé (lien invalide ou indisponible).");
      this.container.addEventListener("egv-media-error", this._errorHandler, { once: true });
    }

    _escape(str) {
      const div = document.createElement("div");
      div.textContent = String(str == null ? "" : str);
      return div.innerHTML;
    }

    /**
     * Point d'entrée : à appeler au clic sur un exercice / à l'ouverture de
     * sa fiche. Idempotent — ouvrir deux fois le même exercice ne relance
     * pas de requête grâce au cache du service.
     */
    async open(exerciseId) {
      this.currentExerciseId = exerciseId;
      this._renderLoading();

      const result = await this.mediaService.getMedia(exerciseId);

      // Protection contre les ouvertures rapides successives : si l'utilisateur
      // a déjà changé d'exercice pendant le chargement, on ignore ce résultat.
      if (this.currentExerciseId !== exerciseId) return;

      if (result.status === "ok") {
        this._renderMedia(result);
      } else {
        this._renderFallback(result.message);
      }
    }

    close() {
      this.currentExerciseId = null;
      this._renderIdle();
    }
  }

  global.ExerciseGifViewer = ExerciseGifViewer;
})(typeof window !== "undefined" ? window : globalThis);


/* --- Configuration des médias (RepDB, URLs réseau — voir en-tête) --- */
var FONTE_MEDIA_CONFIG = {
  "provider": "repdb_images",
  "exercises": {
    "goblet_squat": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://raw.githubusercontent.com/yuhonas/free-exercise-db/f00c92c7dcf1216a928a52c3706c7ce8e2f71ed5/exercises/Goblet_Squat/0.jpg"
        },
        {
          "position": "Position 2",
          "url": "https://raw.githubusercontent.com/yuhonas/free-exercise-db/f00c92c7dcf1216a928a52c3706c7ce8e2f71ed5/exercises/Goblet_Squat/1.jpg"
        }
      ],
      "media_source": "free-exercise-db (yuhonas, GitHub) — Unlicense",
      "license_status": "Unlicense — domaine public, aucune attribution requise",
      "attribution_required": false
    },
    "front_rack_squat": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/one-arm-kettlebell-front-squat-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/one-arm-kettlebell-front-squat-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "reverse_lunge": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/kettlebell-reverse-lunge-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/kettlebell-reverse-lunge-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "split_squat": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/kettlebell-bulgarian-split-squat-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/kettlebell-bulgarian-split-squat-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "lateral_lunge": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/kettlebell-rotational-lunge-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/kettlebell-rotational-lunge-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "step_up": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/kb-step-up-to-balance-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/kb-step-up-to-balance-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "kb_deadlift": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/kettlebell-deadlift-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/kettlebell-deadlift-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "kb_romanian_deadlift": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Start",
          "url": "https://raw.githubusercontent.com/MarvinNazari/exercise-images/2786aefa4b36a08faeca8114e0d1eb0af3ef6732/images/kettlebell-romanian-deadlift/start.webp"
        },
        {
          "position": "End",
          "url": "https://raw.githubusercontent.com/MarvinNazari/exercise-images/2786aefa4b36a08faeca8114e0d1eb0af3ef6732/images/kettlebell-romanian-deadlift/end.webp"
        }
      ],
      "media_source": "MarvinNazari/exercise-images (GitHub) — CC0 1.0",
      "license_status": "CC0 1.0 Universal — domaine public, aucune attribution requise",
      "attribution_required": false
    },
    "b_stance_rdl": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/one-arm-single-leg-kettlebell-romanian-deadlift-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/one-arm-single-leg-kettlebell-romanian-deadlift-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "single_leg_rdl": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/one-arm-single-leg-kettlebell-romanian-deadlift-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/one-arm-single-leg-kettlebell-romanian-deadlift-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "two_hand_kb_swing": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Start",
          "url": "https://exercise-dataset.com/images/flat/kettlebell-swing-start.webp"
        },
        {
          "position": "Peak",
          "url": "https://exercise-dataset.com/images/flat/kettlebell-swing-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "single_arm_kb_swing": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/one-arm-kettlebell-swing-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/one-arm-kettlebell-swing-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "glute_bridge": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/one-arm-kettlebell-floor-glute-bridge-press-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/one-arm-kettlebell-floor-glute-bridge-press-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "single_leg_glute_bridge": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/single-leg-glute-bridge-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/single-leg-glute-bridge-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "kb_clean": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://raw.githubusercontent.com/yuhonas/free-exercise-db/f00c92c7dcf1216a928a52c3706c7ce8e2f71ed5/exercises/One-Arm_Kettlebell_Clean/0.jpg"
        },
        {
          "position": "Position 2",
          "url": "https://raw.githubusercontent.com/yuhonas/free-exercise-db/f00c92c7dcf1216a928a52c3706c7ce8e2f71ed5/exercises/One-Arm_Kettlebell_Clean/1.jpg"
        }
      ],
      "media_source": "free-exercise-db (yuhonas, GitHub) — Unlicense",
      "license_status": "Unlicense — domaine public, aucune attribution requise",
      "attribution_required": false
    },
    "wall_pushup": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/wall-push-ups-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/wall-push-ups-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "incline_pushup": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/incline-push-ups-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/incline-push-ups-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "knee_pushup": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/knee-push-ups-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/knee-push-ups-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "standard_pushup": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/banded-push-up-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/banded-push-up-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "close_grip_pushup": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/close-grip-push-ups-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/close-grip-push-ups-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "kb_floor_press": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/one-arm-kettlebell-floor-press-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/one-arm-kettlebell-floor-press-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "half_kneeling_press": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/double-kettlebell-overhead-press-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/double-kettlebell-overhead-press-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "strict_overhead_press": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/double-kettlebell-overhead-press-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/double-kettlebell-overhead-press-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "pike_pushup": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Start",
          "url": "https://raw.githubusercontent.com/MarvinNazari/exercise-images/2786aefa4b36a08faeca8114e0d1eb0af3ef6732/images/pike-push-up/start.webp"
        },
        {
          "position": "End",
          "url": "https://raw.githubusercontent.com/MarvinNazari/exercise-images/2786aefa4b36a08faeca8114e0d1eb0af3ef6732/images/pike-push-up/end.webp"
        }
      ],
      "media_source": "MarvinNazari/exercise-images (GitHub) — CC0 1.0",
      "license_status": "CC0 1.0 Universal — domaine public, aucune attribution requise",
      "attribution_required": false
    },
    "push_press": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/one-arm-kettlebell-push-press-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/one-arm-kettlebell-push-press-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "goblet_press": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/double-kettlebell-overhead-press-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/double-kettlebell-overhead-press-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "kettlebell_halo": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/kettlebell-halo-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/kettlebell-halo-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "supported_one_arm_row": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/one-arm-kettlebell-row-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/one-arm-kettlebell-row-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "unsupported_one_arm_row": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/one-arm-kettlebell-row-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/one-arm-kettlebell-row-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "pull_up": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/pull-up-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/pull-up-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "chin_up": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/chin-ups-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/chin-ups-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "scapular_pull_up": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/scapular-pull-ups-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/scapular-pull-ups-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "negative_pull_up": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/negative-pull-ups-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/negative-pull-ups-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "dead_hang": {
      "media_type": "image",
      "media_url": [
        {
          "position": null,
          "url": "https://exercise-dataset.com/images/flat/dead-hang-main.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "forearm_plank": {
      "media_type": "image",
      "media_url": [
        {
          "position": "Hold",
          "url": "https://raw.githubusercontent.com/MarvinNazari/exercise-images/2786aefa4b36a08faeca8114e0d1eb0af3ef6732/images/plank/hold.webp"
        }
      ],
      "media_source": "MarvinNazari/exercise-images (GitHub) — CC0 1.0",
      "license_status": "CC0 1.0 Universal — domaine public, aucune attribution requise",
      "attribution_required": false
    },
    "side_plank": {
      "media_type": "image",
      "media_url": [
        {
          "position": null,
          "url": "https://exercise-dataset.com/images/flat/side-plank-main.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "dead_bug": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/dead-bug-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/dead-bug-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "bird_dog": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/bird-dog-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/bird-dog-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "hollow_hold": {
      "media_type": "image",
      "media_url": [
        {
          "position": null,
          "url": "https://exercise-dataset.com/images/flat/hollow-body-hold-main.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "reverse_crunch": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/reverse-crunches-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/reverse-crunches-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "plank_shoulder_tap": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Start",
          "url": "https://raw.githubusercontent.com/MarvinNazari/exercise-images/2786aefa4b36a08faeca8114e0d1eb0af3ef6732/images/plank-shoulder-tap/start.webp"
        },
        {
          "position": "End",
          "url": "https://raw.githubusercontent.com/MarvinNazari/exercise-images/2786aefa4b36a08faeca8114e0d1eb0af3ef6732/images/plank-shoulder-tap/end.webp"
        }
      ],
      "media_source": "MarvinNazari/exercise-images (GitHub) — CC0 1.0",
      "license_status": "CC0 1.0 Universal — domaine public, aucune attribution requise",
      "attribution_required": false
    },
    "hanging_knee_raise": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/hanging-knee-raise-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/hanging-knee-raise-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "half_kneeling_row": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/one-arm-kettlebell-row-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/one-arm-kettlebell-row-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "loaded_reverse_lunge": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/kettlebell-reverse-lunge-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/kettlebell-reverse-lunge-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "air_squat": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/bodyweight-squat-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/bodyweight-squat-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "bulgarian_split_squat": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/kettlebell-bulgarian-split-squat-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/kettlebell-bulgarian-split-squat-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "forward_lunge": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/kettlebell-rotational-lunge-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/kettlebell-rotational-lunge-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "double_kb_front_squat": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/one-arm-kettlebell-front-squat-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/one-arm-kettlebell-front-squat-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "sumo_squat": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Start",
          "url": "https://exercise-dataset.com/images/flat/goblet-squat-start.webp"
        },
        {
          "position": "Peak",
          "url": "https://exercise-dataset.com/images/flat/goblet-squat-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "loaded_walking_lunge": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/kettlebell-rotational-lunge-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/kettlebell-rotational-lunge-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "assisted_pistol_squat": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/pistol-squat-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/pistol-squat-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "alternating_jump_lunge": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/lunge-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/lunge-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "isometric_squat_hold": {
      "media_type": "image",
      "media_url": [
        {
          "position": null,
          "url": "https://exercise-dataset.com/images/flat/squat-hold-main.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "kb_snatch": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://raw.githubusercontent.com/yuhonas/free-exercise-db/f00c92c7dcf1216a928a52c3706c7ce8e2f71ed5/exercises/One-Arm_Kettlebell_Snatch/0.jpg"
        },
        {
          "position": "Position 2",
          "url": "https://raw.githubusercontent.com/yuhonas/free-exercise-db/f00c92c7dcf1216a928a52c3706c7ce8e2f71ed5/exercises/One-Arm_Kettlebell_Snatch/1.jpg"
        }
      ],
      "media_source": "free-exercise-db (yuhonas, GitHub) — Unlicense",
      "license_status": "Unlicense — domaine public, aucune attribution requise",
      "attribution_required": false
    },
    "single_leg_rdl_contralateral_load": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/kettlebell-single-leg-deadlift-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/kettlebell-single-leg-deadlift-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "american_swing": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/kettlebell-swing-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/kettlebell-swing-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "hip_thrust": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/kettlebell-hip-thrust-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/kettlebell-hip-thrust-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "prone_back_extension": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/back-extension-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/back-extension-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "sumo_deadlift": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/kettlebell-sumo-deadlift-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/kettlebell-sumo-deadlift-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "offset_load_deadlift": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/kettlebell-deadlift-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/kettlebell-deadlift-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "single_leg_rdl_staggered_foot": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/kettlebell-single-leg-deadlift-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/kettlebell-single-leg-deadlift-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "decline_pushup": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/decline-push-up-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/decline-push-up-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "archer_pushup": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/archer-push-ups-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/archer-push-ups-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "tall_kneeling_press": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/double-kettlebell-overhead-press-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/double-kettlebell-overhead-press-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "overhead_triceps_extension": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/kettlebell-overhead-tricep-extension-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/kettlebell-overhead-tricep-extension-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "double_kb_floor_press": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/kettlebell-floor-press-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/kettlebell-floor-press-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "goblet_floor_press": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/kettlebell-floor-press-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/kettlebell-floor-press-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "kb_skull_crusher": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/kettlebell-skull-crusher-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/kettlebell-skull-crusher-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "commando_pull_up": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/commando-pull-up-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/commando-pull-up-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "double_kb_bilateral_row": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/double-kettlebell-row-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/double-kettlebell-row-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "kneeling_two_hand_row": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/one-arm-kettlebell-row-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/one-arm-kettlebell-row-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "mid_range_isometric_hang": {
      "media_type": "image",
      "media_url": [
        {
          "position": null,
          "url": "https://exercise-dataset.com/images/flat/flexed-arm-hang-main.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "wide_grip_pull_up": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/wide-grip-pull-ups-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/wide-grip-pull-ups-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "neutral_grip_pull_up": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/neutral-grip-pull-ups-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/neutral-grip-pull-ups-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "flexed_arm_hang": {
      "media_type": "image",
      "media_url": [
        {
          "position": null,
          "url": "https://exercise-dataset.com/images/flat/flexed-arm-hang-main.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "kb_shrug": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/kettlebell-shrug-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/kettlebell-shrug-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "strict_toes_to_bar": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/toes-to-bar-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/toes-to-bar-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "turkish_get_up": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Start",
          "url": "https://raw.githubusercontent.com/MarvinNazari/exercise-images/2786aefa4b36a08faeca8114e0d1eb0af3ef6732/images/turkish-get-up/start.webp"
        },
        {
          "position": "End",
          "url": "https://raw.githubusercontent.com/MarvinNazari/exercise-images/2786aefa4b36a08faeca8114e0d1eb0af3ef6732/images/turkish-get-up/end.webp"
        },
        {
          "position": "Mid",
          "url": "https://raw.githubusercontent.com/MarvinNazari/exercise-images/2786aefa4b36a08faeca8114e0d1eb0af3ef6732/images/turkish-get-up/mid.webp"
        }
      ],
      "media_source": "MarvinNazari/exercise-images (GitHub) — CC0 1.0",
      "license_status": "CC0 1.0 Universal — domaine public, aucune attribution requise",
      "attribution_required": false
    },
    "overhead_carry": {
      "media_type": "image",
      "media_url": [
        {
          "position": null,
          "url": "https://exercise-dataset.com/images/flat/double-kettlebell-overhead-carry-main.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "russian_twist": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/kettlebell-russian-twist-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/kettlebell-russian-twist-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "v_up": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/v-ups-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/v-ups-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "controlled_mountain_climber": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/mountain-climbers-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/mountain-climbers-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "floor_l_sit": {
      "media_type": "image",
      "media_url": [
        {
          "position": null,
          "url": "https://exercise-dataset.com/images/flat/l-sit-main.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "trx_assisted_single_leg_squat": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/trx-pistol-squat-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/trx-pistol-squat-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "trx_assisted_pistol_squat": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/trx-pistol-squat-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/trx-pistol-squat-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "trx_reverse_lunge": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/reverse-lunge-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/reverse-lunge-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "trx_bulgarian_split_squat": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/bulgarian-split-squat-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/bulgarian-split-squat-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "trx_hamstring_curl": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/trx-hamstring-curl-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/trx-hamstring-curl-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "trx_hamstring_curl_unilateral": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/trx-hamstring-curl-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/trx-hamstring-curl-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "trx_hip_bridge": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/stability-ball-hip-bridge-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/stability-ball-hip-bridge-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "trx_plank": {
      "media_type": "image",
      "media_url": [
        {
          "position": null,
          "url": "https://exercise-dataset.com/images/flat/trx-plank-main.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "trx_pike": {
      "media_type": "image",
      "media_url": [
        {
          "position": null,
          "url": "https://exercise-dataset.com/images/flat/trx-plank-main.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "trx_row": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/trx-row-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/trx-row-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "trx_row_unilateral": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/trx-row-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/trx-row-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "trx_biceps_curl": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/trx-bicep-curl-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/trx-bicep-curl-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "trx_chest_press": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/trx-chest-press-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/trx-chest-press-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "trx_chest_press_unilateral": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/trx-chest-press-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/trx-chest-press-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "trx_triceps_press": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/trx-tricep-extension-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/trx-tricep-extension-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "trx_chest_fly": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/trx-chest-press-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/trx-chest-press-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "hand_release_pushup": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/banded-push-up-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/banded-push-up-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "kneeling_hand_release_pushup": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/banded-push-up-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/banded-push-up-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "up_down_plank": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Start",
          "url": "https://raw.githubusercontent.com/MarvinNazari/exercise-images/2786aefa4b36a08faeca8114e0d1eb0af3ef6732/images/plank-up-down/start.webp"
        },
        {
          "position": "End",
          "url": "https://raw.githubusercontent.com/MarvinNazari/exercise-images/2786aefa4b36a08faeca8114e0d1eb0af3ef6732/images/plank-up-down/end.webp"
        }
      ],
      "media_source": "MarvinNazari/exercise-images (GitHub) — CC0 1.0",
      "license_status": "CC0 1.0 Universal — domaine public, aucune attribution requise",
      "attribution_required": false
    },
    "bear_plank_shoulder_tap": {
      "media_type": "image",
      "media_url": [
        {
          "position": null,
          "url": "https://exercise-dataset.com/images/flat/bear-plank-hold-main.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "dumbbell_lateral_raise": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/double-kettlebell-clean-and-press-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/double-kettlebell-clean-and-press-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "dumbbell_rear_delt_fly": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/double-kettlebell-rear-delt-row-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/double-kettlebell-rear-delt-row-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "dumbbell_front_raise_two_hands": {
      "media_type": "image",
      "media_url": [
        {
          "position": null,
          "url": "https://exercise-dataset.com/images/flat/double-kettlebell-overhead-carry-main.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "dumbbell_standing_shoulder_press": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/double-kettlebell-overhead-press-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/double-kettlebell-overhead-press-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "dumbbell_alternating_curl": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/kettlebell-curl-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/kettlebell-curl-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "kb_floor_press_bridge": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/one-arm-kettlebell-floor-glute-bridge-press-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/one-arm-kettlebell-floor-glute-bridge-press-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "goblet_floor_press_bridge": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/one-arm-kettlebell-floor-glute-bridge-press-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/one-arm-kettlebell-floor-glute-bridge-press-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "double_kb_floor_press_bridge": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/one-arm-kettlebell-floor-glute-bridge-press-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/one-arm-kettlebell-floor-glute-bridge-press-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "dumbbell_shrug": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://exercise-dataset.com/images/flat/kettlebell-shrug-start.webp"
        },
        {
          "position": "Position 2",
          "url": "https://exercise-dataset.com/images/flat/kettlebell-shrug-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "two_hand_kb_row": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://raw.githubusercontent.com/yuhonas/free-exercise-db/f00c92c7dcf1216a928a52c3706c7ce8e2f71ed5/exercises/Two-Arm_Kettlebell_Row/0.jpg"
        },
        {
          "position": "Position 2",
          "url": "https://raw.githubusercontent.com/yuhonas/free-exercise-db/f00c92c7dcf1216a928a52c3706c7ce8e2f71ed5/exercises/Two-Arm_Kettlebell_Row/1.jpg"
        }
      ],
      "media_source": "free-exercise-db (yuhonas, GitHub) — Unlicense",
      "license_status": "Unlicense — domaine public, aucune attribution requise",
      "attribution_required": false
    },
    "side_plank_leg_raise": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Start",
          "url": "https://raw.githubusercontent.com/MarvinNazari/exercise-images/2786aefa4b36a08faeca8114e0d1eb0af3ef6732/images/side-plank-leg-raise/start.webp"
        },
        {
          "position": "End",
          "url": "https://raw.githubusercontent.com/MarvinNazari/exercise-images/2786aefa4b36a08faeca8114e0d1eb0af3ef6732/images/side-plank-leg-raise/end.webp"
        }
      ],
      "media_source": "MarvinNazari/exercise-images (GitHub) — CC0 1.0",
      "license_status": "CC0 1.0 Universal — domaine public, aucune attribution requise",
      "attribution_required": false
    },
    "side_plank_hip_dips": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Start",
          "url": "https://raw.githubusercontent.com/MarvinNazari/exercise-images/2786aefa4b36a08faeca8114e0d1eb0af3ef6732/images/side-plank-hip-dip/start.webp"
        },
        {
          "position": "End",
          "url": "https://raw.githubusercontent.com/MarvinNazari/exercise-images/2786aefa4b36a08faeca8114e0d1eb0af3ef6732/images/side-plank-hip-dip/end.webp"
        }
      ],
      "media_source": "MarvinNazari/exercise-images (GitHub) — CC0 1.0",
      "license_status": "CC0 1.0 Universal — domaine public, aucune attribution requise",
      "attribution_required": false
    },
    "hamstring_walkout": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Start",
          "url": "https://raw.githubusercontent.com/MarvinNazari/exercise-images/2786aefa4b36a08faeca8114e0d1eb0af3ef6732/images/hamstring-walkout/start.webp"
        },
        {
          "position": "End",
          "url": "https://raw.githubusercontent.com/MarvinNazari/exercise-images/2786aefa4b36a08faeca8114e0d1eb0af3ef6732/images/hamstring-walkout/end.webp"
        }
      ],
      "media_source": "MarvinNazari/exercise-images (GitHub) — CC0 1.0",
      "license_status": "CC0 1.0 Universal — domaine public, aucune attribution requise",
      "attribution_required": false
    },
    "single_leg_sit_to_stand": {
      "media_type": "image",
      "media_url": [
        {
          "position": "Main",
          "url": "https://exercise-dataset.com/images/flat/supported-single-leg-stand-main.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "bottoms_up_press": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Start",
          "url": "https://exercise-dataset.com/images/flat/one-arm-kettlebell-bottoms-up-press-start.webp"
        },
        {
          "position": "Peak",
          "url": "https://exercise-dataset.com/images/flat/one-arm-kettlebell-bottoms-up-press-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "ballistic_row": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://raw.githubusercontent.com/yuhonas/free-exercise-db/f00c92c7dcf1216a928a52c3706c7ce8e2f71ed5/exercises/Alternating_Kettlebell_Row/0.jpg"
        },
        {
          "position": "Position 2",
          "url": "https://raw.githubusercontent.com/yuhonas/free-exercise-db/f00c92c7dcf1216a928a52c3706c7ce8e2f71ed5/exercises/Alternating_Kettlebell_Row/1.jpg"
        }
      ],
      "media_source": "free-exercise-db (yuhonas, GitHub) — Unlicense",
      "license_status": "Unlicense — domaine public, aucune attribution requise",
      "attribution_required": false
    },
    "gorilla_row": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Start",
          "url": "https://raw.githubusercontent.com/MarvinNazari/exercise-images/2786aefa4b36a08faeca8114e0d1eb0af3ef6732/images/kettlebell-row/start.webp"
        },
        {
          "position": "End",
          "url": "https://raw.githubusercontent.com/MarvinNazari/exercise-images/2786aefa4b36a08faeca8114e0d1eb0af3ef6732/images/kettlebell-row/end.webp"
        }
      ],
      "media_source": "MarvinNazari/exercise-images (GitHub) — CC0 1.0",
      "license_status": "CC0 1.0 Universal — domaine public, aucune attribution requise",
      "attribution_required": false
    },
    "seesaw_press": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://raw.githubusercontent.com/yuhonas/free-exercise-db/f00c92c7dcf1216a928a52c3706c7ce8e2f71ed5/exercises/Alternating_Kettlebell_Press/0.jpg"
        },
        {
          "position": "Position 2",
          "url": "https://raw.githubusercontent.com/yuhonas/free-exercise-db/f00c92c7dcf1216a928a52c3706c7ce8e2f71ed5/exercises/Alternating_Kettlebell_Press/1.jpg"
        }
      ],
      "media_source": "free-exercise-db (yuhonas, GitHub) — Unlicense",
      "license_status": "Unlicense — domaine public, aucune attribution requise",
      "attribution_required": false
    },
    "trx_lateral_lunge": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Start",
          "url": "https://raw.githubusercontent.com/MarvinNazari/exercise-images/2786aefa4b36a08faeca8114e0d1eb0af3ef6732/images/lateral-lunge/start.webp"
        },
        {
          "position": "End",
          "url": "https://raw.githubusercontent.com/MarvinNazari/exercise-images/2786aefa4b36a08faeca8114e0d1eb0af3ef6732/images/lateral-lunge/end.webp"
        }
      ],
      "media_source": "MarvinNazari/exercise-images (GitHub) — CC0 1.0",
      "license_status": "CC0 1.0 Universal — domaine public, aucune attribution requise",
      "attribution_required": false
    },
    "trx_mountain_climber": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Start",
          "url": "https://raw.githubusercontent.com/MarvinNazari/exercise-images/2786aefa4b36a08faeca8114e0d1eb0af3ef6732/images/mountain-climbers/start.webp"
        },
        {
          "position": "End",
          "url": "https://raw.githubusercontent.com/MarvinNazari/exercise-images/2786aefa4b36a08faeca8114e0d1eb0af3ef6732/images/mountain-climbers/end.webp"
        }
      ],
      "media_source": "MarvinNazari/exercise-images (GitHub) — CC0 1.0",
      "license_status": "CC0 1.0 Universal — domaine public, aucune attribution requise",
      "attribution_required": false
    },
    "trx_hamstring_curl_hip_extension_combo": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Start",
          "url": "https://exercise-dataset.com/images/flat/trx-hamstring-curl-start.webp"
        },
        {
          "position": "Peak",
          "url": "https://exercise-dataset.com/images/flat/trx-hamstring-curl-peak.webp"
        }
      ],
      "media_source": "RepDB (repdb.co) — exercise-dataset.com",
      "license_status": "RepDB Free-Tier License v1.0 — gratuit, usage personnel/commercial en app, attribution obligatoire",
      "attribution_required": true
    },
    "renegade_row": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://raw.githubusercontent.com/yuhonas/free-exercise-db/f00c92c7dcf1216a928a52c3706c7ce8e2f71ed5/exercises/Alternating_Renegade_Row/0.jpg"
        },
        {
          "position": "Position 2",
          "url": "https://raw.githubusercontent.com/yuhonas/free-exercise-db/f00c92c7dcf1216a928a52c3706c7ce8e2f71ed5/exercises/Alternating_Renegade_Row/1.jpg"
        }
      ],
      "media_source": "free-exercise-db (yuhonas, GitHub) — Unlicense",
      "license_status": "Unlicense — domaine public, aucune attribution requise",
      "attribution_required": false
    },
    "double_kb_farmers_carry": {
      "media_type": "image_pair",
      "media_url": [
        {
          "position": "Position 1",
          "url": "https://raw.githubusercontent.com/yuhonas/free-exercise-db/f00c92c7dcf1216a928a52c3706c7ce8e2f71ed5/exercises/Farmers_Walk/0.jpg"
        },
        {
          "position": "Position 2",
          "url": "https://raw.githubusercontent.com/yuhonas/free-exercise-db/f00c92c7dcf1216a928a52c3706c7ce8e2f71ed5/exercises/Farmers_Walk/1.jpg"
        }
      ],
      "media_source": "free-exercise-db (yuhonas, GitHub) — Unlicense",
      "license_status": "Unlicense — domaine public, aucune attribution requise",
      "attribution_required": false
    }
  },
  "fallback": {
    "message": "Illustration indisponible"
  },
  "cache": {
    "maxEntries": 30,
    "ttlMs": 86400000
  }
};

/* Instance unique partagée par toute l'app. */
var FONTE_MEDIA_SERVICE = new ExerciseMediaService(FONTE_MEDIA_CONFIG);
