// PROTOTYPE - NOT FOR PRODUCTION
// Question: Tek parmakla basılı tut-bırak drifti, sonsuz bir gökyüzü yolunda 3-5 dakika 'bir tur daha' dedirtiyor mu?
// Date: 2026-11-27
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html); the tweak panel, an add-on, writes them back here.
window.CONFIG = {
  seed: 1, // every gameplay random call reads rng(), seeded from this (or ?seed= in the address)
  volume: { value: 0.5, min: 0, max: 1, step: 0.05 },

  // ---- Speed (the car drives itself) ----
  car_speed_start: { value: 13, min: 6, max: 30, step: 0.5 },      // m/s at the start of a run
  car_speed_max: { value: 30, min: 10, max: 50, step: 0.5 },       // m/s cap
  speed_gain_per_m: { value: 0.009, min: 0, max: 0.03, step: 0.001 }, // m/s gained per metre driven

  // ---- Drift handling ----
  drift_turn: { value: 1.1, min: 0.5, max: 2.5, step: 0.05 },      // rad/s the path turns while held; corners are built to match it
  turn_in: { value: 18, min: 2, max: 40, step: 1 },                // 1/s how fast the turn ramps in when you press
  turn_out: { value: 14, min: 2, max: 40, step: 1 },               // 1/s how fast it ramps out when you let go
  slip_max: { value: 0.55, min: 0, max: 1.2, step: 0.05 },         // rad the body swings past the travel direction (the drift look)
  slip_rate: { value: 6, min: 1, max: 20, step: 0.5 },             // 1/s how fast the body swings out and back
  assist_rate: { value: 0.5, min: 0, max: 2, step: 0.05 },         // rad/s grip that lines the car up with the road after release
  assist_window: { value: 0.5, min: 0, max: 1.5, step: 0.05 },     // rad: only an error smaller than this is helped
  car_half_width: { value: 0.95, min: 0.5, max: 1.5, step: 0.05 }, // m, for the edge bonus
  fall_margin: { value: 0.15, min: -0.5, max: 1, step: 0.05 },     // m the car's centre may pass the edge before it falls

  // ---- Road ----
  road_width: { value: 7.0, min: 4, max: 12, step: 0.1 },          // m at the start
  road_width_hard: { value: 6.0, min: 3, max: 12, step: 0.1 },     // m at full difficulty
  bridge_width: { value: 4.8, min: 2.5, max: 10, step: 0.1 },      // m, a narrow bridge at the start
  bridge_width_hard: { value: 3.7, min: 2.5, max: 10, step: 0.1 }, // m, at full difficulty
  width_taper: { value: 0.6, min: 0.1, max: 3, step: 0.1 },        // m of width change per metre into a bridge
  hill_height: { value: 2.5, min: 0, max: 10, step: 0.5 },         // m the road rises and falls
  hill_period: { value: 140, min: 40, max: 400, step: 10 },        // m per rise and fall
  view_ahead: { value: 280, min: 120, max: 600, step: 10 },        // m of road built ahead of the car
  max_heading: { value: 1.9, min: 1, max: 3, step: 0.05 },         // rad: the road never turns further than this from its first direction

  // ---- Difficulty ramp (the first stretch is a fixed, safe intro) ----
  difficulty_start: { value: 350, min: 0, max: 2000, step: 10 },   // m where random chunks begin to get harder
  difficulty_full: { value: 2300, min: 500, max: 6000, step: 50 }, // m where they reach full difficulty
  gap_time_easy: { value: 1.6, min: 0.3, max: 4, step: 0.05 },     // s of straight between chunks at the start
  gap_time_hard: { value: 0.55, min: 0.2, max: 3, step: 0.05 },    // s at full difficulty
  corner_min: { value: 45, min: 15, max: 120, step: 5 },           // degrees
  corner_max_easy: { value: 90, min: 30, max: 180, step: 5 },      // degrees
  corner_max_hard: { value: 160, min: 45, max: 180, step: 5 },     // degrees

  // ---- Combo and score ----
  combo_step: { value: 0.7, min: 0.2, max: 3, step: 0.05 },        // s of drifting per +1 multiplier
  combo_cap: { value: 20, min: 2, max: 50, step: 1 },              // highest multiplier
  chain_grace: { value: 0.9, min: 0.2, max: 3, step: 0.05 },       // s after release to press again and keep the chain
  drift_points: { value: 40, min: 1, max: 200, step: 1 },          // points per second of drifting, times the multiplier
  distance_points: { value: 1, min: 0, max: 10, step: 0.1 },       // points per metre driven
  edge_near: { value: 1.0, min: 0.2, max: 3, step: 0.1 },          // m from the edge that counts as hugging it
  edge_bonus: { value: 2.0, min: 1, max: 5, step: 0.1 },           // combo time runs this much faster while hugging the edge
  off_corner_rate: { value: 0.25, min: 0, max: 1, step: 0.05 },    // combo rate while drifting where the road does not bend that way

  // ---- Falling ----
  gravity: { value: 24, min: 5, max: 60, step: 1 },                // m/s^2
  fall_time: { value: 1.4, min: 0.5, max: 4, step: 0.1 },          // s of falling before the score card

  // ---- Camera ----
  cam_height: { value: 16, min: 5, max: 40, step: 0.5 },           // m above the car
  cam_back: { value: 13, min: 0, max: 30, step: 0.5 },              // m behind the car
  cam_ahead: { value: 6, min: 0, max: 30, step: 0.5 },             // m ahead of the car it looks at
  cam_fov: { value: 50, min: 30, max: 80, step: 1 },               // degrees, landscape
  cam_fov_portrait: { value: 62, min: 30, max: 90, step: 1 },      // degrees, a phone held upright
  cam_turn: { value: 2.2, min: 0.5, max: 8, step: 0.1 },           // 1/s how fast the view turns with the road
  cam_widen: { value: 0.35, min: 0, max: 1, step: 0.05 },          // how much the view pulls back at top speed
  reduced_motion_scale: { value: 0.3, min: 0, max: 1, step: 0.05 },// the widening kept under reduced motion

  // ---- Sound ----
  engine_volume: { value: 0.10, min: 0, max: 0.5, step: 0.01 },
  squeal_volume: { value: 0.05, min: 0, max: 0.5, step: 0.01 },
  wind_volume: { value: 0.07, min: 0, max: 0.5, step: 0.01 },
  chime_volume: { value: 0.12, min: 0, max: 0.5, step: 0.01 },
};
