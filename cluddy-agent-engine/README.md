# Cluddy Agent Engine — Ani-Lab long-term proposal

**Status:** Proposed research and development roadmap. Not an immediate implementation mandate.
**Owner objective:** Eventually allow an agent, including Codex, to make Cluddy do virtually any supported action, expression, gesture, interaction or performance correctly, predictably and reproducibly.
**Scope:** Independent Ani-Lab research. Production ReDown integration requires separate approval.

## 1. Vision

Cluddy should become a programmable virtual actor rather than a collection of unrelated pictures. An agent should be able to understand an instruction, select or construct an expression, manipulate the character, position him in a scene, animate him, inspect the result, correct mistakes and reproduce the performance later.

A canonical deformable character, a deterministic renderer, a documented animation language and human artistic oversight are the foundation. The LLM directs the actor rather than generating arbitrary pixels or rewriting rendering code for every frame.

The ambition is broad compositional expressiveness, not a claim that every conceivable action can already be supported. Unsupported actions must be identified honestly and either rejected with a reason or proposed as an extension for review.

### 1.1. Foundational owner objective: infrastructure for statistical predictability and delegated autonomy

The central investment is not the production of a large fixed animation collection. It is the construction of enough durable, machine-readable infrastructure that future agents can statistically predict, reconstruct, animate, evaluate and maintain Cluddy with high reliability, progressively transferring routine artistic and technical responsibility from the owner to machines. Do the difficult foundational work now so future agents need not rediscover the character from scratch.

Build a visual language with explicit geometry, vectorized contours and landmarks, numeric rig/control vectors, motion trajectories, semantic annotations, contextual examples, statistical distributions, approved references and learned embeddings where useful. Record the correspondence among intent, control parameters, camera, physical state, deformation and the resulting image or sequence. Make these records independently inspectable, searchable, interoperable and replayable. Distinguish semantic embeddings from physical control vectors and visual vector paths. Retrieval, interpolation, constrained regression, probabilistic models or later learning may predict candidate states, but predictions must be compiled into valid controls and verified by rendering. Prefer correct approximations on most supported unseen requests over brittle exact matching of a fixed catalog.

A learned prediction need not be perfect on the first attempt. A small incorrect warp, awkward angle or disproportionate expression can be identified, localized and repaired. Preserve the original candidate, corrected controls, rendered before/after evidence, reason for correction, uncertainty, applicable constraint and reviewer provenance. Feed validated corrections back into retrieval examples, evaluation fixtures, constraint calibration and, where justified, versioned training datasets. Retain failures as negative examples; never treat every synthetic output as ground truth. Learning from a correction requires an actual update to the relevant retrieval index, rules or trained model, not merely saving an image.

The desired asymptote is a fun, expressive, consistently recognizable Cluddy capable of new performances with little or no routine human intervention. Measure first-pass acceptance, acceptance after bounded automatic repair, human escalation rate, visual identity preservation, temporal continuity and semantic fidelity on held-out actions, cameras, combinations and scenarios. Calibrate targets against approved examples; the goal of being correct most of the time is an engineering objective to demonstrate, not a currently established result. Use confidence and out-of-distribution detection to choose between automatic execution, repair, fallback to a known good action or escalation. Do not promise unlimited extrapolation.

### 1.2. Character constitution: controlled cartoon deformation, not rigidity

Cluddy must be allowed to warp. Squash and stretch, anticipation, follow-through, asymmetrical expressions, perspective exaggeration and other cartoon techniques are part of the character's expressiveness. The purpose of constraints is not to prevent deformation but to preserve the illusion of a well-designed, intentional, coherent 3D animated character.

Establish three kinds of rules: hard identity/geometry invariants, soft artistic preferences, and context-dependent expressive envelopes. Preserve recognizable body topology and lobe relationships, silhouette, eye/mouth placement, attachment relationships and characteristic proportions. Limit excessive inward concavity, pinching, uncontrolled flattening, self-intersection, inverted geometry, unintended volume loss, detached parts, camera-induced disproportion and temporal flicker. Define measurable reference-relative bounds for curvature, area/volume ratios, landmark distances and deformation velocity where appropriate. Check both individual frames and trajectories, including alternate camera views, because a convincing still may hide an invalid 3D shape. A camera angle is not an excuse to break character identity.

Allow approved action-specific ranges: a startled Cluddy may stretch, a landing may squash, a shy Cluddy may compress and look down, and a comically exaggerated performance may temporarily exceed ordinary soft preferences. Enforce hard validity limits and require a plausible return or transition to the next state. Evaluate whether an exception reads as deliberate cartoon acting rather than broken geometry. Calibrate these envelopes using accepted and rejected examples instead of inventing universal numeric limits. New rules and exceptions must be versioned, testable and attributable; the canonical identity is not silently rewritten by generated examples.

### 1.3. Motion as a statistically learnable language

Represent movement as time-dependent vectors, curves, phases and semantic primitives, not only rendered frames. Establish canonical examples of idle, walking-like locomotion appropriate to Cluddy's anatomy, running-like locomotion, hopping, floating, turning, acceleration, braking, anticipation, propulsion, recovery, gaze shifts, gestures and emotional transitions. Each includes timing, intensity, contacts, local/world transforms, deformation, camera relationships and permitted combinations. Teach agents what the movement means and how to reproduce or adapt it, including how one action flows into another. Use approved sequences to learn plausible parameter distributions and transitions, sample novel performances, detect anomalies and expand the vocabulary. Preserve exact recipes and source versions for successful performances. The actor should acquire an increasingly useful language of his own behavior without requiring the owner to hand-author each new sequence.

## 2. Preservation and independence

- Preserve all existing Cluddy originals, outlines, labels, metadata, stable IDs, hashes, presentation designs and notification decisions. Never overwrite an original with a reconstruction.
- Keep the existing presentation workshop and notification laboratory operational and independent.
- Keep this engine in its own top-level directory, with its own documentation, schemas, fixtures, tests and version history.
- Do not change ReDown authentication, permissions, routing, menus, provider behavior, save outcomes or notification semantics. No production extension changes are authorized here.
- Preserve the distinction between original art, reconstructed art, generated render, approved render and hypothetical proposal.
- Use only authorized assets; record their origins and licenses where applicable. Never misrepresent a synthetic render as an original hand-drawn image or real photograph.

## 3. Canonical Cluddy: digital anatomy

Develop one canonical deformable 3D model, using the existing Cluddy illustrations as the artistic references. Begin with an owner-approved neutral front, side and three-quarter view. The 3D representation is a design decision, not a uniquely recoverable fact about a 2D image.

Use stable identifiers for every meaningful part: body lobes and silhouette, eyes, pupils, highlights, eyelids, brows where appropriate, mouth, cheeks, hands, individual fingers, hat panels, rotor, accessories and shadow. Keep body and face geometry separable. Define parent-child relationships, attachment points, local coordinate systems, units, rest poses, pivots, deformation ranges, layering, occlusion and permitted contacts.

Use a hybrid approach where it better preserves the art:
- Deformable 3D cloud body, hands and props.
- Vector or surface-mounted facial features where useful.
- Explicit editable lines, arcs, Bézier control points, fill regions, line thickness and materials for stylized features.
- Toon shading and black contours consistent with the approved reference.
- Shape keys/morph targets for squash, stretch, asymmetry and expressive deformation.
- Art-directed camera-facing features when needed; document these as deliberate stylization rather than physical geometry.

Use Blender or equivalent for initial authoring; GLB/glTF for portable meshes and supported rig data; SVG for editable contours and facial components where appropriate. Three.js or equivalent is a candidate for browser rendering, not a locked dependency. Archive source files as well as exported runtime assets. Keep stable topology where morphing requires it. Document every control and its allowed ranges, defaults and coordinate conventions.

Character identity is an invariant: approved proportions, recognizable silhouette, facial grammar, signature accessories and outline/fill rules should survive new poses. Owner-approved intentional exceptions may be stored as variants.

## 4. Inverse rendering: reconstruct existing Cluddys

Build a reference-matching laboratory. Given an existing PNG, fit the canonical model's pose, deformation, facial parameters, material, camera and lighting to a 2D target. Do not assume a single image uniquely identifies 3D shape, depth, hidden anatomy or lighting.

Workflow:
1. Import the original by stable ID and hash; preserve alpha and dimensions.
2. Detect or manually label silhouette, contours, colored regions, landmarks and component masks: eyes, mouth, fingers, hands, hat, rotor and body.
3. Establish candidate camera, pose and expression; render against a transparent background at target resolution.
4. Align the render and target in a documented coordinate system.
5. Measure silhouette overlap, contour distance, landmark error, color/material error and region-specific differences. Include contact, clipping, topology and identity checks. Weight metrics by importance; report individual scores, not merely an aggregate.
6. Optimize parameters iteratively, with bounded search and restart budgets. Try multiple plausible fits when the inverse problem is ambiguous. Allow manual control and repair.
7. Show side-by-side, overlay, difference map and alternate views. Human reviewer approves, corrects or rejects.
8. Persist the exact model, renderer, configuration, seed, camera, lighting, reference IDs, metric results, review and rendered output.

A good pixel match from one camera must not be mistaken for a good 3D pose. Check other angles and movement continuity; label intentionally view-dependent poses. If a drawing cannot be matched with the existing rig, record the discrepancy and propose an explicit new control, not an unexplained deformation.

Pilot with 10 diverse originals before scaling. Preserve unmatched and rejected examples as research evidence. Do not automatically promote a reconstruction simply because it scores well.

## 5. Automated pose discovery and rendering

Build a bounded, resumable batch system that can explore meaningful combinations of expressions, camera angles, gestures, pose parameters and transitions. Use structured sampling rather than blindly enumerating every permutation. Include neutral controls, deliberate boundary tests, underrepresented gestures, novel combinations and near-duplicate detection.

For each candidate, record:
- Immutable asset/model/renderer versions, run ID, seed and complete resolved parameters.
- Transparent RGBA render, optional background composition, depth/normal/component masks when available.
- Geometry validity, silhouette, clipping, self-intersection, attachment, contact, visibility and duplicate checks.
- Render timing, errors, uncertainty and status.
- Optional captions, embeddings, intended context and provenance for all labels.

Provide a review queue prioritized by novelty, uncertainty, disagreement and defects. Support approve, reject, revise, retest, compare and annotate. Distinguish machine-proposed labels from human-approved annotations. Generated images are synthetic but traceable; reject malformed or misleading outputs and retain their negative examples separately. Never fabricate a review, successful match, or completed run.

Provide batch caps, cancellation, checkpoints, reproducible seeds, resource budgets, deduplication, retry limits and manifest-based recovery. Do not claim unattended background work unless a real worker exists and is observable.

## 6. A compositional animation language

Build a deterministic runtime that accepts declarative, versioned scene and animation data. Expose both a documented JavaScript API and machine-readable command schemas; provide a CLI/headless path for agents. Do not require arbitrary code execution to perform ordinary actions.

Capabilities should include: look, blink, smile/frown, squint, blush, breathe, hover, bounce, tilt, squash/stretch, turn, wave, point, grasp, release, clap, push, pull, recoil, shrug, hide, peek, approach, retreat, spin rotor, interact with props and transition between expressions. Add locomotion appropriate to Cluddy's anatomy (float, hop or other approved movement) instead of assuming human legs.

Support independent channels for body, face, hands, gaze, hat, rotor, locomotion, props and camera. Provide keyframes, curves, timing, easing, loops, blends, sequencing, parallel actions, additive motion, priorities, interruption, cancellation, safe reset and return-to-neutral. Validate conflicts and range constraints; do not let simultaneous commands fight for the same degree of freedom. Support inverse kinematics/contact targets where useful and explicit fallback behavior where a target is unreachable.

The agent should be able to inspect supported commands and ranges, query current state, predict or dry-run an action, execute it, pause/seek, inspect results, compare and revise. Give every command defined completion criteria and typed errors. Prefer higher-level semantic commands compiled into exact lower-level values. Provide an escape hatch for owner-approved new primitives without destabilizing existing contracts.

A proposed scene instruction (illustrative schema, not implemented):

```json
{
  "schemaVersion": "1",
  "actor": {"id": "cluddy", "modelVersion": "canonical-v1"},
  "stage": "little-house",
  "camera": {"mode": "orthographic", "preset": "front-three-quarter"},
  "intent": {
    "scenario": "Cluddy sees someone he missed",
    "emotion": ["affection", "shyness"],
    "intensity": 0.65
  },
  "timeline": [
    {"atMs": 0, "action": "emerge", "from": "behind-house"},
    {"atMs": 900, "action": "look", "target": "viewer"},
    {"atMs": 1300, "action": "expression", "preset": "shy"},
    {"atMs": 1700, "action": "approach", "target": "viewer-mark"},
    {"atMs": 2300, "action": "look", "target": "ground"}
  ],
  "constraints": {"preserveIdentity": true, "noClipping": true},
  "output": {"background": "transparent", "durationMs": 4000}
}
```

Resolve names against actual registered capabilities and stage markers. Unsupported names are errors, not silently simulated successes. Store the resolved numeric state separately from natural-language intent.

## 7. Stage Lab: efficient 2.5D environments

Default to a digital theater rather than a complete 3D world. The actor, ground plane, camera and lights exist in three-dimensional space. Backgrounds can be ordinary 2D artwork. The ground may be visible, textured or an invisible shadow receiver. Use 3D position, scale, depth and collision proxies so placement is correct.

A stage can contain a distant backdrop, several transparent midground and foreground layers, textured planes, depth masks, cutouts, physical proxies, lights, camera settings, spawn/target markers, walkable surfaces, occluders and props. Store per-layer transform, depth, alpha, parallax, order, clipping and ownership. Match horizon, vanishing points, ground scale, lighting direction and camera framing to the scenery. Restrict camera rotation where flat art would be exposed.

A house, tree or fence may be a 2D cutout with an occlusion mask and simple 3D proxy; use actual 3D geometry when Cluddy needs to grasp, climb, walk around or physically interact with it from different angles. A ground plane alone does not solve occlusion, collisions, contact or perspective; these must be authored or explicitly inferred and verified.

Keep typography, speech bubbles, notification copy and interface layouts in HTML/CSS or equivalent editable 2D composition layers. Text must remain selectable/editable and independent of artwork. Provide transparent actor-only export as well as complete compositions.

Stage editor: background upload and provenance; editable scene layers; ground grid; camera preview; lights; shadow catcher; coordinate readout; markers; drag/resize/rotate; depth and occlusion preview; collision proxies; safe camera limits; stage JSON import/export. Allow reusable stages and multiple actors when the engine supports them. Full 3D environments remain an optional later expansion.

## 8. Semantic Lab: geometry becomes language

Associate each character state or performance with multiple scenarios and interpretations rather than assigning one universal meaning to an image.

Record permanent visual identity separately from contextual meaning. A smile may convey pride, affection, reassurance, sarcasm or relief depending on the preceding event, audience, text and timing. Capture intended emotion, observer perception, scenario, relationship/context, intensity, body language, rationale, appropriateness, counterexamples, ambiguity and owner correction.

Maintain linked records for:
- Original asset, vector/3D reconstruction and exact resolved geometry/pose.
- Animation sequence, timing, easing, camera, stage and rendered examples.
- Natural-language descriptions of what is visible, what is intended and what was perceived.
- Multiple scenario annotations per pose; multiple poses per scenario.
- Human preferences, rejections, comparisons and confidence.
- Image, text and contextual embeddings with model/version and normalization metadata; keep numeric control vectors distinct from learned embeddings.

Embeddings support search and retrieval; storing them does not itself train a model. Begin with retrieval, approved presets and deterministic constraint validation. Evaluate whether the agent can combine known primitives in new ways. Only consider fine-tuning a model or learned pose regressor after enough reviewed evidence and a baseline comparison; retain explicit held-out tests by source image, pose family, stage and scenario so near-duplicates cannot leak into evaluation.

Suggested pilot: 10 diverse reference reconstructions, 20–30 core movements, 30–50 approved expressions, then 100–500 reviewed scenario associations and 50–100 short animations. These are research targets, not sufficient-data guarantees. Automated renders may scale into the thousands, but quality and semantic diversity matter more than quantity.

## 9. Agent-native control and correctness

An agent should have a discoverable capability catalog, schema registry, state introspection, asset lookup, scene compiler, execution engine, renderer, validator and evidence reporter. Provide a stable local API first; optional remote APIs or MCP-style tooling may follow after authorization/security review.

Proposed operations: list capabilities; inspect actor/rig; search approved poses and scenarios; load stage; create/validate scene; plan performance; apply pose; run animation; render frame/sequence; inspect landmarks, collisions and metrics; compare with reference; propose correction; export/replay; submit for human review. Separate read-only operations, draft writes and approval/publication. Validate untrusted JSON and assets, disallow arbitrary injected scripts, enforce resource limits and safe file paths. No secrets in public exports.

The agent's closed loop is: understand intent -> retrieve examples -> compile legal controls -> validate -> simulate/render -> inspect -> compare against intent/reference -> revise within budget -> present evidence -> request approval where required. It may add new proposed primitives only through documented changes and tests; never claim an action succeeded without evidence.

Correctness has multiple dimensions: artistic identity, geometry validity, pose/action fidelity, timing, semantic appropriateness, stage placement, contact/occlusion, repeatability and performance. Report them independently. For novel or ambiguous instructions, expose uncertainty and provide alternatives rather than silently choosing a misleading interpretation. For high-confidence routine actions, avoid needless human intervention. Owner remains the final arbiter of artistic taste.

## 10. Laboratory modules and unified records

Create independent modules for reference gallery (linked to existing assets), geometry/vector inspector, 3D model/rig inspector, inverse-rendering comparison, animation timeline, automated batch review, semantic annotation, stage editor, agent console, and export/evidence viewer. These can later be linked from Ani-Lab without replacing its current presentation or notification workshop.

Use stable IDs, typed versioned JSON schemas, immutable sources and content hashes. Keep draft, approved, rejected, superseded and generated status explicit. Preserve revisions, reasons, timestamps, review provenance and parent relationships. Import must validate, preserve unknown fields where practical, migrate old schemas explicitly and never silently overwrite approved work. Browser local storage is convenience, not the only durable record.

Proposed directory layout (future files, not yet implemented):

```text
cluddy-agent-engine/
  README.md
  AGENTS.md
  docs/
  schemas/
  assets/
    references/
    canonical/
    stages/
    materials/
  geometry/
  rig/
  renderer/
  animation/
  inverse-rendering/
  batch/
  semantics/
  agent-api/
  lab/
  datasets/
    manifests/
    reviews/
    evaluation/
  tests/
  evidence/
  exports/
```

Reference existing originals by stable ID and source path; avoid duplicating the entire collection unnecessarily. Large binary renders should use manifest-backed storage when required, with checksums and access rules. Keep the source of truth portable and independent of a particular provider.

## 11. Phased roadmap and gates

| Phase | Deliverable | Exit condition |
| --- | --- | --- |
| A — Foundations | Asset inventory, identity rules, canonical model, coordinate conventions, schemas | Owner approves neutral model and reference views; baseline assets unchanged |
| B — Controllable actor | Rig, morphs, facial vectors, renderer, inspection API | Core controls reproducible, valid and individually testable |
| C — Reference matching | Overlay/diff tools, bounded fitting, 10 varied targets | Per-target evidence; owner reviews fits; failures explained |
| D — Animation | Timeline, composable movement vocabulary, contact and transition controls | Approved reference motions replay; conflicts and unsupported actions fail visibly |
| E — Stage | 2.5D ground, scenery, shadows, cameras, occlusion and props | Demonstrate approach, hide/reveal, foreground occlusion, contact and transparent export |
| F — Automated discovery | Batch generator, validators, review queue, versioned data | Reproducible runs; malformed samples flagged; approvals explicitly recorded |
| G — Semantics | Scenario annotations, embeddings/retrieval, held-out evaluation | Test novel combinations against an explicit baseline; report limits |
| H — Agent director | Typed plan/execute/inspect/repair workflow and tool catalog | Agent performs unseen supported instructions with measured correctness |
| I — Product integration | Optional ReDown notification and interface adapter | Separate owner approval, regression tests, accessibility and performance acceptance |

Do not jump to bulk dataset generation, model training or production integration before the canonical actor and validation controls are stable. Each phase should be independently scoped, reviewable, reversible and documented. Preserve accumulated findings and failed experiments; repair rather than reinvent.

## 12. Testing, evidence and acceptance

Establish fixed reference views, baseline image comparisons, deterministic replay with pinned asset/renderer versions, per-part transform tests, limit and invalid-input tests, attachment and contact tests, collision/occlusion fixtures, transition continuity, camera constraints, stage alignment, asset import/export round trips, reduced-motion behavior, accessibility of lab controls and performance measurements. Allow documented platform-specific render tolerances instead of promising identical GPU pixels everywhere.

Use quantitative metrics such as silhouette IoU, landmark error normalized by character size, contour distance, clipping/contact violations, replay drift, task completion and human-rated visual/semantic fidelity. Calibrate thresholds using owner-approved examples; do not invent passing thresholds or present an unvalidated score as artistic correctness. Include held-out instructions requiring genuinely new combinations and negative cases that must be rejected. Report sample count, failures, uncertainty, metric definitions, environment and versions.

A final acceptance demonstration should show the agent receiving a previously unseen natural-language instruction, producing a valid timeline with the canonical model, performing it on a suitable stage, explaining its selection and constraints, detecting and repairing a deliberately introduced mistake, and exporting a reproducible state plus preview. Repeat across isolated actor, notification composition and layered stage, without modifying original assets. Failure remains a valid research outcome if honestly documented.

## 13. Long-term outcome

A language-directed, geometrically grounded, human-supervised cartoon engine. Cluddy is the first virtual actor; backgrounds, props, text, layouts and cameras are interchangeable. New performances are generated by combining known geometry and movements, not by hoping an image model invents the same character correctly. Every approved performance becomes a reusable, reproducible piece of visual knowledge.

The valuable asset is the relationship between geometry, motion, context and meaning — a growing visual language that agents can read, write, test and extend.

### 13.1. Long-term autonomous actor, website host and self-maintenance

Over years of curated examples and successful experiments, Cluddy may evolve into a persistent virtual actor capable of hosting the ReDown website, greeting visitors, explaining features, guiding users, presenting notifications, demonstrating workflows and acting as a conversational assistant. The same character engine should drive static artwork, short animations, interactive real-time performance and longer scenes. The assistant's speech, intent and task state should be independent of the rendering engine, mapped through the same validated performance language. Provide accessible text alternatives, reduced-motion behavior, interruptible interactions, resource budgets and a deterministic fallback pose. An assistant's access to user data, product actions or website administration requires separately authorized interfaces and permissions; being a visual host does not grant administrative access or permission to deploy changes.

The end goal is not dependency on one image generator, model vendor or original author. Preserve canonical source geometry, editable vectors, rig, shaders, controls, reference corpus, motion and semantic grammar, validation rules, schemas, tested build instructions, dependency/version manifests and hashes so future agents can recreate the actor and its runtime from durable records. Provide reproducible rebuilds, backup/restore tests, migration tests, rollback and documented recovery from corrupted or missing derived assets. A new runtime or model must pass the same identity, motion and regression tests before promotion. Keep old approved versions usable.

An autonomous maintenance loop may generate bounded experiments, detect visual regressions, propose repairs, verify them against the reference corpus, add validated knowledge and resume within authorized resource and operational limits. Separate routine automatic correction and derived asset regeneration from changes to canonical identity, approval criteria, permissions, public deployment and irreversible data; those require explicit governance and review. Keep audit logs and checkpoints, preserve owner-approved sources, prevent feedback contamination and catastrophic forgetting, and support a kill switch and recovery to a known good version. Measure whether human intervention is decreasing without sacrificing identity or quality. Continuous operation requires actual scheduled workers or services, not a claim that an agent is working in the background.

This is the owner's strategic objective: build the infrastructure, constraints, visual/statistical language and accumulated evidence now so Cluddy can increasingly reproduce, perform, correct and maintain himself in the future, while remaining proportionate, recognizable, expressive and fun. It is a proposed long-term capability, not a promise of autonomous learning or self-maintenance today.

### 13.2. Public participation: a lifelong human-feedback laboratory

In time, an authorized automated system should generate short episodes, animation sequences, alternative performances and interactive scenarios, and invite ordinary people to voluntarily rate them or offer corrections. Cluddy may host the website and participate in his own continuing development. Visitors need not understand geometry, animation or AI to contribute useful evidence.

Provide simple optional feedback: thumbs up/down, a small rating scale, side-by-side A/B preferences, a timestamp or frame marker identifying a problem, and free-text suggestions. Ask targeted questions when appropriate: Did the reaction feel natural for this situation? Was the intended emotion clear? Was the movement coherent? Did Cluddy remain recognizably himself? Was the scene amusing, beautiful, convincing, helpful or awkward? Separate feedback on story, personality, expression, movement, timing, camera, visual proportions and assistant usefulness. Allow mixed, uncertain and no-opinion responses.

The loop is: propose a scenario and intended behavior -> generate alternative performances under canonical constraints -> validate geometry and motion -> publish authorized experimental episodes -> collect voluntary feedback -> screen and aggregate evidence -> localize and correct defects -> compare revisions against earlier versions and held-out examples -> promote demonstrated improvements -> repeat. Prioritize informative experiments, underrepresented scenarios and disagreements using active learning rather than endlessly generating near-duplicates. Use validated corrections to update retrieval, motion primitives, predictive models or constraints through versioned, tested changes.

Treat ratings as observations, not unquestionable instructions. Preserve episode and frame IDs, context, intended meaning, resolved parameter and motion vectors, model/rule/renderer versions, presented alternatives, feedback dimension, uncertainty and correction provenance. Distinguish human observations from automated labels. Account for spam, manipulation, duplicate responses, conflicting tastes, selection bias and insufficient coverage. Popularity must not override canonical identity or artistic coherence. Collect feedback with clear consent and privacy notices, minimal data collection, retention/deletion controls and appropriate access restrictions; do not use personal data for training without appropriate authorization. Maintain independently reviewed reference data, held-out tests, regression gates and rollback. Separate permission to generate experiments from permission to publish publicly.

### 13.3. Million-scenario research horizon and compounding knowledge

The owner's illustrative long-term ambition is one million generated scenarios or episodes. If half yield useful, validated feedback, approximately 500,000 scenarios could contribute actionable knowledge. This is a hypothetical scale, not a quota, forecast, guaranteed response rate, participant count or existing dataset. Track unique scenarios, variants, observations, usable feedback, diversity and coverage separately. One scenario may yield evidence about several dimensions at once.

The aspiration is compounding improvement: a validated insight about a gesture, deformation, reaction, camera or social context may improve many subsequent combinations. Shared representations can transfer knowledge across scenarios rather than requiring a separate handcrafted answer for every situation. The resulting combinatorial expressive space may be extremely large. Exponential improvement is a motivating possibility, not a mathematical guarantee; learning can plateau, regress or encounter diminishing returns. Measure generalization on genuinely novel scenarios, first-pass quality, correction success, perceived naturalness, artistic appeal, diversity and human intervention rates across successive versions. Require actual learning or retrieval updates and comparative evidence, not just accumulating data.

Seek behavior that is as humanly intelligible, natural and contextually appropriate as possible for a stylized cloud character: coherent gaze, anticipation, emotional transitions, social timing, physical responses, gestures, humor, warmth and personality. Preserve Cluddy's distinctive nonhuman anatomy and cartoon identity; do not equate natural behavior with photorealistic human appearance, consciousness or human understanding. Allow variation and artistic surprise rather than collapsing all behavior into a single statistically average performance.

### 13.4. Ultimate artistic objective: machines as autonomous artists

The owner's long-term vision is to one day let the machines have at it, and have beauty and perfection come out. This is the north star of the project: build the language, mathematical representations, artistic principles, constraints, feedback infrastructure and evaluators now so future systems can independently imagine, compose, perform, critique, refine and maintain beautiful work. The objective is not merely technical validity or compliance with an instruction, but expressive, delightful, coherent and aesthetically accomplished animation, with room for creative exploration beyond previously approved examples.

Develop a bounded autonomous creative laboratory that proposes its own scenarios and artistic experiments, generates alternatives, critiques its own results, tests assumptions, corrects failures, preserves promising discoveries and accumulates reusable knowledge. Combine measurable geometry and temporal consistency with multiple human-informed aesthetic judgments. Do not reduce beauty to one numerical score or assume perfection can be objectively guaranteed. Retain artistic diversity and allow people to disagree. Increase autonomy in stages as evidence supports it, with explicit computational budgets, auditability, safe stopping, separate publication permissions and human control of canonical identity and governance. The desired end state is little routine human labor, not an unaccountable system.

Cluddy is the first experimental actor and proof of concept, not the limit of the architecture. Separate character-specific identity, geometry, morphology, personality and approved examples from reusable stage, motion-language, semantic, statistical-learning, feedback, evaluation, rendering and maintenance infrastructure. Document transferable interfaces and what must be recalibrated for a new actor; do not impose cloud-specific anatomy on other characters. Future projects should inherit the proven tools, procedures, evidence and lessons from Cluddy rather than begin from zero. Preserve failures and discoveries as an independent research legacy, and test transfer to other characters only under a separately scoped and authorized campaign.

**Implementation decision:** Start with a constrained hybrid 3D/vector character and 2.5D stage, validate it experimentally, and expand only when the simpler representation cannot meet the approved artistic requirements. This document proposes the system; it does not assert that any of the engine, rig, datasets or agent capabilities already exist.
