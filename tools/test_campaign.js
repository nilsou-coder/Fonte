// Campagne de tests du moteur V2 (cahier des charges, partie 15).
// Usage: node tools/test_campaign.js
//
// - Charge le moteur ACTUEL (www/index.html, extrait automatiquement) et
//   l'ANCIEN moteur (commit avant la refonte, voir OLD_ENGINE_PATH) dans
//   deux contextes vm séparés, avec le même catalogue.
// - RNG seedée (mulberry32) injectée à la place de Math.random dans les deux
//   contextes pour que chaque génération soit reproductible.
// - Matrice de profils demandée (partie 15), génère >= 1000 séances au
//   total, audite CHAQUE séance (ancien ET nouveau moteur) avec le module
//   auditSession du nouveau moteur (indépendant du générateur).
// - Écrit les rapports demandés dans tools/reports/*.json + un résumé
//   lisible tools/reports/summary.md.
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(__dirname, 'reports');
if (!fs.existsSync(OUT)) fs.mkdirSync(OUT, { recursive: true });

function extractEngine(htmlPath) {
  const html = fs.readFileSync(htmlPath, 'utf8');
  const lines = html.split('\n');
  let inScript = false;
  const out = [];
  for (const line of lines) {
    if (line.indexOf('<script>') !== -1) { inScript = true; continue; }
    if (line.indexOf('</script>') !== -1) { inScript = false; continue; }
    if (inScript) out.push(line);
  }
  return out.join('\n');
}

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function hashSeed(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}

function makeContext(engineSrc, catalogSrc, seed) {
  const rng = mulberry32(seed);
  const ctx = { console, Math: Object.assign(Object.create(Math), Math, { random: rng }) };
  vm.createContext(ctx);
  vm.runInContext(catalogSrc, ctx);
  vm.runInContext(engineSrc, ctx);
  ctx.__catalog = vm.runInContext('EXERCISE_CATALOG', ctx);
  return ctx;
}

const catalogSrc = fs.readFileSync(path.join(ROOT, 'www/catalog.js'), 'utf8');
const newEngineSrc = extractEngine(path.join(ROOT, 'www/index.html'));
const OLD_ENGINE_HTML = '/tmp/patch/old_index.html';
const oldEngineSrc = extractEngine(OLD_ENGINE_HTML);

function defaultProfile(overrides) {
  return Object.assign({
    sex: 'non_precise', equipmentType: 'kettlebell', kettlebellWeightKg: 16, kettlebellCount: 1,
    pullUpBarAvailable: true, kettlebellRackEnabled: false, kettlebellRack: [], trxAvailable: false,
    strengthLevel: 'intermediate', technicalLevel: 'intermediate', blockedExerciseIds: {},
    trainingGoal: 'general_full_body_conditioning', wallAvailable: true, clearWalkway: true,
    stableStepOrBox: true, flatStableKettlebellBase: true, loadOptionalWithKettlebell: false,
    haloLoadApproved: false, ballisticRowUnlocked: true, exerciseRestrictions: [],
    movementFamilyProfile: {}
  }, overrides || {});
}

// ---- Matrice de profils demandée (cahier des charges, partie 15) ----
const RACK_LIGHT = [{ weightKg: 4, count: 2, equipmentType: 'kettlebell' }, { weightKg: 6, count: 2, equipmentType: 'kettlebell' }, { weightKg: 8, count: 1, equipmentType: 'kettlebell' }];
const RACK_HEAVY = [{ weightKg: 20, count: 2, equipmentType: 'kettlebell' }, { weightKg: 28, count: 1, equipmentType: 'kettlebell' }, { weightKg: 32, count: 1, equipmentType: 'kettlebell' }];
const RACK_MULTI = [{ weightKg: 8, count: 2, equipmentType: 'kettlebell' }, { weightKg: 12, count: 2, equipmentType: 'kettlebell' }, { weightKg: 16, count: 2, equipmentType: 'kettlebell' }, { weightKg: 24, count: 1, equipmentType: 'kettlebell' }, { weightKg: 32, count: 1, equipmentType: 'kettlebell' }];

function weakGripFamilyProfile() {
  return { vertical_pull: { score: -0.9, samples: 6 }, carry: { score: -0.9, samples: 6 } };
}
function weakCardioFamilyProfile() {
  // Pas de champ cardio dédié dans le profil (aucune UI/donnée existante
  // pour une "capacité cardiovasculaire" isolée) -- approximé ici par un
  // score de fatigue élevé sur les familles les plus cardio-intensives
  // (squat/hinge/carry), voir limite honnête documentée dans le rapport final.
  return { squat: { fatigue: { score: 0.9, samples: 6 } }, hinge: { fatigue: { score: 0.9, samples: 6 } }, carry: { fatigue: { score: 0.9, samples: 6 } } };
}

const PROFILES = [
  ['debutant', defaultProfile({ strengthLevel: 'beginner', technicalLevel: 'beginner' })],
  ['intermediaire', defaultProfile({ strengthLevel: 'intermediate', technicalLevel: 'intermediate' })],
  ['avance', defaultProfile({ strengthLevel: 'advanced', technicalLevel: 'advanced' })],
  ['force_faible_technique_elevee', defaultProfile({ strengthLevel: 'beginner', technicalLevel: 'advanced' })],
  ['force_elevee_technique_faible', defaultProfile({ strengthLevel: 'advanced', technicalLevel: 'beginner' })],
  ['faible_prehension', defaultProfile({ strengthLevel: 'intermediate', technicalLevel: 'intermediate', movementFamilyProfile: weakGripFamilyProfile() })],
  ['faible_cardio', defaultProfile({ strengthLevel: 'intermediate', technicalLevel: 'intermediate', movementFamilyProfile: weakCardioFamilyProfile() })],
  ['rack_leger', defaultProfile({ kettlebellRackEnabled: true, kettlebellRack: RACK_LIGHT, kettlebellCount: 0, strengthLevel: 'intermediate', technicalLevel: 'intermediate' })],
  ['rack_lourd', defaultProfile({ kettlebellRackEnabled: true, kettlebellRack: RACK_HEAVY, kettlebellCount: 0, strengthLevel: 'advanced', technicalLevel: 'advanced' })],
  ['rack_multi_poids', defaultProfile({ kettlebellRackEnabled: true, kettlebellRack: RACK_MULTI, kettlebellCount: 0, strengthLevel: 'intermediate', technicalLevel: 'intermediate' })],
  ['une_seule_charge', defaultProfile({ kettlebellWeightKg: 16, kettlebellCount: 1, strengthLevel: 'intermediate', technicalLevel: 'intermediate' })],
  ['materiel_complet', defaultProfile({ kettlebellWeightKg: 20, kettlebellCount: 2, pullUpBarAvailable: true, trxAvailable: true, strengthLevel: 'advanced', technicalLevel: 'advanced' })],
  ['poids_du_corps_uniquement', defaultProfile({ kettlebellWeightKg: 0, kettlebellCount: 0, pullUpBarAvailable: true, trxAvailable: false, strengthLevel: 'beginner', technicalLevel: 'beginner' })],
  ['objectif_force', defaultProfile({ trainingGoal: 'strength', strengthLevel: 'intermediate', technicalLevel: 'intermediate' })],
  ['objectif_endurance', defaultProfile({ trainingGoal: 'muscular_endurance', strengthLevel: 'intermediate', technicalLevel: 'intermediate' })],
  ['objectif_cardio', defaultProfile({ trainingGoal: 'cardio', strengthLevel: 'intermediate', technicalLevel: 'intermediate' })],
  ['objectif_technique', defaultProfile({ trainingGoal: 'technique', strengthLevel: 'intermediate', technicalLevel: 'intermediate' })],
  ['objectif_general', defaultProfile({ trainingGoal: 'general_full_body_conditioning', strengthLevel: 'intermediate', technicalLevel: 'intermediate' })],
  ['femme_debutante', defaultProfile({ sex: 'femme', strengthLevel: 'beginner', technicalLevel: 'beginner' })],
  ['homme_avance', defaultProfile({ sex: 'homme', strengthLevel: 'advanced', technicalLevel: 'advanced' })]
];
const FORMATS = ['random', 'amrap', 'interval', 'complex'];
const RUNS_PER_PROFILE_PER_FORMAT = 14; // 20 profils * 4 formats * 14 = 1120 generations

function runGenerations(ctx, label) {
  const catalog = ctx.__catalog;
  const results = [];
  PROFILES.forEach(([profName, prof]) => {
    FORMATS.forEach((fmt) => {
      for (let i = 0; i < RUNS_PER_PROFILE_PER_FORMAT; i++) {
        try {
          const session = ctx.generateWorkout(prof, catalog, [], {}, [], fmt);
          results.push({ engine: label, profile: profName, format_requested: fmt, session, error: null });
        } catch (e) {
          results.push({ engine: label, profile: profName, format_requested: fmt, session: null, error: e.message });
        }
      }
    });
  });
  return results;
}

// ---- Retours successifs (trop faciles / trop difficiles / douleur) ----
// Simule un historique de calibration (calMap) via recalibrate(), pour
// vérifier que des retours RÉPÉTÉS modifient bien la prescription suivante
// -- utilise le moteur NEUF uniquement (recalibrate/applyMovementFamily*
// n'existaient pas sous cette forme dans l'ancien moteur).
function simulateFeedbackSeries(ctx, exerciseId, pattern, n) {
  const catalog = ctx.__catalog;
  const catalogById = {};
  catalog.forEach((e) => { catalogById[e.id] = e; });
  const ex = catalogById[exerciseId];
  if (!ex) return null;
  let calMap = {};
  let movementFamilyProfile = {};
  const baseQty = ex.prescription_by_level.intermediate.range ? Math.round((ex.prescription_by_level.intermediate.range[0] + ex.prescription_by_level.intermediate.range[1]) / 2) : 10;
  let trajectory = [];
  for (let i = 0; i < n; i++) {
    const event = {
      exercise_id: exerciseId, variant_id: ex.variant_id || 'standard',
      load_signature: { load_type: 'bodyweight', load_kg: 0, load_count: 0 },
      format: 'amrap',
      perceived_difficulty: pattern === 'too_easy' ? 'too_easy' : (pattern === 'too_hard' ? 'too_hard' : 'well_calibrated'),
      technique_quality: 'clean',
      load_fit: 'good',
      pain_flag: pattern === 'pain',
      fatigue_flag: pattern === 'fatigue',
      prescribed_unit: 'reps', prescribed_quantity: baseQty, prescribed_work_seconds: null,
      calibration_range: ex.prescription_by_level.intermediate.range
    };
    const key = ctx.calKey(exerciseId, event.variant_id, event.load_signature);
    const old = calMap[key] || null;
    const result = ctx.recalibrate(event, old);
    calMap[key] = result.calibration;
    movementFamilyProfile = ctx.applyMovementFamilyFeedback(movementFamilyProfile, exerciseId, ctx.loadFitOf(event), catalogById, event.perceived_difficulty);
    trajectory.push({ i, action: result.action, quantity_target: (result.calibration.by_format.amrap || {}).current_quantity_target, eligibility: result.calibration.eligibility_status });
    if (pattern === 'pain') break; // la douleur bloque dès le premier retour : pas la peine de continuer la série
  }
  return trajectory;
}

// ============================= EXÉCUTION =============================
const newCtx = makeContext(newEngineSrc, catalogSrc, hashSeed('new-engine-seed'));
const oldCtx = makeContext(oldEngineSrc, catalogSrc, hashSeed('old-engine-seed'));

console.log('Génération NOUVEAU moteur...');
const newResults = runGenerations(newCtx, 'new');
console.log('Génération ANCIEN moteur...');
const oldResults = runGenerations(oldCtx, 'old');

console.log('Total séances (nouveau):', newResults.length, '— échecs:', newResults.filter(r => r.error).length);
console.log('Total séances (ancien):', oldResults.length, '— échecs:', oldResults.filter(r => r.error).length);

// Audite chaque séance réussie des DEUX moteurs avec l'auditeur (module du
// NOUVEAU moteur uniquement -- indépendant du générateur qui l'a produite).
function auditAll(results) {
  const catalogById = {};
  newCtx.__catalog.forEach((e) => { catalogById[e.id] = e; });
  results.forEach((r) => {
    if (!r.session) { r.audit = null; return; }
    const prof = PROFILES.find(p => p[0] === r.profile)[1];
    try {
      r.audit = newCtx.auditSession(r.session, prof, catalogById, []);
    } catch (e) {
      r.audit = { score: null, error: e.message };
    }
  });
}
auditAll(newResults);
auditAll(oldResults);

function mean(arr) { return arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : null; }

function summarize(results, label) {
  const ok = results.filter(r => r.session && r.audit && r.audit.score != null);
  const scores = ok.map(r => r.audit.score);
  const anomalyCounts = ok.map(r => r.audit.anomalies.length);
  const safetyFails = ok.filter(r => r.audit.safety_failed).length;
  const avgRpe = ok.map(r => r.audit.avg_rpe).filter(x => x != null);
  return {
    engine: label, total_attempted: results.length, total_generated: ok.length,
    generation_errors: results.length - ok.length,
    mean_score: mean(scores), min_score: Math.min(...scores), max_score: Math.max(...scores),
    mean_anomalies_per_session: mean(anomalyCounts), safety_failures: safetyFails,
    mean_rpe: mean(avgRpe)
  };
}

function groupBy(results, keyFn) {
  const groups = {};
  results.forEach(r => { const k = keyFn(r); (groups[k] = groups[k] || []).push(r); });
  const out = {};
  Object.keys(groups).forEach(k => { out[k] = summarize(groups[k], k); });
  return out;
}

const profileOf = (name) => PROFILES.find(p => p[0] === name)[1];

const report = {
  generated_at: new Date().toISOString(),
  global: { new: summarize(newResults, 'new'), old: summarize(oldResults, 'old') },
  by_level: {
    new: groupBy(newResults, r => (profileOf(r.profile).strengthLevel || 'unknown')),
    old: groupBy(oldResults, r => (profileOf(r.profile).strengthLevel || 'unknown'))
  },
  by_objective: {
    new: groupBy(newResults, r => (profileOf(r.profile).trainingGoal || 'unknown')),
    old: groupBy(oldResults, r => (profileOf(r.profile).trainingGoal || 'unknown'))
  },
  by_format: {
    new: groupBy(newResults, r => (r.session ? r.session.format : 'error')),
    old: groupBy(oldResults, r => (r.session ? r.session.format : 'error'))
  },
  by_rack_config: {
    new: groupBy(newResults, r => r.profile),
    old: groupBy(oldResults, r => r.profile)
  }
};

// Top 100 des séances les plus problématiques (nouveau moteur)
const worst100 = newResults.filter(r => r.audit && r.audit.score != null)
  .slice().sort((a, b) => a.audit.score - b.audit.score).slice(0, 100)
  .map(r => ({ profile: r.profile, format: r.session.format, score: r.audit.score, anomalies: r.audit.anomalies, safety_failed: r.audit.safety_failed }));

// Comparaison avant/après par profil
const beforeAfter = PROFILES.map(([name]) => {
  const n = summarize(newResults.filter(r => r.profile === name), name);
  const o = summarize(oldResults.filter(r => r.profile === name), name);
  return { profile: name, new_mean_score: n.mean_score, old_mean_score: o.mean_score, delta: (n.mean_score != null && o.mean_score != null) ? +(n.mean_score - o.mean_score).toFixed(2) : null, new_errors: n.generation_errors, old_errors: o.generation_errors };
});

// Retours successifs : vérifie que les trajectoires bougent bien dans le bon sens
const feedbackSeries = {
  too_easy_pullup_chain: simulateFeedbackSeries(newCtx, 'incline_pushup', 'too_easy', 5),
  too_hard_pushup: simulateFeedbackSeries(newCtx, 'incline_pushup', 'too_hard', 5),
  pain_pushup: simulateFeedbackSeries(newCtx, 'incline_pushup', 'pain', 3),
  fatigue_pushup: simulateFeedbackSeries(newCtx, 'incline_pushup', 'fatigue', 5)
};

fs.writeFileSync(path.join(OUT, 'global_report.json'), JSON.stringify(report, null, 2));
fs.writeFileSync(path.join(OUT, 'worst_100_sessions.json'), JSON.stringify(worst100, null, 2));
fs.writeFileSync(path.join(OUT, 'before_after_by_profile.json'), JSON.stringify(beforeAfter, null, 2));
fs.writeFileSync(path.join(OUT, 'feedback_series.json'), JSON.stringify(feedbackSeries, null, 2));

console.log('=== GLOBAL ===');
console.log(JSON.stringify(report.global, null, 2));
console.log('=== AVANT/APRES PAR PROFIL ===');
console.log(JSON.stringify(beforeAfter, null, 2));
console.log('=== SÉRIES DE RETOURS ===');
console.log(JSON.stringify(feedbackSeries, null, 2));
console.log('Rapports écrits dans', OUT);
