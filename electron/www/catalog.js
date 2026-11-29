const EXERCISE_CATALOG = [
  {
    "id": "goblet_squat",
    "name_fr": "Goblet squat",
    "name_en": "Goblet squat",
    "group": "lower_body",
    "movement_pattern": "squat_bilateral",
    "primary_muscles": [
      "quadriceps",
      "grand_fessier"
    ],
    "secondary_muscles": [
      "adducteurs",
      "tronc",
      "erecteurs_du_rachis"
    ],
    "equipment_requirements": [
      "kettlebell:1"
    ],
    "load_mode": "kettlebell_one_held_goblet",
    "laterality": "bilateral",
    "prescription_by_level": {
      "beginner": {
        "range": [
          8,
          10
        ],
        "unit": "reps",
        "target_work_seconds": [
          25,
          35
        ]
      },
      "intermediate": {
        "range": [
          10,
          12
        ],
        "unit": "reps",
        "target_work_seconds": [
          30,
          40
        ]
      },
      "advanced": {
        "range": [
          12,
          15
        ],
        "unit": "reps",
        "target_work_seconds": [
          30,
          45
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 2,
      "cardio": 2,
      "grip": 2,
      "stability": 2
    },
    "minimum_level": "beginner",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Tenir la kettlebell près du sternum; genoux dans l'axe des pieds; amplitude contrôlée.",
    "safety_flags": [
      "ne_pas_forcer_une_amplitude_douloureuse",
      "garder_le_talon_au_sol"
    ],
    "regression_id": "air_squat",
    "progression_id": "front_rack_squat",
    "source_refs": [],
    "regression_variant_name": "Bodyweight squat",
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "front_rack_squat",
    "name_fr": "Front rack squat à un bras",
    "name_en": "Single-arm front rack squat",
    "group": "lower_body",
    "movement_pattern": "squat_bilateral_offset_load",
    "primary_muscles": [
      "quadriceps",
      "grand_fessier"
    ],
    "secondary_muscles": [
      "obliques",
      "adducteurs",
      "haut_du_dos"
    ],
    "equipment_requirements": [
      "kettlebell:1"
    ],
    "load_mode": "kettlebell_one_front_rack",
    "laterality": "unilateral_load_alternating_sides",
    "prescription_by_level": {
      "beginner": {
        "range": [
          5,
          6
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          35
        ]
      },
      "intermediate": {
        "range": [
          6,
          8
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          40
        ]
      },
      "advanced": {
        "range": [
          8,
          10
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          35,
          45
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 3,
      "cardio": 2,
      "grip": 3,
      "stability": 4
    },
    "minimum_level": "intermediate",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "La charge est tenue en rack d'un seul côté; alterner les côtés et garder le buste vertical.",
    "safety_flags": [
      "surveiller_la_fatigue_du_tronc",
      "poignet_neutre"
    ],
    "regression_id": "goblet_squat",
    "progression_id": "double_kb_front_squat",
    "source_refs": [],
    "progression_variant_name": "Front rack squat pause",
    "family_role": "primary",
    "variant_id": "standard",
    "two_kb_capable": true,
    "two_kb_name_fr": "Front rack squat à deux kettlebells"
  },
  {
    "id": "reverse_lunge",
    "name_fr": "Fente arrière",
    "name_en": "Reverse lunge",
    "group": "lower_body",
    "movement_pattern": "lunge_unilateral",
    "primary_muscles": [
      "quadriceps",
      "grand_fessier"
    ],
    "secondary_muscles": [
      "moyen_fessier",
      "adducteurs",
      "ischio_jambiers"
    ],
    "equipment_requirements": [
      "bodyweight",
      "kettlebell:1_optional"
    ],
    "load_mode": "bodyweight_or_single_kettlebell_goblet",
    "laterality": "alternating_sides",
    "prescription_by_level": {
      "beginner": {
        "range": [
          4,
          5
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          35
        ]
      },
      "intermediate": {
        "range": [
          5,
          7
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          40
        ]
      },
      "advanced": {
        "range": [
          7,
          8
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          35,
          45
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 2,
      "cardio": 3,
      "grip": 1,
      "stability": 3
    },
    "minimum_level": "beginner",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Un pas vers l'arrière; le genou avant suit l'axe du pied; compter les répétitions par jambe.",
    "safety_flags": [
      "appui_stable",
      "amplitude_sans_douleur"
    ],
    "regression_id": null,
    "progression_id": "loaded_reverse_lunge",
    "source_refs": [],
    "regression_variant_name": "Supported reverse lunge",
    "progression_variant_name": "Goblet reverse lunge",
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "split_squat",
    "name_fr": "Split squat",
    "name_en": "Split squat",
    "group": "lower_body",
    "movement_pattern": "squat_unilateral_static_stance",
    "primary_muscles": [
      "quadriceps",
      "grand_fessier"
    ],
    "secondary_muscles": [
      "moyen_fessier",
      "adducteurs"
    ],
    "equipment_requirements": [
      "bodyweight",
      "kettlebell:1_optional"
    ],
    "load_mode": "bodyweight_or_single_kettlebell_goblet",
    "laterality": "unilateral_each_side",
    "prescription_by_level": {
      "beginner": {
        "range": [
          5,
          6
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          35
        ]
      },
      "intermediate": {
        "range": [
          6,
          8
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          40
        ]
      },
      "advanced": {
        "range": [
          8,
          10
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          35,
          45
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 2,
      "cardio": 2,
      "grip": 1,
      "stability": 4
    },
    "minimum_level": "beginner",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Pieds fixes; descendre verticalement; répartir le travail sur les deux jambes.",
    "safety_flags": [
      "appui_stable",
      "ne_pas_laisser_le_genou_s'effondrer_vers_l'interieur"
    ],
    "regression_id": null,
    "progression_id": "bulgarian_split_squat",
    "source_refs": [],
    "regression_variant_name": "Supported split squat",
    "progression_variant_name": "Goblet split squat",
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "lateral_lunge",
    "name_fr": "Fente latérale",
    "name_en": "Lateral lunge",
    "group": "lower_body",
    "movement_pattern": "lunge_frontal_plane",
    "primary_muscles": [
      "quadriceps",
      "adducteurs",
      "grand_fessier"
    ],
    "secondary_muscles": [
      "ischio_jambiers",
      "moyen_fessier"
    ],
    "equipment_requirements": [
      "bodyweight",
      "kettlebell:1_optional"
    ],
    "load_mode": "bodyweight_or_goblet",
    "laterality": "alternating_sides",
    "prescription_by_level": {
      "beginner": {
        "range": [
          4,
          5
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          35
        ]
      },
      "intermediate": {
        "range": [
          5,
          7
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          40
        ]
      },
      "advanced": {
        "range": [
          7,
          8
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          35,
          45
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 3,
      "cardio": 2,
      "grip": 1,
      "stability": 4
    },
    "minimum_level": "beginner",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Hanches vers l'arrière du côté fléchi; pied opposé au sol; ne pas forcer l'amplitude.",
    "safety_flags": [
      "progression_d_amplitude_graduellement",
      "genou_dans_l_axe"
    ],
    "regression_id": null,
    "progression_id": null,
    "source_refs": [],
    "regression_variant_name": "Supported lateral weight shift",
    "progression_variant_name": "Goblet lateral lunge",
    "family_role": "primary",
    "variant_id": "standard",
    "two_kb_capable": true,
    "two_kb_name_fr": "Fente latérale avec une kettlebell dans chaque main"
  },
  {
    "id": "step_up",
    "name_fr": "Montée sur support",
    "name_en": "Step-up",
    "group": "lower_body",
    "movement_pattern": "single_leg_step",
    "primary_muscles": [
      "quadriceps",
      "grand_fessier"
    ],
    "secondary_muscles": [
      "ischio_jambiers",
      "mollets",
      "moyen_fessier"
    ],
    "equipment_requirements": [
      "stable_step_or_box",
      "bodyweight",
      "kettlebell:1_optional"
    ],
    "load_mode": "bodyweight_or_goblet",
    "laterality": "alternating_sides",
    "prescription_by_level": {
      "beginner": {
        "range": [
          4,
          5
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          35
        ]
      },
      "intermediate": {
        "range": [
          6,
          8
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          40
        ]
      },
      "advanced": {
        "range": [
          8,
          10
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          35,
          45
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 2,
      "cardio": 3,
      "grip": 1,
      "stability": 3
    },
    "minimum_level": "beginner",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "conditional_equipment",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Support stable, antidérapant et assez bas pour monter sans impulsion excessive de la jambe au sol.",
    "safety_flags": [
      "support_verrouille_et_non_glissant",
      "ne_pas_sauter_vers_le_support"
    ],
    "regression_id": null,
    "progression_id": null,
    "source_refs": [],
    "regression_variant_name": "Low step up",
    "progression_variant_name": "Goblet step up",
    "family_role": "primary",
    "variant_id": "standard",
    "two_kb_capable": true,
    "two_kb_name_fr": "Montée sur support avec une kettlebell dans chaque main"
  },
  {
    "id": "calf_raise",
    "name_fr": "Élévation des mollets",
    "name_en": "Standing calf raise",
    "group": "lower_body",
    "movement_pattern": "ankle_plantarflexion_bilateral",
    "primary_muscles": [
      "gastrocnemien",
      "soleaire"
    ],
    "secondary_muscles": [
      "muscles_intrinseques_du_pied"
    ],
    "equipment_requirements": [
      "bodyweight",
      "kettlebell:1_optional"
    ],
    "load_mode": "bodyweight_or_goblet",
    "laterality": "bilateral",
    "prescription_by_level": {
      "beginner": {
        "range": [
          12,
          15
        ],
        "unit": "reps",
        "target_work_seconds": [
          25,
          30
        ]
      },
      "intermediate": {
        "range": [
          15,
          20
        ],
        "unit": "reps",
        "target_work_seconds": [
          30,
          40
        ]
      },
      "advanced": {
        "range": [
          18,
          25
        ],
        "unit": "reps",
        "target_work_seconds": [
          35,
          45
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 2,
      "technical": 1,
      "cardio": 1,
      "grip": 1,
      "stability": 2
    },
    "minimum_level": "beginner",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Debout, kettlebell tenue en goblet si vous ajoutez du lest (optionnel) ; monter haut sur la pointe des pieds, marquer une courte pause, descendre sous contrôle ; amplitude complète, sans rebond.",
    "safety_flags": [
      "eviter_les_rebonds"
    ],
    "regression_id": null,
    "progression_id": "single_leg_calf_raise",
    "source_refs": [],
    "regression_variant_name": "Seated calf raise bodyweight",
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "single_leg_calf_raise",
    "name_fr": "Élévation unilatérale des mollets",
    "name_en": "Single-leg calf raise",
    "group": "lower_body",
    "movement_pattern": "ankle_plantarflexion_unilateral",
    "primary_muscles": [
      "gastrocnemien",
      "soleaire"
    ],
    "secondary_muscles": [
      "muscles_intrinseques_du_pied",
      "stabilisateurs_de_cheville"
    ],
    "equipment_requirements": [
      "bodyweight",
      "support_stable",
      "kettlebell:1_optional"
    ],
    "load_mode": "bodyweight_or_single_kettlebell",
    "laterality": "unilateral_each_side",
    "prescription_by_level": {
      "beginner": {
        "range": [
          6,
          8
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          35
        ]
      },
      "intermediate": {
        "range": [
          8,
          12
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          40
        ]
      },
      "advanced": {
        "range": [
          12,
          15
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          35,
          45
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 2,
      "cardio": 1,
      "grip": 1,
      "stability": 3
    },
    "minimum_level": "beginner",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Debout en appui sur une jambe, main posée sur un support stable si besoin d'équilibre ; monter haut sur la pointe du pied, descendre sous contrôle ; amplitude complète, sans rebond.",
    "safety_flags": [
      "support_stable",
      "amplitude_confortable"
    ],
    "regression_id": "calf_raise",
    "progression_id": null,
    "source_refs": [],
    "progression_variant_name": "Loaded single leg calf raise",
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "kb_deadlift",
    "name_fr": "Soulevé de terre kettlebell",
    "name_en": "Kettlebell deadlift",
    "group": "posterior_chain",
    "movement_pattern": "hip_hinge_bilateral",
    "primary_muscles": [
      "grand_fessier",
      "ischio_jambiers"
    ],
    "secondary_muscles": [
      "quadriceps",
      "erecteurs_du_rachis",
      "grand_dorsal",
      "grip"
    ],
    "equipment_requirements": [
      "kettlebell:1"
    ],
    "load_mode": "kettlebell_two_hands",
    "laterality": "bilateral",
    "prescription_by_level": {
      "beginner": {
        "range": [
          8,
          10
        ],
        "unit": "reps",
        "target_work_seconds": [
          25,
          35
        ]
      },
      "intermediate": {
        "range": [
          10,
          12
        ],
        "unit": "reps",
        "target_work_seconds": [
          30,
          40
        ]
      },
      "advanced": {
        "range": [
          12,
          15
        ],
        "unit": "reps",
        "target_work_seconds": [
          35,
          45
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 2,
      "cardio": 2,
      "grip": 2,
      "stability": 3
    },
    "minimum_level": "beginner",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Pousser les hanches vers l'arrière; garder la charge près du corps et la colonne neutre.",
    "safety_flags": [
      "ne_pas_arrondir_le_dos",
      "ne_pas_chercher_une_amplitude_forcee"
    ],
    "regression_id": null,
    "progression_id": "kb_romanian_deadlift",
    "source_refs": [],
    "regression_variant_name": "Elevated kettlebell deadlift",
    "family_role": "primary",
    "variant_id": "standard",
    "two_kb_capable": true,
    "two_kb_name_fr": "Soulevé de terre à deux kettlebells"
  },
  {
    "id": "kb_romanian_deadlift",
    "name_fr": "Soulevé de terre roumain kettlebell",
    "name_en": "Kettlebell Romanian deadlift",
    "group": "posterior_chain",
    "movement_pattern": "hip_hinge_bilateral",
    "primary_muscles": [
      "ischio_jambiers",
      "grand_fessier"
    ],
    "secondary_muscles": [
      "erecteurs_du_rachis",
      "grip",
      "grand_dorsal"
    ],
    "equipment_requirements": [
      "kettlebell:1"
    ],
    "load_mode": "kettlebell_two_hands",
    "laterality": "bilateral",
    "prescription_by_level": {
      "beginner": {
        "range": [
          8,
          10
        ],
        "unit": "reps",
        "target_work_seconds": [
          30,
          35
        ]
      },
      "intermediate": {
        "range": [
          10,
          12
        ],
        "unit": "reps",
        "target_work_seconds": [
          30,
          40
        ]
      },
      "advanced": {
        "range": [
          12,
          15
        ],
        "unit": "reps",
        "target_work_seconds": [
          35,
          45
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 3,
      "cardio": 1,
      "grip": 2,
      "stability": 3
    },
    "minimum_level": "intermediate",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Genoux légèrement fléchis; hanches en arrière; arrêter la descente avant toute perte de neutralité.",
    "safety_flags": [
      "colonne_neutre",
      "amplitude_selon_mobilite_et_controle"
    ],
    "regression_id": "kb_deadlift",
    "progression_id": "b_stance_rdl",
    "source_refs": [],
    "family_role": "primary",
    "variant_id": "standard",
    "two_kb_capable": true,
    "two_kb_name_fr": "Soulevé de terre roumain à deux kettlebells"
  },
  {
    "id": "b_stance_rdl",
    "name_fr": "Soulevé de terre roumain en B-stance",
    "name_en": "B-stance Romanian deadlift",
    "group": "posterior_chain",
    "movement_pattern": "hip_hinge_staggered",
    "primary_muscles": [
      "ischio_jambiers",
      "grand_fessier"
    ],
    "secondary_muscles": [
      "erecteurs_du_rachis",
      "moyen_fessier",
      "grip"
    ],
    "equipment_requirements": [
      "kettlebell:1"
    ],
    "load_mode": "kettlebell_one_hand_or_two_hands",
    "laterality": "unilateral_bias_each_side",
    "prescription_by_level": {
      "beginner": {
        "range": [
          5,
          6
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          35
        ]
      },
      "intermediate": {
        "range": [
          6,
          8
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          40
        ]
      },
      "advanced": {
        "range": [
          8,
          10
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          35,
          45
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 3,
      "cardio": 2,
      "grip": 2,
      "stability": 4
    },
    "minimum_level": "intermediate",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "La jambe arrière sert de béquille; la jambe avant réalise l'essentiel du travail.",
    "safety_flags": [
      "garder_le_bassin_stable",
      "colonne_neutre"
    ],
    "regression_id": "kb_romanian_deadlift",
    "progression_id": "single_leg_rdl_staggered_foot",
    "source_refs": [],
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "single_leg_rdl",
    "name_fr": "Soulevé de terre roumain sur une jambe",
    "name_en": "Single-leg Romanian deadlift",
    "group": "posterior_chain",
    "movement_pattern": "hip_hinge_unilateral",
    "primary_muscles": [
      "ischio_jambiers",
      "grand_fessier"
    ],
    "secondary_muscles": [
      "moyen_fessier",
      "erecteurs_du_rachis",
      "grip"
    ],
    "equipment_requirements": [
      "bodyweight",
      "kettlebell:1"
    ],
    "load_mode": "bodyweight_or_single_kettlebell",
    "laterality": "unilateral_each_side",
    "prescription_by_level": {
      "beginner": {
        "range": [
          4,
          5
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          35
        ]
      },
      "intermediate": {
        "range": [
          5,
          7
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          40
        ]
      },
      "advanced": {
        "range": [
          7,
          8
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          35,
          45
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 4,
      "cardio": 2,
      "grip": 2,
      "stability": 5
    },
    "minimum_level": "intermediate",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Hanches orientées vers le sol; petite amplitude si nécessaire; priorité à l'équilibre et au contrôle.",
    "safety_flags": [
      "ne_pas_tourner_le_bassin",
      "possibilite_d_appui_de_securite"
    ],
    "regression_id": "single_leg_rdl_staggered_foot",
    "progression_id": null,
    "source_refs": [],
    "progression_variant_name": "Single leg rdl loaded",
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "two_hand_kb_swing",
    "name_fr": "Swing kettlebell à deux mains",
    "name_en": "Two-hand kettlebell swing",
    "group": "posterior_chain",
    "movement_pattern": "hip_hinge_ballistic",
    "primary_muscles": [
      "grand_fessier",
      "ischio_jambiers"
    ],
    "secondary_muscles": [
      "erecteurs_du_rachis",
      "grand_dorsal",
      "abdominaux",
      "grip"
    ],
    "equipment_requirements": [
      "kettlebell:1"
    ],
    "load_mode": "kettlebell_two_hands",
    "laterality": "bilateral",
    "prescription_by_level": {
      "beginner": {
        "range": [
          8,
          10
        ],
        "unit": "reps",
        "target_work_seconds": [
          15,
          20
        ]
      },
      "intermediate": {
        "range": [
          10,
          12
        ],
        "unit": "reps",
        "target_work_seconds": [
          15,
          25
        ]
      },
      "advanced": {
        "range": [
          12,
          15
        ],
        "unit": "reps",
        "target_work_seconds": [
          20,
          30
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 4,
      "cardio": 4,
      "grip": 3,
      "stability": 3
    },
    "minimum_level": "intermediate",
    "compatible_formats": [
      "emom",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "La puissance vient de l'extension des hanches; les bras guident la cloche. Ce n'est pas un squat avant-bras.",
    "safety_flags": [
      "prerequis_charniere_de_hanche_sans_douleur",
      "zone_de_swing_degagee",
      "stop_si_la_technique_se_degrade"
    ],
    "regression_id": "kb_deadlift",
    "progression_id": "single_arm_kb_swing",
    "source_refs": [],
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "single_arm_kb_swing",
    "name_fr": "Swing kettlebell à un bras",
    "name_en": "Single-arm kettlebell swing",
    "group": "posterior_chain",
    "movement_pattern": "hip_hinge_ballistic_unilateral",
    "primary_muscles": [
      "grand_fessier",
      "ischio_jambiers"
    ],
    "secondary_muscles": [
      "obliques",
      "erecteurs_du_rachis",
      "grand_dorsal",
      "grip"
    ],
    "equipment_requirements": [
      "kettlebell:1"
    ],
    "load_mode": "kettlebell_one_hand",
    "laterality": "unilateral_each_side",
    "prescription_by_level": {
      "beginner": {
        "range": [
          4,
          5
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          15,
          20
        ]
      },
      "intermediate": {
        "range": [
          5,
          7
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          20,
          25
        ]
      },
      "advanced": {
        "range": [
          7,
          9
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          20,
          30
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 5,
      "cardio": 4,
      "grip": 4,
      "stability": 4
    },
    "minimum_level": "advanced",
    "compatible_formats": [
      "emom",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Même charnière explosive que le swing à deux mains; résister à la rotation du tronc.",
    "safety_flags": [
      "zone_de_swing_degagee",
      "prise_et_transfert_maitrises",
      "stop_si_la_cloche_devie"
    ],
    "regression_id": "two_hand_kb_swing",
    "progression_id": null,
    "source_refs": [],
    "progression_variant_name": "Single arm kb swing speed control",
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "glute_bridge",
    "name_fr": "Pont fessier",
    "name_en": "Glute bridge",
    "group": "posterior_chain",
    "movement_pattern": "hip_extension_floor",
    "primary_muscles": [
      "grand_fessier"
    ],
    "secondary_muscles": [
      "ischio_jambiers",
      "abdominaux"
    ],
    "equipment_requirements": [
      "bodyweight",
      "kettlebell:1_optional"
    ],
    "load_mode": "bodyweight_or_loaded_hips",
    "laterality": "bilateral",
    "prescription_by_level": {
      "beginner": {
        "range": [
          12,
          15
        ],
        "unit": "reps",
        "target_work_seconds": [
          25,
          30
        ]
      },
      "intermediate": {
        "range": [
          15,
          20
        ],
        "unit": "reps",
        "target_work_seconds": [
          30,
          40
        ]
      },
      "advanced": {
        "range": [
          20,
          25
        ],
        "unit": "reps",
        "target_work_seconds": [
          35,
          45
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 2,
      "technical": 1,
      "cardio": 1,
      "grip": 1,
      "stability": 2
    },
    "minimum_level": "beginner",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Rétroversion légère du bassin; monter par les hanches sans hyperextension lombaire.",
    "safety_flags": [
      "ne_pas_pousser_dans_les_lombaires"
    ],
    "regression_id": null,
    "progression_id": "single_leg_glute_bridge",
    "source_refs": [],
    "regression_variant_name": "Short range glute bridge",
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "single_leg_glute_bridge",
    "name_fr": "Pont fessier unilatéral",
    "name_en": "Single-leg glute bridge",
    "group": "posterior_chain",
    "movement_pattern": "hip_extension_floor_unilateral",
    "primary_muscles": [
      "grand_fessier"
    ],
    "secondary_muscles": [
      "ischio_jambiers",
      "obliques",
      "stabilisateurs_du_bassin"
    ],
    "equipment_requirements": [
      "bodyweight"
    ],
    "load_mode": "bodyweight",
    "laterality": "unilateral_each_side",
    "prescription_by_level": {
      "beginner": {
        "range": [
          5,
          6
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          35
        ]
      },
      "intermediate": {
        "range": [
          8,
          10
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          40
        ]
      },
      "advanced": {
        "range": [
          10,
          12
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          35,
          45
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 2,
      "cardio": 1,
      "grip": 1,
      "stability": 4
    },
    "minimum_level": "beginner",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Garder le bassin de niveau; réduire l'amplitude si les lombaires prennent le relais.",
    "safety_flags": [
      "bassin_horizontal",
      "ne_pas_creuser_le_dos"
    ],
    "regression_id": "glute_bridge",
    "progression_id": null,
    "source_refs": [],
    "progression_variant_name": "Single leg glute bridge pause",
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "kb_clean",
    "name_fr": "Clean kettlebell à un bras",
    "name_en": "Single-arm kettlebell clean",
    "group": "posterior_chain",
    "movement_pattern": "hip_hinge_to_front_rack_ballistic",
    "primary_muscles": [
      "grand_fessier",
      "ischio_jambiers"
    ],
    "secondary_muscles": [
      "trapèzes",
      "deltoides",
      "avant_bras",
      "abdominaux"
    ],
    "equipment_requirements": [
      "kettlebell:1"
    ],
    "load_mode": "kettlebell_one_hand",
    "laterality": "unilateral_each_side",
    "prescription_by_level": {
      "beginner": {
        "range": [
          2,
          3
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          20,
          25
        ]
      },
      "intermediate": {
        "range": [
          3,
          5
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          25,
          35
        ]
      },
      "advanced": {
        "range": [
          5,
          6
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          40
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 5,
      "cardio": 3,
      "grip": 4,
      "stability": 4
    },
    "minimum_level": "intermediate",
    "compatible_formats": [
      "emom",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Accélérer avec les hanches puis guider la kettlebell vers le rack sans qu'elle frappe l'avant-bras.",
    "safety_flags": [
      "apprentissage_progressif",
      "poignet_neutre_en_reception",
      "stop_si_impact_douloureux"
    ],
    "regression_id": "kb_deadlift",
    "progression_id": null,
    "source_refs": [],
    "progression_variant_name": "Kb clean to press",
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "wall_pushup",
    "name_fr": "Pompe au mur",
    "name_en": "Wall push-up",
    "group": "upper_push",
    "movement_pattern": "horizontal_push",
    "primary_muscles": [
      "pectoraux",
      "triceps"
    ],
    "secondary_muscles": [
      "deltoides_anterieurs",
      "dentelé_anterieur",
      "tronc"
    ],
    "equipment_requirements": [
      "bodyweight",
      "wall"
    ],
    "load_mode": "bodyweight",
    "laterality": "bilateral",
    "prescription_by_level": {
      "beginner": {
        "range": [
          8,
          12
        ],
        "unit": "reps",
        "target_work_seconds": [
          25,
          35
        ]
      },
      "intermediate": {
        "range": [
          12,
          15
        ],
        "unit": "reps",
        "target_work_seconds": [
          30,
          40
        ]
      },
      "advanced": {
        "range": [
          15,
          20
        ],
        "unit": "reps",
        "target_work_seconds": [
          35,
          45
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 1,
      "technical": 1,
      "cardio": 1,
      "grip": 1,
      "stability": 2
    },
    "minimum_level": "beginner",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": false,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Corps aligné; rapprocher ou éloigner les pieds pour régler la difficulté.",
    "safety_flags": [],
    "regression_id": null,
    "progression_id": "incline_pushup",
    "source_refs": [],
    "regression_variant_name": "Wall pushup close stance",
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "incline_pushup",
    "name_fr": "Pompe mains surélevées",
    "name_en": "Incline push-up",
    "group": "upper_push",
    "movement_pattern": "horizontal_push",
    "primary_muscles": [
      "pectoraux",
      "triceps"
    ],
    "secondary_muscles": [
      "deltoides_anterieurs",
      "dentelé_anterieur",
      "tronc"
    ],
    "equipment_requirements": [
      "bodyweight",
      "stable_elevated_support"
    ],
    "load_mode": "bodyweight",
    "laterality": "bilateral",
    "prescription_by_level": {
      "beginner": {
        "range": [
          6,
          8
        ],
        "unit": "reps",
        "target_work_seconds": [
          25,
          35
        ]
      },
      "intermediate": {
        "range": [
          8,
          12
        ],
        "unit": "reps",
        "target_work_seconds": [
          30,
          40
        ]
      },
      "advanced": {
        "range": [
          12,
          15
        ],
        "unit": "reps",
        "target_work_seconds": [
          35,
          45
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 2,
      "technical": 2,
      "cardio": 2,
      "grip": 1,
      "stability": 3
    },
    "minimum_level": "beginner",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Support rigide et immobile; plus le support est bas, plus l'exercice est exigeant.",
    "safety_flags": [
      "support_non_glissant_et_stable"
    ],
    "regression_id": "wall_pushup",
    "progression_id": "knee_pushup",
    "source_refs": [],
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "knee_pushup",
    "name_fr": "Pompe sur les genoux",
    "name_en": "Knee push-up",
    "group": "upper_push",
    "movement_pattern": "horizontal_push",
    "primary_muscles": [
      "pectoraux",
      "triceps"
    ],
    "secondary_muscles": [
      "deltoides_anterieurs",
      "dentelé_anterieur",
      "tronc"
    ],
    "equipment_requirements": [
      "bodyweight"
    ],
    "load_mode": "bodyweight",
    "laterality": "bilateral",
    "prescription_by_level": {
      "beginner": {
        "range": [
          5,
          8
        ],
        "unit": "reps",
        "target_work_seconds": [
          25,
          35
        ]
      },
      "intermediate": {
        "range": [
          8,
          10
        ],
        "unit": "reps",
        "target_work_seconds": [
          30,
          40
        ]
      },
      "advanced": {
        "range": [
          10,
          12
        ],
        "unit": "reps",
        "target_work_seconds": [
          35,
          45
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 2,
      "technical": 2,
      "cardio": 2,
      "grip": 1,
      "stability": 3
    },
    "minimum_level": "beginner",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Aligner épaules, hanches et genoux; descendre sans laisser les épaules s'enrouler.",
    "safety_flags": [],
    "regression_id": "incline_pushup",
    "progression_id": "standard_pushup",
    "source_refs": [],
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "standard_pushup",
    "name_fr": "Pompe classique",
    "name_en": "Standard push-up",
    "group": "upper_push",
    "movement_pattern": "horizontal_push",
    "primary_muscles": [
      "pectoraux",
      "triceps"
    ],
    "secondary_muscles": [
      "deltoides_anterieurs",
      "dentelé_anterieur",
      "abdominaux",
      "fessiers"
    ],
    "equipment_requirements": [
      "bodyweight"
    ],
    "load_mode": "bodyweight",
    "laterality": "bilateral",
    "prescription_by_level": {
      "beginner": {
        "range": [
          4,
          6
        ],
        "unit": "reps",
        "target_work_seconds": [
          25,
          35
        ]
      },
      "intermediate": {
        "range": [
          6,
          10
        ],
        "unit": "reps",
        "target_work_seconds": [
          30,
          40
        ]
      },
      "advanced": {
        "range": [
          10,
          15
        ],
        "unit": "reps",
        "target_work_seconds": [
          35,
          45
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 2,
      "cardio": 3,
      "grip": 1,
      "stability": 3
    },
    "minimum_level": "beginner",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Corps gainé; mains sous ou légèrement plus larges que les épaules; amplitude contrôlée.",
    "safety_flags": [
      "ne_pas_laisser_le_bassin_s_affaisser"
    ],
    "regression_id": "knee_pushup",
    "progression_id": "close_grip_pushup",
    "source_refs": [],
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "close_grip_pushup",
    "name_fr": "Pompe prise rapprochée",
    "name_en": "Close-grip push-up",
    "group": "upper_push",
    "movement_pattern": "horizontal_push_triceps_bias",
    "primary_muscles": [
      "triceps",
      "pectoraux"
    ],
    "secondary_muscles": [
      "deltoides_anterieurs",
      "tronc"
    ],
    "equipment_requirements": [
      "bodyweight"
    ],
    "load_mode": "bodyweight",
    "laterality": "bilateral",
    "prescription_by_level": {
      "beginner": {
        "range": [
          4,
          6
        ],
        "unit": "reps",
        "target_work_seconds": [
          25,
          35
        ]
      },
      "intermediate": {
        "range": [
          6,
          8
        ],
        "unit": "reps",
        "target_work_seconds": [
          30,
          40
        ]
      },
      "advanced": {
        "range": [
          8,
          12
        ],
        "unit": "reps",
        "target_work_seconds": [
          35,
          45
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 3,
      "cardio": 2,
      "grip": 1,
      "stability": 3
    },
    "minimum_level": "intermediate",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Mains rapprochées sans imposer un placement inconfortable des poignets.",
    "safety_flags": [
      "poignets_confortables",
      "coudes_controles"
    ],
    "regression_id": "standard_pushup",
    "progression_id": null,
    "source_refs": [],
    "progression_variant_name": "Close grip pushup pause",
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "kb_floor_press",
    "name_fr": "Développé couché au sol à un bras",
    "name_en": "Single-arm kettlebell floor press",
    "group": "upper_push",
    "movement_pattern": "horizontal_push",
    "primary_muscles": [
      "pectoraux",
      "triceps"
    ],
    "secondary_muscles": [
      "deltoides_anterieurs",
      "obliques"
    ],
    "equipment_requirements": [
      "kettlebell:1",
      "floor"
    ],
    "load_mode": "kettlebell_one_hand",
    "laterality": "unilateral_each_side",
    "prescription_by_level": {
      "beginner": {
        "range": [
          3,
          5
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          35
        ]
      },
      "intermediate": {
        "range": [
          5,
          7
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          40
        ]
      },
      "advanced": {
        "range": [
          7,
          10
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          35,
          45
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 4,
      "technical": 3,
      "cardio": 1,
      "grip": 3,
      "stability": 3
    },
    "minimum_level": "intermediate",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Allongé au sol; coude contrôlé; poignée alignée avec l'avant-bras; alterner les côtés.",
    "safety_flags": [
      "poser_et_reprendre_la_charge_en_securite",
      "ne_pas_forcer_si_epaule_douloureuse"
    ],
    "regression_id": "knee_pushup",
    "progression_id": null,
    "source_refs": [],
    "progression_variant_name": "Kb floor press pause",
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "half_kneeling_press",
    "name_fr": "Développé à genou, un bras",
    "name_en": "Half-kneeling kettlebell press",
    "group": "upper_push",
    "movement_pattern": "vertical_push_unilateral",
    "primary_muscles": [
      "deltoides_anterieurs",
      "triceps"
    ],
    "secondary_muscles": [
      "dentelé_anterieur",
      "tronc",
      "grand_fessier"
    ],
    "equipment_requirements": [
      "kettlebell:1"
    ],
    "load_mode": "kettlebell_one_hand",
    "laterality": "unilateral_each_side",
    "prescription_by_level": {
      "beginner": {
        "range": [
          2,
          3
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          25,
          35
        ]
      },
      "intermediate": {
        "range": [
          3,
          5
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          40
        ]
      },
      "advanced": {
        "range": [
          5,
          7
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          35,
          45
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 4,
      "technical": 4,
      "cardio": 2,
      "grip": 3,
      "stability": 4
    },
    "minimum_level": "intermediate",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Genou opposé à la main chargée au sol; bassin et côtes empilés; ne pas cambrer pour terminer.",
    "safety_flags": [
      "amplitude_sans_douleur",
      "ne_pas_compenser_par_extension_lombaire"
    ],
    "regression_id": "wall_pushup",
    "progression_id": "strict_overhead_press",
    "source_refs": [],
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "strict_overhead_press",
    "name_fr": "Développé militaire kettlebell à un bras",
    "name_en": "Single-arm strict kettlebell overhead press",
    "group": "upper_push",
    "movement_pattern": "vertical_push_unilateral",
    "primary_muscles": [
      "deltoides_anterieurs",
      "deltoides_moyens",
      "triceps"
    ],
    "secondary_muscles": [
      "dentelé_anterieur",
      "coiffe_rotateurs",
      "abdominaux"
    ],
    "equipment_requirements": [
      "kettlebell:1"
    ],
    "load_mode": "kettlebell_one_hand",
    "laterality": "unilateral_each_side",
    "prescription_by_level": {
      "beginner": {
        "range": [
          2,
          3
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          25,
          35
        ]
      },
      "intermediate": {
        "range": [
          3,
          5
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          40
        ]
      },
      "advanced": {
        "range": [
          5,
          7
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          35,
          45
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 4,
      "technical": 4,
      "cardio": 2,
      "grip": 3,
      "stability": 4
    },
    "minimum_level": "intermediate",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Départ en rack; pousser au-dessus de l'épaule; terminer bras tendu sans inclinaison latérale ni cambrure.",
    "safety_flags": [
      "charge_adaptee_a_la_force_de_poussee",
      "amplitude_sans_douleur",
      "stop_si_compensation_lombaire"
    ],
    "regression_id": "half_kneeling_press",
    "progression_id": null,
    "source_refs": [],
    "progression_variant_name": "Strict overhead press pause",
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "pike_pushup",
    "name_fr": "Pompe en V inversé",
    "name_en": "Pike push-up",
    "group": "upper_push",
    "movement_pattern": "vertical_push_bodyweight",
    "primary_muscles": [
      "deltoides_anterieurs",
      "triceps"
    ],
    "secondary_muscles": [
      "pectoraux_superieurs",
      "tronc",
      "dentelé_anterieur"
    ],
    "equipment_requirements": [
      "bodyweight"
    ],
    "load_mode": "bodyweight",
    "laterality": "bilateral",
    "prescription_by_level": {
      "beginner": {
        "range": [
          3,
          5
        ],
        "unit": "reps",
        "target_work_seconds": [
          25,
          35
        ]
      },
      "intermediate": {
        "range": [
          5,
          8
        ],
        "unit": "reps",
        "target_work_seconds": [
          30,
          40
        ]
      },
      "advanced": {
        "range": [
          8,
          10
        ],
        "unit": "reps",
        "target_work_seconds": [
          35,
          45
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 3,
      "cardio": 2,
      "grip": 1,
      "stability": 4
    },
    "minimum_level": "intermediate",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Hanches hautes; tête descend entre les mains; commencer avec amplitude limitée.",
    "safety_flags": [
      "ne_pas_forcer_l_amplitude_des_epaules"
    ],
    "regression_id": "incline_pushup",
    "progression_id": null,
    "source_refs": [],
    "progression_variant_name": "Feet elevated pike pushup",
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "push_press",
    "name_fr": "Push press kettlebell à un bras",
    "name_en": "Single-arm kettlebell push press",
    "group": "upper_push",
    "movement_pattern": "vertical_push_leg_drive",
    "primary_muscles": [
      "deltoides",
      "triceps"
    ],
    "secondary_muscles": [
      "quadriceps",
      "grand_fessier",
      "tronc"
    ],
    "equipment_requirements": [
      "kettlebell:1"
    ],
    "load_mode": "kettlebell_one_hand",
    "laterality": "unilateral_each_side",
    "prescription_by_level": {
      "beginner": {
        "range": [
          2,
          3
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          20,
          25
        ]
      },
      "intermediate": {
        "range": [
          3,
          4
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          25,
          35
        ]
      },
      "advanced": {
        "range": [
          4,
          6
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          40
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 4,
      "technical": 5,
      "cardio": 4,
      "grip": 4,
      "stability": 4
    },
    "minimum_level": "advanced",
    "compatible_formats": [
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Petite flexion-extension des jambes pour aider la poussée; la réception au-dessus de la tête reste contrôlée.",
    "safety_flags": [
      "technique_strict_press_precedemment_toleree",
      "zone_sure_au_dessus_de_la_tete",
      "pas_d_amrap_rapide"
    ],
    "regression_id": "half_kneeling_press",
    "progression_id": null,
    "source_refs": [],
    "progression_variant_name": "Push press repeated quality",
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "goblet_press",
    "name_fr": "Goblet press à deux mains",
    "name_en": "Two-hand goblet kettlebell press",
    "group": "upper_push",
    "movement_pattern": "vertical_push_bilateral_grip",
    "primary_muscles": [
      "deltoides_anterieurs",
      "triceps"
    ],
    "secondary_muscles": [
      "deltoides_moyens",
      "dentelé_anterieur",
      "tronc"
    ],
    "equipment_requirements": [
      "kettlebell:1"
    ],
    "load_mode": "kettlebell_one_held_by_horns_two_hands",
    "laterality": "bilateral",
    "prescription_by_level": {
      "beginner": {
        "range": [
          3,
          4
        ],
        "unit": "reps",
        "target_work_seconds": [
          20,
          30
        ]
      },
      "intermediate": {
        "range": [
          4,
          6
        ],
        "unit": "reps",
        "target_work_seconds": [
          25,
          35
        ]
      },
      "advanced": {
        "range": [
          6,
          8
        ],
        "unit": "reps",
        "target_work_seconds": [
          30,
          40
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 4,
      "technical": 3,
      "cardio": 2,
      "grip": 3,
      "stability": 3
    },
    "minimum_level": "intermediate",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Définition V1: tenir la kettlebell par les cornes à deux mains devant le sternum, puis pousser verticalement au-dessus de la tête. Ne pas confondre avec le strict press à un bras.",
    "safety_flags": [
      "charge_compatible_avec_poussee_bilaterale",
      "ne_pas_cambrer",
      "arret_si_douleur_ou_amplitude_limitee"
    ],
    "regression_id": "wall_pushup",
    "progression_id": null,
    "source_refs": [
      "https://kettlebell.monster/learn/encyclopedia/goblet-press"
    ],
    "progression_variant_name": "Goblet press pause",
    "family_role": "primary",
    "variant_id": "standard",
    "two_kb_capable": true,
    "two_kb_name_fr": "Presse à deux kettlebells (une par main)"
  },
  {
    "id": "kettlebell_halo",
    "name_fr": "Halo kettlebell",
    "name_en": "Kettlebell halo",
    "group": "upper_push",
    "movement_pattern": "shoulder_circumduction_control",
    "primary_muscles": [
      "stabilisateurs_de_l_epaule",
      "deltoides"
    ],
    "secondary_muscles": [
      "coiffe_rotateurs",
      "trapèzes",
      "triceps",
      "abdominaux",
      "obliques"
    ],
    "equipment_requirements": [
      "kettlebell:1"
    ],
    "load_mode": "kettlebell_two_hands_light_load",
    "laterality": "bilateral_circular",
    "prescription_by_level": {
      "beginner": {
        "range": [
          3,
          4
        ],
        "unit": "circles_per_direction",
        "target_work_seconds": [
          15,
          20
        ]
      },
      "intermediate": {
        "range": [
          4,
          5
        ],
        "unit": "circles_per_direction",
        "target_work_seconds": [
          20,
          25
        ]
      },
      "advanced": {
        "range": [
          5,
          6
        ],
        "unit": "circles_per_direction",
        "target_work_seconds": [
          20,
          30
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 1,
      "technical": 3,
      "cardio": 1,
      "grip": 2,
      "stability": 3
    },
    "minimum_level": "intermediate",
    "compatible_formats": [
      "emom",
      "interval"
    ],
    "eligible_as_primary_family_exercise": false,
    "catalog_status": "conditional_light_load_and_personal_validation",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Classé dans la famille épaules à la demande de l'utilisateur, mais c'est un exercice de contrôle circulaire sous charge légère, pas un développé ni un exercice principal de force. Faire le même nombre de cercles dans chaque sens. Avec une seule kettlebell de 16 kg, ne pas le proposer par défaut: validation individuelle obligatoire et arrêt si compensation ou inconfort.",
    "safety_flags": [
      "charge_legere_requise",
      "ne_pas_forcer_le_passage_derriere_la_tete",
      "pas_de_cambrure_ni_de_mouvement_de_tete",
      "exclu_si_16kg_trop_lourd"
    ],
    "regression_id": null,
    "progression_id": null,
    "source_refs": [
      "https://zepraug.app/fr/ressources/exercices/kettlebell/kettlebell-halo",
      "https://www.ahumanweb.com/training/how-to-do-kettlebell-halos"
    ],
    "regression_variant_name": null,
    "progression_variant_name": null,
    "family_role": "accessory_only",
    "variant_id": "standard"
  },
  {
    "id": "supported_one_arm_row",
    "name_fr": "Rowing à un bras avec appui sur la cuisse",
    "name_en": "Supported one-arm kettlebell row",
    "group": "upper_pull",
    "movement_pattern": "horizontal_pull_unilateral_supported",
    "primary_muscles": [
      "grand_dorsal",
      "rhomboides",
      "trapèzes_moyens"
    ],
    "secondary_muscles": [
      "biceps",
      "deltoides_posterieurs",
      "avant_bras"
    ],
    "equipment_requirements": [
      "kettlebell:1"
    ],
    "load_mode": "kettlebell_one_hand",
    "laterality": "unilateral_each_side",
    "prescription_by_level": {
      "beginner": {
        "range": [
          6,
          8
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          35
        ]
      },
      "intermediate": {
        "range": [
          8,
          10
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          40
        ]
      },
      "advanced": {
        "range": [
          10,
          12
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          35,
          45
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 2,
      "cardio": 1,
      "grip": 3,
      "stability": 2
    },
    "minimum_level": "beginner",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Main libre en appui sur la cuisse; tirer vers la hanche; éviter de tourner le buste.",
    "safety_flags": [
      "colonne_neutre",
      "epaule_loin_de_l_oreille"
    ],
    "regression_id": null,
    "progression_id": "unsupported_one_arm_row",
    "source_refs": [],
    "regression_variant_name": "Supported one arm row light",
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "unsupported_one_arm_row",
    "name_fr": "Rowing kettlebell à un bras sans appui",
    "name_en": "Unsupported one-arm kettlebell row",
    "group": "upper_pull",
    "movement_pattern": "horizontal_pull_unilateral_hip_hinge",
    "primary_muscles": [
      "grand_dorsal",
      "rhomboides",
      "trapèzes_moyens"
    ],
    "secondary_muscles": [
      "biceps",
      "deltoides_posterieurs",
      "erecteurs_du_rachis",
      "obliques"
    ],
    "equipment_requirements": [
      "kettlebell:1"
    ],
    "load_mode": "kettlebell_one_hand",
    "laterality": "unilateral_each_side",
    "prescription_by_level": {
      "beginner": {
        "range": [
          5,
          6
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          35
        ]
      },
      "intermediate": {
        "range": [
          6,
          10
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          40
        ]
      },
      "advanced": {
        "range": [
          8,
          12
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          35,
          45
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 3,
      "cardio": 2,
      "grip": 3,
      "stability": 4
    },
    "minimum_level": "beginner",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Charnière de hanche stable; tirer vers les côtes basses; éviter la rotation du tronc.",
    "safety_flags": [
      "colonne_neutre",
      "ne_pas_se_redresser_a_chaque_repetition"
    ],
    "regression_id": "supported_one_arm_row",
    "progression_id": "renegade_row",
    "source_refs": [],
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "renegade_row",
    "name_fr": "Renegade row",
    "name_en": "Renegade row",
    "group": "upper_pull",
    "movement_pattern": "horizontal_pull_anti_rotation",
    "primary_muscles": [
      "grand_dorsal",
      "rhomboides",
      "biceps"
    ],
    "secondary_muscles": [
      "abdominaux",
      "obliques",
      "pectoraux",
      "triceps",
      "dentelé_anterieur"
    ],
    "equipment_requirements": [
      "kettlebell:2",
      "flat_stable_kettlebell_base"
    ],
    "load_mode": "kettlebell_one_hand_from_plank",
    "laterality": "unilateral_each_side",
    "prescription_by_level": {
      "beginner": {
        "range": [
          2,
          3
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          25,
          30
        ]
      },
      "intermediate": {
        "range": [
          3,
          5
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          35
        ]
      },
      "advanced": {
        "range": [
          5,
          7
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          40
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 5,
      "cardio": 3,
      "grip": 4,
      "stability": 5
    },
    "minimum_level": "advanced",
    "compatible_formats": [
      "emom",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Position de planche, UNE kettlebell sous chaque main (appui) ; tirer un bras à la fois sans faire pivoter le bassin. Les deux kettlebells doivent reposer sur une base réellement stable et ne pas rouler.",
    "safety_flags": [
      "base_plate_et_stable_obligatoire",
      "exclure_si_kettlebell_ronde_ou_instable",
      "ne_pas_tordre_le_bassin"
    ],
    "regression_id": "supported_one_arm_row",
    "progression_id": null,
    "source_refs": [],
    "progression_variant_name": "Renegade row pause",
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "pull_up",
    "name_fr": "Traction pronation",
    "name_en": "Pull-up",
    "group": "upper_pull",
    "movement_pattern": "vertical_pull_pronated",
    "primary_muscles": [
      "grand_dorsal",
      "grand_rond"
    ],
    "secondary_muscles": [
      "biceps",
      "brachial",
      "rhomboides",
      "trapèzes_inferieurs"
    ],
    "equipment_requirements": [
      "pull_up_bar"
    ],
    "load_mode": "bodyweight_hanging",
    "laterality": "bilateral",
    "prescription_by_level": {
      "beginner": {
        "range": [
          1,
          2
        ],
        "unit": "reps",
        "target_work_seconds": [
          15,
          25
        ]
      },
      "intermediate": {
        "range": [
          2,
          5
        ],
        "unit": "reps",
        "target_work_seconds": [
          20,
          35
        ]
      },
      "advanced": {
        "range": [
          5,
          8
        ],
        "unit": "reps",
        "target_work_seconds": [
          25,
          40
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 4,
      "technical": 4,
      "cardio": 3,
      "grip": 5,
      "stability": 3
    },
    "minimum_level": "intermediate",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "conditional_pullup_bar_and_capacity",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Départ contrôlé en suspension; tirer sans élan; amplitude adaptée à la capacité actuelle.",
    "safety_flags": [
      "barre_verifiee_et_fixee",
      "pas_de_kipping_dans_v1",
      "arreter_si_douleur_epaule"
    ],
    "regression_id": "negative_pull_up",
    "progression_id": null,
    "source_refs": [],
    "progression_variant_name": "Strict pull up pause",
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "chin_up",
    "name_fr": "Traction supination",
    "name_en": "Chin-up",
    "group": "upper_pull",
    "movement_pattern": "vertical_pull_supinated",
    "primary_muscles": [
      "grand_dorsal",
      "biceps"
    ],
    "secondary_muscles": [
      "brachial",
      "rhomboides",
      "trapèzes_inferieurs"
    ],
    "equipment_requirements": [
      "pull_up_bar"
    ],
    "load_mode": "bodyweight_hanging",
    "laterality": "bilateral",
    "prescription_by_level": {
      "beginner": {
        "range": [
          1,
          2
        ],
        "unit": "reps",
        "target_work_seconds": [
          15,
          25
        ]
      },
      "intermediate": {
        "range": [
          2,
          5
        ],
        "unit": "reps",
        "target_work_seconds": [
          20,
          35
        ]
      },
      "advanced": {
        "range": [
          5,
          8
        ],
        "unit": "reps",
        "target_work_seconds": [
          25,
          40
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 4,
      "technical": 4,
      "cardio": 3,
      "grip": 5,
      "stability": 3
    },
    "minimum_level": "intermediate",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "conditional_pullup_bar_and_capacity",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Paumes vers soi; éviter l'élan; contrôler la descente.",
    "safety_flags": [
      "barre_verifiee_et_fixee",
      "pas_de_kipping_dans_v1",
      "arreter_si_douleur_epaule"
    ],
    "regression_id": "negative_pull_up",
    "progression_id": null,
    "source_refs": [],
    "progression_variant_name": "Strict chin up pause",
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "scapular_pull_up",
    "name_fr": "Traction scapulaire",
    "name_en": "Scapular pull-up",
    "group": "upper_pull",
    "movement_pattern": "vertical_pull_scapular_control",
    "primary_muscles": [
      "trapèzes_inferieurs",
      "grand_dorsal"
    ],
    "secondary_muscles": [
      "rhomboides",
      "coiffe_rotateurs",
      "avant_bras"
    ],
    "equipment_requirements": [
      "pull_up_bar"
    ],
    "load_mode": "bodyweight_hanging",
    "laterality": "bilateral",
    "prescription_by_level": {
      "beginner": {
        "range": [
          3,
          5
        ],
        "unit": "reps",
        "target_work_seconds": [
          15,
          20
        ]
      },
      "intermediate": {
        "range": [
          5,
          8
        ],
        "unit": "reps",
        "target_work_seconds": [
          20,
          30
        ]
      },
      "advanced": {
        "range": [
          8,
          10
        ],
        "unit": "reps",
        "target_work_seconds": [
          25,
          35
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 2,
      "technical": 3,
      "cardio": 1,
      "grip": 4,
      "stability": 4
    },
    "minimum_level": "intermediate",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "conditional_pullup_bar",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Depuis une suspension confortable, abaisser les épaules sans plier les coudes; petite amplitude contrôlée.",
    "safety_flags": [
      "barre_verifiee_et_fixee",
      "ne_pas_rester_en_suspension_douloureuse"
    ],
    "regression_id": null,
    "progression_id": "negative_pull_up",
    "source_refs": [],
    "regression_variant_name": "Band assisted scapular pull up",
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "negative_pull_up",
    "name_fr": "Traction négative",
    "name_en": "Negative pull-up",
    "group": "upper_pull",
    "movement_pattern": "vertical_pull_eccentric",
    "primary_muscles": [
      "grand_dorsal",
      "biceps"
    ],
    "secondary_muscles": [
      "rhomboides",
      "trapèzes",
      "avant_bras"
    ],
    "equipment_requirements": [
      "pull_up_bar",
      "stable_step_or_box"
    ],
    "load_mode": "bodyweight_eccentric",
    "laterality": "bilateral",
    "prescription_by_level": {
      "beginner": {
        "range": [
          1,
          2
        ],
        "unit": "reps",
        "target_work_seconds": [
          15,
          20
        ]
      },
      "intermediate": {
        "range": [
          2,
          3
        ],
        "unit": "reps",
        "target_work_seconds": [
          20,
          30
        ]
      },
      "advanced": {
        "range": [
          3,
          5
        ],
        "unit": "reps",
        "target_work_seconds": [
          25,
          35
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 4,
      "technical": 3,
      "cardio": 2,
      "grip": 5,
      "stability": 3
    },
    "minimum_level": "intermediate",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "conditional_pullup_bar_and_safe_access",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Monter à l'aide d'un support stable puis descendre lentement sur 3–5 secondes; ne pas sauter pour attraper la barre.",
    "safety_flags": [
      "support_stable_pour_depart",
      "barre_verifiee_et_fixee",
      "stop_si_douleur"
    ],
    "regression_id": "scapular_pull_up",
    "progression_id": "pull_up",
    "source_refs": [],
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "dead_hang",
    "name_fr": "Suspension à la barre",
    "name_en": "Dead hang",
    "group": "upper_pull",
    "movement_pattern": "hanging_grip_isometric",
    "primary_muscles": [
      "avant_bras",
      "muscles_de_la_main"
    ],
    "secondary_muscles": [
      "grand_dorsal",
      "coiffe_rotateurs",
      "trapèzes"
    ],
    "equipment_requirements": [
      "pull_up_bar"
    ],
    "load_mode": "bodyweight_hanging",
    "laterality": "bilateral",
    "prescription_by_level": {
      "beginner": {
        "range": [
          10,
          15
        ],
        "unit": "seconds",
        "target_work_seconds": [
          10,
          15
        ]
      },
      "intermediate": {
        "range": [
          15,
          25
        ],
        "unit": "seconds",
        "target_work_seconds": [
          15,
          25
        ]
      },
      "advanced": {
        "range": [
          25,
          35
        ],
        "unit": "seconds",
        "target_work_seconds": [
          25,
          35
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 1,
      "technical": 1,
      "cardio": 1,
      "grip": 5,
      "stability": 2
    },
    "minimum_level": "beginner",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": false,
    "catalog_status": "conditional_pullup_bar_and_shoulder_tolerance",
    "feedback_axis": "time_and_load",
    "coaching_notes": "Accessoire de grip et de tolérance à la suspension; ne compte pas comme exercice principal de tirage.",
    "safety_flags": [
      "barre_verifiee_et_fixee",
      "ne_pas_forcer_la_suspension_si_epaule_douloureuse"
    ],
    "regression_id": null,
    "progression_id": "scapular_pull_up",
    "source_refs": [],
    "regression_variant_name": null,
    "family_role": "accessory_only",
    "variant_id": "standard"
  },
  {
    "id": "ballistic_row",
    "name_fr": "Ballistic row alterné avec transfert de main",
    "name_en": "Alternating kettlebell ballistic row",
    "group": "upper_pull",
    "movement_pattern": "horizontal_pull_ballistic_hand_transfer",
    "primary_muscles": [
      "grand_dorsal",
      "rhomboides",
      "trapèzes_moyens",
      "deltoides_posterieurs"
    ],
    "secondary_muscles": [
      "biceps",
      "ischio_jambiers",
      "grand_fessier",
      "erecteurs_du_rachis",
      "obliques",
      "grip"
    ],
    "bonus_secondary_muscles": true,
    "equipment_requirements": [
      "kettlebell:1",
      "clear_non_slip_floor_space"
    ],
    "load_mode": "kettlebell_one_hand_alternating_transfer",
    "laterality": "alternating_hand_transfer",
    "prescription_by_level": {
      "beginner": {
        "range": [
          0,
          0
        ],
        "unit": "total_alternating_reps",
        "target_work_seconds": [
          0,
          0
        ]
      },
      "intermediate": {
        "range": [
          0,
          0
        ],
        "unit": "total_alternating_reps",
        "target_work_seconds": [
          0,
          0
        ]
      },
      "advanced": {
        "range": [
          8,
          12
        ],
        "unit": "total_alternating_reps",
        "target_work_seconds": [
          20,
          30
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 4,
      "technical": 5,
      "cardio": 4,
      "grip": 5,
      "stability": 5
    },
    "minimum_level": "advanced",
    "compatible_formats": [
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "advanced_unlock_after_guided_success",
    "feedback_axis": "reps_time_load_and_technique",
    "coaching_notes": "Définition V1: charnière de hanche, rowing explosif, lâcher contrôlé au sommet et transfert de la poignée à l'autre main avant la répétition suivante. Garder le buste stable. Le nombre correspond au total de répétitions alternées, côtés équilibrés.",
    "safety_flags": [
      "niveau_avance_uniquement",
      "surface_antiderapante_et_zone_degagee",
      "transfert_de_main_securise",
      "pas_de_lancement_haut",
      "stop_si_perte_de_prise_ou_dos_arrondi"
    ],
    "regression_id": "unsupported_one_arm_row",
    "progression_id": null,
    "source_refs": [
      "https://www.muscleandfitness.com/workouts/workout-routines/5-kettlebell-moves-youve-never-heard/",
      "https://theworkoutmag.com/training/kettlebell-ballistic-row-form-guide"
    ],
    "progression_variant_name": "Ballistic row controlled speed",
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "gorilla_row",
    "name_fr": "Gorilla row alterné",
    "name_en": "Kettlebell gorilla row",
    "group": "upper_pull",
    "movement_pattern": "horizontal_pull_alternating_supported_hinge",
    "primary_muscles": [
      "grand_dorsal",
      "rhomboides",
      "deltoides_posterieurs"
    ],
    "secondary_muscles": [
      "biceps",
      "avant_bras",
      "abdominaux",
      "erecteurs_du_rachis"
    ],
    "equipment_requirements": [
      "kettlebell:2"
    ],
    "load_mode": "two_kettlebells_one_rows_one_braces",
    "laterality": "alternating_sides",
    "prescription_by_level": {
      "beginner": {
        "range": [
          0,
          0
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          0,
          0
        ]
      },
      "intermediate": {
        "range": [
          5,
          6
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          35
        ]
      },
      "advanced": {
        "range": [
          6,
          10
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          35,
          45
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 3,
      "cardio": 2,
      "grip": 4,
      "stability": 4
    },
    "minimum_level": "intermediate",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "conditional_two_kettlebells",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Version canonique: deux kettlebells au sol; tirer une cloche pendant que l'autre main prend appui sur l'autre cloche. Le nombre est compté par côté. Non disponible avec une seule kettlebell.",
    "safety_flags": [
      "deux_kettlebells_stables_et_compatibles",
      "ne_pas_utiliser_de_cloches_instables",
      "buste_et_bassin_stables"
    ],
    "regression_id": "supported_one_arm_row",
    "progression_id": null,
    "source_refs": [
      "https://www.puregym.com/exercises/back/rows/gorilla-rows/",
      "https://seto.fit/exercises/kettlebell-gorilla-row/"
    ],
    "progression_variant_name": "Gorilla row pause",
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "forearm_plank",
    "name_fr": "Gainage ventral sur avant-bras",
    "name_en": "Forearm plank",
    "group": "trunk_stability",
    "movement_pattern": "anti_extension_isometric",
    "primary_muscles": [
      "transverse",
      "grand_droit"
    ],
    "secondary_muscles": [
      "obliques",
      "fessiers",
      "dentelé_anterieur"
    ],
    "equipment_requirements": [
      "bodyweight"
    ],
    "load_mode": "bodyweight",
    "laterality": "bilateral",
    "prescription_by_level": {
      "beginner": {
        "range": [
          18,
          25
        ],
        "unit": "seconds",
        "target_work_seconds": [
          18,
          25
        ]
      },
      "intermediate": {
        "range": [
          25,
          45
        ],
        "unit": "seconds",
        "target_work_seconds": [
          25,
          45
        ]
      },
      "advanced": {
        "range": [
          40,
          60
        ],
        "unit": "seconds",
        "target_work_seconds": [
          40,
          60
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 2,
      "technical": 2,
      "cardio": 1,
      "grip": 1,
      "stability": 3
    },
    "minimum_level": "beginner",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "time",
    "coaching_notes": "Corps aligné; bassin neutre; arrêter dès que le bas du dos s'affaisse.",
    "safety_flags": [
      "stop_si_douleur_lombaire"
    ],
    "regression_id": null,
    "progression_id": null,
    "source_refs": [],
    "regression_variant_name": "Incline plank",
    "progression_variant_name": "Long lever plank",
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "side_plank",
    "name_fr": "Gainage latéral",
    "name_en": "Side plank",
    "group": "trunk_stability",
    "movement_pattern": "anti_lateral_flexion_isometric",
    "primary_muscles": [
      "obliques",
      "carre_des_lombes"
    ],
    "secondary_muscles": [
      "moyen_fessier",
      "transverse",
      "deltoide"
    ],
    "equipment_requirements": [
      "bodyweight"
    ],
    "load_mode": "bodyweight",
    "laterality": "unilateral_each_side",
    "prescription_by_level": {
      "beginner": {
        "range": [
          12,
          18
        ],
        "unit": "seconds_per_side",
        "target_work_seconds": [
          24,
          36
        ]
      },
      "intermediate": {
        "range": [
          18,
          28
        ],
        "unit": "seconds_per_side",
        "target_work_seconds": [
          36,
          56
        ]
      },
      "advanced": {
        "range": [
          25,
          40
        ],
        "unit": "seconds_per_side",
        "target_work_seconds": [
          44,
          60
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 2,
      "cardio": 1,
      "grip": 1,
      "stability": 4
    },
    "minimum_level": "intermediate",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "time",
    "coaching_notes": "Épaule au-dessus du coude; bassin aligné; mesurer chaque côté.",
    "safety_flags": [
      "arreter_si_douleur_epaule_ou_lombaire"
    ],
    "regression_id": null,
    "progression_id": "side_plank_leg_raise",
    "source_refs": [],
    "regression_variant_name": "Bent knee side plank",
    "progression_variant_name": "Side plank leg raise",
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "dead_bug",
    "name_fr": "Dead bug",
    "name_en": "Dead bug",
    "group": "trunk_stability",
    "movement_pattern": "anti_extension_dynamic",
    "primary_muscles": [
      "transverse",
      "grand_droit"
    ],
    "secondary_muscles": [
      "obliques",
      "flechisseurs_de_hanche"
    ],
    "equipment_requirements": [
      "bodyweight"
    ],
    "load_mode": "bodyweight",
    "laterality": "alternating_sides",
    "prescription_by_level": {
      "beginner": {
        "range": [
          4,
          5
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          25,
          30
        ]
      },
      "intermediate": {
        "range": [
          6,
          8
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          40
        ]
      },
      "advanced": {
        "range": [
          8,
          10
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          35,
          45
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 2,
      "technical": 2,
      "cardio": 1,
      "grip": 1,
      "stability": 4
    },
    "minimum_level": "beginner",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Bas du dos stable; éloigner bras et jambe opposés seulement tant que le tronc reste contrôlé.",
    "safety_flags": [
      "reduire_amplitude_si_dos_decolle"
    ],
    "regression_id": null,
    "progression_id": null,
    "source_refs": [],
    "regression_variant_name": "Heel tap dead bug",
    "progression_variant_name": "Dead bug band resistance",
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "bird_dog",
    "name_fr": "Bird dog",
    "name_en": "Bird dog",
    "group": "trunk_stability",
    "movement_pattern": "anti_rotation_spinal_stability",
    "primary_muscles": [
      "transverse",
      "multifides",
      "erecteurs_du_rachis"
    ],
    "secondary_muscles": [
      "grand_fessier",
      "deltoide",
      "obliques"
    ],
    "equipment_requirements": [
      "bodyweight"
    ],
    "load_mode": "bodyweight",
    "laterality": "alternating_sides",
    "prescription_by_level": {
      "beginner": {
        "range": [
          4,
          5
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          25,
          30
        ]
      },
      "intermediate": {
        "range": [
          6,
          8
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          40
        ]
      },
      "advanced": {
        "range": [
          8,
          10
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          35,
          45
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 2,
      "technical": 2,
      "cardio": 1,
      "grip": 1,
      "stability": 4
    },
    "minimum_level": "beginner",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Allonger bras et jambe opposés sans tourner le bassin ni cambrer.",
    "safety_flags": [
      "amplitude_controlee",
      "ne_pas_forcer_l_extension_lombaire"
    ],
    "regression_id": null,
    "progression_id": null,
    "source_refs": [],
    "regression_variant_name": "Quadruped leg extension",
    "progression_variant_name": "Bird dog pause",
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "hollow_hold",
    "name_fr": "Hollow hold",
    "name_en": "Hollow body hold",
    "group": "trunk_stability",
    "movement_pattern": "anti_extension_isometric",
    "primary_muscles": [
      "grand_droit",
      "transverse"
    ],
    "secondary_muscles": [
      "obliques",
      "flechisseurs_de_hanche"
    ],
    "equipment_requirements": [
      "bodyweight"
    ],
    "load_mode": "bodyweight",
    "laterality": "bilateral",
    "prescription_by_level": {
      "beginner": {
        "range": [
          10,
          15
        ],
        "unit": "seconds",
        "target_work_seconds": [
          12,
          19
        ]
      },
      "intermediate": {
        "range": [
          15,
          25
        ],
        "unit": "seconds",
        "target_work_seconds": [
          19,
          31
        ]
      },
      "advanced": {
        "range": [
          25,
          40
        ],
        "unit": "seconds",
        "target_work_seconds": [
          25,
          47
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 3,
      "cardio": 1,
      "grip": 1,
      "stability": 4
    },
    "minimum_level": "beginner",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Rétroversion légère du bassin; replier les jambes si les lombaires se décollent.",
    "safety_flags": [
      "ne_pas_laisser_les_lombaires_se_cambrer"
    ],
    "regression_id": null,
    "progression_id": null,
    "source_refs": [],
    "regression_variant_name": "Tuck hollow hold",
    "progression_variant_name": "Hollow rock",
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "reverse_crunch",
    "name_fr": "Crunch inversé",
    "name_en": "Reverse crunch",
    "group": "trunk_stability",
    "movement_pattern": "trunk_flexion_posterior_pelvic_tilt",
    "primary_muscles": [
      "grand_droit"
    ],
    "secondary_muscles": [
      "obliques",
      "transverse"
    ],
    "equipment_requirements": [
      "bodyweight"
    ],
    "load_mode": "bodyweight",
    "laterality": "bilateral",
    "prescription_by_level": {
      "beginner": {
        "range": [
          6,
          8
        ],
        "unit": "reps",
        "target_work_seconds": [
          20,
          25
        ]
      },
      "intermediate": {
        "range": [
          8,
          12
        ],
        "unit": "reps",
        "target_work_seconds": [
          25,
          35
        ]
      },
      "advanced": {
        "range": [
          12,
          15
        ],
        "unit": "reps",
        "target_work_seconds": [
          30,
          40
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 2,
      "technical": 2,
      "cardio": 1,
      "grip": 1,
      "stability": 2
    },
    "minimum_level": "beginner",
    "maximum_level": "intermediate",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Enrouler le bassin sans balancer les jambes; mouvement lent.",
    "safety_flags": [
      "ne_pas_lancer_les_jambes"
    ],
    "regression_id": null,
    "progression_id": null,
    "source_refs": [],
    "regression_variant_name": "Bent knee reverse crunch",
    "progression_variant_name": "Reverse crunch slow eccentric",
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "suitcase_march",
    "name_fr": "Marche sur place en suitcase",
    "name_en": "Suitcase march",
    "group": "trunk_stability",
    "movement_pattern": "anti_lateral_flexion_dynamic_loaded",
    "primary_muscles": [
      "obliques",
      "carre_des_lombes"
    ],
    "secondary_muscles": [
      "transverse",
      "moyen_fessier",
      "flechisseurs_de_hanche",
      "grip"
    ],
    "equipment_requirements": [
      "kettlebell:1"
    ],
    "load_mode": "kettlebell_one_hand",
    "laterality": "unilateral_each_side",
    "prescription_by_level": {
      "beginner": {
        "range": [
          10,
          15
        ],
        "unit": "steps_per_side",
        "target_work_seconds": [
          20,
          30
        ]
      },
      "intermediate": {
        "range": [
          15,
          20
        ],
        "unit": "steps_per_side",
        "target_work_seconds": [
          30,
          40
        ]
      },
      "advanced": {
        "range": [
          20,
          25
        ],
        "unit": "steps_per_side",
        "target_work_seconds": [
          35,
          45
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 2,
      "cardio": 2,
      "grip": 4,
      "stability": 4
    },
    "minimum_level": "beginner",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Tenir la charge d'un côté; marcher sans incliner le buste; compter les pas de chaque côté.",
    "safety_flags": [
      "charge_compatible_avec_la_prise",
      "buste_vertical"
    ],
    "regression_id": null,
    "progression_id": "suitcase_carry",
    "source_refs": [],
    "regression_variant_name": "Bodyweight march",
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "suitcase_carry",
    "name_fr": "Marche suitcase",
    "name_en": "Suitcase carry",
    "group": "trunk_stability",
    "movement_pattern": "anti_lateral_flexion_loaded_carry",
    "primary_muscles": [
      "obliques",
      "carre_des_lombes"
    ],
    "secondary_muscles": [
      "transverse",
      "moyen_fessier",
      "grip",
      "trapèzes"
    ],
    "equipment_requirements": [
      "kettlebell:1",
      "clear_walkway"
    ],
    "load_mode": "kettlebell_one_hand",
    "laterality": "unilateral_each_side",
    "prescription_by_level": {
      "beginner": {
        "range": [
          12,
          20
        ],
        "unit": "seconds_per_side",
        "target_work_seconds": [
          24,
          40
        ]
      },
      "intermediate": {
        "range": [
          18,
          30
        ],
        "unit": "seconds_per_side",
        "target_work_seconds": [
          36,
          48
        ]
      },
      "advanced": {
        "range": [
          30,
          45
        ],
        "unit": "seconds_per_side",
        "target_work_seconds": [
          42,
          58
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 2,
      "cardio": 2,
      "grip": 4,
      "stability": 4
    },
    "minimum_level": "beginner",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "time_and_load",
    "coaching_notes": "Marcher ou parcourir une courte distance sans inclinaison latérale; changer de main à mi-parcours.",
    "safety_flags": [
      "zone_deplacement_degagee",
      "prise_sure",
      "buste_vertical"
    ],
    "regression_id": "suitcase_march",
    "progression_id": null,
    "source_refs": [],
    "progression_variant_name": "Longer suitcase carry",
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "plank_shoulder_tap",
    "name_fr": "Planche avec touches d'épaules",
    "name_en": "Plank shoulder tap",
    "group": "trunk_stability",
    "movement_pattern": "anti_rotation_bodyweight",
    "primary_muscles": [
      "obliques",
      "transverse"
    ],
    "secondary_muscles": [
      "grand_droit",
      "dentelé_anterieur",
      "deltoides",
      "fessiers"
    ],
    "equipment_requirements": [
      "bodyweight"
    ],
    "load_mode": "bodyweight",
    "laterality": "alternating_sides",
    "prescription_by_level": {
      "beginner": {
        "range": [
          4,
          5
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          25,
          30
        ]
      },
      "intermediate": {
        "range": [
          6,
          8
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          40
        ]
      },
      "advanced": {
        "range": [
          8,
          10
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          35,
          45
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 2,
      "technical": 2,
      "cardio": 2,
      "grip": 1,
      "stability": 4
    },
    "minimum_level": "beginner",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Pieds écartés si nécessaire; toucher l'épaule opposée sans faire basculer le bassin.",
    "safety_flags": [
      "ne_pas_laisser_tourner_les_hanches"
    ],
    "regression_id": null,
    "progression_id": null,
    "source_refs": [],
    "regression_variant_name": "Incline shoulder tap",
    "progression_variant_name": "Narrow stance shoulder tap",
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "plank_kb_drag",
    "name_fr": "Planche avec tirage de kettlebell au sol",
    "name_en": "Plank kettlebell drag",
    "group": "trunk_stability",
    "movement_pattern": "anti_rotation_loaded",
    "primary_muscles": [
      "obliques",
      "transverse",
      "grand_droit"
    ],
    "secondary_muscles": [
      "dentelé_anterieur",
      "pectoraux",
      "deltoides",
      "grip"
    ],
    "equipment_requirements": [
      "kettlebell:1",
      "flat_stable_kettlebell_base"
    ],
    "load_mode": "bodyweight_plus_single_kettlebell_drag",
    "laterality": "alternating_sides",
    "prescription_by_level": {
      "beginner": {
        "range": [
          2,
          3
        ],
        "unit": "drags_per_side",
        "target_work_seconds": [
          25,
          30
        ]
      },
      "intermediate": {
        "range": [
          4,
          5
        ],
        "unit": "drags_per_side",
        "target_work_seconds": [
          30,
          40
        ]
      },
      "advanced": {
        "range": [
          5,
          7
        ],
        "unit": "drags_per_side",
        "target_work_seconds": [
          35,
          45
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 4,
      "cardio": 2,
      "grip": 3,
      "stability": 5
    },
    "minimum_level": "intermediate",
    "compatible_formats": [
      "emom",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "En planche, tirer la kettlebell sous le buste vers l'autre côté sans rotation du bassin. La cloche doit rester stable au sol.",
    "safety_flags": [
      "base_plate_et_stable_obligatoire",
      "exclure_si_kettlebell_instable",
      "ne_pas_tordre_le_bassin"
    ],
    "regression_id": "plank_shoulder_tap",
    "progression_id": null,
    "source_refs": [],
    "progression_variant_name": "Plank kb drag slow",
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "wood_chop",
    "name_fr": "Wood chop kettlebell",
    "name_en": "Kettlebell wood chop",
    "group": "trunk_stability",
    "movement_pattern": "controlled_trunk_rotation_diagonal",
    "primary_muscles": [
      "obliques"
    ],
    "secondary_muscles": [
      "grand_droit",
      "transverse",
      "deltoides",
      "grand_fessier"
    ],
    "equipment_requirements": [
      "kettlebell:1"
    ],
    "load_mode": "kettlebell_two_hands",
    "laterality": "unilateral_each_side",
    "prescription_by_level": {
      "beginner": {
        "range": [
          4,
          5
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          25,
          30
        ]
      },
      "intermediate": {
        "range": [
          5,
          7
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          40
        ]
      },
      "advanced": {
        "range": [
          7,
          10
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          35,
          45
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 3,
      "cardio": 2,
      "grip": 2,
      "stability": 4
    },
    "minimum_level": "beginner",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Debout, pieds largeur d'épaules, kettlebell tenue à deux mains ; partir en diagonale haute d'un côté du corps et amener la cloche en diagonale basse de l'autre côté ; rotation contrôlée coordonnée avec le bassin et les hanches, ne pas vriller uniquement les lombaires.",
    "safety_flags": [
      "charge_legere_et_controlee",
      "pas_de_rotation_forcee_lombaire"
    ],
    "regression_id": null,
    "progression_id": null,
    "source_refs": [],
    "regression_variant_name": "Bodyweight wood chop",
    "progression_variant_name": "Wood chop split stance",
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "side_bend",
    "name_fr": "Flexion latérale avec kettlebell",
    "name_en": "Kettlebell side bend",
    "group": "trunk_stability",
    "movement_pattern": "lateral_trunk_flexion_loaded",
    "primary_muscles": [
      "obliques",
      "carre_des_lombes"
    ],
    "secondary_muscles": [
      "transverse",
      "erecteurs_du_rachis"
    ],
    "equipment_requirements": [
      "kettlebell:1"
    ],
    "load_mode": "kettlebell_one_hand",
    "laterality": "unilateral_each_side",
    "prescription_by_level": {
      "beginner": {
        "range": [
          5,
          6
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          25,
          30
        ]
      },
      "intermediate": {
        "range": [
          6,
          8
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          35
        ]
      },
      "advanced": {
        "range": [
          8,
          10
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          35,
          40
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 2,
      "cardio": 1,
      "grip": 2,
      "stability": 3
    },
    "minimum_level": "beginner",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Debout, kettlebell tenue d'une seule main le long de la cuisse, l'autre main libre ou posée sur la hanche ; inclinaison latérale lente du buste vers le bas puis remontée ; épaules et bassin restent orientés vers l'avant, éviter l'élan.",
    "safety_flags": [
      "amplitude_sans_douleur",
      "pas_de_rotation_ou_d_elan"
    ],
    "regression_id": null,
    "progression_id": null,
    "source_refs": [],
    "regression_variant_name": "Bodyweight side bend",
    "progression_variant_name": "Side bend pause",
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "hanging_knee_raise",
    "name_fr": "Relevé de genoux suspendu",
    "name_en": "Hanging knee raise",
    "group": "trunk_stability",
    "movement_pattern": "hanging_trunk_flexion_pelvic_control",
    "primary_muscles": [
      "grand_droit",
      "obliques"
    ],
    "secondary_muscles": [
      "transverse",
      "flechisseurs_de_hanche",
      "grip"
    ],
    "equipment_requirements": [
      "pull_up_bar"
    ],
    "load_mode": "bodyweight_hanging",
    "laterality": "bilateral",
    "prescription_by_level": {
      "beginner": {
        "range": [
          3,
          5
        ],
        "unit": "reps",
        "target_work_seconds": [
          15,
          20
        ]
      },
      "intermediate": {
        "range": [
          5,
          8
        ],
        "unit": "reps",
        "target_work_seconds": [
          20,
          30
        ]
      },
      "advanced": {
        "range": [
          8,
          10
        ],
        "unit": "reps",
        "target_work_seconds": [
          25,
          35
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 3,
      "cardio": 2,
      "grip": 4,
      "stability": 4
    },
    "minimum_level": "intermediate",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "conditional_pullup_bar_and_hanging_tolerance",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Lever les genoux sans balancer le corps; enrouler légèrement le bassin en haut.",
    "safety_flags": [
      "barre_verifiee_et_fixee",
      "pas_de_balancement",
      "stop_si_douleur_epaule"
    ],
    "regression_id": "reverse_crunch",
    "progression_id": null,
    "source_refs": [],
    "progression_variant_name": "Hanging straight leg raise",
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "two_hand_kb_row",
    "name_fr": "Rowing kettlebell à deux mains",
    "name_en": "Two-hand kettlebell row",
    "group": "upper_pull",
    "movement_pattern": "horizontal_pull_bilateral",
    "primary_muscles": [
      "grand_dorsal",
      "rhomboides",
      "trapèzes_moyens"
    ],
    "secondary_muscles": [
      "biceps",
      "erecteurs_du_rachis",
      "avant_bras"
    ],
    "equipment_requirements": [
      "kettlebell:1"
    ],
    "load_mode": "kettlebell_two_hands",
    "laterality": "bilateral",
    "prescription_by_level": {
      "beginner": {
        "range": [
          8,
          10
        ],
        "unit": "reps",
        "target_work_seconds": [
          25,
          35
        ]
      },
      "intermediate": {
        "range": [
          10,
          12
        ],
        "unit": "reps",
        "target_work_seconds": [
          30,
          40
        ]
      },
      "advanced": {
        "range": [
          12,
          15
        ],
        "unit": "reps",
        "target_work_seconds": [
          30,
          45
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 2,
      "cardio": 1,
      "grip": 2,
      "stability": 2
    },
    "minimum_level": "beginner",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Pieds largeur de hanches, buste penché en avant et dos plat, kettlebell tenue à deux mains; tirer vers le nombril en gardant les coudes près du corps.",
    "safety_flags": [
      "colonne_neutre",
      "ne_pas_arrondir_le_dos"
    ],
    "regression_id": null,
    "progression_id": null,
    "source_refs": [],
    "regression_variant_name": null,
    "family_role": "primary",
    "variant_id": "standard",
    "two_kb_capable": true,
    "two_kb_name_fr": "Rowing à deux kettlebells (une par main)"
  },
  {
    "id": "half_kneeling_row",
    "name_fr": "Rowing à un bras, genou arrière au sol",
    "name_en": "Half-kneeling single-arm row",
    "group": "upper_pull",
    "movement_pattern": "horizontal_pull_unilateral_half_kneeling",
    "primary_muscles": [
      "grand_dorsal",
      "rhomboides",
      "trapèzes_moyens"
    ],
    "secondary_muscles": [
      "biceps",
      "deltoides_posterieurs",
      "avant_bras"
    ],
    "equipment_requirements": [
      "kettlebell:1"
    ],
    "load_mode": "kettlebell_one_hand",
    "laterality": "unilateral_each_side",
    "prescription_by_level": {
      "beginner": {
        "range": [
          6,
          8
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          25,
          35
        ]
      },
      "intermediate": {
        "range": [
          8,
          10
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          40
        ]
      },
      "advanced": {
        "range": [
          10,
          12
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          35,
          45
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 2,
      "cardio": 1,
      "grip": 3,
      "stability": 2
    },
    "minimum_level": "beginner",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Genou arrière posé au sol, buste légèrement incliné vers l'avant; tirer la kettlebell vers la hanche sans faire pivoter le buste.",
    "safety_flags": [
      "colonne_neutre",
      "epaule_loin_de_l_oreille"
    ],
    "regression_id": null,
    "progression_id": null,
    "source_refs": [],
    "regression_variant_name": null,
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "loaded_reverse_lunge",
    "name_fr": "Fente arrière chargée (kettlebell)",
    "name_en": "Loaded reverse lunge (kettlebell)",
    "group": "lower_body",
    "movement_pattern": "lunge_unilateral_loaded",
    "primary_muscles": [
      "quadriceps",
      "grand_fessier"
    ],
    "secondary_muscles": [
      "moyen_fessier",
      "adducteurs",
      "ischio_jambiers",
      "avant_bras"
    ],
    "equipment_requirements": [
      "kettlebell:1"
    ],
    "load_mode": "kettlebell_one_held_goblet",
    "laterality": "alternating_sides",
    "prescription_by_level": {
      "beginner": {
        "range": [
          3,
          4
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          25,
          35
        ]
      },
      "intermediate": {
        "range": [
          5,
          6
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          40
        ]
      },
      "advanced": {
        "range": [
          6,
          8
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          35,
          45
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 3,
      "cardio": 2,
      "grip": 2,
      "stability": 4
    },
    "minimum_level": "intermediate",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Tenir la kettlebell en position goblet contre le sternum pendant la fente arrière; le buste reste vertical, la charge n'altère pas la technique.",
    "safety_flags": [
      "appui_stable",
      "amplitude_sans_douleur",
      "colonne_neutre"
    ],
    "regression_id": "reverse_lunge",
    "progression_id": null,
    "source_refs": [],
    "regression_variant_name": null,
    "family_role": "primary",
    "variant_id": "standard",
    "two_kb_capable": true,
    "two_kb_name_fr": "Fente arrière chargée (2 kettlebells)"
  },
  {
    "id": "air_squat",
    "name_fr": "Squat au poids du corps",
    "name_en": "Air squat",
    "group": "lower_body",
    "movement_pattern": "squat_bilateral_bodyweight",
    "primary_muscles": [
      "quadriceps",
      "grand_fessier"
    ],
    "secondary_muscles": [
      "adducteurs",
      "mollets"
    ],
    "equipment_requirements": [
      "bodyweight"
    ],
    "load_mode": "bodyweight",
    "laterality": "bilateral",
    "prescription_by_level": {
      "beginner": {
        "range": [
          10,
          14
        ],
        "unit": "reps",
        "target_work_seconds": [
          20,
          30
        ]
      },
      "intermediate": {
        "range": [
          12,
          16
        ],
        "unit": "reps",
        "target_work_seconds": [
          25,
          35
        ]
      },
      "advanced": {
        "range": [
          15,
          20
        ],
        "unit": "reps",
        "target_work_seconds": [
          30,
          40
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 2,
      "technical": 1,
      "cardio": 2,
      "grip": 1,
      "stability": 1
    },
    "minimum_level": "beginner",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Pieds largeur hanches, descendre en gardant le dos neutre, pousser dans les talons pour remonter. Entrée dans la bibliothèque sans aucun équipement requis.",
    "safety_flags": [
      "genou_dans_l_axe"
    ],
    "regression_id": null,
    "progression_id": "goblet_squat",
    "source_refs": [],
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "bulgarian_split_squat",
    "name_fr": "Fente bulgare (pied arrière surélevé)",
    "name_en": "Bulgarian split squat",
    "group": "lower_body",
    "movement_pattern": "squat_unilateral_rear_foot_elevated",
    "primary_muscles": [
      "quadriceps",
      "grand_fessier"
    ],
    "secondary_muscles": [
      "moyen_fessier",
      "adducteurs"
    ],
    "equipment_requirements": [
      "bodyweight",
      "stable_elevated_support",
      "kettlebell:1_optional"
    ],
    "load_mode": "bodyweight_or_single_kettlebell_goblet",
    "laterality": "unilateral_each_side",
    "prescription_by_level": {
      "beginner": {
        "range": [
          4,
          5
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          35
        ]
      },
      "intermediate": {
        "range": [
          6,
          8
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          40
        ]
      },
      "advanced": {
        "range": [
          8,
          10
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          35,
          45
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 3,
      "cardio": 2,
      "grip": 1,
      "stability": 4
    },
    "minimum_level": "intermediate",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "conditional_equipment",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Pied arrière posé sur un support stable et bas derrière soi ; descendre verticalement sur la jambe avant, buste droit.",
    "safety_flags": [
      "support_non_glissant_et_stable",
      "genou_avant_dans_l_axe"
    ],
    "regression_id": "split_squat",
    "progression_id": null,
    "source_refs": [],
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "cossack_squat",
    "name_fr": "Cossack squat",
    "name_en": "Cossack squat",
    "group": "lower_body",
    "movement_pattern": "squat_lateral_mobile_loaded",
    "primary_muscles": [
      "adducteurs",
      "quadriceps",
      "grand_fessier"
    ],
    "secondary_muscles": [
      "ischio_jambiers",
      "mollets"
    ],
    "equipment_requirements": [
      "bodyweight",
      "kettlebell:1_optional"
    ],
    "load_mode": "bodyweight_or_goblet",
    "laterality": "alternating_sides",
    "prescription_by_level": {
      "beginner": {
        "range": [
          3,
          4
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          25,
          30
        ]
      },
      "intermediate": {
        "range": [
          4,
          6
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          35
        ]
      },
      "advanced": {
        "range": [
          6,
          8
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          40
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 4,
      "cardio": 2,
      "grip": 1,
      "stability": 4
    },
    "minimum_level": "intermediate",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Position debout, pieds largement écartés, pointes légèrement tournées vers l'extérieur ; descendre d'un côté en gardant le talon opposé au sol si la mobilité le permet, remonter en poussant la hanche.",
    "safety_flags": [
      "amplitude_selon_mobilite_sans_douleur",
      "talon_peut_se_lever_si_necessaire"
    ],
    "regression_id": null,
    "progression_id": null,
    "source_refs": [],
    "family_role": "primary",
    "variant_id": "standard",
    "two_kb_capable": true,
    "two_kb_name_fr": "Cossack squat avec une kettlebell dans chaque main"
  },
  {
    "id": "forward_lunge",
    "name_fr": "Fente avant stationnaire",
    "name_en": "Stationary forward lunge",
    "group": "lower_body",
    "movement_pattern": "lunge_unilateral_forward",
    "primary_muscles": [
      "quadriceps",
      "grand_fessier"
    ],
    "secondary_muscles": [
      "ischio_jambiers",
      "moyen_fessier"
    ],
    "equipment_requirements": [
      "bodyweight",
      "kettlebell:1_optional"
    ],
    "load_mode": "bodyweight_or_single_kettlebell_goblet",
    "laterality": "alternating_sides",
    "prescription_by_level": {
      "beginner": {
        "range": [
          4,
          5
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          35
        ]
      },
      "intermediate": {
        "range": [
          5,
          7
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          40
        ]
      },
      "advanced": {
        "range": [
          7,
          8
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          35,
          45
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 2,
      "cardio": 3,
      "grip": 1,
      "stability": 3
    },
    "minimum_level": "beginner",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Pas vers l'avant, genou avant au-dessus de la cheville ; revenir en poussant sur la jambe avant. Complète reverse_lunge (seule fente arrière existait jusque-là).",
    "safety_flags": [
      "genou_dans_l_axe",
      "appui_stable_au_retour"
    ],
    "regression_id": null,
    "progression_id": null,
    "source_refs": [],
    "family_role": "primary",
    "variant_id": "standard",
    "two_kb_capable": true,
    "two_kb_name_fr": "Fente avant avec une kettlebell dans chaque main"
  },
  {
    "id": "double_kb_front_squat",
    "name_fr": "Front squat à deux kettlebells",
    "name_en": "Double kettlebell front squat",
    "group": "lower_body",
    "movement_pattern": "squat_bilateral_double_load",
    "primary_muscles": [
      "quadriceps",
      "grand_fessier"
    ],
    "secondary_muscles": [
      "adducteurs",
      "tronc",
      "haut_du_dos"
    ],
    "equipment_requirements": [
      "kettlebell:2"
    ],
    "load_mode": "kettlebell_two_front_rack",
    "laterality": "bilateral",
    "prescription_by_level": {
      "beginner": {
        "range": [
          0,
          0
        ],
        "unit": "reps",
        "target_work_seconds": [
          0,
          0
        ]
      },
      "intermediate": {
        "range": [
          0,
          0
        ],
        "unit": "reps",
        "target_work_seconds": [
          0,
          0
        ]
      },
      "advanced": {
        "range": [
          6,
          8
        ],
        "unit": "reps",
        "target_work_seconds": [
          30,
          40
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 4,
      "technical": 3,
      "cardio": 2,
      "grip": 3,
      "stability": 3
    },
    "minimum_level": "advanced",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "conditional_two_kettlebells",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Deux kettlebells en rack avant, une de chaque côté ; plafond bilatéral lourd du squat, au-delà de ce que permet le goblet squat à une cloche.",
    "safety_flags": [
      "deux_kettlebells_stables_et_compatibles",
      "coudes_hauts_en_rack"
    ],
    "regression_id": "front_rack_squat",
    "progression_id": null,
    "source_refs": [],
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "sumo_squat",
    "name_fr": "Squat sumo (stance large)",
    "name_en": "Sumo goblet squat",
    "group": "lower_body",
    "movement_pattern": "squat_bilateral_wide_stance",
    "primary_muscles": [
      "quadriceps",
      "adducteurs",
      "grand_fessier"
    ],
    "secondary_muscles": [
      "ischio_jambiers"
    ],
    "equipment_requirements": [
      "kettlebell:1"
    ],
    "load_mode": "kettlebell_one_held_goblet",
    "laterality": "bilateral",
    "prescription_by_level": {
      "beginner": {
        "range": [
          8,
          10
        ],
        "unit": "reps",
        "target_work_seconds": [
          25,
          35
        ]
      },
      "intermediate": {
        "range": [
          10,
          12
        ],
        "unit": "reps",
        "target_work_seconds": [
          30,
          40
        ]
      },
      "advanced": {
        "range": [
          12,
          15
        ],
        "unit": "reps",
        "target_work_seconds": [
          30,
          45
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 2,
      "cardio": 2,
      "grip": 2,
      "stability": 2
    },
    "minimum_level": "intermediate",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Pieds nettement plus larges que les hanches, pointes légèrement ouvertes ; descendre entre les talons, bias adducteurs plus marqué que le goblet squat classique.",
    "safety_flags": [
      "genoux_dans_l_axe_des_pieds"
    ],
    "regression_id": "goblet_squat",
    "progression_id": null,
    "source_refs": [],
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "loaded_walking_lunge",
    "name_fr": "Marche fendue chargée",
    "name_en": "Loaded walking lunge",
    "group": "lower_body",
    "movement_pattern": "lunge_traveling_alternating",
    "primary_muscles": [
      "quadriceps",
      "grand_fessier"
    ],
    "secondary_muscles": [
      "ischio_jambiers",
      "moyen_fessier",
      "tronc"
    ],
    "equipment_requirements": [
      "bodyweight",
      "clear_walkway",
      "kettlebell:1_optional"
    ],
    "load_mode": "bodyweight_or_single_kettlebell_goblet",
    "laterality": "alternating_sides",
    "prescription_by_level": {
      "beginner": {
        "range": [
          4,
          5
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          35
        ]
      },
      "intermediate": {
        "range": [
          5,
          7
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          40
        ]
      },
      "advanced": {
        "range": [
          7,
          9
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          35,
          45
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 3,
      "cardio": 3,
      "grip": 1,
      "stability": 3
    },
    "minimum_level": "intermediate",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "En déplacement sur un espace dégagé ; chaque pas est une fente avant, le buste reste droit. Seule variante en déplacement du groupe.",
    "safety_flags": [
      "espace_degage_et_non_glissant",
      "genou_dans_l_axe"
    ],
    "regression_id": null,
    "progression_id": null,
    "source_refs": [],
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "assisted_pistol_squat",
    "name_fr": "Pistol squat assisté",
    "name_en": "Assisted pistol squat",
    "group": "lower_body",
    "movement_pattern": "squat_unilateral_assisted",
    "primary_muscles": [
      "quadriceps",
      "grand_fessier"
    ],
    "secondary_muscles": [
      "mollets",
      "flechisseurs_de_hanche"
    ],
    "equipment_requirements": [
      "bodyweight",
      "wall"
    ],
    "load_mode": "bodyweight",
    "laterality": "unilateral_each_side",
    "prescription_by_level": {
      "beginner": {
        "range": [
          1,
          2
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          25,
          30
        ]
      },
      "intermediate": {
        "range": [
          2,
          3
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          35
        ]
      },
      "advanced": {
        "range": [
          3,
          5
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          40
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 4,
      "technical": 5,
      "cardio": 2,
      "grip": 1,
      "stability": 5
    },
    "minimum_level": "advanced",
    "compatible_formats": [
      "emom",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Appui léger au mur ou sur un support pour l'équilibre ; jambe libre tendue devant, descendre aussi bas que la mobilité le permet.",
    "safety_flags": [
      "appui_de_securite_disponible",
      "amplitude_selon_mobilite"
    ],
    "regression_id": "split_squat",
    "progression_id": null,
    "source_refs": [],
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "alternating_jump_lunge",
    "name_fr": "Fentes sautées alternées au poids du corps",
    "name_en": "Alternating bodyweight jump lunge",
    "group": "lower_body",
    "movement_pattern": "lunge_plyometric_alternating",
    "primary_muscles": [
      "quadriceps",
      "grand_fessier"
    ],
    "secondary_muscles": [
      "mollets",
      "ischio_jambiers"
    ],
    "equipment_requirements": [
      "bodyweight",
      "clear_walkway"
    ],
    "load_mode": "bodyweight",
    "laterality": "alternating_sides",
    "prescription_by_level": {
      "beginner": {
        "range": [
          4,
          5
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          20,
          25
        ]
      },
      "intermediate": {
        "range": [
          6,
          8
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          25,
          30
        ]
      },
      "advanced": {
        "range": [
          8,
          10
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          25,
          35
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 3,
      "cardio": 4,
      "grip": 1,
      "stability": 4
    },
    "minimum_level": "intermediate",
    "compatible_formats": [
      "emom",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Changer de jambe en l'air entre chaque répétition, réceptionner en douceur genou dans l'axe. Au poids du corps uniquement, pas de charge.",
    "safety_flags": [
      "sol_non_glissant",
      "reception_amortie_genou_dans_l_axe",
      "arreter_si_douleur_articulaire"
    ],
    "regression_id": "forward_lunge",
    "progression_id": null,
    "source_refs": [],
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "isometric_squat_hold",
    "name_fr": "Squat isométrique (maintien position basse)",
    "name_en": "Isometric squat hold",
    "group": "lower_body",
    "movement_pattern": "squat_bilateral_isometric",
    "primary_muscles": [
      "quadriceps",
      "grand_fessier"
    ],
    "secondary_muscles": [
      "adducteurs",
      "mollets"
    ],
    "equipment_requirements": [
      "bodyweight"
    ],
    "load_mode": "bodyweight",
    "laterality": "bilateral",
    "prescription_by_level": {
      "beginner": {
        "range": [
          15,
          20
        ],
        "unit": "seconds",
        "target_work_seconds": [
          15,
          20
        ]
      },
      "intermediate": {
        "range": [
          20,
          30
        ],
        "unit": "seconds",
        "target_work_seconds": [
          20,
          30
        ]
      },
      "advanced": {
        "range": [
          30,
          40
        ],
        "unit": "seconds",
        "target_work_seconds": [
          30,
          40
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 1,
      "cardio": 1,
      "grip": 1,
      "stability": 2
    },
    "minimum_level": "beginner",
    "maximum_level": "intermediate",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "time",
    "coaching_notes": "Maintenir la position basse du squat, cuisses parallèles au sol si possible, sans bouger. Équivalent jambes du gainage ventral.",
    "safety_flags": [
      "ne_pas_laisser_les_genoux_rentrer"
    ],
    "regression_id": null,
    "progression_id": null,
    "source_refs": [],
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "kb_snatch",
    "name_fr": "Snatch kettlebell à un bras",
    "name_en": "Single-arm kettlebell snatch",
    "group": "posterior_chain",
    "movement_pattern": "hip_hinge_ballistic_overhead_unilateral",
    "primary_muscles": [
      "grand_fessier",
      "ischio_jambiers"
    ],
    "secondary_muscles": [
      "deltoides",
      "trapèzes",
      "avant_bras",
      "abdominaux"
    ],
    "equipment_requirements": [
      "kettlebell:1"
    ],
    "load_mode": "kettlebell_one_hand",
    "laterality": "unilateral_each_side",
    "prescription_by_level": {
      "beginner": {
        "range": [
          2,
          3
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          20,
          25
        ]
      },
      "intermediate": {
        "range": [
          3,
          4
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          25,
          30
        ]
      },
      "advanced": {
        "range": [
          4,
          6
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          25,
          35
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 4,
      "technical": 5,
      "cardio": 4,
      "grip": 5,
      "stability": 4
    },
    "minimum_level": "advanced",
    "compatible_formats": [
      "emom",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_time_load_and_technique",
    "coaching_notes": "Même charnière explosive que le swing, puis la cloche passe par-dessus la main (pas autour) jusqu'au-dessus de la tête. Mouvement emblématique kettlebell, technique à apprendre léger avant de charger.",
    "safety_flags": [
      "apprentissage_progressif_charge_legere_d_abord",
      "zone_au_dessus_de_la_tete_degagee",
      "stop_si_impact_sur_l_avant_bras"
    ],
    "regression_id": "single_arm_kb_swing",
    "progression_id": null,
    "source_refs": [],
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "single_leg_rdl_contralateral_load",
    "name_fr": "Soulevé de terre unilatéral en charge contralatérale",
    "name_en": "Contralateral-load single-leg deadlift",
    "group": "posterior_chain",
    "movement_pattern": "hip_hinge_unilateral_contralateral_load",
    "primary_muscles": [
      "ischio_jambiers",
      "grand_fessier"
    ],
    "secondary_muscles": [
      "obliques",
      "moyen_fessier",
      "erecteurs_du_rachis"
    ],
    "equipment_requirements": [
      "kettlebell:1"
    ],
    "load_mode": "kettlebell_one_hand",
    "laterality": "unilateral_each_side",
    "prescription_by_level": {
      "beginner": {
        "range": [
          3,
          4
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          35
        ]
      },
      "intermediate": {
        "range": [
          4,
          6
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          40
        ]
      },
      "advanced": {
        "range": [
          6,
          8
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          35,
          45
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 4,
      "cardio": 2,
      "grip": 2,
      "stability": 5
    },
    "minimum_level": "advanced",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "La kettlebell est tenue du côté OPPOSÉ à la jambe d'appui : exige davantage de gainage anti-latéral que single_leg_rdl (charge du même côté).",
    "safety_flags": [
      "ne_pas_tourner_le_bassin",
      "possibilite_d_appui_de_securite"
    ],
    "regression_id": "single_leg_rdl",
    "progression_id": null,
    "source_refs": [],
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "kb_high_pull",
    "name_fr": "High pull kettlebell à un bras",
    "name_en": "Single-arm kettlebell high pull",
    "group": "posterior_chain",
    "movement_pattern": "hip_hinge_ballistic_pull_unilateral",
    "primary_muscles": [
      "grand_fessier",
      "ischio_jambiers"
    ],
    "secondary_muscles": [
      "trapèzes",
      "deltoides",
      "avant_bras"
    ],
    "equipment_requirements": [
      "kettlebell:1"
    ],
    "load_mode": "kettlebell_one_hand",
    "laterality": "unilateral_each_side",
    "prescription_by_level": {
      "beginner": {
        "range": [
          3,
          4
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          20,
          25
        ]
      },
      "intermediate": {
        "range": [
          4,
          6
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          20,
          30
        ]
      },
      "advanced": {
        "range": [
          6,
          8
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          25,
          30
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 4,
      "cardio": 3,
      "grip": 3,
      "stability": 3
    },
    "minimum_level": "intermediate",
    "compatible_formats": [
      "emom",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Debout, pieds largeur des hanches ; même charnière que le swing, mais la cloche est tirée jusqu'à hauteur de poitrine/clavicule par le coude, sans la retourner au rack. Pont technique entre le swing et le clean.",
    "safety_flags": [
      "zone_de_swing_degagee",
      "coude_qui_mene_pas_le_poignet"
    ],
    "regression_id": "single_arm_kb_swing",
    "progression_id": "kb_clean",
    "source_refs": [],
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "american_swing",
    "name_fr": "American swing (swing au-dessus de la tête)",
    "name_en": "American kettlebell swing",
    "group": "posterior_chain",
    "movement_pattern": "hip_hinge_ballistic_overhead_swing",
    "primary_muscles": [
      "grand_fessier",
      "ischio_jambiers"
    ],
    "secondary_muscles": [
      "deltoides",
      "erecteurs_du_rachis",
      "abdominaux",
      "grip"
    ],
    "equipment_requirements": [
      "kettlebell:1"
    ],
    "load_mode": "kettlebell_two_hands",
    "laterality": "bilateral",
    "prescription_by_level": {
      "beginner": {
        "range": [
          6,
          8
        ],
        "unit": "reps",
        "target_work_seconds": [
          15,
          20
        ]
      },
      "intermediate": {
        "range": [
          8,
          10
        ],
        "unit": "reps",
        "target_work_seconds": [
          15,
          25
        ]
      },
      "advanced": {
        "range": [
          10,
          12
        ],
        "unit": "reps",
        "target_work_seconds": [
          20,
          30
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 4,
      "cardio": 4,
      "grip": 3,
      "stability": 4
    },
    "minimum_level": "advanced",
    "compatible_formats": [
      "emom",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Amplitude complète jusqu'au-dessus de la tête (pas seulement hauteur d'épaule comme le swing à deux mains classique) : plus de demande d'épaule et de gainage en fin de trajectoire.",
    "safety_flags": [
      "prerequis_swing_classique_maitrise",
      "zone_de_swing_degagee",
      "stop_si_hyperextension_lombaire"
    ],
    "regression_id": "two_hand_kb_swing",
    "progression_id": null,
    "source_refs": [],
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "hip_thrust",
    "name_fr": "Hip thrust",
    "name_en": "Hip thrust",
    "group": "posterior_chain",
    "movement_pattern": "hip_extension_elevated_bilateral",
    "primary_muscles": [
      "grand_fessier"
    ],
    "secondary_muscles": [
      "ischio_jambiers",
      "abdominaux"
    ],
    "equipment_requirements": [
      "bodyweight",
      "stable_elevated_support",
      "kettlebell:1_optional"
    ],
    "load_mode": "bodyweight_or_loaded_hips",
    "laterality": "bilateral",
    "prescription_by_level": {
      "beginner": {
        "range": [
          10,
          12
        ],
        "unit": "reps",
        "target_work_seconds": [
          25,
          30
        ]
      },
      "intermediate": {
        "range": [
          12,
          16
        ],
        "unit": "reps",
        "target_work_seconds": [
          30,
          40
        ]
      },
      "advanced": {
        "range": [
          16,
          20
        ],
        "unit": "reps",
        "target_work_seconds": [
          35,
          45
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 2,
      "cardio": 1,
      "grip": 1,
      "stability": 2
    },
    "minimum_level": "intermediate",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "conditional_equipment",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Haut du dos appuyé sur un support stable et surélevé, hanches pliées à 90°, pousser par les hanches jusqu'à l'extension complète. Plafond bilatéral chargé qui manquait à glute_bridge.",
    "safety_flags": [
      "support_stable_et_non_glissant",
      "ne_pas_hyperextendre_le_bas_du_dos"
    ],
    "regression_id": "glute_bridge",
    "progression_id": null,
    "source_refs": [],
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "prone_back_extension",
    "name_fr": "Extension lombaire au sol (superman)",
    "name_en": "Prone back extension (superman)",
    "group": "posterior_chain",
    "movement_pattern": "spinal_extension_isometric_prone",
    "primary_muscles": [
      "erecteurs_du_rachis"
    ],
    "secondary_muscles": [
      "grand_fessier",
      "ischio_jambiers"
    ],
    "equipment_requirements": [
      "bodyweight"
    ],
    "load_mode": "bodyweight",
    "laterality": "bilateral",
    "prescription_by_level": {
      "beginner": {
        "range": [
          10,
          15
        ],
        "unit": "seconds",
        "target_work_seconds": [
          10,
          15
        ]
      },
      "intermediate": {
        "range": [
          15,
          20
        ],
        "unit": "seconds",
        "target_work_seconds": [
          15,
          20
        ]
      },
      "advanced": {
        "range": [
          20,
          30
        ],
        "unit": "seconds",
        "target_work_seconds": [
          20,
          30
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 2,
      "technical": 1,
      "cardio": 1,
      "grip": 1,
      "stability": 2
    },
    "minimum_level": "beginner",
    "maximum_level": "intermediate",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "time",
    "coaching_notes": "Allongé face au sol, lever simultanément bras et jambes tendus de quelques centimètres, tenir sans à-coup. Seul exercice du groupe isolant les érecteurs sans mouvement de hanche, aucun équipement requis.",
    "safety_flags": [
      "amplitude_modeste_sans_a_coup",
      "stop_si_douleur_lombaire"
    ],
    "regression_id": null,
    "progression_id": null,
    "source_refs": [],
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "sumo_deadlift",
    "name_fr": "Soulevé de terre sumo",
    "name_en": "Kettlebell sumo deadlift",
    "group": "posterior_chain",
    "movement_pattern": "hip_hinge_bilateral_wide_stance",
    "primary_muscles": [
      "grand_fessier",
      "adducteurs"
    ],
    "secondary_muscles": [
      "quadriceps",
      "ischio_jambiers",
      "erecteurs_du_rachis"
    ],
    "equipment_requirements": [
      "kettlebell:1"
    ],
    "load_mode": "kettlebell_two_hands",
    "laterality": "bilateral",
    "prescription_by_level": {
      "beginner": {
        "range": [
          8,
          10
        ],
        "unit": "reps",
        "target_work_seconds": [
          25,
          35
        ]
      },
      "intermediate": {
        "range": [
          10,
          12
        ],
        "unit": "reps",
        "target_work_seconds": [
          30,
          40
        ]
      },
      "advanced": {
        "range": [
          12,
          15
        ],
        "unit": "reps",
        "target_work_seconds": [
          35,
          45
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 2,
      "cardio": 2,
      "grip": 2,
      "stability": 3
    },
    "minimum_level": "intermediate",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Stance large, pointes de pieds légèrement ouvertes, cloche entre les pieds ; bias adducteurs/quadriceps plus marqué que le soulevé de terre classique.",
    "safety_flags": [
      "ne_pas_arrondir_le_dos",
      "genoux_dans_l_axe_des_pieds"
    ],
    "regression_id": "kb_deadlift",
    "progression_id": null,
    "source_refs": [],
    "family_role": "primary",
    "variant_id": "standard",
    "two_kb_capable": true,
    "two_kb_name_fr": "Soulevé de terre sumo à deux kettlebells"
  },
  {
    "id": "offset_load_deadlift",
    "name_fr": "Soulevé de terre à charge décentrée",
    "name_en": "Offset-load deadlift",
    "group": "posterior_chain",
    "movement_pattern": "hip_hinge_bilateral_offset_load",
    "primary_muscles": [
      "grand_fessier",
      "ischio_jambiers"
    ],
    "secondary_muscles": [
      "obliques",
      "erecteurs_du_rachis",
      "avant_bras"
    ],
    "equipment_requirements": [
      "kettlebell:1"
    ],
    "load_mode": "kettlebell_one_hand",
    "laterality": "unilateral_load_parallel_stance",
    "prescription_by_level": {
      "beginner": {
        "range": [
          4,
          5
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          25,
          30
        ]
      },
      "intermediate": {
        "range": [
          5,
          7
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          35
        ]
      },
      "advanced": {
        "range": [
          7,
          9
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          40
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 3,
      "cardio": 2,
      "grip": 2,
      "stability": 4
    },
    "minimum_level": "intermediate",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Pieds parallèles (pas de stance décalée comme b_stance_rdl) ; une seule kettlebell d'un côté : anti-rotation et anti-inclinaison latérale malgré une stance par ailleurs bilatérale.",
    "safety_flags": [
      "ne_pas_s_incliner_vers_la_charge",
      "colonne_neutre"
    ],
    "regression_id": "kb_deadlift",
    "progression_id": null,
    "source_refs": [],
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "single_leg_rdl_staggered_foot",
    "name_fr": "Soulevé de terre à une jambe, pied décalé",
    "name_en": "Single-leg deadlift, staggered foot",
    "group": "posterior_chain",
    "movement_pattern": "hip_hinge_unilateral_staggered_foot",
    "primary_muscles": [
      "ischio_jambiers",
      "grand_fessier"
    ],
    "secondary_muscles": [
      "moyen_fessier",
      "erecteurs_du_rachis"
    ],
    "equipment_requirements": [
      "bodyweight",
      "kettlebell:1_optional"
    ],
    "load_mode": "bodyweight_or_single_kettlebell",
    "laterality": "unilateral_each_side",
    "prescription_by_level": {
      "beginner": {
        "range": [
          5,
          6
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          35
        ]
      },
      "intermediate": {
        "range": [
          6,
          8
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          40
        ]
      },
      "advanced": {
        "range": [
          8,
          10
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          35,
          45
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 3,
      "cardio": 2,
      "grip": 2,
      "stability": 4
    },
    "minimum_level": "intermediate",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Comme single_leg_rdl mais le pied d'appui reste tourné/décalé vers l'extérieur plutôt que strictement parallèle : plus de stabilité, palier intermédiaire entre b_stance_rdl (deux pieds au sol) et single_leg_rdl (stance stricte).",
    "safety_flags": [
      "ne_pas_tourner_le_bassin",
      "possibilite_d_appui_de_securite"
    ],
    "regression_id": "b_stance_rdl",
    "progression_id": "single_leg_rdl",
    "source_refs": [],
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "kb_good_morning",
    "name_fr": "Good morning kettlebell léger",
    "name_en": "Light kettlebell good morning",
    "group": "posterior_chain",
    "movement_pattern": "hip_hinge_bilateral_technical",
    "primary_muscles": [
      "ischio_jambiers",
      "erecteurs_du_rachis"
    ],
    "secondary_muscles": [
      "grand_fessier"
    ],
    "equipment_requirements": [
      "bodyweight",
      "kettlebell:1_optional"
    ],
    "load_mode": "bodyweight_or_goblet",
    "laterality": "bilateral",
    "prescription_by_level": {
      "beginner": {
        "range": [
          8,
          10
        ],
        "unit": "reps",
        "target_work_seconds": [
          25,
          30
        ]
      },
      "intermediate": {
        "range": [
          10,
          12
        ],
        "unit": "reps",
        "target_work_seconds": [
          30,
          35
        ]
      },
      "advanced": {
        "range": [
          12,
          15
        ],
        "unit": "reps",
        "target_work_seconds": [
          30,
          40
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 2,
      "technical": 4,
      "cardio": 1,
      "grip": 1,
      "stability": 3
    },
    "minimum_level": "beginner",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Debout, pieds largeur des hanches, kettlebell tenue en rack ou en goblet contre la poitrine (optionnelle) ; genoux à peine fléchis, charnière de hanche pure sans plier davantage les genoux ; régression technique plus douce que kb_deadlift pour travailler le mouvement de hanche.",
    "safety_flags": [
      "colonne_neutre",
      "amplitude_limitee_par_la_mobilite_des_ischios"
    ],
    "regression_id": null,
    "progression_id": "kb_deadlift",
    "source_refs": [],
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "decline_pushup",
    "name_fr": "Pompe déclinée (pieds surélevés)",
    "name_en": "Decline push-up",
    "group": "upper_push",
    "movement_pattern": "horizontal_push_feet_elevated",
    "primary_muscles": [
      "pectoraux",
      "deltoides_anterieurs"
    ],
    "secondary_muscles": [
      "triceps",
      "tronc"
    ],
    "equipment_requirements": [
      "bodyweight",
      "stable_elevated_support"
    ],
    "load_mode": "bodyweight",
    "laterality": "bilateral",
    "prescription_by_level": {
      "beginner": {
        "range": [
          5,
          7
        ],
        "unit": "reps",
        "target_work_seconds": [
          25,
          35
        ]
      },
      "intermediate": {
        "range": [
          7,
          10
        ],
        "unit": "reps",
        "target_work_seconds": [
          30,
          40
        ]
      },
      "advanced": {
        "range": [
          10,
          14
        ],
        "unit": "reps",
        "target_work_seconds": [
          35,
          45
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 2,
      "cardio": 2,
      "grip": 1,
      "stability": 3
    },
    "minimum_level": "intermediate",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "conditional_equipment",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Pieds surélevés sur un support stable, mains au sol ; plus de charge sur l'épaule/le haut des pectoraux. Palier manquant entre standard_pushup et pike_pushup.",
    "safety_flags": [
      "support_non_glissant_et_stable"
    ],
    "regression_id": "standard_pushup",
    "progression_id": "pike_pushup",
    "source_refs": [],
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "deep_rom_pushup_handles",
    "name_fr": "Pompe sur kettlebell (parallettes, amplitude augmentée)",
    "name_en": "Kettlebell-handle deep-ROM push-up",
    "group": "upper_push",
    "movement_pattern": "horizontal_push_deep_rom_handles",
    "primary_muscles": [
      "pectoraux",
      "triceps"
    ],
    "secondary_muscles": [
      "deltoides_anterieurs",
      "dentelé_anterieur"
    ],
    "equipment_requirements": [
      "bodyweight",
      "kettlebell:1_as_support"
    ],
    "load_mode": "bodyweight_with_kettlebell_handles",
    "laterality": "bilateral",
    "prescription_by_level": {
      "beginner": {
        "range": [
          4,
          6
        ],
        "unit": "reps",
        "target_work_seconds": [
          25,
          35
        ]
      },
      "intermediate": {
        "range": [
          6,
          8
        ],
        "unit": "reps",
        "target_work_seconds": [
          30,
          40
        ]
      },
      "advanced": {
        "range": [
          8,
          12
        ],
        "unit": "reps",
        "target_work_seconds": [
          35,
          45
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 2,
      "cardio": 2,
      "grip": 2,
      "stability": 3
    },
    "minimum_level": "intermediate",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Position de pompe ; une kettlebell sert de poignée sous chaque main (ou une seule, mains décalées) pour descendre plus bas que le sol ne le permet. La cloche n'est pas une charge ici, juste un support : le poids du corps reste la seule résistance.",
    "safety_flags": [
      "kettlebells_stables_et_non_roulantes",
      "amplitude_sans_douleur_d_epaule"
    ],
    "regression_id": "standard_pushup",
    "progression_id": null,
    "source_refs": [],
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "archer_pushup",
    "name_fr": "Pompe archer",
    "name_en": "Archer push-up",
    "group": "upper_push",
    "movement_pattern": "horizontal_push_unilateral_bias",
    "primary_muscles": [
      "pectoraux",
      "triceps"
    ],
    "secondary_muscles": [
      "deltoides_anterieurs",
      "tronc"
    ],
    "equipment_requirements": [
      "bodyweight"
    ],
    "load_mode": "bodyweight",
    "laterality": "unilateral_each_side",
    "prescription_by_level": {
      "beginner": {
        "range": [
          2,
          3
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          25,
          35
        ]
      },
      "intermediate": {
        "range": [
          3,
          5
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          40
        ]
      },
      "advanced": {
        "range": [
          5,
          7
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          35,
          45
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 4,
      "technical": 4,
      "cardio": 2,
      "grip": 1,
      "stability": 4
    },
    "minimum_level": "advanced",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Mains très écartées, le poids bascule sur un bras tandis que l'autre reste quasi tendu sur le côté. Pont au poids du corps vers l'exigence d'un vrai développé à un bras.",
    "safety_flags": [
      "poignets_confortables",
      "coude_actif_controle"
    ],
    "regression_id": "close_grip_pushup",
    "progression_id": null,
    "source_refs": [],
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "bottoms_up_press",
    "name_fr": "Presse bottoms-up",
    "name_en": "Bottoms-up kettlebell press",
    "group": "upper_push",
    "movement_pattern": "vertical_push_unilateral_grip_intensive",
    "primary_muscles": [
      "deltoides_anterieurs",
      "triceps"
    ],
    "secondary_muscles": [
      "avant_bras",
      "coiffe_rotateurs",
      "abdominaux"
    ],
    "equipment_requirements": [
      "kettlebell:1"
    ],
    "load_mode": "kettlebell_one_hand_bottoms_up",
    "laterality": "unilateral_each_side",
    "prescription_by_level": {
      "beginner": {
        "range": [
          1,
          2
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          25,
          30
        ]
      },
      "intermediate": {
        "range": [
          2,
          3
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          35
        ]
      },
      "advanced": {
        "range": [
          3,
          5
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          40
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 4,
      "technical": 5,
      "cardio": 1,
      "grip": 5,
      "stability": 5
    },
    "minimum_level": "advanced",
    "compatible_formats": [
      "emom",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Debout ou à genoux, kettlebell tenue à l'envers à hauteur d'épaule, base vers le haut ; presser au-dessus de la tête en maintenant l'équilibre par la seule tension du grip pendant toute la presse.",
    "safety_flags": [
      "charge_nettement_plus_legere_que_le_strict_press",
      "s_arreter_si_la_cloche_bascule",
      "zone_sure_au_dessus_de_la_tete"
    ],
    "regression_id": "strict_overhead_press",
    "progression_id": null,
    "source_refs": [],
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "tall_kneeling_press",
    "name_fr": "Développé à genoux hauts (tall-kneeling press)",
    "name_en": "Tall-kneeling kettlebell press",
    "group": "upper_push",
    "movement_pattern": "vertical_push_unilateral_tall_kneeling",
    "primary_muscles": [
      "deltoides_anterieurs",
      "triceps"
    ],
    "secondary_muscles": [
      "dentelé_anterieur",
      "tronc",
      "grand_fessier"
    ],
    "equipment_requirements": [
      "kettlebell:1"
    ],
    "load_mode": "kettlebell_one_hand",
    "laterality": "unilateral_each_side",
    "prescription_by_level": {
      "beginner": {
        "range": [
          2,
          3
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          25,
          35
        ]
      },
      "intermediate": {
        "range": [
          4,
          5
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          40
        ]
      },
      "advanced": {
        "range": [
          5,
          7
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          35,
          45
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 4,
      "technical": 3,
      "cardio": 2,
      "grip": 3,
      "stability": 3
    },
    "minimum_level": "intermediate",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Les deux genoux au sol, buste vertical ; moins d'aide de la hanche arrière que half_kneeling_press, avant la version debout complète.",
    "safety_flags": [
      "bassin_neutre_sans_cambrure",
      "amplitude_sans_douleur"
    ],
    "regression_id": "half_kneeling_press",
    "progression_id": "strict_overhead_press",
    "source_refs": [],
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "seesaw_press",
    "name_fr": "See-saw press alterné",
    "name_en": "Alternating double kettlebell see-saw press",
    "group": "upper_push",
    "movement_pattern": "vertical_push_bilateral_alternating",
    "primary_muscles": [
      "deltoides",
      "triceps"
    ],
    "secondary_muscles": [
      "tronc",
      "dentelé_anterieur"
    ],
    "equipment_requirements": [
      "kettlebell:2"
    ],
    "load_mode": "two_kettlebells_one_presses_one_racks",
    "laterality": "alternating_sides",
    "prescription_by_level": {
      "beginner": {
        "range": [
          0,
          0
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          0,
          0
        ]
      },
      "intermediate": {
        "range": [
          0,
          0
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          0,
          0
        ]
      },
      "advanced": {
        "range": [
          3,
          5
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          25,
          35
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 4,
      "technical": 4,
      "cardio": 3,
      "grip": 3,
      "stability": 4
    },
    "minimum_level": "advanced",
    "compatible_formats": [
      "emom",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "conditional_two_kettlebells",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Deux kettlebells en rack ; une presse pendant que l'autre descend, en alternance continue. Chaque répétition reste, instant par instant, une presse à un bras.",
    "safety_flags": [
      "deux_kettlebells_stables_et_compatibles",
      "rythme_controle_sans_a_coups"
    ],
    "regression_id": "strict_overhead_press",
    "progression_id": null,
    "source_refs": [],
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "offset_hand_pushup",
    "name_fr": "Pompe avec appui décalé sur kettlebell",
    "name_en": "Offset-hand kettlebell push-up",
    "group": "upper_push",
    "movement_pattern": "horizontal_push_asymmetric_load",
    "primary_muscles": [
      "pectoraux",
      "triceps"
    ],
    "secondary_muscles": [
      "obliques",
      "dentelé_anterieur",
      "tronc"
    ],
    "equipment_requirements": [
      "bodyweight",
      "kettlebell:1_as_support"
    ],
    "load_mode": "bodyweight_with_kettlebell_handle_one_side",
    "laterality": "alternating_sides",
    "prescription_by_level": {
      "beginner": {
        "range": [
          4,
          6
        ],
        "unit": "reps",
        "target_work_seconds": [
          25,
          35
        ]
      },
      "intermediate": {
        "range": [
          6,
          8
        ],
        "unit": "reps",
        "target_work_seconds": [
          30,
          40
        ]
      },
      "advanced": {
        "range": [
          8,
          12
        ],
        "unit": "reps",
        "target_work_seconds": [
          35,
          45
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 3,
      "cardio": 2,
      "grip": 2,
      "stability": 4
    },
    "minimum_level": "intermediate",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Position de pompe, une main sur la poignée de la kettlebell, l'autre au sol ; alterner le côté surélevé. La cloche sert d'appui instable, pas de charge.",
    "safety_flags": [
      "kettlebell_stable_et_non_roulante",
      "poignets_confortables"
    ],
    "regression_id": "standard_pushup",
    "progression_id": null,
    "source_refs": [],
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "overhead_triceps_extension",
    "name_fr": "Extension triceps kettlebell au-dessus de la tête",
    "name_en": "Overhead kettlebell triceps extension",
    "group": "upper_push",
    "movement_pattern": "elbow_extension_overhead_bilateral",
    "primary_muscles": [
      "triceps"
    ],
    "secondary_muscles": [
      "deltoides_anterieurs"
    ],
    "equipment_requirements": [
      "kettlebell:1"
    ],
    "load_mode": "kettlebell_two_hands_behind_head",
    "laterality": "bilateral",
    "prescription_by_level": {
      "beginner": {
        "range": [
          8,
          10
        ],
        "unit": "reps",
        "target_work_seconds": [
          20,
          30
        ]
      },
      "intermediate": {
        "range": [
          10,
          12
        ],
        "unit": "reps",
        "target_work_seconds": [
          25,
          35
        ]
      },
      "advanced": {
        "range": [
          12,
          15
        ],
        "unit": "reps",
        "target_work_seconds": [
          30,
          40
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 2,
      "technical": 2,
      "cardio": 1,
      "grip": 2,
      "stability": 2
    },
    "minimum_level": "intermediate",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": false,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Les deux mains tiennent la cloche derrière la tête, coudes pointent vers l'avant ; étendre les bras au-dessus de la tête. Accessoire d'isolation, charge toujours modérée.",
    "safety_flags": [
      "coudes_proches_de_la_tete",
      "charge_legere_a_moderee"
    ],
    "regression_id": null,
    "progression_id": null,
    "source_refs": [],
    "family_role": "accessory_only",
    "variant_id": "standard",
    "load_bias_affinity": "underload"
  },
  {
    "id": "double_kb_floor_press",
    "name_fr": "Floor press à deux kettlebells",
    "name_en": "Double kettlebell floor press",
    "group": "upper_push",
    "movement_pattern": "horizontal_push_bilateral",
    "primary_muscles": [
      "pectoraux",
      "triceps"
    ],
    "secondary_muscles": [
      "deltoides_anterieurs"
    ],
    "equipment_requirements": [
      "kettlebell:2",
      "floor"
    ],
    "load_mode": "kettlebell_two_hands_floor",
    "laterality": "bilateral",
    "prescription_by_level": {
      "beginner": {
        "range": [
          4,
          5
        ],
        "unit": "reps",
        "target_work_seconds": [
          25,
          30
        ]
      },
      "intermediate": {
        "range": [
          5,
          7
        ],
        "unit": "reps",
        "target_work_seconds": [
          28,
          35
        ]
      },
      "advanced": {
        "range": [
          6,
          8
        ],
        "unit": "reps",
        "target_work_seconds": [
          30,
          40
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 4,
      "technical": 2,
      "cardio": 1,
      "grip": 3,
      "stability": 3
    },
    "minimum_level": "beginner",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "conditional_two_kettlebells",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Allongé au sol, une kettlebell dans chaque main, presse simultanée. Plafond bilatéral manquant pour kb_floor_press (unilatéral seulement) ; le sol limite l'amplitude et protège l'épaule.",
    "safety_flags": [
      "poser_et_reprendre_la_charge_en_securite",
      "coudes_controles"
    ],
    "regression_id": "kb_floor_press",
    "progression_id": null,
    "source_refs": [],
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "goblet_floor_press",
    "name_fr": "Goblet bench press (développé couché goblet au sol)",
    "name_en": "Goblet floor press",
    "group": "upper_push",
    "movement_pattern": "horizontal_push_bilateral_grip",
    "primary_muscles": [
      "pectoraux",
      "triceps"
    ],
    "secondary_muscles": [
      "deltoides_anterieurs",
      "dentelé_anterieur"
    ],
    "equipment_requirements": [
      "kettlebell:1",
      "floor"
    ],
    "load_mode": "kettlebell_one_held_by_horns_two_hands_floor",
    "laterality": "bilateral",
    "prescription_by_level": {
      "beginner": {
        "range": [
          5,
          6
        ],
        "unit": "reps",
        "target_work_seconds": [
          25,
          35
        ]
      },
      "intermediate": {
        "range": [
          6,
          8
        ],
        "unit": "reps",
        "target_work_seconds": [
          30,
          40
        ]
      },
      "advanced": {
        "range": [
          8,
          10
        ],
        "unit": "reps",
        "target_work_seconds": [
          35,
          45
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 2,
      "cardio": 1,
      "grip": 2,
      "stability": 2
    },
    "minimum_level": "intermediate",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Allongé au sol, kettlebell tenue par les cornes à deux mains devant la poitrine, presse verticale depuis le sol. Équivalent horizontal du goblet_press.",
    "safety_flags": [
      "poser_et_reprendre_la_charge_en_securite"
    ],
    "regression_id": "goblet_press",
    "progression_id": null,
    "source_refs": [],
    "family_role": "primary",
    "variant_id": "standard",
    "two_kb_capable": true,
    "two_kb_name_fr": "Goblet bench press à deux kettlebells (une par main)"
  },
  {
    "id": "kb_skull_crusher",
    "name_fr": "Skull crusher kettlebell",
    "name_en": "Kettlebell skull crusher",
    "group": "upper_push",
    "movement_pattern": "elbow_extension_lying_bilateral",
    "primary_muscles": [
      "triceps"
    ],
    "secondary_muscles": [],
    "equipment_requirements": [
      "kettlebell:1",
      "floor"
    ],
    "load_mode": "kettlebell_two_hands_floor",
    "laterality": "bilateral",
    "prescription_by_level": {
      "beginner": {
        "range": [
          8,
          10
        ],
        "unit": "reps",
        "target_work_seconds": [
          20,
          30
        ]
      },
      "intermediate": {
        "range": [
          10,
          12
        ],
        "unit": "reps",
        "target_work_seconds": [
          25,
          35
        ]
      },
      "advanced": {
        "range": [
          12,
          15
        ],
        "unit": "reps",
        "target_work_seconds": [
          30,
          40
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 2,
      "technical": 2,
      "cardio": 1,
      "grip": 2,
      "stability": 2
    },
    "minimum_level": "intermediate",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": false,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Allongé, kettlebell tenue à deux mains au-dessus du visage, coudes fléchissent pour descendre vers le front puis extension. Accessoire triceps distinct de l'extension au-dessus de la tête (position couchée, angle différent).",
    "safety_flags": [
      "descente_controlee_loin_du_visage",
      "charge_legere_a_moderee"
    ],
    "regression_id": null,
    "progression_id": null,
    "source_refs": [],
    "family_role": "accessory_only",
    "variant_id": "standard",
    "load_bias_affinity": "underload"
  },
  {
    "id": "commando_pull_up",
    "name_fr": "Traction commando",
    "name_en": "Commando pull-up",
    "group": "upper_pull",
    "movement_pattern": "vertical_pull_lateral_alternating",
    "primary_muscles": [
      "grand_dorsal",
      "biceps"
    ],
    "secondary_muscles": [
      "rhomboides",
      "obliques"
    ],
    "equipment_requirements": [
      "pull_up_bar"
    ],
    "load_mode": "bodyweight_hanging",
    "laterality": "alternating_sides",
    "prescription_by_level": {
      "beginner": {
        "range": [
          1,
          2
        ],
        "unit": "reps",
        "target_work_seconds": [
          15,
          25
        ]
      },
      "intermediate": {
        "range": [
          2,
          4
        ],
        "unit": "reps",
        "target_work_seconds": [
          20,
          35
        ]
      },
      "advanced": {
        "range": [
          4,
          6
        ],
        "unit": "reps",
        "target_work_seconds": [
          25,
          40
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 4,
      "technical": 4,
      "cardio": 3,
      "grip": 5,
      "stability": 4
    },
    "minimum_level": "advanced",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "conditional_pullup_bar_and_capacity",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Barre parallèle au corps (pas perpendiculaire) ; monter la tête d'un côté de la barre puis de l'autre en alternance.",
    "safety_flags": [
      "barre_verifiee_et_fixee",
      "arreter_si_douleur_epaule"
    ],
    "regression_id": "pull_up",
    "progression_id": null,
    "source_refs": [],
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "double_kb_bilateral_row",
    "name_fr": "Rowing à deux kettlebells simultané",
    "name_en": "Double kettlebell bilateral row",
    "group": "upper_pull",
    "movement_pattern": "horizontal_pull_bilateral_two_implements",
    "primary_muscles": [
      "grand_dorsal",
      "rhomboides",
      "trapèzes_moyens"
    ],
    "secondary_muscles": [
      "biceps",
      "erecteurs_du_rachis"
    ],
    "equipment_requirements": [
      "kettlebell:2"
    ],
    "load_mode": "two_kettlebells_both_rowed_together",
    "laterality": "bilateral",
    "prescription_by_level": {
      "beginner": {
        "range": [
          0,
          0
        ],
        "unit": "reps",
        "target_work_seconds": [
          0,
          0
        ]
      },
      "intermediate": {
        "range": [
          8,
          10
        ],
        "unit": "reps",
        "target_work_seconds": [
          30,
          40
        ]
      },
      "advanced": {
        "range": [
          10,
          12
        ],
        "unit": "reps",
        "target_work_seconds": [
          35,
          45
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 2,
      "cardio": 2,
      "grip": 3,
      "stability": 3
    },
    "minimum_level": "intermediate",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "conditional_two_kettlebells",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Charnière de hanche, deux kettlebells séparées tirées ensemble vers les côtes. Plafond bilatéral lourd manquant (two_hand_kb_row n'utilise qu'une seule cloche à deux mains).",
    "safety_flags": [
      "colonne_neutre",
      "deux_kettlebells_stables"
    ],
    "regression_id": "two_hand_kb_row",
    "progression_id": null,
    "source_refs": [],
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "kneeling_two_hand_row",
    "name_fr": "Rowing à deux mains à genoux",
    "name_en": "Kneeling two-hand kettlebell row",
    "group": "upper_pull",
    "movement_pattern": "horizontal_pull_bilateral_kneeling",
    "primary_muscles": [
      "grand_dorsal",
      "rhomboides"
    ],
    "secondary_muscles": [
      "biceps",
      "trapèzes_moyens"
    ],
    "equipment_requirements": [
      "kettlebell:1"
    ],
    "load_mode": "kettlebell_two_hands",
    "laterality": "bilateral",
    "prescription_by_level": {
      "beginner": {
        "range": [
          6,
          8
        ],
        "unit": "reps",
        "target_work_seconds": [
          25,
          35
        ]
      },
      "intermediate": {
        "range": [
          8,
          10
        ],
        "unit": "reps",
        "target_work_seconds": [
          30,
          40
        ]
      },
      "advanced": {
        "range": [
          10,
          12
        ],
        "unit": "reps",
        "target_work_seconds": [
          35,
          45
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 2,
      "cardio": 1,
      "grip": 3,
      "stability": 2
    },
    "minimum_level": "intermediate",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "À genoux, buste penché, tirage à deux mains. Retire la charnière de hanche debout : utile quand la charge est lourde par rapport au niveau et qu'on veut retirer la contrainte lombaire du rowing debout.",
    "safety_flags": [
      "buste_stable_sans_a_coups"
    ],
    "regression_id": "two_hand_kb_row",
    "progression_id": null,
    "source_refs": [],
    "family_role": "primary",
    "variant_id": "standard",
    "load_bias_affinity": "overload"
  },
  {
    "id": "mid_range_isometric_hang",
    "name_fr": "Suspension isométrique à mi-hauteur (pause à 90°)",
    "name_en": "Mid-range isometric hang",
    "group": "upper_pull",
    "movement_pattern": "vertical_pull_isometric_mid_range",
    "primary_muscles": [
      "grand_dorsal",
      "biceps"
    ],
    "secondary_muscles": [
      "avant_bras",
      "rhomboides"
    ],
    "equipment_requirements": [
      "pull_up_bar"
    ],
    "load_mode": "bodyweight_hanging",
    "laterality": "bilateral",
    "prescription_by_level": {
      "beginner": {
        "range": [
          5,
          8
        ],
        "unit": "seconds",
        "target_work_seconds": [
          5,
          8
        ]
      },
      "intermediate": {
        "range": [
          8,
          15
        ],
        "unit": "seconds",
        "target_work_seconds": [
          8,
          15
        ]
      },
      "advanced": {
        "range": [
          15,
          20
        ],
        "unit": "seconds",
        "target_work_seconds": [
          15,
          20
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 2,
      "cardio": 1,
      "grip": 4,
      "stability": 3
    },
    "minimum_level": "intermediate",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": false,
    "catalog_status": "conditional_pullup_bar",
    "feedback_axis": "time_and_load",
    "coaching_notes": "Maintenir la position coudes fléchis à 90°, à mi-chemin de la traction. Complète dead_hang (position basse) et la suspension bras fléchis (position haute) par la position intermédiaire.",
    "safety_flags": [
      "barre_verifiee_et_fixee",
      "arreter_si_douleur_epaule"
    ],
    "regression_id": "dead_hang",
    "progression_id": "flexed_arm_hang",
    "source_refs": [],
    "family_role": "accessory_only",
    "variant_id": "standard"
  },
  {
    "id": "wide_grip_pull_up",
    "name_fr": "Traction prise large",
    "name_en": "Wide-grip pull-up",
    "group": "upper_pull",
    "movement_pattern": "vertical_pull_pronated_wide_grip",
    "primary_muscles": [
      "grand_dorsal",
      "grand_rond"
    ],
    "secondary_muscles": [
      "biceps",
      "rhomboides"
    ],
    "equipment_requirements": [
      "pull_up_bar"
    ],
    "load_mode": "bodyweight_hanging",
    "laterality": "bilateral",
    "prescription_by_level": {
      "beginner": {
        "range": [
          1,
          2
        ],
        "unit": "reps",
        "target_work_seconds": [
          15,
          25
        ]
      },
      "intermediate": {
        "range": [
          2,
          4
        ],
        "unit": "reps",
        "target_work_seconds": [
          20,
          35
        ]
      },
      "advanced": {
        "range": [
          4,
          7
        ],
        "unit": "reps",
        "target_work_seconds": [
          25,
          40
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 4,
      "technical": 3,
      "cardio": 3,
      "grip": 5,
      "stability": 3
    },
    "minimum_level": "advanced",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "conditional_pullup_bar_and_capacity",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Prise nettement plus large que les épaules ; amplitude réduite mais tension accrue sur le grand dorsal.",
    "safety_flags": [
      "barre_verifiee_et_fixee",
      "arreter_si_douleur_epaule"
    ],
    "regression_id": "pull_up",
    "progression_id": null,
    "source_refs": [],
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "neutral_grip_pull_up",
    "name_fr": "Traction prise neutre (marteau)",
    "name_en": "Neutral-grip (hammer) pull-up",
    "group": "upper_pull",
    "movement_pattern": "vertical_pull_neutral_grip",
    "primary_muscles": [
      "grand_dorsal",
      "biceps"
    ],
    "secondary_muscles": [
      "brachial",
      "rhomboides"
    ],
    "equipment_requirements": [
      "pull_up_bar"
    ],
    "load_mode": "bodyweight_hanging",
    "laterality": "bilateral",
    "prescription_by_level": {
      "beginner": {
        "range": [
          1,
          2
        ],
        "unit": "reps",
        "target_work_seconds": [
          15,
          25
        ]
      },
      "intermediate": {
        "range": [
          2,
          5
        ],
        "unit": "reps",
        "target_work_seconds": [
          20,
          35
        ]
      },
      "advanced": {
        "range": [
          5,
          8
        ],
        "unit": "reps",
        "target_work_seconds": [
          25,
          40
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 4,
      "technical": 3,
      "cardio": 3,
      "grip": 5,
      "stability": 3
    },
    "minimum_level": "intermediate",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "conditional_pullup_bar_and_capacity",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Paumes face à face (prise marteau) ; souvent plus confortable pour l'épaule que pronation ou supination strictes.",
    "safety_flags": [
      "barre_verifiee_et_fixee",
      "arreter_si_douleur_epaule"
    ],
    "regression_id": "negative_pull_up",
    "progression_id": null,
    "source_refs": [],
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "flexed_arm_hang",
    "name_fr": "Suspension bras fléchis",
    "name_en": "Flexed-arm hang",
    "group": "upper_pull",
    "movement_pattern": "vertical_pull_isometric_flexed",
    "primary_muscles": [
      "grand_dorsal",
      "biceps"
    ],
    "secondary_muscles": [
      "avant_bras"
    ],
    "equipment_requirements": [
      "pull_up_bar"
    ],
    "load_mode": "bodyweight_hanging",
    "laterality": "bilateral",
    "prescription_by_level": {
      "beginner": {
        "range": [
          5,
          8
        ],
        "unit": "seconds",
        "target_work_seconds": [
          5,
          8
        ]
      },
      "intermediate": {
        "range": [
          8,
          15
        ],
        "unit": "seconds",
        "target_work_seconds": [
          8,
          15
        ]
      },
      "advanced": {
        "range": [
          15,
          25
        ],
        "unit": "seconds",
        "target_work_seconds": [
          15,
          25
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 2,
      "cardio": 1,
      "grip": 4,
      "stability": 2
    },
    "minimum_level": "intermediate",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": false,
    "catalog_status": "conditional_pullup_bar",
    "feedback_axis": "time_and_load",
    "coaching_notes": "Maintenir le menton au-dessus de la barre, bras fléchis. Symétrique de dead_hang (position basse) en position haute.",
    "safety_flags": [
      "barre_verifiee_et_fixee",
      "arreter_si_douleur_epaule"
    ],
    "regression_id": "mid_range_isometric_hang",
    "progression_id": null,
    "source_refs": [],
    "family_role": "accessory_only",
    "variant_id": "standard"
  },
  {
    "id": "kb_shrug",
    "name_fr": "Shrug kettlebell (élévation d'épaules)",
    "name_en": "Kettlebell shrug",
    "group": "upper_pull",
    "movement_pattern": "scapular_elevation_bilateral",
    "primary_muscles": [
      "trapèzes"
    ],
    "secondary_muscles": [
      "avant_bras"
    ],
    "equipment_requirements": [
      "kettlebell:1"
    ],
    "load_mode": "kettlebell_two_hands",
    "laterality": "bilateral",
    "prescription_by_level": {
      "beginner": {
        "range": [
          10,
          12
        ],
        "unit": "reps",
        "target_work_seconds": [
          20,
          30
        ]
      },
      "intermediate": {
        "range": [
          12,
          16
        ],
        "unit": "reps",
        "target_work_seconds": [
          25,
          35
        ]
      },
      "advanced": {
        "range": [
          16,
          20
        ],
        "unit": "reps",
        "target_work_seconds": [
          30,
          40
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 2,
      "technical": 1,
      "cardio": 1,
      "grip": 3,
      "stability": 1
    },
    "minimum_level": "intermediate",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": false,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Debout, kettlebell(s) tenue(s) bras tendus, hausser les épaules verticalement sans rouler. Isole les trapèzes supérieurs, jamais ciblés directement ailleurs.",
    "safety_flags": [
      "ne_pas_rouler_les_epaules",
      "amplitude_verticale_seulement"
    ],
    "regression_id": null,
    "progression_id": null,
    "source_refs": [],
    "family_role": "accessory_only",
    "variant_id": "standard",
    "two_kb_capable": true,
    "two_kb_name_fr": "Shrug à deux kettlebells"
  },
  {
    "id": "strict_toes_to_bar",
    "name_fr": "Strict toes to bar",
    "name_en": "Strict toes-to-bar",
    "group": "upper_pull",
    "movement_pattern": "hanging_strict_leg_raise_to_bar",
    "primary_muscles": [
      "grand_droit",
      "flechisseurs_de_hanche"
    ],
    "secondary_muscles": [
      "grand_dorsal",
      "avant_bras",
      "obliques"
    ],
    "equipment_requirements": [
      "pull_up_bar"
    ],
    "load_mode": "bodyweight_hanging",
    "laterality": "bilateral",
    "prescription_by_level": {
      "beginner": {
        "range": [
          1,
          2
        ],
        "unit": "reps",
        "target_work_seconds": [
          15,
          20
        ]
      },
      "intermediate": {
        "range": [
          2,
          3
        ],
        "unit": "reps",
        "target_work_seconds": [
          20,
          25
        ]
      },
      "advanced": {
        "range": [
          4,
          6
        ],
        "unit": "reps",
        "target_work_seconds": [
          25,
          35
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 5,
      "cardio": 2,
      "grip": 5,
      "stability": 4
    },
    "minimum_level": "advanced",
    "compatible_formats": [
      "emom",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "conditional_pullup_bar_and_hanging_tolerance",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "En suspension, jambes tendues montent toucher la barre, sans élan (strict). Progression directe de hanging_knee_raise ; exige grip et contrôle du balancement.",
    "safety_flags": [
      "barre_verifiee_et_fixee",
      "pas_d_elan_kipping",
      "arreter_si_douleur_epaule_ou_lombaire"
    ],
    "regression_id": "hanging_knee_raise",
    "progression_id": null,
    "source_refs": [],
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "double_hand_curl_pronation",
    "name_fr": "Curl à deux mains, prise pronation (cornes)",
    "name_en": "Two-hand kettlebell curl, pronated grip",
    "group": "upper_pull",
    "movement_pattern": "elbow_flexion_bilateral",
    "primary_muscles": [
      "biceps"
    ],
    "secondary_muscles": [
      "avant_bras"
    ],
    "equipment_requirements": [
      "kettlebell:1"
    ],
    "load_mode": "kettlebell_one_held_by_horns_two_hands",
    "laterality": "bilateral",
    "prescription_by_level": {
      "beginner": {
        "range": [
          8,
          10
        ],
        "unit": "reps",
        "target_work_seconds": [
          20,
          30
        ]
      },
      "intermediate": {
        "range": [
          10,
          14
        ],
        "unit": "reps",
        "target_work_seconds": [
          25,
          35
        ]
      },
      "advanced": {
        "range": [
          14,
          18
        ],
        "unit": "reps",
        "target_work_seconds": [
          30,
          40
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 2,
      "technical": 1,
      "cardio": 1,
      "grip": 2,
      "stability": 1
    },
    "minimum_level": "intermediate",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Debout, coudes fixes contre le corps, kettlebell tenue par les cornes : prise pronation (dos des mains vers l'avant en départ), coudes fixes, pas d'élan du buste. Sollicite davantage l'avant-bras. Accessoire biceps, surtout utile quand la kettlebell est légère par rapport au niveau.",
    "safety_flags": [
      "coudes_immobiles",
      "pas_d_elan_du_buste"
    ],
    "regression_id": null,
    "progression_id": null,
    "source_refs": [],
    "family_role": "accessory_only",
    "variant_id": "standard",
    "load_bias_affinity": "underload"
  },
  {
    "id": "double_hand_curl_neutral",
    "name_fr": "Curl à deux mains, prise neutre",
    "name_en": "Two-hand kettlebell curl, neutral grip",
    "group": "upper_pull",
    "movement_pattern": "elbow_flexion_bilateral",
    "primary_muscles": [
      "biceps"
    ],
    "secondary_muscles": [
      "avant_bras"
    ],
    "equipment_requirements": [
      "kettlebell:1"
    ],
    "load_mode": "kettlebell_two_hands",
    "laterality": "bilateral",
    "prescription_by_level": {
      "beginner": {
        "range": [
          8,
          10
        ],
        "unit": "reps",
        "target_work_seconds": [
          20,
          30
        ]
      },
      "intermediate": {
        "range": [
          10,
          14
        ],
        "unit": "reps",
        "target_work_seconds": [
          25,
          35
        ]
      },
      "advanced": {
        "range": [
          14,
          18
        ],
        "unit": "reps",
        "target_work_seconds": [
          30,
          40
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 2,
      "technical": 1,
      "cardio": 1,
      "grip": 2,
      "stability": 1
    },
    "minimum_level": "intermediate",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Debout, coudes fixes contre le corps, kettlebell tenue par le corps (paumes face à face, prise type 'marteau') : plus confortable pour le poignet, sollicite biceps et brachio-radial. Pas d'élan du buste. Accessoire biceps, surtout utile quand la kettlebell est légère par rapport au niveau.",
    "safety_flags": [
      "coudes_immobiles",
      "pas_d_elan_du_buste"
    ],
    "regression_id": null,
    "progression_id": null,
    "source_refs": [],
    "family_role": "accessory_only",
    "variant_id": "standard",
    "load_bias_affinity": "underload"
  },
  {
    "id": "double_kb_farmers_carry",
    "name_fr": "Portage fermier à deux kettlebells",
    "name_en": "Double kettlebell farmer's carry",
    "group": "trunk_stability",
    "movement_pattern": "anti_lateral_flexion_loaded_carry_bilateral",
    "primary_muscles": [
      "obliques",
      "carre_des_lombes"
    ],
    "secondary_muscles": [
      "trapèzes",
      "avant_bras",
      "moyen_fessier"
    ],
    "equipment_requirements": [
      "kettlebell:2",
      "clear_walkway"
    ],
    "load_mode": "two_kettlebells_at_sides",
    "laterality": "bilateral",
    "prescription_by_level": {
      "beginner": {
        "range": [
          0,
          0
        ],
        "unit": "seconds",
        "target_work_seconds": [
          0,
          0
        ]
      },
      "intermediate": {
        "range": [
          20,
          30
        ],
        "unit": "seconds",
        "target_work_seconds": [
          20,
          30
        ]
      },
      "advanced": {
        "range": [
          30,
          45
        ],
        "unit": "seconds",
        "target_work_seconds": [
          30,
          45
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 1,
      "cardio": 2,
      "grip": 4,
      "stability": 3
    },
    "minimum_level": "intermediate",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "conditional_two_kettlebells",
    "feedback_axis": "time",
    "coaching_notes": "Une kettlebell dans chaque main, marcher droit sans balancer ; charge équilibrée des deux côtés, à la différence du portage suitcase (unilatéral).",
    "safety_flags": [
      "espace_degage_et_non_glissant",
      "buste_droit_sans_inclinaison"
    ],
    "regression_id": "suitcase_carry",
    "progression_id": null,
    "source_refs": [],
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "turkish_get_up",
    "name_fr": "Turkish get-up (lever turc)",
    "name_en": "Turkish get-up",
    "group": "trunk_stability",
    "movement_pattern": "full_body_transitional_loaded_stability",
    "primary_muscles": [
      "obliques",
      "transverse",
      "deltoides"
    ],
    "secondary_muscles": [
      "grand_fessier",
      "quadriceps",
      "coiffe_rotateurs"
    ],
    "equipment_requirements": [
      "kettlebell:1"
    ],
    "load_mode": "kettlebell_one_hand_overhead_transitional",
    "laterality": "unilateral_each_side",
    "prescription_by_level": {
      "beginner": {
        "range": [
          1,
          1
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          45
        ]
      },
      "intermediate": {
        "range": [
          1,
          2
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          40,
          60
        ]
      },
      "advanced": {
        "range": [
          2,
          3
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          45,
          70
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 5,
      "cardio": 2,
      "grip": 3,
      "stability": 5
    },
    "minimum_level": "advanced",
    "compatible_formats": [
      "emom",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_time_load_and_technique",
    "coaching_notes": "Séquence complète allongé-debout en gardant la kettlebell tendue au-dessus de la tête à chaque phase. Mouvement emblématique kettlebell, multi-étapes, à apprendre à charge très légère avant d'augmenter.",
    "safety_flags": [
      "apprentissage_progressif_sans_charge_puis_leger",
      "zone_degagee",
      "stop_si_perte_de_verrouillage_du_bras"
    ],
    "regression_id": null,
    "progression_id": null,
    "source_refs": [],
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "overhead_carry",
    "name_fr": "Portage overhead",
    "name_en": "Overhead kettlebell carry",
    "group": "trunk_stability",
    "movement_pattern": "anti_lateral_flexion_loaded_carry_overhead",
    "primary_muscles": [
      "deltoides",
      "obliques"
    ],
    "secondary_muscles": [
      "coiffe_rotateurs",
      "transverse",
      "trapèzes"
    ],
    "equipment_requirements": [
      "kettlebell:1",
      "clear_walkway"
    ],
    "load_mode": "kettlebell_one_hand_overhead_locked",
    "laterality": "unilateral_each_side",
    "prescription_by_level": {
      "beginner": {
        "range": [
          0,
          0
        ],
        "unit": "seconds_per_side",
        "target_work_seconds": [
          0,
          0
        ]
      },
      "intermediate": {
        "range": [
          0,
          0
        ],
        "unit": "seconds_per_side",
        "target_work_seconds": [
          0,
          0
        ]
      },
      "advanced": {
        "range": [
          15,
          20
        ],
        "unit": "seconds_per_side",
        "target_work_seconds": [
          30,
          40
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 3,
      "cardio": 2,
      "grip": 2,
      "stability": 5
    },
    "minimum_level": "advanced",
    "compatible_formats": [
      "emom",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "time",
    "coaching_notes": "Bras verrouillé au-dessus de la tête, marcher droit sans laisser le buste s'incliner. Demande d'épaule/stabilité nettement supérieure au portage suitcase.",
    "safety_flags": [
      "bras_verrouille_sans_douleur_epaule",
      "espace_degage_et_non_glissant",
      "arreter_si_tremblement_excessif"
    ],
    "regression_id": "suitcase_carry",
    "progression_id": null,
    "source_refs": [],
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "russian_twist",
    "name_fr": "Rotation russe avec kettlebell",
    "name_en": "Kettlebell Russian twist",
    "group": "trunk_stability",
    "movement_pattern": "controlled_trunk_rotation_seated",
    "primary_muscles": [
      "obliques"
    ],
    "secondary_muscles": [
      "grand_droit",
      "flechisseurs_de_hanche"
    ],
    "equipment_requirements": [
      "kettlebell:1"
    ],
    "load_mode": "kettlebell_two_hands_light_load",
    "laterality": "alternating_sides",
    "prescription_by_level": {
      "beginner": {
        "range": [
          6,
          8
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          20,
          30
        ]
      },
      "intermediate": {
        "range": [
          8,
          12
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          25,
          35
        ]
      },
      "advanced": {
        "range": [
          12,
          16
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          40
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 2,
      "technical": 2,
      "cardio": 2,
      "grip": 1,
      "stability": 3
    },
    "minimum_level": "beginner",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Assis, buste légèrement incliné en arrière, pieds au sol ou surélevés ; faire toucher la cloche au sol de chaque côté en pivotant le buste. Complète wood_chop (debout) par une variante assise.",
    "safety_flags": [
      "charge_legere",
      "pivoter_depuis_le_buste_pas_les_bras_seuls"
    ],
    "regression_id": null,
    "progression_id": null,
    "source_refs": [],
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "seated_kb_pass_through",
    "name_fr": "Trident (passage de la kettlebell entre les jambes, assis)",
    "name_en": "Seated kettlebell pass-through (Trident)",
    "group": "trunk_stability",
    "movement_pattern": "controlled_trunk_rotation_seated_pass_through_legs",
    "primary_muscles": [
      "obliques",
      "transverse"
    ],
    "secondary_muscles": [
      "flechisseurs_de_hanche",
      "avant_bras"
    ],
    "equipment_requirements": [
      "kettlebell:1"
    ],
    "load_mode": "kettlebell_one_hand_light_load",
    "laterality": "alternating_sides",
    "prescription_by_level": {
      "beginner": {
        "range": [
          6,
          8
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          20,
          30
        ]
      },
      "intermediate": {
        "range": [
          8,
          12
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          25,
          35
        ]
      },
      "advanced": {
        "range": [
          12,
          16
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          40
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 2,
      "technical": 3,
      "cardio": 2,
      "grip": 2,
      "stability": 3
    },
    "minimum_level": "intermediate",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Assis, jambes écartées : passer la kettlebell de la main gauche, entre les jambes, à la main droite, puis retour. Différent de la rotation russe (ici la cloche passe SOUS les jambes, pas autour du buste).",
    "safety_flags": [
      "charge_legere",
      "mouvement_fluide_sans_a_coup_au_passage"
    ],
    "regression_id": null,
    "progression_id": null,
    "source_refs": [],
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "v_up",
    "name_fr": "V-up",
    "name_en": "V-up",
    "group": "trunk_stability",
    "movement_pattern": "trunk_flexion_dynamic_full",
    "primary_muscles": [
      "grand_droit"
    ],
    "secondary_muscles": [
      "flechisseurs_de_hanche",
      "obliques"
    ],
    "equipment_requirements": [
      "bodyweight"
    ],
    "load_mode": "bodyweight",
    "laterality": "bilateral",
    "prescription_by_level": {
      "beginner": {
        "range": [
          4,
          6
        ],
        "unit": "reps",
        "target_work_seconds": [
          20,
          30
        ]
      },
      "intermediate": {
        "range": [
          6,
          10
        ],
        "unit": "reps",
        "target_work_seconds": [
          25,
          35
        ]
      },
      "advanced": {
        "range": [
          10,
          14
        ],
        "unit": "reps",
        "target_work_seconds": [
          30,
          40
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 3,
      "cardio": 2,
      "grip": 1,
      "stability": 3
    },
    "minimum_level": "intermediate",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Allongé, lever bras et jambes tendus simultanément pour toucher les pieds en V. Progression dynamique au-delà de reverse_crunch.",
    "safety_flags": [
      "mouvement_controle_sans_a_coups",
      "reduire_amplitude_si_lombaires_se_cambrent"
    ],
    "regression_id": "reverse_crunch",
    "progression_id": null,
    "source_refs": [],
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "controlled_mountain_climber",
    "name_fr": "Mountain climber contrôlé",
    "name_en": "Controlled mountain climber",
    "group": "trunk_stability",
    "movement_pattern": "anti_extension_dynamic_cardio",
    "primary_muscles": [
      "transverse",
      "grand_droit"
    ],
    "secondary_muscles": [
      "flechisseurs_de_hanche",
      "quadriceps"
    ],
    "equipment_requirements": [
      "bodyweight"
    ],
    "load_mode": "bodyweight",
    "laterality": "alternating_sides",
    "prescription_by_level": {
      "beginner": {
        "range": [
          8,
          10
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          20,
          30
        ]
      },
      "intermediate": {
        "range": [
          10,
          14
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          25,
          35
        ]
      },
      "advanced": {
        "range": [
          14,
          18
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          40
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 2,
      "technical": 2,
      "cardio": 3,
      "grip": 1,
      "stability": 3
    },
    "minimum_level": "intermediate",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "En planche, ramener un genou vers la poitrine puis l'autre, rythme contrôlé sans laisser le bassin monter. Complète dead_bug en version plus cardio.",
    "safety_flags": [
      "bassin_stable_sans_s_affaisser"
    ],
    "regression_id": "dead_bug",
    "progression_id": null,
    "source_refs": [],
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "side_plank_leg_raise",
    "name_fr": "Gainage latéral avec levée de jambe",
    "name_en": "Side plank with leg raise",
    "group": "trunk_stability",
    "movement_pattern": "anti_lateral_flexion_isometric_leg_raise",
    "primary_muscles": [
      "obliques",
      "carre_des_lombes"
    ],
    "secondary_muscles": [
      "moyen_fessier",
      "transverse"
    ],
    "equipment_requirements": [
      "bodyweight"
    ],
    "load_mode": "bodyweight",
    "laterality": "unilateral_each_side",
    "prescription_by_level": {
      "beginner": {
        "range": [
          8,
          12
        ],
        "unit": "seconds_per_side",
        "target_work_seconds": [
          16,
          24
        ]
      },
      "intermediate": {
        "range": [
          12,
          20
        ],
        "unit": "seconds_per_side",
        "target_work_seconds": [
          24,
          40
        ]
      },
      "advanced": {
        "range": [
          20,
          30
        ],
        "unit": "seconds_per_side",
        "target_work_seconds": [
          40,
          60
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 3,
      "cardio": 1,
      "grip": 1,
      "stability": 5
    },
    "minimum_level": "intermediate",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "time",
    "coaching_notes": "Position de gainage latéral, lever et abaisser la jambe du dessus sans basculer le bassin. Complète side_plank, déjà nommé comme sa suite naturelle dans le catalogue.",
    "safety_flags": [
      "bassin_aligne_sans_rotation",
      "arreter_si_douleur_epaule_ou_lombaire"
    ],
    "regression_id": "side_plank",
    "progression_id": null,
    "source_refs": [],
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "plank_kb_hand_to_hand",
    "name_fr": "Planche avec passage de main sur la kettlebell",
    "name_en": "Plank kettlebell hand-to-hand pass",
    "group": "trunk_stability",
    "movement_pattern": "anti_rotation_hand_transfer_plank",
    "primary_muscles": [
      "transverse",
      "obliques"
    ],
    "secondary_muscles": [
      "grand_droit",
      "deltoides",
      "avant_bras"
    ],
    "equipment_requirements": [
      "kettlebell:1",
      "flat_stable_kettlebell_base"
    ],
    "load_mode": "kettlebell_one_hand_transfer_under_body",
    "laterality": "alternating_hand_transfer",
    "prescription_by_level": {
      "beginner": {
        "range": [
          6,
          8
        ],
        "unit": "reps",
        "target_work_seconds": [
          20,
          30
        ]
      },
      "intermediate": {
        "range": [
          8,
          12
        ],
        "unit": "reps",
        "target_work_seconds": [
          25,
          35
        ]
      },
      "advanced": {
        "range": [
          12,
          16
        ],
        "unit": "reps",
        "target_work_seconds": [
          30,
          40
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 3,
      "cardio": 1,
      "grip": 2,
      "stability": 4
    },
    "minimum_level": "intermediate",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "En planche, la main droite posée sur la poignée de la kettlebell ; la déplacer sous le buste pour que la main gauche vienne s'y poser, et ainsi de suite. La cloche ne glisse pas au sol (différent de plank_kb_drag) : elle passe sous le corps, main à main.",
    "safety_flags": [
      "base_plate_et_stable_obligatoire",
      "bassin_stable_sans_rotation_excessive"
    ],
    "regression_id": "forearm_plank",
    "progression_id": null,
    "source_refs": [],
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "floor_l_sit",
    "name_fr": "L-sit au sol",
    "name_en": "Floor L-sit",
    "group": "trunk_stability",
    "movement_pattern": "trunk_flexion_isometric_hip_flexor_dominant",
    "primary_muscles": [
      "flechisseurs_de_hanche",
      "grand_droit"
    ],
    "secondary_muscles": [
      "triceps",
      "dentelé_anterieur"
    ],
    "equipment_requirements": [
      "bodyweight"
    ],
    "load_mode": "bodyweight",
    "laterality": "bilateral",
    "prescription_by_level": {
      "beginner": {
        "range": [
          5,
          8
        ],
        "unit": "seconds",
        "target_work_seconds": [
          5,
          8
        ]
      },
      "intermediate": {
        "range": [
          8,
          15
        ],
        "unit": "seconds",
        "target_work_seconds": [
          8,
          15
        ]
      },
      "advanced": {
        "range": [
          15,
          25
        ],
        "unit": "seconds",
        "target_work_seconds": [
          15,
          25
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 4,
      "cardio": 1,
      "grip": 2,
      "stability": 4
    },
    "minimum_level": "advanced",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "time",
    "coaching_notes": "Mains au sol de part et d'autre du bassin, jambes tendues levées à l'horizontale, bassin décollé. Statique pur, complète hollow_hold/V-up.",
    "safety_flags": [
      "poignets_confortables",
      "ne_pas_forcer_l_amplitude_des_ischio_jambiers"
    ],
    "regression_id": null,
    "progression_id": null,
    "source_refs": [],
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "trx_assisted_single_leg_squat",
    "name_fr": "Squat une jambe assisté TRX",
    "name_en": "TRX assisted single-leg squat",
    "group": "lower_body",
    "movement_pattern": "trx_squat_unilateral_partial_assisted",
    "primary_muscles": [
      "quadriceps",
      "grand_fessier"
    ],
    "secondary_muscles": [
      "ischio_jambiers",
      "moyen_fessier",
      "tronc"
    ],
    "equipment_requirements": [
      "trx"
    ],
    "load_mode": "bodyweight",
    "laterality": "unilateral_each_side",
    "prescription_by_level": {
      "beginner": {
        "range": [
          4,
          5
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          25,
          30
        ]
      },
      "intermediate": {
        "range": [
          5,
          7
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          35
        ]
      },
      "advanced": {
        "range": [
          7,
          9
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          40
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 2,
      "technical": 2,
      "cardio": 2,
      "grip": 1,
      "stability": 3
    },
    "minimum_level": "beginner",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Se suspendre aux sangles pour soulager une partie du poids ; descendre sur une jambe jusqu'à l'amplitude confortable, l'autre jambe tendue devant.",
    "safety_flags": [
      "genou aligné avec le pied, ne pas le laisser partir vers l'intérieur"
    ],
    "regression_id": null,
    "progression_id": "trx_assisted_pistol_squat",
    "source_refs": [],
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "trx_assisted_pistol_squat",
    "name_fr": "Squat pistol assisté TRX",
    "name_en": "TRX assisted pistol squat",
    "group": "lower_body",
    "movement_pattern": "trx_squat_unilateral_full_assisted",
    "primary_muscles": [
      "quadriceps",
      "grand_fessier"
    ],
    "secondary_muscles": [
      "ischio_jambiers",
      "moyen_fessier",
      "tronc",
      "mollets"
    ],
    "equipment_requirements": [
      "trx"
    ],
    "load_mode": "bodyweight",
    "laterality": "unilateral_each_side",
    "prescription_by_level": {
      "beginner": {
        "range": [
          2,
          3
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          25,
          30
        ]
      },
      "intermediate": {
        "range": [
          3,
          5
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          35
        ]
      },
      "advanced": {
        "range": [
          5,
          7
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          40
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 4,
      "technical": 4,
      "cardio": 2,
      "grip": 1,
      "stability": 4
    },
    "minimum_level": "intermediate",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Descendre en squat complet sur une jambe en s'aidant des sangles pour l'équilibre ; se servir des bras pour réduire la charge, pas pour tricher l'amplitude.",
    "safety_flags": [
      "ne pas forcer l'amplitude si le talon décolle",
      "arrêter si douleur de genou"
    ],
    "regression_id": "trx_assisted_single_leg_squat",
    "progression_id": null,
    "source_refs": [],
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "trx_reverse_lunge",
    "name_fr": "Fente arrière TRX",
    "name_en": "TRX assisted reverse lunge",
    "group": "lower_body",
    "movement_pattern": "trx_lunge_reverse_assisted",
    "primary_muscles": [
      "quadriceps",
      "grand_fessier"
    ],
    "secondary_muscles": [
      "ischio_jambiers",
      "adducteurs",
      "tronc"
    ],
    "equipment_requirements": [
      "trx"
    ],
    "load_mode": "bodyweight",
    "laterality": "alternating_sides",
    "prescription_by_level": {
      "beginner": {
        "range": [
          5,
          6
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          25,
          30
        ]
      },
      "intermediate": {
        "range": [
          6,
          8
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          35
        ]
      },
      "advanced": {
        "range": [
          8,
          10
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          40
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 2,
      "technical": 1,
      "cardio": 2,
      "grip": 1,
      "stability": 2
    },
    "minimum_level": "beginner",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Tenir les poignées pour l'équilibre ; reculer une jambe en contrôlant la descente, buste droit.",
    "safety_flags": [],
    "regression_id": null,
    "progression_id": "trx_bulgarian_split_squat",
    "source_refs": [],
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "trx_bulgarian_split_squat",
    "name_fr": "Fente bulgare TRX",
    "name_en": "TRX Bulgarian split squat",
    "group": "lower_body",
    "movement_pattern": "trx_lunge_rear_foot_elevated",
    "primary_muscles": [
      "quadriceps",
      "grand_fessier"
    ],
    "secondary_muscles": [
      "ischio_jambiers",
      "moyen_fessier",
      "tronc"
    ],
    "equipment_requirements": [
      "trx"
    ],
    "load_mode": "bodyweight",
    "laterality": "alternating_sides",
    "prescription_by_level": {
      "beginner": {
        "range": [
          4,
          5
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          25,
          30
        ]
      },
      "intermediate": {
        "range": [
          5,
          7
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          35
        ]
      },
      "advanced": {
        "range": [
          7,
          9
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          40
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 4,
      "technical": 3,
      "cardio": 2,
      "grip": 1,
      "stability": 4
    },
    "minimum_level": "intermediate",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Glisser un pied dans la sangle derrière soi ; descendre la jambe avant jusqu'à 90°, buste stable, sans laisser le genou arrière tomber trop vite.",
    "safety_flags": [
      "garder le genou avant aligné avec le pied"
    ],
    "regression_id": "trx_reverse_lunge",
    "progression_id": null,
    "source_refs": [],
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "trx_lateral_lunge",
    "name_fr": "Fente latérale TRX",
    "name_en": "TRX assisted lateral lunge",
    "group": "lower_body",
    "movement_pattern": "trx_lunge_lateral_assisted",
    "primary_muscles": [
      "adducteurs",
      "grand_fessier"
    ],
    "secondary_muscles": [
      "quadriceps",
      "moyen_fessier",
      "tronc"
    ],
    "equipment_requirements": [
      "trx"
    ],
    "load_mode": "bodyweight",
    "laterality": "alternating_sides",
    "prescription_by_level": {
      "beginner": {
        "range": [
          4,
          5
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          25,
          30
        ]
      },
      "intermediate": {
        "range": [
          5,
          7
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          35
        ]
      },
      "advanced": {
        "range": [
          7,
          9
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          40
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 3,
      "cardio": 2,
      "grip": 1,
      "stability": 3
    },
    "minimum_level": "intermediate",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "S'aider des sangles pour garder l'équilibre ; se déplacer latéralement en gardant le pied d'appui bien ancré au sol, genou dans l'axe.",
    "safety_flags": [],
    "regression_id": null,
    "progression_id": null,
    "source_refs": [],
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "trx_hamstring_curl",
    "name_fr": "Leg curl TRX",
    "name_en": "TRX hamstring curl",
    "group": "posterior_chain",
    "movement_pattern": "trx_hip_extension_knee_flexion_bilateral",
    "primary_muscles": [
      "ischio_jambiers"
    ],
    "secondary_muscles": [
      "grand_fessier",
      "tronc"
    ],
    "equipment_requirements": [
      "trx"
    ],
    "load_mode": "bodyweight",
    "laterality": "bilateral",
    "prescription_by_level": {
      "beginner": {
        "range": [
          8,
          10
        ],
        "unit": "reps",
        "target_work_seconds": [
          25,
          35
        ]
      },
      "intermediate": {
        "range": [
          10,
          12
        ],
        "unit": "reps",
        "target_work_seconds": [
          30,
          40
        ]
      },
      "advanced": {
        "range": [
          12,
          15
        ],
        "unit": "reps",
        "target_work_seconds": [
          30,
          45
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 2,
      "technical": 1,
      "cardio": 1,
      "grip": 1,
      "stability": 2
    },
    "minimum_level": "beginner",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Allongé, talons dans les sangles, bassin levé ; ramener les talons vers les fessiers en gardant les hanches hautes et stables.",
    "safety_flags": [],
    "regression_id": null,
    "progression_id": "trx_hamstring_curl_unilateral",
    "source_refs": [],
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "trx_hamstring_curl_unilateral",
    "name_fr": "Leg curl unilatéral TRX",
    "name_en": "TRX single-leg hamstring curl",
    "group": "posterior_chain",
    "movement_pattern": "trx_hip_extension_knee_flexion_unilateral",
    "primary_muscles": [
      "ischio_jambiers"
    ],
    "secondary_muscles": [
      "grand_fessier",
      "tronc",
      "moyen_fessier"
    ],
    "equipment_requirements": [
      "trx"
    ],
    "load_mode": "bodyweight",
    "laterality": "unilateral_each_side",
    "prescription_by_level": {
      "beginner": {
        "range": [
          4,
          5
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          25,
          35
        ]
      },
      "intermediate": {
        "range": [
          5,
          7
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          40
        ]
      },
      "advanced": {
        "range": [
          7,
          9
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          45
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 3,
      "cardio": 1,
      "grip": 1,
      "stability": 4
    },
    "minimum_level": "intermediate",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Même mouvement que le leg curl TRX mais une seule jambe dans la sangle, l'autre tendue en l'air ; garder le bassin de niveau, sans rotation.",
    "safety_flags": [
      "ne pas laisser le bassin tourner vers le côté qui travaille"
    ],
    "regression_id": "trx_hamstring_curl",
    "progression_id": null,
    "source_refs": [],
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "trx_hip_bridge",
    "name_fr": "Hip bridge TRX",
    "name_en": "TRX hip bridge",
    "group": "posterior_chain",
    "movement_pattern": "trx_hip_extension_bilateral",
    "primary_muscles": [
      "grand_fessier"
    ],
    "secondary_muscles": [
      "ischio_jambiers",
      "tronc"
    ],
    "equipment_requirements": [
      "trx"
    ],
    "load_mode": "bodyweight",
    "laterality": "bilateral",
    "prescription_by_level": {
      "beginner": {
        "range": [
          8,
          10
        ],
        "unit": "reps",
        "target_work_seconds": [
          25,
          35
        ]
      },
      "intermediate": {
        "range": [
          10,
          12
        ],
        "unit": "reps",
        "target_work_seconds": [
          30,
          40
        ]
      },
      "advanced": {
        "range": [
          12,
          15
        ],
        "unit": "reps",
        "target_work_seconds": [
          30,
          45
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 2,
      "technical": 1,
      "cardio": 1,
      "grip": 1,
      "stability": 1
    },
    "minimum_level": "beginner",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Pieds dans les sangles, jambes tendues ; monter le bassin en poussant dans les talons, serrer les fessiers en haut.",
    "safety_flags": [],
    "regression_id": null,
    "progression_id": "trx_hamstring_curl_hip_extension_combo",
    "source_refs": [],
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "trx_hamstring_curl_hip_extension_combo",
    "name_fr": "Hamstring curl + extension de hanches TRX",
    "name_en": "TRX hamstring curl to hip extension combo",
    "group": "posterior_chain",
    "movement_pattern": "trx_hip_extension_knee_flexion_combo",
    "primary_muscles": [
      "ischio_jambiers",
      "grand_fessier"
    ],
    "secondary_muscles": [
      "tronc"
    ],
    "equipment_requirements": [
      "trx"
    ],
    "load_mode": "bodyweight",
    "laterality": "bilateral",
    "prescription_by_level": {
      "beginner": {
        "range": [
          5,
          6
        ],
        "unit": "reps",
        "target_work_seconds": [
          25,
          35
        ]
      },
      "intermediate": {
        "range": [
          6,
          8
        ],
        "unit": "reps",
        "target_work_seconds": [
          30,
          40
        ]
      },
      "advanced": {
        "range": [
          8,
          10
        ],
        "unit": "reps",
        "target_work_seconds": [
          30,
          45
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 3,
      "cardio": 2,
      "grip": 1,
      "stability": 3
    },
    "minimum_level": "intermediate",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Allongé sur le dos, talons dans les sangles TRX suspendues ; enchaîner un hip bridge puis, bassin toujours haut, ramener les talons vers les fessiers (leg curl) avant de les retendre ; mouvement continu, bassin stable.",
    "safety_flags": [
      "ne pas laisser le bassin redescendre entre les deux mouvements"
    ],
    "regression_id": "trx_hip_bridge",
    "progression_id": null,
    "source_refs": [],
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "trx_plank",
    "name_fr": "Planche TRX",
    "name_en": "TRX suspended plank",
    "group": "trunk_stability",
    "movement_pattern": "trx_anti_extension_isometric_suspended",
    "primary_muscles": [
      "transverse",
      "grand_droit"
    ],
    "secondary_muscles": [
      "obliques",
      "fessiers",
      "deltoides"
    ],
    "equipment_requirements": [
      "trx"
    ],
    "load_mode": "bodyweight",
    "laterality": "bilateral",
    "prescription_by_level": {
      "beginner": {
        "range": [
          15,
          20
        ],
        "unit": "seconds",
        "target_work_seconds": [
          15,
          20
        ]
      },
      "intermediate": {
        "range": [
          20,
          35
        ],
        "unit": "seconds",
        "target_work_seconds": [
          20,
          35
        ]
      },
      "advanced": {
        "range": [
          30,
          50
        ],
        "unit": "seconds",
        "target_work_seconds": [
          30,
          50
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 2,
      "technical": 2,
      "cardio": 1,
      "grip": 1,
      "stability": 3
    },
    "minimum_level": "beginner",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "time",
    "coaching_notes": "Pieds suspendus dans les sangles, mains ou avant-bras au sol ; corps aligné, gainage actif, ne pas laisser le bassin s'affaisser.",
    "safety_flags": [
      "stop si douleur lombaire"
    ],
    "regression_id": null,
    "progression_id": null,
    "source_refs": [],
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "trx_mountain_climber",
    "name_fr": "Mountain climber TRX",
    "name_en": "TRX mountain climber",
    "group": "trunk_stability",
    "movement_pattern": "trx_anti_extension_dynamic_cardio",
    "primary_muscles": [
      "transverse",
      "flechisseurs_de_hanche"
    ],
    "secondary_muscles": [
      "grand_droit",
      "obliques",
      "deltoides"
    ],
    "equipment_requirements": [
      "trx"
    ],
    "load_mode": "bodyweight",
    "laterality": "alternating_sides",
    "prescription_by_level": {
      "beginner": {
        "range": [
          6,
          8
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          25,
          30
        ]
      },
      "intermediate": {
        "range": [
          8,
          12
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          40
        ]
      },
      "advanced": {
        "range": [
          12,
          16
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          35,
          45
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 2,
      "technical": 2,
      "cardio": 3,
      "grip": 1,
      "stability": 3
    },
    "minimum_level": "beginner",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Pieds suspendus, position de planche ; ramener alternativement les genoux vers la poitrine sans faire bouger le bassin.",
    "safety_flags": [],
    "regression_id": null,
    "progression_id": "trx_oblique_knee_tuck",
    "source_refs": [],
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "trx_oblique_knee_tuck",
    "name_fr": "Knee tuck oblique TRX",
    "name_en": "TRX oblique knee tuck",
    "group": "trunk_stability",
    "movement_pattern": "trx_anti_rotation_dynamic_suspended",
    "primary_muscles": [
      "obliques",
      "transverse"
    ],
    "secondary_muscles": [
      "grand_droit",
      "flechisseurs_de_hanche",
      "deltoides"
    ],
    "equipment_requirements": [
      "trx"
    ],
    "load_mode": "bodyweight",
    "laterality": "alternating_sides",
    "prescription_by_level": {
      "beginner": {
        "range": [
          4,
          6
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          25,
          30
        ]
      },
      "intermediate": {
        "range": [
          6,
          8
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          40
        ]
      },
      "advanced": {
        "range": [
          8,
          10
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          35,
          45
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 3,
      "cardio": 3,
      "grip": 1,
      "stability": 4
    },
    "minimum_level": "intermediate",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Pieds suspendus, position de planche ; ramener un genou vers le coude opposé en pivotant légèrement le bassin, sans excès.",
    "safety_flags": [
      "éviter de faire pivoter excessivement le bassin"
    ],
    "regression_id": "trx_mountain_climber",
    "progression_id": null,
    "source_refs": [],
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "trx_pike",
    "name_fr": "Pike TRX",
    "name_en": "TRX pike",
    "group": "trunk_stability",
    "movement_pattern": "trx_anti_extension_pike_suspended",
    "primary_muscles": [
      "transverse",
      "grand_droit"
    ],
    "secondary_muscles": [
      "flechisseurs_de_hanche",
      "deltoides",
      "dentelé_anterieur"
    ],
    "equipment_requirements": [
      "trx"
    ],
    "load_mode": "bodyweight",
    "laterality": "bilateral",
    "prescription_by_level": {
      "beginner": {
        "range": [
          3,
          4
        ],
        "unit": "reps",
        "target_work_seconds": [
          25,
          30
        ]
      },
      "intermediate": {
        "range": [
          5,
          7
        ],
        "unit": "reps",
        "target_work_seconds": [
          30,
          40
        ]
      },
      "advanced": {
        "range": [
          7,
          10
        ],
        "unit": "reps",
        "target_work_seconds": [
          35,
          45
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 4,
      "technical": 4,
      "cardio": 2,
      "grip": 1,
      "stability": 4
    },
    "minimum_level": "intermediate",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Pieds suspendus, position de planche ; monter le bassin vers le plafond en formant un V inversé, jambes tendues, puis revenir avec contrôle.",
    "safety_flags": [
      "ne pas forcer si le bas du dos s'arrondit excessivement"
    ],
    "regression_id": null,
    "progression_id": null,
    "source_refs": [],
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "trx_row",
    "name_fr": "Rowing classique TRX",
    "name_en": "TRX row",
    "group": "upper_pull",
    "movement_pattern": "trx_horizontal_pull_bilateral",
    "primary_muscles": [
      "grand_dorsal",
      "rhomboides"
    ],
    "secondary_muscles": [
      "biceps",
      "deltoides_posterieurs",
      "tronc"
    ],
    "equipment_requirements": [
      "trx"
    ],
    "load_mode": "bodyweight",
    "laterality": "bilateral",
    "prescription_by_level": {
      "beginner": {
        "range": [
          8,
          10
        ],
        "unit": "reps",
        "target_work_seconds": [
          25,
          35
        ]
      },
      "intermediate": {
        "range": [
          10,
          12
        ],
        "unit": "reps",
        "target_work_seconds": [
          30,
          40
        ]
      },
      "advanced": {
        "range": [
          12,
          15
        ],
        "unit": "reps",
        "target_work_seconds": [
          30,
          45
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 2,
      "technical": 1,
      "cardio": 1,
      "grip": 2,
      "stability": 2
    },
    "minimum_level": "beginner",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Corps incliné en arrière, bras tendus ; tirer les coudes vers l'arrière en gardant le corps aligné, sans cambrer le bas du dos.",
    "safety_flags": [],
    "regression_id": null,
    "progression_id": "trx_row_unilateral",
    "source_refs": [],
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "trx_row_unilateral",
    "name_fr": "Rowing unilatéral TRX",
    "name_en": "TRX single-arm row",
    "group": "upper_pull",
    "movement_pattern": "trx_horizontal_pull_unilateral",
    "primary_muscles": [
      "grand_dorsal",
      "rhomboides"
    ],
    "secondary_muscles": [
      "biceps",
      "deltoides_posterieurs",
      "obliques",
      "tronc"
    ],
    "equipment_requirements": [
      "trx"
    ],
    "load_mode": "bodyweight",
    "laterality": "unilateral_each_side",
    "prescription_by_level": {
      "beginner": {
        "range": [
          4,
          5
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          25,
          35
        ]
      },
      "intermediate": {
        "range": [
          5,
          7
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          40
        ]
      },
      "advanced": {
        "range": [
          7,
          9
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          45
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 3,
      "cardio": 1,
      "grip": 3,
      "stability": 4
    },
    "minimum_level": "intermediate",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Une seule poignée, l'autre bras libre ou dans le dos ; tirer en stabilisant le tronc pour résister à la rotation du buste.",
    "safety_flags": [
      "résister activement à la rotation du buste"
    ],
    "regression_id": "trx_row",
    "progression_id": null,
    "source_refs": [],
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "trx_biceps_curl",
    "name_fr": "Curl biceps TRX",
    "name_en": "TRX biceps curl",
    "group": "upper_pull",
    "movement_pattern": "trx_elbow_flexion_bilateral",
    "primary_muscles": [
      "biceps"
    ],
    "secondary_muscles": [
      "avant_bras",
      "grand_dorsal"
    ],
    "equipment_requirements": [
      "trx"
    ],
    "load_mode": "bodyweight",
    "laterality": "bilateral",
    "prescription_by_level": {
      "beginner": {
        "range": [
          8,
          10
        ],
        "unit": "reps",
        "target_work_seconds": [
          25,
          35
        ]
      },
      "intermediate": {
        "range": [
          10,
          12
        ],
        "unit": "reps",
        "target_work_seconds": [
          30,
          40
        ]
      },
      "advanced": {
        "range": [
          12,
          15
        ],
        "unit": "reps",
        "target_work_seconds": [
          30,
          45
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 2,
      "technical": 1,
      "cardio": 1,
      "grip": 2,
      "stability": 2
    },
    "minimum_level": "beginner",
    "maximum_level": "intermediate",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Corps incliné en arrière, paumes vers soi ; fléchir les coudes pour ramener les mains vers les épaules sans les décoller du corps.",
    "safety_flags": [
      "garder les coudes fixes, proches du corps"
    ],
    "regression_id": null,
    "progression_id": null,
    "source_refs": [],
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "trx_t_raise",
    "name_fr": "T-raise TRX",
    "name_en": "TRX T-raise",
    "group": "upper_pull",
    "movement_pattern": "trx_posterior_shoulder_pull_isolation",
    "primary_muscles": [
      "deltoides_posterieurs",
      "rhomboides"
    ],
    "secondary_muscles": [
      "trapèzes_moyens",
      "tronc"
    ],
    "equipment_requirements": [
      "trx"
    ],
    "load_mode": "bodyweight",
    "laterality": "bilateral",
    "prescription_by_level": {
      "beginner": {
        "range": [
          5,
          6
        ],
        "unit": "reps",
        "target_work_seconds": [
          25,
          35
        ]
      },
      "intermediate": {
        "range": [
          6,
          8
        ],
        "unit": "reps",
        "target_work_seconds": [
          30,
          40
        ]
      },
      "advanced": {
        "range": [
          8,
          10
        ],
        "unit": "reps",
        "target_work_seconds": [
          30,
          45
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 3,
      "cardio": 1,
      "grip": 2,
      "stability": 3
    },
    "minimum_level": "intermediate",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Corps incliné en arrière, bras tendus ; ouvrir les bras latéralement en formant un T, omoplates resserrées, puis revenir avec contrôle.",
    "safety_flags": [],
    "regression_id": null,
    "progression_id": null,
    "source_refs": [],
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "trx_chest_press",
    "name_fr": "Chest press TRX",
    "name_en": "TRX chest press",
    "group": "upper_push",
    "movement_pattern": "trx_horizontal_push_bilateral",
    "primary_muscles": [
      "pectoraux",
      "triceps"
    ],
    "secondary_muscles": [
      "deltoides_anterieurs",
      "tronc"
    ],
    "equipment_requirements": [
      "trx"
    ],
    "load_mode": "bodyweight",
    "laterality": "bilateral",
    "prescription_by_level": {
      "beginner": {
        "range": [
          8,
          10
        ],
        "unit": "reps",
        "target_work_seconds": [
          25,
          35
        ]
      },
      "intermediate": {
        "range": [
          10,
          12
        ],
        "unit": "reps",
        "target_work_seconds": [
          30,
          40
        ]
      },
      "advanced": {
        "range": [
          12,
          15
        ],
        "unit": "reps",
        "target_work_seconds": [
          30,
          45
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 2,
      "technical": 1,
      "cardio": 1,
      "grip": 1,
      "stability": 2
    },
    "minimum_level": "beginner",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Corps incliné vers l'avant, poignées tenues devant ; pousser en s'éloignant, corps aligné et gainé, sans cambrer.",
    "safety_flags": [],
    "regression_id": null,
    "progression_id": "trx_chest_press_unilateral",
    "source_refs": [],
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "trx_chest_press_unilateral",
    "name_fr": "Chest press unilatéral TRX",
    "name_en": "TRX single-arm chest press",
    "group": "upper_push",
    "movement_pattern": "trx_horizontal_push_unilateral",
    "primary_muscles": [
      "pectoraux",
      "triceps"
    ],
    "secondary_muscles": [
      "deltoides_anterieurs",
      "obliques",
      "tronc"
    ],
    "equipment_requirements": [
      "trx"
    ],
    "load_mode": "bodyweight",
    "laterality": "unilateral_each_side",
    "prescription_by_level": {
      "beginner": {
        "range": [
          4,
          5
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          25,
          35
        ]
      },
      "intermediate": {
        "range": [
          5,
          7
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          40
        ]
      },
      "advanced": {
        "range": [
          7,
          9
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          45
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 3,
      "cardio": 1,
      "grip": 1,
      "stability": 4
    },
    "minimum_level": "intermediate",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Une seule poignée, l'autre main libre ou dans le dos ; pousser en résistant activement à la rotation du buste.",
    "safety_flags": [
      "résister activement à la rotation du buste"
    ],
    "regression_id": "trx_chest_press",
    "progression_id": null,
    "source_refs": [],
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "trx_triceps_press",
    "name_fr": "Triceps press TRX",
    "name_en": "TRX triceps press",
    "group": "upper_push",
    "movement_pattern": "trx_elbow_extension_bilateral",
    "primary_muscles": [
      "triceps"
    ],
    "secondary_muscles": [
      "pectoraux",
      "deltoides_anterieurs"
    ],
    "equipment_requirements": [
      "trx"
    ],
    "load_mode": "bodyweight",
    "laterality": "bilateral",
    "prescription_by_level": {
      "beginner": {
        "range": [
          8,
          10
        ],
        "unit": "reps",
        "target_work_seconds": [
          25,
          35
        ]
      },
      "intermediate": {
        "range": [
          10,
          12
        ],
        "unit": "reps",
        "target_work_seconds": [
          30,
          40
        ]
      },
      "advanced": {
        "range": [
          12,
          15
        ],
        "unit": "reps",
        "target_work_seconds": [
          30,
          45
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 2,
      "technical": 2,
      "cardio": 1,
      "grip": 1,
      "stability": 2
    },
    "minimum_level": "beginner",
    "maximum_level": "intermediate",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Corps incliné vers l'avant, mains près du visage, coudes hauts et fixes ; étendre les coudes en poussant les mains vers l'avant.",
    "safety_flags": [],
    "regression_id": null,
    "progression_id": null,
    "source_refs": [],
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "trx_chest_fly",
    "name_fr": "Chest fly TRX",
    "name_en": "TRX chest fly",
    "group": "upper_push",
    "movement_pattern": "trx_horizontal_push_fly_unstable",
    "primary_muscles": [
      "pectoraux"
    ],
    "secondary_muscles": [
      "deltoides_anterieurs",
      "tronc"
    ],
    "equipment_requirements": [
      "trx"
    ],
    "load_mode": "bodyweight",
    "laterality": "bilateral",
    "prescription_by_level": {
      "beginner": {
        "range": [
          5,
          6
        ],
        "unit": "reps",
        "target_work_seconds": [
          25,
          35
        ]
      },
      "intermediate": {
        "range": [
          6,
          8
        ],
        "unit": "reps",
        "target_work_seconds": [
          30,
          40
        ]
      },
      "advanced": {
        "range": [
          8,
          10
        ],
        "unit": "reps",
        "target_work_seconds": [
          30,
          45
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 3,
      "cardio": 1,
      "grip": 1,
      "stability": 4
    },
    "minimum_level": "intermediate",
    "compatible_formats": [
      "emom",
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Corps incliné vers l'avant, bras tendus écartés ; écarter puis rapprocher les bras en contrôlant l'instabilité, légère flexion des coudes.",
    "safety_flags": [],
    "regression_id": null,
    "progression_id": null,
    "source_refs": [],
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "single_leg_sit_to_stand",
    "name_fr": "Squat assis-debout sur une jambe",
    "name_en": "Single-leg sit-to-stand",
    "group": "lower_body",
    "movement_pattern": "squat_unilateral_sit_to_stand",
    "primary_muscles": [
      "quadriceps",
      "fessiers"
    ],
    "secondary_muscles": [
      "ischio_jambiers",
      "mollets"
    ],
    "equipment_requirements": [
      "bodyweight",
      "stable_step_or_box"
    ],
    "load_mode": "bodyweight",
    "laterality": "unilateral_each_side",
    "prescription_by_level": {
      "beginner": {
        "range": [
          3,
          5
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          20,
          30
        ]
      },
      "intermediate": {
        "range": [
          5,
          8
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          25,
          35
        ]
      },
      "advanced": {
        "range": [
          8,
          10
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          40
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 3,
      "cardio": 1,
      "grip": 1,
      "stability": 4
    },
    "minimum_level": "intermediate",
    "compatible_formats": [
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Assis sur un support stable, une jambe tendue devant ; se relever sur l'autre jambe sans élan, genou aligné avec le pied.",
    "safety_flags": [
      "appui_stable",
      "ne_pas_laisser_le_genou_s'effondrer_vers_l'interieur"
    ],
    "regression_id": "split_squat",
    "progression_id": null,
    "source_refs": [],
    "regression_variant_name": "Split squat (régression si trop difficile à une jambe)",
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "hamstring_walkout",
    "name_fr": "Marche des ischio-jambiers en pont",
    "name_en": "Hamstring walkout",
    "group": "posterior_chain",
    "movement_pattern": "hip_extension_floor_dynamic",
    "primary_muscles": [
      "ischio_jambiers",
      "fessiers"
    ],
    "secondary_muscles": [
      "lombaires"
    ],
    "equipment_requirements": [
      "bodyweight"
    ],
    "load_mode": "bodyweight",
    "laterality": "bilateral",
    "prescription_by_level": {
      "beginner": {
        "range": [
          6,
          8
        ],
        "unit": "reps",
        "target_work_seconds": [
          25,
          35
        ]
      },
      "intermediate": {
        "range": [
          8,
          12
        ],
        "unit": "reps",
        "target_work_seconds": [
          30,
          40
        ]
      },
      "advanced": {
        "range": [
          12,
          16
        ],
        "unit": "reps",
        "target_work_seconds": [
          35,
          45
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 2,
      "cardio": 1,
      "grip": 1,
      "stability": 2
    },
    "minimum_level": "beginner",
    "compatible_formats": [
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps",
    "coaching_notes": "Bassin levé en pont au sol, épaules et pieds au sol ; avancer les pieds à petits pas puis reculer, sans faire tomber le bassin.",
    "safety_flags": [
      "stop_si_douleur_lombaire"
    ],
    "regression_id": "glute_bridge",
    "progression_id": null,
    "source_refs": [],
    "regression_variant_name": "Glute bridge (régression si le pont ne tient pas pendant la marche)",
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "hand_release_pushup",
    "name_fr": "Pompe avec décollage des mains",
    "name_en": "Hand-release push-up",
    "group": "upper_push",
    "movement_pattern": "horizontal_push_bilateral",
    "primary_muscles": [
      "pectoraux",
      "triceps"
    ],
    "secondary_muscles": [
      "deltoide_anterieur",
      "transverse"
    ],
    "equipment_requirements": [
      "bodyweight"
    ],
    "load_mode": "bodyweight",
    "laterality": "bilateral",
    "prescription_by_level": {
      "beginner": {
        "range": [
          4,
          6
        ],
        "unit": "reps",
        "target_work_seconds": [
          20,
          30
        ]
      },
      "intermediate": {
        "range": [
          6,
          10
        ],
        "unit": "reps",
        "target_work_seconds": [
          25,
          35
        ]
      },
      "advanced": {
        "range": [
          10,
          15
        ],
        "unit": "reps",
        "target_work_seconds": [
          30,
          40
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 2,
      "cardio": 1,
      "grip": 1,
      "stability": 2
    },
    "minimum_level": "beginner",
    "compatible_formats": [
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps",
    "coaching_notes": "Descendre poitrine au sol, décoller complètement les mains une fraction de seconde avant de repousser ; supprime l'élan du rebond.",
    "safety_flags": [],
    "regression_id": "kneeling_hand_release_pushup",
    "progression_id": null,
    "source_refs": [],
    "regression_variant_name": "Pompe sur les genoux avec décollage des mains",
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "kneeling_hand_release_pushup",
    "name_fr": "Pompe sur les genoux avec décollage des mains",
    "name_en": "Kneeling hand-release push-up",
    "group": "upper_push",
    "movement_pattern": "horizontal_push_bilateral",
    "primary_muscles": [
      "pectoraux",
      "triceps"
    ],
    "secondary_muscles": [
      "deltoide_anterieur"
    ],
    "equipment_requirements": [
      "bodyweight"
    ],
    "load_mode": "bodyweight",
    "laterality": "bilateral",
    "prescription_by_level": {
      "beginner": {
        "range": [
          5,
          8
        ],
        "unit": "reps",
        "target_work_seconds": [
          20,
          30
        ]
      },
      "intermediate": {
        "range": [
          8,
          12
        ],
        "unit": "reps",
        "target_work_seconds": [
          25,
          35
        ]
      },
      "advanced": {
        "range": [
          12,
          16
        ],
        "unit": "reps",
        "target_work_seconds": [
          30,
          40
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 2,
      "technical": 2,
      "cardio": 1,
      "grip": 1,
      "stability": 1
    },
    "minimum_level": "beginner",
    "maximum_level": "intermediate",
    "compatible_formats": [
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps",
    "coaching_notes": "Appui sur les genoux, poitrine au sol, décoller complètement les mains avant de repousser ; garde le bassin aligné, pas affaissé.",
    "safety_flags": [],
    "regression_id": null,
    "progression_id": "hand_release_pushup",
    "source_refs": [],
    "progression_variant_name": "Pompe debout (pieds) avec décollage des mains",
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "up_down_plank",
    "name_fr": "Planche commando (montée-descente)",
    "name_en": "Up-down plank",
    "group": "trunk_stability",
    "movement_pattern": "anti_rotation_dynamic",
    "primary_muscles": [
      "transverse",
      "grand_droit"
    ],
    "secondary_muscles": [
      "triceps",
      "deltoide_anterieur",
      "obliques"
    ],
    "equipment_requirements": [
      "bodyweight"
    ],
    "load_mode": "bodyweight",
    "laterality": "bilateral",
    "prescription_by_level": {
      "beginner": {
        "range": [
          6,
          8
        ],
        "unit": "reps",
        "target_work_seconds": [
          25,
          35
        ]
      },
      "intermediate": {
        "range": [
          8,
          12
        ],
        "unit": "reps",
        "target_work_seconds": [
          30,
          40
        ]
      },
      "advanced": {
        "range": [
          12,
          16
        ],
        "unit": "reps",
        "target_work_seconds": [
          35,
          45
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 3,
      "cardio": 2,
      "grip": 1,
      "stability": 4
    },
    "minimum_level": "intermediate",
    "compatible_formats": [
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps",
    "coaching_notes": "Alterner planche avant-bras et planche bras tendus, un bras à la fois ; bassin stable, pas de rotation ni de balancement.",
    "safety_flags": [
      "stop_si_douleur_epaule"
    ],
    "regression_id": "forearm_plank",
    "progression_id": null,
    "source_refs": [],
    "regression_variant_name": "Gainage ventral sur avant-bras (régression si la rotation du bassin n'est pas contrôlée)",
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "side_plank_hip_dips",
    "name_fr": "Planche latérale avec abaissement du bassin",
    "name_en": "Side plank hip dips",
    "group": "trunk_stability",
    "movement_pattern": "anti_lateral_flexion_dynamic",
    "primary_muscles": [
      "obliques",
      "carre_des_lombes"
    ],
    "secondary_muscles": [
      "moyen_fessier",
      "transverse"
    ],
    "equipment_requirements": [
      "bodyweight"
    ],
    "load_mode": "bodyweight",
    "laterality": "unilateral_each_side",
    "prescription_by_level": {
      "beginner": {
        "range": [
          6,
          8
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          20,
          30
        ]
      },
      "intermediate": {
        "range": [
          8,
          12
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          25,
          35
        ]
      },
      "advanced": {
        "range": [
          12,
          16
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          40
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 2,
      "cardio": 1,
      "grip": 1,
      "stability": 4
    },
    "minimum_level": "beginner",
    "compatible_formats": [
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps",
    "coaching_notes": "Depuis la planche latérale, abaisser puis remonter le bassin sans le poser au sol ; mesurer chaque côté.",
    "safety_flags": [
      "arreter_si_douleur_epaule_ou_lombaire"
    ],
    "regression_id": "side_plank",
    "progression_id": null,
    "source_refs": [],
    "regression_variant_name": "Gainage latéral statique (régression si l'amplitude n'est pas contrôlée)",
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "bear_plank_shoulder_tap",
    "name_fr": "Bear plank avec toucher d'épaule",
    "name_en": "Bear plank shoulder tap",
    "group": "trunk_stability",
    "movement_pattern": "anti_rotation_dynamic",
    "primary_muscles": [
      "transverse",
      "obliques"
    ],
    "secondary_muscles": [
      "deltoide_anterieur",
      "quadriceps"
    ],
    "equipment_requirements": [
      "bodyweight"
    ],
    "load_mode": "bodyweight",
    "laterality": "bilateral",
    "prescription_by_level": {
      "beginner": {
        "range": [
          8,
          12
        ],
        "unit": "reps",
        "target_work_seconds": [
          20,
          30
        ]
      },
      "intermediate": {
        "range": [
          12,
          18
        ],
        "unit": "reps",
        "target_work_seconds": [
          25,
          35
        ]
      },
      "advanced": {
        "range": [
          18,
          24
        ],
        "unit": "reps",
        "target_work_seconds": [
          30,
          40
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 2,
      "technical": 3,
      "cardio": 2,
      "grip": 1,
      "stability": 4
    },
    "minimum_level": "beginner",
    "compatible_formats": [
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "active",
    "feedback_axis": "reps",
    "coaching_notes": "En position bear plank (genoux décollés du sol), toucher l'épaule opposée avec la main sans faire basculer le bassin.",
    "safety_flags": [],
    "regression_id": null,
    "progression_id": null,
    "source_refs": [],
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "dumbbell_lateral_raise",
    "name_fr": "Élévation latérale",
    "name_en": "Dumbbell lateral raise",
    "group": "upper_push",
    "movement_pattern": "shoulder_isolation_raise_lateral",
    "primary_muscles": [
      "deltoides_lateraux"
    ],
    "secondary_muscles": [
      "trapezes"
    ],
    "equipment_requirements": [
      "kettlebell:2"
    ],
    "load_mode": "kettlebell_two_hands_lateral_raise",
    "laterality": "bilateral",
    "prescription_by_level": {
      "beginner": {
        "range": [
          10,
          12
        ],
        "unit": "reps",
        "target_work_seconds": [
          20,
          30
        ]
      },
      "intermediate": {
        "range": [
          12,
          15
        ],
        "unit": "reps",
        "target_work_seconds": [
          25,
          35
        ]
      },
      "advanced": {
        "range": [
          15,
          18
        ],
        "unit": "reps",
        "target_work_seconds": [
          30,
          40
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 2,
      "technical": 2,
      "cardio": 1,
      "grip": 1,
      "stability": 2
    },
    "minimum_level": "beginner",
    "compatible_formats": [
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": false,
    "catalog_status": "conditional_two_kettlebells",
    "feedback_axis": "reps",
    "coaching_notes": "Monter les bras tendus sur les côtés jusqu'à hauteur d'épaule, coudes légèrement fléchis ; charge toujours très légère, ne jamais utiliser l'élan du buste.",
    "safety_flags": [
      "charge_tres_legere_obligatoire",
      "ne_pas_hausser_les_epaules"
    ],
    "regression_id": null,
    "progression_id": null,
    "source_refs": [],
    "family_role": "accessory_only",
    "variant_id": "standard"
  },
  {
    "id": "dumbbell_rear_delt_fly",
    "name_fr": "Oiseau (élévation arrière buste penché)",
    "name_en": "Bent-over rear delt fly",
    "group": "upper_pull",
    "movement_pattern": "shoulder_isolation_raise_rear_delt",
    "primary_muscles": [
      "deltoides_posterieurs"
    ],
    "secondary_muscles": [
      "rhomboides",
      "trapezes"
    ],
    "equipment_requirements": [
      "kettlebell:2"
    ],
    "load_mode": "kettlebell_two_hands_bent_over_raise",
    "laterality": "bilateral",
    "prescription_by_level": {
      "beginner": {
        "range": [
          10,
          12
        ],
        "unit": "reps",
        "target_work_seconds": [
          20,
          30
        ]
      },
      "intermediate": {
        "range": [
          12,
          15
        ],
        "unit": "reps",
        "target_work_seconds": [
          25,
          35
        ]
      },
      "advanced": {
        "range": [
          15,
          18
        ],
        "unit": "reps",
        "target_work_seconds": [
          30,
          40
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 2,
      "technical": 3,
      "cardio": 1,
      "grip": 1,
      "stability": 3
    },
    "minimum_level": "beginner",
    "compatible_formats": [
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": false,
    "catalog_status": "conditional_two_kettlebells",
    "feedback_axis": "reps",
    "coaching_notes": "Buste penché en avant, dos plat, écarter les bras tendus vers l'arrière-haut ; charge toujours très légère, mouvement contrôlé sans élan.",
    "safety_flags": [
      "charge_tres_legere_obligatoire",
      "dos_plat_colonne_neutre"
    ],
    "regression_id": null,
    "progression_id": null,
    "source_refs": [],
    "family_role": "accessory_only",
    "variant_id": "standard"
  },
  {
    "id": "dumbbell_front_raise_two_hands",
    "name_fr": "Élévation frontale à deux mains",
    "name_en": "Two-hand front raise",
    "group": "upper_push",
    "movement_pattern": "shoulder_isolation_raise_frontal",
    "primary_muscles": [
      "deltoides_anterieurs"
    ],
    "secondary_muscles": [
      "trapezes"
    ],
    "equipment_requirements": [
      "kettlebell:1"
    ],
    "load_mode": "kettlebell_two_hands_light_load",
    "laterality": "bilateral",
    "prescription_by_level": {
      "beginner": {
        "range": [
          10,
          12
        ],
        "unit": "reps",
        "target_work_seconds": [
          20,
          30
        ]
      },
      "intermediate": {
        "range": [
          12,
          15
        ],
        "unit": "reps",
        "target_work_seconds": [
          25,
          35
        ]
      },
      "advanced": {
        "range": [
          15,
          18
        ],
        "unit": "reps",
        "target_work_seconds": [
          30,
          40
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 2,
      "technical": 2,
      "cardio": 1,
      "grip": 1,
      "stability": 2
    },
    "minimum_level": "beginner",
    "compatible_formats": [
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": false,
    "catalog_status": "active",
    "feedback_axis": "reps",
    "coaching_notes": "Tenir une seule charge à deux mains devant soi, monter bras tendus jusqu'à hauteur d'épaule ; version plus stable que l'élévation frontale à une charge par main, charge toujours très légère.",
    "safety_flags": [
      "charge_tres_legere_obligatoire"
    ],
    "regression_id": null,
    "progression_id": null,
    "source_refs": [],
    "family_role": "accessory_only",
    "variant_id": "standard"
  },
  {
    "id": "dumbbell_standing_shoulder_press",
    "name_fr": "Développé militaire à deux haltères, debout",
    "name_en": "Standing two-dumbbell shoulder press",
    "group": "upper_push",
    "movement_pattern": "vertical_push_bilateral_standing",
    "primary_muscles": [
      "deltoides_anterieurs",
      "triceps"
    ],
    "secondary_muscles": [
      "trapezes",
      "transverse"
    ],
    "equipment_requirements": [
      "kettlebell:2"
    ],
    "load_mode": "kettlebell_two_hands_overhead_press",
    "laterality": "bilateral",
    "prescription_by_level": {
      "beginner": {
        "range": [
          5,
          7
        ],
        "unit": "reps",
        "target_work_seconds": [
          25,
          35
        ]
      },
      "intermediate": {
        "range": [
          7,
          10
        ],
        "unit": "reps",
        "target_work_seconds": [
          30,
          40
        ]
      },
      "advanced": {
        "range": [
          10,
          12
        ],
        "unit": "reps",
        "target_work_seconds": [
          35,
          45
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 3,
      "cardio": 2,
      "grip": 2,
      "stability": 3
    },
    "minimum_level": "beginner",
    "compatible_formats": [
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "conditional_two_kettlebells",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Debout, une charge dans chaque main à hauteur d'épaule, presser simultanément au-dessus de la tête sans cambrer le bas du dos.",
    "safety_flags": [
      "gainage_actif",
      "ne_pas_cambrer_le_bas_du_dos"
    ],
    "regression_id": null,
    "progression_id": null,
    "source_refs": [],
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "dumbbell_bent_over_row",
    "name_fr": "Rowing buste penché à deux haltères, debout",
    "name_en": "Standing bent-over two-dumbbell row",
    "group": "upper_pull",
    "movement_pattern": "horizontal_pull_bilateral_standing",
    "primary_muscles": [
      "grand_dorsal",
      "trapezes"
    ],
    "secondary_muscles": [
      "deltoides_posterieurs",
      "biceps"
    ],
    "equipment_requirements": [
      "kettlebell:2"
    ],
    "load_mode": "kettlebell_two_hands_bent_over_row",
    "laterality": "bilateral",
    "prescription_by_level": {
      "beginner": {
        "range": [
          6,
          8
        ],
        "unit": "reps",
        "target_work_seconds": [
          25,
          35
        ]
      },
      "intermediate": {
        "range": [
          8,
          10
        ],
        "unit": "reps",
        "target_work_seconds": [
          30,
          40
        ]
      },
      "advanced": {
        "range": [
          10,
          12
        ],
        "unit": "reps",
        "target_work_seconds": [
          35,
          45
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 3,
      "cardio": 2,
      "grip": 2,
      "stability": 3
    },
    "minimum_level": "beginner",
    "compatible_formats": [
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "conditional_two_kettlebells",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Buste penché en avant, dos plat, une charge dans chaque main, tirer simultanément vers les hanches en serrant les omoplates.",
    "safety_flags": [
      "dos_plat_colonne_neutre",
      "genoux_legerement_flechis"
    ],
    "regression_id": null,
    "progression_id": null,
    "source_refs": [],
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "dumbbell_alternating_curl",
    "name_fr": "Curl alterné à deux haltères, debout",
    "name_en": "Standing alternating dumbbell curl",
    "group": "upper_pull",
    "movement_pattern": "elbow_flexion_alternating",
    "primary_muscles": [
      "biceps"
    ],
    "secondary_muscles": [
      "avant_bras"
    ],
    "equipment_requirements": [
      "kettlebell:2"
    ],
    "load_mode": "kettlebell_two_hands_alternating_curl",
    "laterality": "alternating_sides",
    "prescription_by_level": {
      "beginner": {
        "range": [
          6,
          8
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          25,
          35
        ]
      },
      "intermediate": {
        "range": [
          8,
          10
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          40
        ]
      },
      "advanced": {
        "range": [
          10,
          12
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          35,
          45
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 2,
      "technical": 1,
      "cardio": 1,
      "grip": 2,
      "stability": 1
    },
    "minimum_level": "beginner",
    "compatible_formats": [
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": false,
    "catalog_status": "conditional_two_kettlebells",
    "feedback_axis": "reps",
    "coaching_notes": "Debout, une charge dans chaque main, fléchir un bras à la fois en gardant le coude fixe contre le buste, sans élan.",
    "safety_flags": [],
    "regression_id": null,
    "progression_id": null,
    "source_refs": [],
    "family_role": "accessory_only",
    "variant_id": "standard"
  },
  {
    "id": "kb_floor_press_bridge",
    "name_fr": "Développé couché au sol à un bras, en pont",
    "name_en": "Single-arm kettlebell floor press, hip bridge",
    "group": "upper_push",
    "movement_pattern": "horizontal_push_with_hip_bridge",
    "primary_muscles": [
      "pectoraux",
      "triceps",
      "grand_fessier"
    ],
    "secondary_muscles": [
      "deltoides_anterieurs",
      "obliques",
      "ischio_jambiers"
    ],
    "bonus_secondary_muscles": true,
    "equipment_requirements": [
      "kettlebell:1",
      "floor"
    ],
    "load_mode": "kettlebell_one_hand",
    "laterality": "unilateral_each_side",
    "prescription_by_level": {
      "beginner": {
        "range": [
          0,
          0
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          0,
          0
        ]
      },
      "intermediate": {
        "range": [
          3,
          4
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          30,
          40
        ]
      },
      "advanced": {
        "range": [
          5,
          7
        ],
        "unit": "reps_per_side",
        "target_work_seconds": [
          35,
          45
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 3,
      "cardio": 2,
      "grip": 1,
      "stability": 4
    },
    "minimum_level": "intermediate",
    "compatible_formats": [
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": false,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Même développé couché au sol à un bras, mais hanches décollées du sol en pont fessier maintenu pendant tout l'exercice : ajoute une exigence de gainage et de fessiers.",
    "safety_flags": [
      "bassin_stable_sans_bascule",
      "amplitude_sans_douleur_epaule"
    ],
    "regression_id": null,
    "progression_id": null,
    "source_refs": [],
    "family_role": "accessory_only",
    "variant_id": "standard"
  },
  {
    "id": "goblet_floor_press_bridge",
    "name_fr": "Goblet bench press, en pont",
    "name_en": "Goblet floor press, hip bridge",
    "group": "upper_push",
    "movement_pattern": "horizontal_push_bilateral_grip_with_hip_bridge",
    "primary_muscles": [
      "pectoraux",
      "triceps",
      "grand_fessier"
    ],
    "secondary_muscles": [
      "deltoides_anterieurs",
      "dentelé_anterieur",
      "ischio_jambiers"
    ],
    "bonus_secondary_muscles": true,
    "equipment_requirements": [
      "kettlebell:1",
      "floor"
    ],
    "load_mode": "kettlebell_one_held_by_horns_two_hands_floor",
    "laterality": "bilateral",
    "prescription_by_level": {
      "beginner": {
        "range": [
          0,
          0
        ],
        "unit": "reps",
        "target_work_seconds": [
          0,
          0
        ]
      },
      "intermediate": {
        "range": [
          5,
          6
        ],
        "unit": "reps",
        "target_work_seconds": [
          30,
          40
        ]
      },
      "advanced": {
        "range": [
          7,
          9
        ],
        "unit": "reps",
        "target_work_seconds": [
          35,
          45
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 3,
      "technical": 3,
      "cardio": 1,
      "grip": 2,
      "stability": 3
    },
    "minimum_level": "intermediate",
    "compatible_formats": [
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": false,
    "catalog_status": "active",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Même goblet bench press, mais hanches décollées du sol en pont fessier maintenu pendant tout l'exercice : ajoute une exigence de gainage et de fessiers.",
    "safety_flags": [
      "bassin_stable_sans_bascule",
      "poser_et_reprendre_la_charge_en_securite"
    ],
    "regression_id": null,
    "progression_id": null,
    "source_refs": [],
    "family_role": "accessory_only",
    "variant_id": "standard"
  },
  {
    "id": "double_kb_floor_press_bridge",
    "name_fr": "Floor press à deux kettlebells, en pont",
    "name_en": "Double kettlebell floor press, hip bridge",
    "group": "upper_push",
    "movement_pattern": "horizontal_push_bilateral_with_hip_bridge",
    "primary_muscles": [
      "pectoraux",
      "triceps",
      "grand_fessier"
    ],
    "secondary_muscles": [
      "deltoides_anterieurs",
      "ischio_jambiers"
    ],
    "equipment_requirements": [
      "kettlebell:2",
      "floor"
    ],
    "load_mode": "kettlebell_two_hands_floor",
    "laterality": "bilateral",
    "prescription_by_level": {
      "beginner": {
        "range": [
          0,
          0
        ],
        "unit": "reps",
        "target_work_seconds": [
          0,
          0
        ]
      },
      "intermediate": {
        "range": [
          0,
          0
        ],
        "unit": "reps",
        "target_work_seconds": [
          0,
          0
        ]
      },
      "advanced": {
        "range": [
          5,
          7
        ],
        "unit": "reps",
        "target_work_seconds": [
          30,
          40
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 4,
      "technical": 3,
      "cardio": 1,
      "grip": 3,
      "stability": 4
    },
    "minimum_level": "advanced",
    "compatible_formats": [
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": false,
    "catalog_status": "conditional_two_kettlebells",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Même floor press à deux kettlebells/haltères, mais hanches décollées du sol en pont fessier maintenu pendant tout l'exercice.",
    "safety_flags": [
      "bassin_stable_sans_bascule"
    ],
    "regression_id": null,
    "progression_id": null,
    "source_refs": [],
    "family_role": "accessory_only",
    "variant_id": "standard"
  },
  {
    "id": "loaded_half_squat_jump",
    "name_fr": "Squat sauté demi-amplitude, charge en suitcase",
    "name_en": "Loaded half-range jump squat (suitcase carry)",
    "group": "lower_body",
    "movement_pattern": "squat_jump_half_rom_loaded",
    "primary_muscles": [
      "quadriceps",
      "grand_fessier",
      "mollets"
    ],
    "secondary_muscles": [
      "ischio_jambiers"
    ],
    "equipment_requirements": [
      "kettlebell:2"
    ],
    "load_mode": "kettlebell_suitcase_both_hands",
    "laterality": "bilateral",
    "prescription_by_level": {
      "beginner": {
        "range": [
          0,
          0
        ],
        "unit": "reps",
        "target_work_seconds": [
          0,
          0
        ]
      },
      "intermediate": {
        "range": [
          0,
          0
        ],
        "unit": "reps",
        "target_work_seconds": [
          0,
          0
        ]
      },
      "advanced": {
        "range": [
          6,
          8
        ],
        "unit": "reps",
        "target_work_seconds": [
          25,
          30
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 4,
      "technical": 4,
      "cardio": 4,
      "grip": 2,
      "stability": 4
    },
    "minimum_level": "advanced",
    "compatible_formats": [
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": true,
    "catalog_status": "conditional_two_kettlebells",
    "feedback_axis": "reps_and_time",
    "coaching_notes": "Charge tenue en suitcase (une dans chaque main, bras le long du corps), descendre à mi-amplitude puis sauter explosivement ; réceptionner genoux souples. Réservé à l'avancé : impact articulaire plus élevé qu'un squat sauté au poids du corps.",
    "safety_flags": [
      "sol_non_glissant_degage",
      "reception_genoux_souples",
      "arreter_si_douleur_articulaire"
    ],
    "regression_id": null,
    "progression_id": null,
    "source_refs": [],
    "family_role": "primary",
    "variant_id": "standard"
  },
  {
    "id": "dumbbell_shrug",
    "name_fr": "Haussement d'épaules (shrug) à deux haltères",
    "name_en": "Standing two-dumbbell shrug",
    "group": "upper_pull",
    "movement_pattern": "scapular_elevation_bilateral",
    "primary_muscles": [
      "trapezes"
    ],
    "secondary_muscles": [
      "deltoides_posterieurs"
    ],
    "equipment_requirements": [
      "kettlebell:2"
    ],
    "load_mode": "kettlebell_two_hands_shrug",
    "laterality": "bilateral",
    "prescription_by_level": {
      "beginner": {
        "range": [
          10,
          12
        ],
        "unit": "reps",
        "target_work_seconds": [
          20,
          30
        ]
      },
      "intermediate": {
        "range": [
          12,
          15
        ],
        "unit": "reps",
        "target_work_seconds": [
          25,
          35
        ]
      },
      "advanced": {
        "range": [
          15,
          18
        ],
        "unit": "reps",
        "target_work_seconds": [
          30,
          40
        ]
      }
    },
    "difficulty_1_to_5": {
      "muscular": 2,
      "technical": 1,
      "cardio": 1,
      "grip": 2,
      "stability": 1
    },
    "minimum_level": "beginner",
    "compatible_formats": [
      "amrap",
      "interval"
    ],
    "eligible_as_primary_family_exercise": false,
    "catalog_status": "conditional_two_kettlebells",
    "feedback_axis": "reps",
    "coaching_notes": "Debout, une charge dans chaque main le long du corps, hausser les épaules verticalement vers les oreilles sans les faire rouler, puis redescendre contrôlé. Contrairement aux élévations/oiseau, les trapèzes tolèrent une charge nettement plus lourde : pas de plafond dédié (suit le plafond standard pull_bilateral).",
    "safety_flags": [
      "ne_pas_rouler_les_epaules",
      "amplitude_courte_sans_a_coup"
    ],
    "regression_id": null,
    "progression_id": null,
    "source_refs": [],
    "family_role": "accessory_only",
    "variant_id": "standard"
  }
];
