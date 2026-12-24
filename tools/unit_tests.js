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

// --- Objectif force : jamais plus de répétitions que l'objectif général ---
(function () {
  function meanReps(goal) {
    let s = 0, n = 0;
    for (let i = 0; i < 300; i++) ctx.generateWorkout(defaultProfile({ trainingGoal: goal }), catalog, [], {}, [], 'amrap').exercises
      .forEach(e => { if (/reps/.test(e.prescribed_unit)) { s += e.prescribed_quantity; n++; } });
    return s / n;
  }
  check('force < général en répétitions', meanReps('strength') < meanReps('general_full_body_conditioning'));
})();

console.log('\n' + passed + ' tests réussis, ' + failed + ' échoués.');
process.exit(failed ? 1 : 0);
