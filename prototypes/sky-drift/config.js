// PROTOTYPE - NOT FOR PRODUCTION
// Question: Tek parmakla basılı tut-bırak drifti, sonsuz bir gökyüzü yolunda 3-5 dakika 'bir tur daha' dedirtiyor mu?
// Date: 2026-11-27
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html); the tweak panel, an add-on, writes them back here.
window.CONFIG = {
  seed: 1, // every gameplay random call reads rng(), seeded from this (or ?seed= in the address)
  volume: { value: 0.5, min: 0, max: 1, step: 0.05 },

  // ---- Speed (the car drives itself) ----
  car_speed_start: { value: 18, min: 6, max: 30, step: 0.5 },      // m/s at the start of a run
  car_speed_max: { value: 30, min: 10, max: 50, step: 0.5 },       // m/s cap
  speed_gain_per_m: { value: 0.004, min: 0, max: 0.03, step: 0.001 }, // m/s gained per metre driven

  // ---- Drift handling ----
  drift_turn: { value: 1.25, min: 0.5, max: 2.5, step: 0.05 },      // rad/s the path turns while held; corners are built to match it
  turn_in: { value: 18, min: 2, max: 40, step: 1 },                // 1/s how fast the turn ramps in when you press
  turn_out: { value: 14, min: 2, max: 40, step: 1 },               // 1/s how fast it ramps out when you let go
  slip_max: { value: 0.55, min: 0, max: 1.2, step: 0.05 },         // rad the body swings past the travel direction (the drift look)
  slip_rate: { value: 6, min: 1, max: 20, step: 0.5 },             // 1/s how fast the body swings out and back
  assist_rate: { value: 0.9, min: 0, max: 2, step: 0.05 },         // rad/s grip that lines the car up with the road after release
  assist_time: { value: 0.6, min: 0, max: 3, step: 0.05 },         // s after a release that the grip still helps inside a bend
  assist_window: { value: 0.8, min: 0, max: 1.5, step: 0.05 },     // rad: only an error smaller than this is helped
  car_half_width: { value: 0.95, min: 0.5, max: 1.5, step: 0.05 }, // m, for the edge bonus
  fall_margin: { value: 0.6, min: -0.5, max: 1, step: 0.05 },     // m the car's centre may pass the edge before it falls

  // ---- Road ----
  road_width: { value: 11, min: 4, max: 12, step: 0.1 },          // m at the start
  road_width_hard: { value: 10, min: 3, max: 12, step: 0.1 },     // m at full difficulty
  bridge_width: { value: 8, min: 2.5, max: 10, step: 0.1 },      // m, a narrow bridge at the start
  bridge_width_hard: { value: 7, min: 2.5, max: 10, step: 0.1 }, // m, at full difficulty
  width_taper: { value: 0.6, min: 0.1, max: 3, step: 0.1 },        // m of width change per metre into a bridge
  slope_chance: { value: 0.45, min: 0, max: 1, step: 0.05 },       // chance a chunk climbs or descends
  slope_min: { value: 0.03, min: 0, max: 0.2, step: 0.005 },       // gentlest slope (rise per metre: 3%)
  slope_max: { value: 0.07, min: 0, max: 0.2, step: 0.005 },       // steepest slope (7%)
  slope_ease: { value: 0.004, min: 0.0005, max: 0.05, step: 0.0005 }, // slope change per metre, so climbs start and end softly
  slope_range: { value: 18, min: 2, max: 80, step: 1 },            // m above or below the start height before the road turns back
  view_ahead: { value: 340, min: 120, max: 600, step: 10 },        // m of road built ahead of the car
  max_heading: { value: 1.9, min: 1, max: 3, step: 0.05 },         // rad: the road never turns further than this from its first direction

  // ---- Difficulty ramp (the first stretch is a fixed, safe intro) ----
  difficulty_start: { value: 420, min: 0, max: 2000, step: 10 },   // m where random chunks begin to get harder
  difficulty_full: { value: 2600, min: 500, max: 6000, step: 50 }, // m where they reach full difficulty
  corner_min: { value: 45, min: 15, max: 120, step: 5 },           // degrees
  corner_max_easy: { value: 90, min: 30, max: 180, step: 5 },      // degrees
  corner_max_hard: { value: 120, min: 45, max: 180, step: 5 },     // degrees
  link_time_easy: { value: 0.45, min: 0.05, max: 2, step: 0.05 },  // s of straight between bends at the start (about 8 m)
  link_time_hard: { value: 0.25, min: 0.02, max: 1, step: 0.02 },  // s at full difficulty (about 4 m)
  sweep_scale: { value: 0.6, min: 0.3, max: 1, step: 0.05 },       // a sweeper bends this much of a full drift: feather it

  // ---- Combo and score ----
  combo_step: { value: 1.0, min: 0.2, max: 3, step: 0.05 },        // s of drifting per +1 multiplier
  guided_bends: { value: 3, min: 0, max: 10, step: 1 },            // first bends whose side pad pulses as a guide
  combo_cap: { value: 15, min: 2, max: 50, step: 1 },              // highest multiplier
  chain_grace: { value: 1.5, min: 0.2, max: 3, step: 0.05 },       // s after release to press again and keep the chain
  drift_points: { value: 40, min: 1, max: 200, step: 1 },          // points per second of drifting, times the multiplier
  distance_points: { value: 1, min: 0, max: 10, step: 0.1 },       // points per metre driven
  edge_near: { value: 1.0, min: 0.2, max: 3, step: 0.1 },          // m from the edge that counts as hugging it
  edge_bonus: { value: 2.0, min: 1, max: 5, step: 0.1 },           // combo time runs this much faster while hugging the edge
  off_corner_rate: { value: 0.25, min: 0, max: 1, step: 0.05 },    // combo rate while drifting where the road does not bend that way
  perfect_angle: { value: 0.08, min: 0.01, max: 0.3, step: 0.01 }, // rad: a release this close to the exit's direction is perfect
  perfect_steps: { value: 1, min: 0, max: 5, step: 1 },            // multiplier steps a perfect adds at once
  perfect_points: { value: 25, min: 0, max: 200, step: 5 },        // points a perfect adds, times the multiplier

  // ---- Scenery: dawn, midday, sunset, night ----
  phase_length: { value: 900, min: 200, max: 5000, step: 50 },     // m per phase of the sky
  phase_blend: { value: 0.35, min: 0.05, max: 1, step: 0.05 },     // share of a phase spent blending into the next

  // ---- Light orbs, garage, daily missions ----
  orb_spacing: { value: 7, min: 3, max: 30, step: 1 },             // m of bend per orb (2 to 6 orbs a bend)
  orb_inside: { value: 0.5, min: 0, max: 0.9, step: 0.05 },        // how far toward the inside edge the apex orb sits (share of half the width)
  orb_radius: { value: 2.2, min: 0.5, max: 5, step: 0.1 },         // m from the car that picks an orb up
  orb_points: { value: 15, min: 0, max: 200, step: 5 },            // points an orb adds, times the multiplier
  car_price_step: { value: 130, min: 0, max: 2000, step: 10 },     // orbs: each car along the list costs this much more
  paint_price_step: { value: 25, min: 0, max: 500, step: 5 },      // orbs per paint step
  trail_price_step: { value: 70, min: 0, max: 1000, step: 5 },     // orbs per trail step
  mission_reward: { value: 30, min: 0, max: 500, step: 5 },        // orbs for a small mission; medium x2, large x3

  // ---- Falling ----
  lives: { value: 3, min: 1, max: 9, step: 1 },                    // falls a run can take; each one drops you back on the road
  respawn_time: { value: 0.9, min: 0.2, max: 3, step: 0.1 },       // s of falling before the car is back on the road
  respawn_ahead: { value: 10, min: 0, max: 60, step: 1 },          // m past the fall point where it comes back
  gravity: { value: 24, min: 5, max: 60, step: 1 },                // m/s^2
  fall_time: { value: 1.2, min: 0.5, max: 4, step: 0.1 },          // s of falling before the score card
  restart_delay: { value: 0.35, min: 0, max: 2, step: 0.05 },      // s the score card waits before a tap restarts

  // ---- Camera ----
  cam_height: { value: 18, min: 5, max: 40, step: 0.5 },           // m above the car
  cam_back: { value: 14, min: 0, max: 30, step: 0.5 },              // m behind the car
  cam_ahead: { value: 8, min: 0, max: 30, step: 0.5 },             // m ahead of the car it looks at
  cam_fov: { value: 50, min: 30, max: 80, step: 1 },               // degrees, landscape
  cam_fov_portrait: { value: 62, min: 30, max: 90, step: 1 },      // degrees, a phone held upright
  cam_turn: { value: 2.2, min: 0.5, max: 8, step: 0.1 },           // 1/s how fast the view turns with the road
  cam_widen: { value: 0.35, min: 0, max: 1, step: 0.05 },          // how much the view pulls back at top speed
  reduced_motion_scale: { value: 0.3, min: 0, max: 1, step: 0.05 },// the widening kept under reduced motion

  // ---- Sound ----
  engine_volume: { value: 0.06, min: 0, max: 0.5, step: 0.01 },
  squeal_volume: { value: 0.05, min: 0, max: 0.5, step: 0.01 },
  wind_volume: { value: 0.07, min: 0, max: 0.5, step: 0.01 },
  ambient_volume: { value: 0.05, min: 0, max: 0.3, step: 0.01 },   // the soft chord under everything
  chime_volume: { value: 0.12, min: 0, max: 0.5, step: 0.01 },
};
