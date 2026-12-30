// Tests unitaires du moteur V2 (cahier des charges, partie 16 : "ajouter
// des tests unitaires pour les fonctions de sélection, de charge, de
// répétitions, de difficulté et de sécurité"). Usage: node tools/unit_tests.js
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.join(__dirname, '..');
function extractEngine(htmlPath) {
  const html = fs.readFileSync(htmlPath, 'utf8');
  const lines = html.split('\n');
  let inScript = false; const out = [];
  for (const line of lines) {
    if (line.indexOf('<script>') !== -1) { inScript = true; continue; }
    if (line.indexOf('</script>') !== -1) { inScript = false; continue; }
    if (inScript) out.push(line);
  }
  return out.join('\n');
}
const catalogSrc = fs.readFileSync(path.join(ROOT, 'www/catalog.js'), 'utf8');
const engineSrc = extractEngine(path.join(ROOT, 'www/index.html'));
const ctx = { console };
vm.createContext(ctx);
vm.runInContext(catalogSrc, ctx);
vm.runInContext(engineSrc, ctx);
const catalog = vm.runInContext('EXERCISE_CATALOG', ctx);
const catalogById = {}; catalog.forEach(e => { catalogById[e.id] = e; });

let passed = 0, failed = 0;
function check(name, cond) {
  if (cond) { passed++; }
  else { failed++; console.error('FAIL:', name); }
}
function defaultProfile(overrides) {
  return Object.assign({
    sex: 'non_precise', equipmentType: 'kettlebell', kettlebellWeightKg: 16, kettlebellCount: 1,
    pullUpBarAvailable: true, kettlebellRackEnabled: false, kettlebellRack: [], trxAvailable: false,
    strengthLevel: 'intermediate', technicalLevel: 'intermediate', blockedExerciseIds: {},
    trainingGoal: 'general_full_body_conditioning', wallAvailable: true, clearWalkway: true,
    stableStepOrBox: true, flatStableKettlebellBase: true, loadOptionalWithKettlebell: false,
    haloLoadApproved: false, ballisticRowUnlocked: true, exerciseRestrictions: []
  }, overrides || {});
}

// --- Sélection : exclusion des tractions pour profil féminin débutant ---
(function () {
  const p = defaultProfile({ sex: 'femme', strengthLevel: 'beginner' });
  check('pull_up bloqué pour femme+force débutante', ctx.requirementsMet(catalogById.pull_up, p) === false);
  const pMale = defaultProfile({ sex: 'homme', strengthLevel: 'beginner' });
  check('pull_up atteignable pour homme+force débutante (min_level intermediate)', ctx.requirementsMet(catalogById.pull_up, Object.assign({}, pMale, { technicalLevel: 'intermediate' })) === true);
  check('negative_pull_up reste atteignable pour femme+débutante (niveau technique permettant)', ctx.requirementsMet(catalogById.negative_pull_up, Object.assign({}, p, { technicalLevel: 'intermediate' })) === true);
})();

// --- Charge : fatigue cumulée par ressource ---
(function () {
  const ex = catalogById.two_hand_kb_row;
  const cost = ctx.fatigueResourceCost(ex);
  check('fatigueResourceCost retourne les 8 ressources', ctx.FATIGUE_RESOURCES.every(r => typeof cost[r] === 'number'));
  const acc = {};
  const p0 = ctx.cumulativeFatiguePenalty(ex, acc, 'beginner');
  for (let i = 0; i < 8; i++) ctx.addFatigueCost(acc, ex); // dépasse le plafond beginner (9) pour au moins une ressource
  const p1 = ctx.cumulativeFatiguePenalty(ex, acc, 'beginner');
  check('pénalité de fatigue cumulée croît avec l\'accumulation', p1 > p0);
})();

// --- Répétitions : clamp de la fenêtre intervalle (40s) ---
(function () {
  const ex = catalogById.goblet_squat;
  const clamped = ctx.clampCountRepsToIntervalWindow(ex, 60);
  const secs = clamped * ctx.estimatedSecondsPerRep(ex) * (ex.laterality === 'unilateral' ? 2 : 1);
  check('clampCountRepsToIntervalWindow reste sous ~36s', secs <= 36.01);
  check('clampCountRepsToIntervalWindow ne dépasse jamais la demande initiale', clamped <= 60);
})();

// --- Difficulté effective : la charge accrue augmente le RPE estimé ---
(function () {
  const ex = catalogById.kb_romanian_deadlift;
  const level = 'intermediate';
  const pLight = defaultProfile({ kettlebellWeightKg: 8, kettlebellCount: 1 });
  const pHeavy = defaultProfile({ kettlebellWeightKg: 24, kettlebellCount: 1 });
  const sigLight = ctx.loadSignature(ex, pLight, level);
  const sigHeavy = ctx.loadSignature(ex, pHeavy, level);
  const effLight = ctx.computeEffectiveDifficulty(ex, sigLight, level, pLight, {});
  const effHeavy = ctx.computeEffectiveDifficulty(ex, sigHeavy, level, pHeavy, {});
  check('RPE effectif augmente avec la charge', effHeavy.rpe > effLight.rpe);
  check('RPE effectif toujours dans [1,10]', effLight.rpe >= 1 && effLight.rpe <= 10 && effHeavy.rpe >= 1 && effHeavy.rpe <= 10);
})();

// --- Difficulté effective : la fatigue déjà accumulée majore le RPE ---
(function () {
  const ex = catalogById.two_hand_kb_row;
  const p = defaultProfile({});
  const sig = ctx.loadSignature(ex, p, 'intermediate');
  const effFresh = ctx.computeEffectiveDifficulty(ex, sig, 'intermediate', p, {});
  const tired = {}; for (let i = 0; i < 5; i++) ctx.addFatigueCost(tired, ex);
  const effTired = ctx.computeEffectiveDifficulty(ex, sig, 'intermediate', p, tired);
  check('RPE effectif plus élevé en fin de séance fatiguée qu\'à froid', effTired.rpe >= effFresh.rpe);
})();

// --- Sécurité : l'auditeur échoue de façon bloquante au-delà du plafond ---
(function () {
  const p = defaultProfile({ strengthLevel: 'beginner', technicalLevel: 'beginner' });
  const fakeSession = {
    session_id: 'test', format: 'amrap',
    exercises: [{
      exercise_id: 'kb_romanian_deadlift', group: 'posterior_chain', movement_pattern: 'hip_hinge_unilateral',
      primary_muscles: ['ischio_jambiers'], secondary_muscles: [], laterality: 'bilateral',
      load_signature: { load_type: 'kettlebell', load_kg: 999, load_count: 1 },
      prescribed_unit: 'reps', prescribed_reps: 8, prescription_range: [6, 10], calibration_applied: true
    }]
  };
  const audit = ctx.auditSession(fakeSession, p, catalogById, []);
  check('auditSession échec bloquant (score 0) au-delà du plafond de sécurité', audit.safety_failed === true && audit.score === 0);
  check('auditSession rapporte au moins une anomalie bloquante', audit.anomalies.some(a => a.severity === 'bloquant'));
})();

// --- Diversité : tirage pondéré favorise statistiquement le meilleur score ---
(function () {
  const shortlist = [{ score: 0, ex: { id: 'a' } }, { score: 5, ex: { id: 'b' } }];
  let countA = 0;
  for (let i = 0; i < 2000; i++) {
    const picked = ctx.weightedShortlistPick(shortlist);
    if (picked.ex.id === 'a') countA++;
  }
  check('weightedShortlistPick favorise le meilleur score sans jamais atteindre 100%', countA > 1200 && countA < 2000);
})();

// --- Similarité : un exercice identique a similarité maximale, un exercice sans rapport quasi nulle ---
(function () {
  const a = catalogById.goblet_squat, b = catalogById.goblet_squat, c = catalogById.kettlebell_halo;
  check('exerciseSimilarity(x,x) === 1', ctx.exerciseSimilarity(a, b) === 1);
  check('exerciseSimilarity(squat, halo épaule) faible', ctx.exerciseSimilarity(a, c) < 0.3);
})();

// --- Profil multi-dimensionnel : force et technique restent indépendantes ---
(function () {
  let fam = {};
  fam = ctx.applyMovementFamilyFeedback(fam, 'two_hand_kb_row', 'too_heavy', catalogById, 'too_hard');
  fam = ctx.applyMovementFamilyTechniqueFeedback(fam, 'two_hand_kb_row', 'clean', catalogById);
  const entry = fam[ctx.movementFamilyForExercise(catalogById.two_hand_kb_row)];
  check('score de force négatif après un retour "trop lourd/trop dur"', entry.score < 0);
  check('score de technique positif après un retour "clean", indépendant du score de force', entry.technique.score > 0);
})();

// --- Complexes : une seule charge, mouvements chargés à la suite, positions groupées ---
(function () {
  const p = defaultProfile({ kettlebellRackEnabled: true, kettlebellCount: 0, kettlebellRack: [
    { weightKg: 8, count: 2, equipmentType: 'kettlebell' }, { weightKg: 16, count: 2, equipmentType: 'kettlebell' }, { weightKg: 24, count: 1, equipmentType: 'kettlebell' }] });
  let oneLoad = true, contiguous = true, grouped = true;
  for (let i = 0; i < 200; i++) {
    const ex = ctx.generateWorkout(p, catalog, [], {}, [], 'complex').exercises;
    const loaded = ex.map(e => ctx.isLoadedSessionExercise(e) ? '1' : '0').join('');
    if (new Set(ex.filter(e => ctx.isLoadedSessionExercise(e)).map(e => e.load_signature.load_kg)).size > 1) oneLoad = false;
    if ((loaded.match(/1+/g) || []).length > 1) contiguous = false;
    const pos = ex.map(e => ctx.exercisePosition(e));
    if (pos.filter((q, k) => k === 0 || q !== pos[k - 1]).length !== new Set(pos).size) grouped = false;
  }
  check('complexe : une seule charge', oneLoad);
  check('complexe : mouvements chargés à la suite', contiguous);
  check('complexe : positions regroupées', grouped);
  check('chaque exercice a une position connue', catalog.every(e => ctx.POSITION_ORDER.indexOf(ctx.exercisePosition(e)) !== -1));
})();

// --- Progression : partagée entre formats, dès le premier retour net ---
function fb(sx, over) {
  return Object.assign({ exercise_id: sx.exercise_id, variant_id: sx.variant_id, load_signature: sx.load_signature, format: sx.format,
    perceived_difficulty: 'well_calibrated', technique_quality: 'clean', load_fit: 'good', pain_flag: false, fatigue_flag: false,
    prescribed_unit: sx.prescribed_unit, prescribed_quantity: sx.prescribed_quantity, prescribed_work_seconds: sx.prescribed_work_seconds,
    calibration_range: sx.calibration_range, prescription_range: sx.prescription_range }, over);
}
const sample = { exercise_id: 'goblet_squat', variant_id: 'standard', format: 'amrap', prescribed_unit: 'reps', prescribed_quantity: 6,
  calibration_range: [6, 12], prescription_range: [4, 9], load_signature: { load_type: 'kettlebell', load_kg: 16, load_count: 1, equipment_type: 'kettlebell' } };
(function () {
  const r = ctx.recalibrate(fb(sample, { perceived_difficulty: 'too_easy' }), null);
  check('un seul "trop facile" fait progresser', r.action === 'progress' && r.calibration.progress.pos > (6 - 4) / 5);
  const q = f => ctx.calibratedQuantity(r.calibration, { unit: 'reps', range: f, calibration_range: [6, 12] }, 'complex');
  check('le progrès compte dans un autre format', q([5, 11]) === 9 && q([4, 9]) === 7);
  const a = ctx.recalibrate(fb(sample), null), b = ctx.recalibrate(fb(sample), a.calibration);
  check('deux retours adaptés de suite font progresser', a.action === 'maintain' && b.action === 'progress');
  check('"trop dur" réduit', ctx.recalibrate(fb(sample, { perceived_difficulty: 'too_hard' }), null).calibration.progress.pos < 0.4);
  check('haut de plage signalé', ctx.recalibrate(fb(sample, { perceived_difficulty: 'too_easy', prescribed_quantity: 12 }), null).at_ceiling);
})();

// --- Poids : double progression sur le rack ---
(function () {
  const p = defaultProfile({ kettlebellRackEnabled: true, kettlebellCount: 0, kettlebellRack: [12, 16, 20].map(w => ({ weightKg: w, count: 2, equipmentType: 'kettlebell' })) });
  const ex = catalogById.goblet_squat, L = 'intermediate';
  const up = ctx.nextLoadTarget(ex, sample, fb(sample, { load_fit: 'too_light' }), false, p, L);
  check('charge trop légère : poids suivant', up && up.kg === 20 && up.up);
  const down = ctx.nextLoadTarget(ex, sample, fb(sample, { load_fit: 'too_heavy' }), false, p, L);
  check('charge trop lourde : poids précédent', down && down.kg === 12);
  check('jamais plus lourd après une douleur', ctx.nextLoadTarget(ex, sample, fb(sample, { load_fit: 'too_light', pain_flag: true }), true, p, L) === null);
  const picked = ctx.bestRackCandidateForExercise(ex, Object.assign({}, p, { loadTargets: { goblet_squat: up } }), L, 'amrap', {});
  check('le poids appris est utilisé', picked.weightKg === 20);
})();

// --- Repères : 2 par séance, stables 4 semaines puis renouvelés ---
(function () {
  let p = defaultProfile({});
  const t0 = new Date('2026-01-01T10:00:00Z'), day = n => new Date(t0.getTime() + n * 864e5);
  const a = ctx.ensureAnchors(p, catalog, {}, t0); p.anchors = a.anchors;
  check('3 repères choisis', Object.keys(a.anchors.ids).length === 3);
  check('repères stables pendant le cycle', !ctx.ensureAnchors(p, catalog, {}, day(27)).changed);
  const b = ctx.ensureAnchors(p, catalog, {}, day(28));
  check('repères renouvelés au cycle suivant', b.changed && Object.keys(b.anchors.ids).every(g => b.anchors.ids[g] !== a.anchors.ids[g]));
  let two = true, hist = [];
  for (let i = 0; i < 40; i++) { const s = ctx.generateWorkout(p, catalog, hist.slice(0, 3), {}, hist.slice(0, 5), 'random'); if (s.exercises.filter(e => e.is_anchor).length !== 2) two = false; hist.unshift(s); }
  check('2 repères par séance malgré l\'anti-redondance', two);
  const cal = { k: { exercise_id: a.anchors.ids.upper_pull, eligibility_status: 'blocked_pending_review' } };
  check('repère douloureux remplacé', ctx.ensureAnchors(p, catalog, cal, day(3)).anchors.ids.upper_pull !== a.anchors.ids.upper_pull);
})();

// --- Douleur : pause pour toutes les charges, reprise allégée ---
(function () {
  const p = defaultProfile({ kettlebellRackEnabled: true, kettlebellCount: 0, kettlebellRack: [12, 16, 20].map(w => ({ weightKg: w, count: 2, equipmentType: 'kettlebell' })) });
  const r = ctx.recalibrate(fb(sample, { pain_flag: true }), null), cal = { x: r.calibration };
  let seen = false;
  for (let i = 0; i < 300; i++) if (ctx.generateWorkout(p, catalog, [], cal, [], 'random').exercises.some(e => e.exercise_id === 'goblet_squat')) seen = true;
  check('exercice douloureux jamais proposé, quel que soit le poids', !seen);
  const resumed = ctx.resumeCalibration(r.calibration);
  const q = ctx.calibratedQuantity(resumed, { unit: 'reps', range: [6, 10], calibration_range: [6, 12] }, 'amrap');
  check('reprise à dose réduite', q === 4 && Object.keys(ctx.painBlockedIds({ x: resumed })).length === 0);
  const after = ctx.recalibrate(fb(sample, { prescribed_quantity: 3 }), resumed);
  check('retour à la dose normale basse ensuite', !after.calibration.resume_light && after.calibration.progress.pos === 0);
})();

// --- Haut du corps : les mouvements à un bras sortent réellement ---
(function () {
  const p = defaultProfile({ kettlebellRackEnabled: true, kettlebellCount: 0, kettlebellRack: [8, 16].map(w => ({ weightKg: w, count: 2, equipmentType: 'kettlebell' })) });
  let one = 0, all = 0;
  for (let i = 0; i < 400; i++) ctx.generateWorkout(p, catalog, [], {}, [], 'random').exercises.forEach(e => {
    if (/^upper/.test(e.group)) { all++; if (ctx.isOneArmUpper(catalogById[e.exercise_id])) one++; } });
  check('un bras : entre 15 et 60 % du haut du corps (' + Math.round(100 * one / all) + ' %)', one / all > 0.15 && one / all < 0.6);
})();

// --- Gilet lesté : profils avancés uniquement ---
(function () {
  const V = o => defaultProfile(Object.assign({ strengthLevel: 'advanced', technicalLevel: 'advanced', vestMode: 'adjustable', vestMaxKg: 20, vestStepKg: 2, bodyWeightKg: 80, movementFamilyProfile: {} }, o));
  const gen = (p, f) => ctx.generateWorkout(p, catalog, [], {}, [], f, { useVest: true }).exercises;
  const kg = e => e.load_signature.vest_kg || 0;
  let none = true;
  [['advanced', 'intermediate'], ['intermediate', 'advanced'], ['beginner', 'beginner']].forEach(l => {
    for (let i = 0; i < 40; i++) if (gen(V({ strengthLevel: l[0], technicalLevel: l[1] }), 'random').some(kg)) none = false; });
  check('gilet : jamais hors niveau avancé (force et technique)', none);
  let off = true, cont = true, cap = true, inter = true;
  const rack = { kettlebellRackEnabled: true, kettlebellCount: 0, kettlebellRack: [{ weightKg: 16, count: 2, equipmentType: 'kettlebell' }, { weightKg: 24, count: 1, equipmentType: 'kettlebell' }] };
  for (let i = 0; i < 120; i++) {
    const p = V(i % 2 ? rack : {});
    if (ctx.generateWorkout(p, catalog, [], {}, [], 'random').exercises.some(kg)) off = false;
    const a = gen(p, i % 3 ? 'amrap' : 'complex'), b = gen(p, 'interval');
    if (new Set(a.map(kg)).size !== 1 || !kg(a[0])) cont = false;
    if (!b.some(kg)) inter = false;
    a.concat(b).forEach(e => { if (kg(e) > 16 || (kg(e) && e.load_signature.load_type !== 'bodyweight')) cap = false; });
  }
  check('gilet : absent si non demandé', off);
  check('gilet : même poids sur toute la séance en continu', cont);
  check('gilet : au moins un mouvement lesté en 40/20', inter);
  check('gilet : 20 % du poids au plus, jamais avec une kettlebell', cap);
  check('gilet fixe trop lourd : pas proposé', ctx.vestKgFor(catalogById.pull_up, V({ vestMode: 'fixed', vestMaxKg: 20 })) === 0);
  const sx = { load_signature: { load_type: 'bodyweight', vest_kg: 8 } }, ev = o => Object.assign({ perceived_difficulty: 'too_easy', technique_quality: 'clean', load_fit: 'good', prescribed_quantity: 5, prescription_range: [3, 5] }, o);
  const next = (o, top) => ctx.nextVestTarget(catalogById.pull_up, sx, ev(o), top, V());
  check('gilet : pas de palier avant le haut de plage', next({}, false) === null);
  check('gilet : palier suivant en haut de plage', next({}, true).kg === 10);
  check('gilet : allégé si trop lourd', next({ load_fit: 'too_heavy' }, false).kg === 6);
  check('gilet : inchangé après une douleur', next({ pain_flag: true, load_fit: 'too_light' }, true) === null);
  const light = { k: { exercise_id: 'pull_up', eligibility_status: 'active', resume_light: true } };
  let worn = false;
  for (let i = 0; i < 100; i++) if (ctx.generateWorkout(V(), catalog, [], light, [], 'interval', { useVest: true }).exercises.some(e => e.exercise_id === 'pull_up' && kg(e))) worn = true;
  check('gilet : jamais sur un exercice en reprise après douleur', !worn);
})();

console.log('\n' + passed + ' tests réussis, ' + failed + ' échoués.');
process.exit(failed ? 1 : 0);
