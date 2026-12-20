# Project S.P.H.E.R.E. Whitepaper (SPHERE-WP-001, Version 2.0)

**Open Resonance Metrology, Experimental Controls, and Accountable Research Infrastructure** — Controlled Version 2.0 specification published November 24, 2026 by **SPHERE Research, LLC** (Rochester, NY). Pre-results and pre-funding: no experimental measurements have been taken, and no funding campaign is currently open.

> **Geometry freeze notice (2026-12-19) — supersedes the geometry framing in §3, §4, and Appendix A below.** Geometry freeze (2026-12-19): the confirmatory artifact is a thin hollow copper sphere, 4 in (101.6 mm) outer diameter with a 1.5875 mm (1/16 in) wall, in twin identical planned controlled measurement platforms (seismic/vibration damping, fully enclosed double Faraday-layered shielding, extremely high vacuum chamber for thermal stability, precise servo/motor electronic positioning; synchronized calibrated exact-time measurement); expected breathing mode ~21 kHz (estimate; modal survey pending). Positions A/B remain 0.40 m apart in the current protocol, retained pending LOC-1A justification of the twin-platform coordinates and separation rather than silently changed (the earlier table-scale flag is superseded by the 2026-12-19 apparatus correction). The freeze post-dates the sealed OSF registration (osf.io/pd3st) and is a LOC-1A amendment pending formal update; the registration does not state the 4 in geometry. Pre-results: no lab, instrument, or results; $0 raised. The v2.0 text below is retained as the controlled historical version pending a v2.1 correction; where it describes a 9.2 mm compact baseline, a >230 kHz band, or a 3–4 in motivating range as current options, those passages are superseded by this notice. Source attribution wording in §3 has been removed in this web rendering; no technical content was changed by that removal.

> **Apparatus correction (2026-12-19, same day) — not a table.** The planned confirmatory apparatus is **two identical controlled measurement platforms** (identical spheres, hardware, and enclosures), each with seismic/vibration damping, fully enclosed double Faraday-layered shielding, an extremely high vacuum chamber for thermal stability (pressure target TBD), and precise servo/motor electronic positioning to programmed/calculated coordinates (servo repeatability TBD). Earth's rotation, orbit, and solar motion change exact position moment to moment, so both platforms take synchronized, calibrated, exact-time full measurements in a logical sequence; the twin differential cancels common-mode drift to first order, while residual inter-platform gradients must be mapped and bounded and sphere/platform swaps, ABBA ordering, and sham moves are required controls. Tradeoffs: vacuum removes gas loading but complicates LDV optical access, excitation, thermal equilibration, outgassing, and feedthroughs; double Faraday layers suppress EMI but every penetration is a potential leak and heat/charge can be trapped; servos add heat, vibration, magnetic fields, and repeatability error. **Planned, not built** — pre-results, no lab/instrument/results, $0 raised. A budget to be re-costed after design freeze and staged funding revised accordingly ($10k readiness / $50k staged are the prior planning frame, not a constraint on the design); no prices quoted. A/B 0.40 m retained pending LOC-1A justification of platform coordinates/separation.

## 1. Document Control & Authority Hierarchy

| Control Field | Canonical Value |
|---|---|
| **Document ID & Version** | `SPHERE-WP-001` · **Version 2.0** (Controlled Versioned Specification) |
| **Release Date** | November 24, 2026 (`2026-11-24`) |
| **Legal Operator** | **SPHERE Research, LLC** (Delaware LLC formed October 23, 2026; Rochester, NY) |
| **Author / Principal** | Michael P. Goodman, Founder & Sole Managing Member ([ORCID 0009-0008-3796-5857](https://orcid.org/0009-0008-3796-5857)) |
| **Canonical HTML URL** | `https://spheredesci.org/whitepaper/` |
| **Downloadable Markdown** | [`/assets/whitepaper/SPHERE-WP-001-v2.0.md`](/assets/whitepaper/SPHERE-WP-001-v2.0.md) |
| **Governing Phase 1 Record** | Immutable OSF Protocol LOC-1 Registration ([`https://osf.io/5b6mj/overview`](https://osf.io/5b6mj/overview), registered 2026-10-23) |
| **Prior Archived Edition** | Version 1.0 (2026-10-22), permanently preserved at Zenodo DOI [`10.5281/zenodo.23583932`](https://doi.org/10.5281/zenodo.23583932); Version 2.0 Zenodo deposit pending manual new-version release |
| **Supersedes** | Version 1.0 (2026-10-22) and unpublished internal working compilation Version 1.6 (2026-10-30) |
| **Scientific Status** | Pre-results; proposal, readiness, and pre-confirmatory qualification stage (`$0` raised) |
| **Open Licensing** | Documentation & reports: `CC BY 4.0`; Website code: `MIT`; Research software default: `Apache-2.0`; Datasets: `CC BY 4.0 / CC0 1.0`; Open hardware: `CERN-OHL-P-2.0` |
| **Source Repository** | [`https://github.com/cssofny2/spheredesci.org`](https://github.com/cssofny2/spheredesci.org) |

### How to read this document

1. **Hypotheses are not findings.** Project S.P.H.E.R.E. has collected no physical measurement data and claims no confirmed effect.
2. **This whitepaper does not silently amend registered Protocol LOC-1.** The October 23, 2026 OSF registration ([`osf.io/5b6mj/overview`](https://osf.io/5b6mj/overview)) remains the governing Phase 1 baseline unless and until pre-confirmatory refinements isolated in [Appendix A: Draft Amendment LOC-1A](#appendix-a-draft-amendment-loc-1a) are independently reviewed and formally filed on OSF before confirmatory data collection.
3. **Tracks are inferentially isolated.** Phase 1 LOC-1, Phase 2 Extensions, and Independent Track ANT-B-01 are distinct experimental programs; evidence from one never validates another.

### Seven-tier Document & Evidence Precedence

| Tier | Authority Class | Controlling Role |
|---|---|---|
| **Tier 1** | Immutable OSF Preregistration (`LOC-1`) & Filed Pre-Confirmatory Amendments | Controls confirmatory estimands, exclusions, blinding, and statistical decision rules |
| **Tier 2** | Archived Raw Data, Environmental Telemetry & Reproducible Analysis Code | Controls empirical claims once confirmatory runs exist (none exist yet) |
| **Tier 3** | Controlled Technical Specification (`SPHERE-WP-001 v2.0`, this document) | Consolidates metrology architecture, GUM uncertainty, controls, and governance |
| **Tier 4** | Draft Pre-Confirmatory Amendments (`LOC-1A`, Appendix A) | Proposal-only refinements; take effect only after independent sign-off and OSF filing |
| **Tier 5** | Proposal-Stage Research Notes & Phase 2 / `ANT-B-01` Drafts | Background engineering analyses; do not amend registered `LOC-1` |
| **Tier 6** | Educational Explainers (`/learn/`) & Level 0 Simulator (`SPHEREVL`) | Educational outreach only; never scientific measurements or validation |
| **Tier 7** | Superseded Historical Drafts (`v1.0` Zenodo archive, internal `v1.6`, `$400k` staffing table) | Preserved for historical audit transparency only |

![Seven-tier Project S.P.H.E.R.E. document and evidence precedence hierarchy](https://spheredesci.org/assets/diagrams/document-authority-hierarchy.svg)

*Figure 1. Project S.P.H.E.R.E. document authority hierarchy distinguishing immutable OSF preregistration, technical specifications, draft amendments, and Level 0 educational simulation.*

## 2. Verbatim Scientific Positioning & Evidence Gates

- **Program-Level Positioning:** *Project S.P.H.E.R.E. is a staged experimental research program designed to subject unconventional or source-inspired hypotheses to conventional scientific measurement, metrology, uncertainty analysis, adversarial controls, preregistration, reproducible analysis, fresh confirmation, and independent replication. The program does not assume that its motivating hypotheses are correct.*
- **Phase 1 LOC-1 Positioning:** *LOC-1 is a theory-neutral differential mechanical-resonance experiment testing for a reproducible position-associated residual under controlled conditions. A detected residual would constitute an observation requiring further investigation rather than evidence of a specific mechanism.*
- **Independent Track ANT-B-01 Positioning:** *ANT-B-01 is a passive electromagnetic resonator experiment designed to characterize the behavior of concentric conductive shells and structured internal geometry against conventional electromagnetic models, matched controls, calibrated network measurements, thermal measurements, and complete energy accounting.*

### Twelve-Stage Program-Level Evidence Gate

No scientific claim advances without clearing sequential, documented gates: **(1)** Hypothesis operationalization → **(2)** Analytical & FEM modal modeling → **(3)** Experimental modal survey → **(4)** Thermal, timing & Allan deviation qualification → **(5)** Independent 3-reviewer sign-off (≥2 metrology/physics reviewers + 1 distinct statistician) → **(6)** Pre-confirmatory OSF lock (`LOC-1` / filed `LOC-1A`) → **(7)** Blinded pilot stress-test (never pooled into confirmation) → **(8)** Fresh blinded confirmatory execution → **(9)** Frozen deterministic pipeline execution → **(10)** Adversarial artifact-challenge matrix → **(11)** Open archival release (raw data + code + deviations within 60 days) → **(12)** Independent external laboratory replication.

![Stage gates separating qualification, blinded pilot, fresh confirmation, and independent replication](https://spheredesci.org/assets/diagrams/stage-gates-qualification-replication.svg)

*Figure 2. Strict stage separation across qualification, blinded pilot, fresh confirmation, and independent external replication.*

## 3. Motivating Experimental Base & Scope Quarantine

The experimental question is source-inspired: placing a **very thin hollow copper sphere** (frozen 2026-12-19 at **4 inches (101.6 mm) outer diameter, 1.5875 mm wall**; the range in the v2.0 text below is superseded) in **twin identical controlled measurement platforms (planned, not built; not a table)** — each with seismic/vibration damping, fully enclosed double Faraday-layered shielding, an extremely high vacuum chamber for thermal stability, and precise servo/motor electronic positioning to programmed/calculated coordinates — exciting mechanical vibrations, measuring both spheres synchronously at exact calibrated times in a logical sequence (with sphere/platform swaps, ABBA ordering, and sham moves), and testing whether a differential frequency shift appears.

1. **Inspiration only, not established physics.** The source-inspired origin implies zero endorsement by any associated person or organization.
2. **Strict quarantine of speculative extrapolations.** Follow-on claims in the motivating passage — such as acoustic/electromagnetic bombardment causing rolling or instantaneous relocation, mapping a universal vibrational matrix/C-chart, or electromagnetic-gravitational craft bubbles — are **explicitly out of scope** for Phase 1 LOC-1 and treated as untested speculative conjecture.
3. **Standard physics baseline.** Under established continuum mechanics and local Lorentz invariance, moving a passive hollow copper sphere between two laboratory positions produces zero intrinsic shift (`\Delta f = 0`) once temperature, thermal gradients, mounting compliance, gas loading, gravitational gradient, seismic vibration, and electromagnetic confounders are controlled.

## 4. Artifact & Mode Specification Table (`3–4 in` Motivating Shell vs `9.2 mm` Compact Baseline)

Earlier site drafts alternated between a `9.2 mm` compact sphere near `230 kHz`, `"low-kHz"`, and `40–150 mm` spheres without reconciliation. **Version 2.0 reconciles both scales explicitly:** `>230 kHz` is a hypothesis-inherited test band (not a frequency shift and not a recognized physical threshold), and final confirmatory geometry and mode identity are **TBD by analytical elasticity (Lamb 1882), finite-element modeling (FEM), experimental modal survey, and pre-confirmatory qualification**.

```math
f_{\text{breathing}} \approx \frac{1}{2\pi R}\sqrt{\frac{2E}{\rho(1-\nu)}}
```

| Parameter | Motivating-Scale Shell (`3–4 in`, Draft `LOC-1A` / Phase 2) | Registered Compact Baseline (`9.2 mm`, OSF `LOC-1`) |
|---|---|---|
| **Outer diameter (`2R`)** | `76.2–101.6 mm` (`3–4 in`) | `9.2 mm` (`R = 4.6\,\text{mm}`) |
| **Wall thickness (`t`)** | Very thin shell (`~0.5–3.0 mm`, TBD by FEM & forming) | `0.3 mm` (`t/R ≈ 0.065`) |
| **Approx. shell mass** | `~250–830 g` (wall-dependent) | `~0.67 g` (solid 9.2 mm copper sphere is `~3.6 g`, NOT equivalent) |
| **Heat capacity (`C`)** | `~95–320 J/K` | `~0.26 J/K` (solid 9.2 mm sphere is `~1.4 J/K`) |
| **Copper alloy & lot** | Single-heat `C10100 OFE` (`≥99.99% Cu`, `O ≤ 5 ppm`) | `99.999% (5N)` proposed; `C10100 OFE` practical fallback |
| **Breathing mode (`\ell = 0`)** | `~20–28 kHz` (`~21 kHz` at 100 mm) | `~218 kHz` (annealed `E ≈ 117 GPa`) to `~229 kHz` (`E ≈ 130 GPa`) |
| **Lower flexural modes** | Low-kHz band (`~5–15 kHz`) | `~95 kHz` (`\ell = 2`) and `~160 kHz` |
| **Spatial separation span** | Twin identical controlled measurement platforms (planned, not built; not a table); A/B `0.40 m` retained pending LOC-1A justification of platform coordinates/separation | `0.40 m` inside one thermally logged, shielded enclosure (superseded single-enclosure framing) |
| **Nominal thermal sensitivity** | `~2.1 Hz/K` at `21 kHz` (`~−10⁻⁴ K⁻¹`) | `~15–38 Hz/K` (`~23 Hz/K` or `~100 ppb/mK` nominal at `230 kHz`) |
| **Fabrication route** | Spun/precision-formed hemispheres, vacuum EB weld, vacuum anneal | Machined/drawn halves, vacuum EB weld, vacuum anneal |
| **Weld seam handling** | Logged seam azimuth; fixed orientation + rotation controls | Logged seam azimuth; fixed orientation + rotation controls |
| **Optical calibration scope** | Within `ISO 16063-41:2011` (`0.4 Hz–50 kHz`) for fundamental modes | Above `50 kHz` ISO 16063-41 scope; requires custom traceable frequency verification |
| **GHz thin-film piezo transfer** | **Explicitly prohibited** (`Kramer et al. 2025`, `Diamandi et al. 2025` do not transfer) | **Explicitly prohibited** |
| **Confirmatory freeze rule** | Frozen via FEM + modal survey + 3-reviewer sign-off before confirmation | Frozen via FEM + modal survey + 3-reviewer sign-off before confirmation |

## 5. Primary Endpoint, Estimand & 8-Stage Raw-to-Inference Pipeline

Version 1.0 defined an unnormalized ratio difference `10^9(\bar{r}_A - \bar{r}_B)`, which carries scale bias whenever `f_T \neq f_R`. Version 2.0 (and Draft Amendment `LOC-1A`) specifies a **baseline-normalized primary estimand** comparing moved test sphere `T` against stationary reference sphere `R` across randomized blocks `b`:

```math
r_{p} = \frac{\hat{f}_{T,p}}{\hat{f}_{R,p}}, \qquad \theta = \frac{\mu_A - \mu_B}{\mu_B}, \qquad \Delta_{\text{ppb}} = 10^{9}\,\theta
```

A log-ratio contrast is retained as the prespecified sensitivity estimand:

```math
z_{p} = \ln\!\left(\frac{\hat{f}_{T,p}}{\hat{f}_{R,p}}\right), \qquad \Delta_{\text{ppb,log}} = 10^{9}\left(e^{\theta_{\log}} - 1\right)
```

Raw frequencies `\hat{f}_{T,p}` and `\hat{f}_{R,p}` are always archived alongside ratios so single-channel anomalies cannot hide inside a quotient. The block-adjusted primary linear model estimates position contrast `\theta` while controlling for block fixed effects, order/carryover terms, and (in the designated environmental-adjustment model) measured differential temperature `\Delta T_p` and barometric/humidity covariates.

![Eight-stage raw-to-inference deterministic data and blinding pipeline](https://spheredesci.org/assets/diagrams/raw-to-inference-pipeline.svg)

*Figure 3. Deterministic 8-stage raw-to-inference pipeline from time-stamped LDV acquisition through frozen modal estimation, blind verification, and public archival release.*

## 6. Operational Placement, Settling, Thermal Model & Mode Identity

### 28-Element Operational Placement Specification & Anti-Pseudoreplication

Every independent placement `p` in a confirmatory block is governed by a locked 28-field specification covering: (1) placement start event, (2) position A/B coordinate tolerances, (3) sphere & weld-seam azimuth orientation tolerance, (4) kinematic mount seating check, (5) glove/tool handling SOP, (6) thermal settling criteria, (7) environmental sensor lock, (8) excitation waveform & sweep rate, (9) drive amplitude & power cap, (10) excitation duty cycle, (11) fixed acquisition window duration, (12) sample rate & anti-aliasing filter, (13) test–reference timing alignment tolerance, (14) optical spot targeting & return SNR minimum, (15) deterministic frequency estimator version, (16) MAC mode-identity minimum, (17) Q-factor sanity bounds, (18) environmental outlier triggers, (19) acoustic/seismic veto threshold, (20) EM/RF background veto threshold, (21) retry & failed-placement replacement cap, (22) blind coded label assignment, (23) operator identity & log signature, (24) SHA-256 raw-file hash at capture, (25) UTC timestamp & 10 MHz lock flag, (26) mount lift-off / post-placement inspection, (27) immutability lock before next move, and (28) automated deviation record.

**Anti-pseudoreplication rule:** *Repeated sweeps or ring-downs collected within a single placement characterize measurement precision for that placement and do not increase the sample size `N` of independent placements.*

### Qualification-Derived Thermal Settling & Quadratic Calibration

Elapsed wait time (e.g., `30 minutes`) serves only as a planning minimum. Confirmatory acquisition begins only when objective, qualification-frozen criteria are jointly met for artifact temperature slope `|dT/dt|`, differential temperature `|T_T - T_R|`, enclosure gradient, reference-sphere drift, drive stability, optical SNR, pressure/vibration/EM bounds, and maximum timeout. **"Frequency stopped changing" is explicitly banned as a sole settling criterion.**

Because copper's elastic moduli soften with temperature at roughly `−10⁻⁴ K⁻¹` (literature span `−0.7` to `−1.7 × 10⁻⁴ K⁻¹`, Ledbetter & Naimon 1974; Overton & Gaffney 1955; NIST OFHC), `±1 mK` enclosure control corresponds to `~100 ppb` single-sphere frequency shift (`~23 Hz/K` at `230 kHz`, `~2.1 Hz/K` at `21 kHz`) and does **not** automatically yield part-per-billion residual uncertainty. Each sphere `i \in \{T, R\}` undergoes direct heating/cooling thermal calibration:

```math
\ln f_i(T) = a_i + \beta_i (T - T_0) + q_i (T - T_0)^2
```

capturing hysteresis, thermal lag, drive heating, and differential mismatch `\beta_T - \beta_R`, with calibration-parameter uncertainty propagated directly into the GUM budget.

### Deterministic Frequency Estimator & Modal Assurance Criterion (MAC)

LNE-CNAM measurements on spherical copper shells (`hal-01511297`) documented up to **10 Hz** discrepancies arising solely from differing manual modal-identification routines. Protocol `LOC-1A` therefore locks **one deterministic estimator** (versioned, containerized ring-down or complex-plane FRF fit) with frozen windowing, initialization, and convergence criteria, coupled with a qualification-frozen **Modal Assurance Criterion (MAC)** threshold (Allemang 2003) verifying identical mode shapes across every placement.

## 7. Instrumentation, 4-Layer Synchronization & GUM Uncertainty

- **Strict optical-primary / VNA-diagnostic separation:** Non-contact Laser Doppler Vibrometry (LDV) is the sole primary mechanical-resonance readout in Phase 1 `LOC-1`. Vector Network Analyzer (VNA) measurements remain strictly diagnostic for fixtures, cables, impedance matching, and RF shielding (see [Appendix C](#appendix-c-galvanic-rf-isolation-lc-impedance-matching-thermal-vacuum-reference-architecture) and [Appendix D](#appendix-d-proposed-hdf5-archival-telemetry-schema-diagnostic-scpi-reference)).
- **Calibration & scanning limits:** `ISO 16063-41:2011` covers laser vibrometer calibration only from `0.4 Hz` to `50 kHz`. Sequential scanning LDVs cannot serve as simultaneous multi-object comparators. Hardware procurement follows a 5-stage uncertainty-driven gate (indicative vendor models such as Polytec LDV, Keysight E5080B, SRS FS725/PRS10, and NI PXIe DAQ are illustrative examples only; see Appendix B and [`/resources/equipment/`](/resources/equipment/)).
- **Four-layer synchronization architecture:** Sharing a 10 MHz rubidium or GPSDO reference does **not** by itself synchronize acquisition. Complete timing requires: **(1)** common 10 MHz reference with continuous lock/holdover logging, **(2)** derived simultaneous sample clocks, **(3)** shared hardware start triggers and deterministic UTC timestamps, and **(4)** measured cable, analog front-end, and digital filter delays.

![Protocol LOC-1 differential dual-sphere optical vibrometry and 4-layer synchronization schematic](https://spheredesci.org/assets/diagrams/loc1-apparatus-schematic.svg)

*Figure 4. Protocol LOC-1 differential dual-sphere apparatus schematic showing non-contact LDV primary readout, VNA diagnostic boundary, thermal/EM telemetry, and 4-layer timing.*

### GUM Uncertainty Model (34 Contributions) & Allan Deviation

Uncertainty evaluation follows the JCGM GUM suite (`JCGM 100:2008`, Monte Carlo `JCGM 101:2008`, multivariate `JCGM 102:2011`, `GUM-1:2023`, `GUM-6:2020`, plus metrologist verification of `JCGM 100:2008/Amd.1:2026` clauses prior to freeze):

```math
u_c^2(\theta) = \sum_{k=1}^{34} c_k^2\,u^2(x_k) + 2\sum_{k < j} c_k c_j\,u(x_k, x_j)
```

The 34 explicit uncertainty components span six domains: **(A) Thermal** (mean temperature, `T–R` gradient, `\beta_i` and `q_i` calibration covariance, hysteresis, thermal lag, drive heating, radiation coupling), **(B) Mechanical & Mounting** (fixture seating repeatability, contact stiffness, weld-seam azimuth error, sphere roundness/doublet splitting, tilt/gravity sag, floor/platform seismic transfer, actuator back-action), **(C) Gas & Surface** (ambient pressure/barometric loading, fluid–structure gas–shell coupling per `hal-01511297`, relative humidity/adsorbed moisture, cavity leak rate, surface oxidation/handling), **(D) Electromagnetic & Electrostatic** (ambient DC/AC magnetic fields, RF pickup, electrostatic charging, patch potentials, ground loops), **(E) Optical & Timing** (LDV spot alignment, optical phase noise, 10 MHz fractional stability, sample-clock jitter, trigger skew, differential channel delay), and **(F) Signal Processing & Statistical** (spectral leakage/windowing, estimator bias/variance, autocorrelation across blocks, missing-placement handling).

An explicit **anti-double-counting matrix** separates Type A empirical repeat scatter from Type B systematic bounds, and overlapping **Allan deviation** (`NIST SP 1065`) measured during qualification determines optimal averaging time `\tau_{\text{opt}}` and block duration before confirmatory runs begin.

## 8. Statistical Decision Rules, 17-Row Control Matrix & Blinding

### Four-Outcome Difference / Equivalence Decision Matrix

Version 2.0 separates three distinct statistical questions using both standard two-sided null-hypothesis testing and **Two One-Sided Tests (TOST)** equivalence bounds `[-\delta, +\delta]` (Schuirmann 1987; Lakens 2017; Simmons et al. 2011). Note that planning values such as `\alpha = 0.01` and `\ge 90\%` power are labeled honestly as *proposed v1.2/LOC-1A planning defaults* pending OSF verification and independent statistician sign-off:

| Outcome | Difference Test (`\theta \neq 0`) | Equivalence Test (`|\theta| < \delta`) | Binding Scientific Interpretation |
|---|---|---|---|
| **1. Bounded Null (Equivalent)** | Fail to reject `H_0` | Reject non-equivalence (passes TOST) | Quantitative upper bound established: any effect is smaller than `\delta` under tested conditions |
| **2. Candidate Residual (Difference)** | Reject `H_0` | Fail to establish equivalence | Position-associated residual detected; **not a mechanism** — triggers artifact challenges & replication |
| **3. Statistically Nonzero but Practically Negligible** | Reject `H_0` | Passes TOST (`|\theta| < \delta`) | Effect statistically distinguishable from zero yet bounded below smallest effect of interest `\delta` |
| **4. Inconclusive (Underpowered / Noisy)** | Fail to reject `H_0` | Fail to establish equivalence | Noise/uncertainty too large to decide; report transparently without claiming null or discovery |

### Ten Mandatory Requalification Triggers

Confirmatory acquisition halts automatically and requires full requalification (with zero silent pooling of pre/post data) upon: (1) sphere drop or physical contact damage, (2) mount/fixture disassembly or replacement, (3) optical head realignment or laser servicing, (4) vacuum/chamber seal break, (5) 10 MHz reference unlock/holdover event, (6) calibration certificate expiration, (7) thermal sensor drift exceeding qualification bound, (8) MAC drop below locked threshold, (9) unscheduled software/firmware change, or (10) failure of any scheduled control below.

### Seventeen-Row Scheduled Control Matrix

| # | Control Experiment | Schedule | Primary Metric | Acceptance Rule | Binding Failure Action |
|---|---|---|---|---|---|
| 1 | Stationary reference stability (`R` only) | Continuous | ADEV & drift rate | TBD by qualification | Suspend block & diagnose timebase/enclosure |
| 2 | Zero-move repeatability (`A → A` no lift) | Every block | Within-position `\Delta f` | TBD by qualification | Invalidate block; check optical/drive noise |
| 3 | Sham move (`A → lift → A`, `B → lift → B`) | Interleaved | Handling-induced `\Delta f` | TBD by qualification | Requalify fixture seating & SOP |
| 4 | 90° / 180° weld-seam rotation | Pre/mid/post | Azimuthal `\Delta f` | TBD by qualification | Restrict seam tolerance or abandon mode |
| 5 | Sphere-role swap (`T ↔ R`) | Dedicated block | Contrast sign inversion | TBD by qualification | Flag artifact-specific bias; do not claim location |
| 6 | Optical-channel / DAQ-input swap | Dedicated block | Channel-bias residual | TBD by qualification | Requalify front-end & delay calibration |
| 7 | Dummy non-resonant / solid comparator | Scheduled block | Differential shift | TBD by qualification | Flag non-modal readout/EMI artifact |
| 8 | Controlled thermal step (`\pm\Delta T`) | Qualification + check | Fitted `\beta_i, q_i` stability | TBD by qualification | Re-run full thermal calibration |
| 9 | Deliberate enclosure thermal gradient | Qualification | Residual vs `\Delta T_{AB}` | TBD by qualification | Re-engineer baffling / gradient control |
| 10 | Drive-amplitude linearity sweep (`0.5×, 1×, 2×`) | Qualification + check | Amplitude-dependent `\Delta f` | TBD by qualification | Lower drive below Duffing/heating onset |
| 11 | Excitation-off background noise floor | Every block | Ambient PSD & EMI spurs | TBD by qualification | Veto noisy window; inspect shielding |
| 12 | Magnetic / RF perturbation injection | Qualification | Sensitivity `df/dB`, `df/dE` | TBD by qualification | Add shielding or widen Type B uncertainty |
| 13 | Barometric / pressure sensitivity test | Qualification | `df/dP` gas–shell loading | TBD by qualification | Stabilize pressure/vacuum before confirmation |
| 14 | Floor vibration / shaker perturbation | Qualification | Seismic transfer to `\Delta f` | TBD by qualification | Upgrade isolation or veto seismic events |
| 15 | Cable & trigger delay loopback check | Daily | Differential skew `\Delta\tau` | TBD by qualification | Re-lock 4-layer timing chain |
| 16 | Blinding integrity & key-custody audit | Pre-unblinding | Cryptographic hash & zero leak | 100% pass | Disqualify confirmatory claim; label exploratory |
| 17 | Synthetic-data null & injection pipeline check | Pre-registration lock | False-positive rate & power | FPR `\le \alpha`, power `\ge` target | Patch & refreeze pipeline prior to unblinding |

![Seventeen-row adversarial control matrix organized by confounder domain and binding failure action](https://spheredesci.org/assets/diagrams/control-matrix-overview.svg)

*Figure 5. Overview of the 17 scheduled adversarial controls and binding failure actions governing Protocol LOC-1A.*

## 9. Phase 2 Extensions & Independent Track `ANT-B-01`

### Phase 2 Extensions (*Draft / Proposed — Not Part of Registered LOC-1*)

1. **Twin-platform confirmatory campaign** (two identical damped, double-Faraday-shielded, high-vacuum, servo-positioned platforms with synchronized exact-time measurement; planned, not built; LOC-1A formal update pending).
2. **Synchronized four-object measurement array** (`S1–S4` concurrent optical channels, rotating assignments, 6-pair covariance; see [`/protocol/synchronized-four-object-frequency-measurement/`](/protocol/synchronized-four-object-frequency-measurement/)).
3. **Closed-loop site-environment record-and-replay** (shaker + Helmholtz coil replay; see [`/research/environment-replay-copper-sphere-relocation/`](/research/environment-replay-copper-sphere-relocation/)).
4. **MOD-1 modal reconstruction & A1–B–A2 excitation-off persistence tests** ([`/research/resonance-change-verification-protocol/`](/research/resonance-change-verification-protocol/)).
5. **Appendix K celestial-motion & sidereal reference-frame metadata logging** (passive metadata only unless separately preregistered).
6. **Multi-site independent laboratory replication.**

### Independent Track `ANT-B-01` (*Draft / Proposed / Unregistered*)

Track `ANT-B-01` is a **scientifically and inferentially independent** passive electromagnetic resonator program characterizing concentric conductive shells and structured internal geometry against conventional Maxwell/FEM models, matched reference geometries, calibrated VNA S-parameter sweeps, thermal calorimetry, and **complete closed-boundary energy accounting**. **Resonance and stored energy are not energy generation.** Evidence from `LOC-1` never supports `ANT-B-01` and vice versa.

## 10. Digital Twin VVUQ Capability Ladder & AI Governance Firewall

### Five-Level VVUQ Capability Ladder (`ASME VVUQ`, Taylor & Francis 2026)

| Level | Classification | Definition & Evidence Boundary | Project S.P.H.E.R.E. Status |
|---|---|---|---|
| **Level 0** | **Educational Simulator** | Interactive browser illustration of concepts; no physical calibration or validation | **Current `SPHEREVL` Control Room status** (not measurements or validation) |
| **Level 1** | Verified Forward Model | Analytical/FEM code verified against closed-form solutions (code V&V) | Planned in Stage 0 Readiness |
| **Level 2** | Calibrated Lab Model | Fitted against physical artifact qualification data with residual UQ | Planned post-qualification |
| **Level 3** | Validated Predictive Model | Independently validated on held-out apparatus configurations | Contingent Phase 2 |
| **Level 4** | Coupled Metrology Digital Twin | Bidirectional calibrated state estimation with propagated ASME VVUQ bounds | Contingent Phase 2/3 |

### AI Governance Firewall (`Shilina 2025`)

AI coding and research tools may assist with documentation, software engineering, and exploratory literature triage under human review, **subject to a strict firewall**: autonomous AI agents are **prohibited** from altering raw measurement files, choosing outlier exclusions, tuning peak-fitting parameters, breaking blinding keys, or generating confirmatory statistical inference.

## 11. Accountable Governance, Canonical Budget Reconciliation & Open Licensing

Project S.P.H.E.R.E. is operated by **SPHERE Research, LLC** (Delaware LLC formed October 23, 2026; Rochester, NY; Sole Managing Member: Michael P. Goodman). Contributions **never** purchase equity, tokens, royalties, or a financial return; **no DAO, token sale, or IP-NFT commitment exists**, and no tax-deductibility claim is made.

### Reconciled Canonical Budget Hierarchy (`$0` Raised as of 2026-11-24)

| Budget Tier | Status | Range (USD) | Scope & Boundary Notes |
|---|---|---|---|
| **Active Readiness (Stage 0)** | **Canonical active planning scope** | **`$10,000` ceiling within `$50,000` staged target** | Technical feasibility, FEM/modal survey, GUM/statistical review, 3-reviewer sign-off, facility scoping, compliance, and 20% (`$2,000`) reserve. **Excludes founder salary and historical reimbursement.** |
| **Phase 1 Founding Pilot** | Historical contingent planning scenario | `$27,053` Lean / `$86,151` Standard | Rented/partner-lab optical access, enclosures, blinded pilot, and open reporting. Excludes salaried staff and dedicated lab rent. |
| **Contingent Laboratory MVP / Phase 2** | Historical contingent planning scenario | `$350,000–$520,000` (or `$450k–$1.2M` dedicated-lab estimate) | Refurbished/leased diagnostics or dedicated facility expansion; contingent on passing readiness & Phase 1 qualification gates. |
| **Contingent Turnkey Facility / Phase 3** | Historical contingent planning scenario | `$969,000–$1,732,000` itemized (`~$2.1M` historical cumulative ceiling) | Dedicated shielded/thermal facility, new diagnostics, and first-year specialist personnel. Planning illustration only; not an active campaign target. |

The earlier `$400,000` launch / `$179,600` Year-1 salaried staffing model on [`/careers/`](/careers/) is explicitly **superseded for Phase 1**.

## Appendix A: Draft Amendment `LOC-1A`

**Status: DRAFT — NOT YET REGISTERED OR SUBMITTED TO OSF.** Registered Protocol `LOC-1` ([`osf.io/5b6mj/overview`](https://osf.io/5b6mj/overview), October 23, 2026) remains the governing Phase 1 baseline unless and until `LOC-1A` receives written sign-off from at least two independent metrology/physics reviewers and one distinct statistician, replaces every `"TBD by qualification"` placeholder with measured qualification thresholds, passes synthetic-data false-positive/power validation, and is formally filed on OSF **before** confirmatory data collection.

Key pre-confirmatory refinements isolated in `LOC-1A`:
1. Baseline-normalized primary estimand `\theta = (\mu_A - \mu_B)/\mu_B`, `\Delta_{\text{ppb}} = 10^9\theta` (with log-ratio sensitivity and raw `f_T, f_R` archival).
2. Explicit artifact geometry reconciliation (`3–4 in` motivating shell vs `9.2 mm` compact baseline) frozen only after analytical/FEM modeling and modal survey.
3. Complete 28-element operational placement specification and anti-pseudoreplication rule.
4. Qualification-derived objective settling acceptance criteria (banning elapsed-time-only or "frequency stopped changing" rules) and artifact-specific quadratic thermal calibration.
5. One locked deterministic frequency estimator + numerical MAC mode-identity threshold.
6. 34-component JCGM GUM uncertainty budget, anti-double-counting matrix, and Allan deviation (`NIST SP 1065`).
7. 4-outcome difference/equivalence (TOST) decision matrix, fixed sample size `N`, and 17-row scheduled control matrix with binding failure actions.
8. Strict optical-primary / VNA-diagnostic separation and 10 mandatory requalification triggers.

## Appendix B: Indicative Instrumentation Categories

Illustrative equipment categories (Polytec single-point/scanning LDVs, Keysight E5080B VNA, SRS FS725/PRS10 10 MHz rubidium references, NI PXIe simultaneous-sampling DAQs, ETS-Lindgren Series 81 RF enclosures, ESPEC climate chambers, seismic/vibration-damping platforms) are cataloged strictly as unquoted technical reference examples on [`/resources/equipment/`](/resources/equipment/) and [`/resources/synchronized-resonance-measurement-hardware/`](/resources/synchronized-resonance-measurement-hardware/). No vendor is selected or endorsed, and no commercial rental business is bundled with scientific procurement.

## Appendix C: Galvanic RF Isolation, LC Impedance Matching & Thermal-Vacuum Reference Architecture

**Status: DRAFT ENGINEERING REFERENCE — DOES NOT AMEND REGISTERED `LOC-1`.** This appendix consolidates electrical-isolation, impedance-matching, and optional thermal-vacuum (TVAC) optical-viewport reference designs for pre-confirmatory engineering review and contingent Phase 2 isolation upgrades. No apparatus described here has been built or tested, and VNA measurements remain strictly diagnostic (never replacing non-contact LDV mechanical readout). An interactive LC matching calculator and grounding schematic are published on [`/resources/rf-isolation-and-telemetry/`](/resources/rf-isolation-and-telemetry/).

### C.1 Single-Point Star Grounding & Dual-Faraday Galvanic Isolation

To prevent `50/60 Hz` mains ground loops and common-mode RF injection between the instrument rack and the test enclosure, the drive chain separates rack ground from chamber ground:

1. **Rack isolation:** The diagnostic VNA and linear RF drive amplifier (`50\,\Omega` output, `THD < -60 dB`) operate behind a `1:1` mains AC isolation transformer.
2. **Coaxial shield break:** RF drive travels over double-shielded coax (e.g., Belden 9223 RG-223) with the outer shield terminated only at the rack end into a `1:1` dual-Faraday-shielded toroidal RF isolation transformer (`>3.5 kV` galvanic barrier). Its primary Faraday shield drains to rack ground; its secondary shield bonds directly to the enclosure's single-point technical star ground bus (e.g., `25 mm × 3 mm` OFHC copper).
3. **Feedthrough separation:** High-level actuator drive lines and low-level environmental telemetry use physically separated vacuum/enclosure flanges:
   - **Flange 1 (Actuator Drive, e.g., NW40 CF 4-Pin MHV):** Four isolated floating-return coaxial drive lines (UHV PTFE RG-178) feeding equatorial PZT transducers.
   - **Flange 2 (Telemetry, e.g., NW40 CF 9-Pin Instrumentation):** Four-wire Pt100 RTD1 (sphere/mount reference), four-wire Pt100 RTD2 (thermal stage/enclosure), and dedicated Faraday shield ground.

### C.2 L-Network LC Impedance Matching for Capacitive PZT Loads

Piezoelectric drive transducers (e.g., PZT-8 discs with aggregate array capacitance `C_{\text{piezo}} \approx 6.0\,\text{nF}` and low series resistance `R_L < Z_0 = 50\,\Omega`) present a strongly capacitive unmatched load `Z_L = R_L + j X_C` where `X_C = -1/(\omega C_{\text{piezo}})`. At `230 kHz` with `R_L = 5.2\,\Omega`, this yields `Z_L \approx 5.2 - j115.3\,\Omega` (`S_{11} \approx -1.5\,\text{dB}`, `VSWR > 11:1`), reflecting most amplifier power unless matched. For `R_L < Z_0`, an L-network placing series inductance `L_s` on the transducer branch and shunt trimming capacitance `C_p` across the `50\,\Omega` source side achieves a resistive `50\,\Omega` match at `\omega = 2\pi f_r`:

```math
Q = \sqrt{\frac{Z_0}{R_L} - 1}, \qquad L_s = \frac{|X_C| + Q R_L}{\omega}, \qquad C_p = \frac{Q}{\omega Z_0}
```

Any contact or near-contact piezoelectric excitation assembly (such as low-expansion Invar-36 spring-preloaded gimbals with `10\,\mu\text{m}` dry indium/gold foil coupling to avoid organic epoxy damping or vacuum outgassing) must be quantified in the Section 7 GUM budget for actuator back-action, contact stiffness, and drive-induced self-heating (Control 10).

### C.3 Optional Thermal-Vacuum (TVAC) & Tri-Axial Optical Viewport Concept

For contingent Phase 2 campaigns requiring suppression of viscous gas damping and acoustic radiation loading (`Q_{\text{viscous}} \to \infty`), an electro-polished `SS316L` thermal-vacuum chamber evacuated below `1.0 \times 10^{-6}\,\text{Torr}` by an oil-free turbomolecular and dry-scroll pumping stack eliminates hydrocarbon contamination on optical surfaces. Optional subsystems include dual Mu-Metal magnetic shielding, low-loss suspension (e.g., `50\,\mu\text{m}` fused-silica filaments), cryogenic/thermal cold-finger stabilization with Pt100 RTD logging, and three double-side AR-coated HPFS 7980 fused-silica viewports (`\lambda = 1550\,\text{nm}`, transmittivity `>99.2\%`, flatness `<\lambda/10`) arranged at orthogonal lines of sight (`0^\circ` and `90^\circ` equatorial NW100 CF; `45^\circ` elevation NW63 CF).

Each optical LDV head measures a line-of-sight Doppler shift `f_D = 2 v_{\text{LOS}} / \lambda`; combining three non-coplanar beams reconstructs orthogonal velocity vectors `\mathbf{v}(t) = [v_x, v_y, v_z]^T` via the calibrated geometric transformation matrix `\mathbf{M}_{\text{geo}}`, with band-limited integration yielding surface displacement `\mathbf{u}(t) = \int_0^t \mathbf{v}(\tau)\,d\tau`. As noted in Section 4 and Section 7: (a) a sequential scanning 3D LDV cannot perform simultaneous multi-object comparison, (b) `ISO 16063-41:2011` calibration covers `0.4 Hz–50 kHz` only, and (c) thin-shell breathing frequency scales inversely with radius (Lamb 1882) — a `150 mm` hollow OFHC copper shell (`2 mm` wall) has its fundamental radial breathing mode near `~13.5 kHz`, whereas `~218–229 kHz` corresponds to the `9.2 mm` compact baseline (or higher-order modes on macroscopic shells).

### C.4 Reference Physical Constants & OFHC Copper (`UNS C10100`) Parameters

| Parameter | Symbol | Reference Value | Notes |
|---|---|---|---|
| Speed of light in vacuum | `c` | `299,792,458 m/s` | Exact SI / CODATA |
| Planck constant | `h` | `6.62607015 \times 10^{-34}\,\text{J}\cdot\text{s}` | Exact SI / CODATA |
| Vacuum permittivity | `\varepsilon_0` | `8.8541878 \times 10^{-12}\,\text{F/m}` | CODATA |
| OFHC Cu density (`293.15 K`) | `\rho` | `8,940 kg/m³` | UNS C10100 nominal (`8,960 kg/m³` pure Cu) |
| Annealed Young's modulus | `E` | `~117 GPa` | Lot-dependent; must be measured per heat |
| Shear modulus / Poisson's ratio | `\mu, \nu` | `~45 GPa`, `0.34` | Handbook nominal for annealed C10100 |
| Longitudinal / shear wave speeds | `c_L, c_S` | `~4,700 m/s`, `~2,260 m/s` | Bulk copper nominal |
| Electrical conductivity (`20 °C`) | `\sigma` | `~5.96 \times 10^7\,\text{S/m}` | `101% IACS` nominal |

## Appendix D: Proposed HDF5 Archival Telemetry Schema & Diagnostic SCPI Reference

**Status: PRE-DATA-COLLECTION SPECIFICATION — NO DATASETS EXIST YET.** All future qualification and confirmatory runs will be archived in open, non-proprietary HDF5 (`.h5`) containers accompanied by `SHA-256` checksum manifests and deposited in public scientific archives (OSF / Zenodo) under `CC BY 4.0` / `CC0 1.0`.

### D.1 Proposed HDF5 Container Structure

```text
loc1_run_YYYYMMDD_HHMMSS.h5
├── /metadata (Attributes)
│   ├── operator_id          : "OP-XXXX"
│   ├── placement_label_code : "BLIND-XXXX"
│   ├── rubidium_lock_state  : true (10.000000 MHz, holdover_s = 0)
│   ├── enclosure_pressure   : float64 (Pa or Torr)
│   ├── rtd_temperatures_k   : [T_sphere_mount, T_enclosure, T_ref]
│   └── sha256_manifest      : "<64-hex-char digest>"
├── /raw_telemetry
│   ├── /ldv_optical (simultaneous float64 time-series, UTC-stamped)
│   │   ├── velocity_x_mps, velocity_y_mps, velocity_z_mps
│   │   └── optical_snr_db
│   └── /rf_drive_diagnostic (strictly diagnostic; never primary readout)
│       ├── vna_s11_complex (complex128, 1601 pts)
│       └── pzt_voltage_v, pzt_current_a (float32)
└── /derived_metrics
    ├── displacement_xyz_m
    ├── modal_freq_hz, modal_q_factor, mac_score
    └── environmental_veto_mask (uint8 QC flags)
```

### D.2 Diagnostic IEEE 488.2 / SCPI Command Reference

Diagnostic VNA fixture checks (e.g., verifying `S_{11}` return loss and L-network impedance tuning prior to mechanical ring-down runs) use standard IEEE 488.2 / SCPI commands (`:SENS1:FREQ:CENT`, `:SENS1:FREQ:SPAN`, `:SENS1:SWE:POIN`, `:CALC1:PAR1:DEF 'S11'`, `:CALC1:DATA? SDATA`). A complete, open-source Python / PyVISA diagnostic reference script (`loc1_vna_lc_calibrator.py`) implementing the exact L-network equations from Appendix C.2 is published on [`/resources/rf-isolation-and-telemetry/#scpi-automation`](/resources/rf-isolation-and-telemetry/#scpi-automation).

## Appendix E: Entity Separation, Domain Hygiene & Conflict-of-Interest Policy

- **Operating entity:** SPHERE Research, LLC (Delaware LLC formed October 23, 2026; Rochester, NY). Corporate certificates and private tax identifiers (EIN) are maintained privately and not published on public HTML.
- **Commercial consulting separation:** Michael P. Goodman's separate commercial consulting and portfolio site (`michaelpgoodman.com`) is independent of Project S.P.H.E.R.E. and does not constitute scientific evidence or endorsement.
- **Unrelated hosted pages:** Legacy non-research pages temporarily hosted under `/projects/` and `/projects/panton/` (Panton Bros, LLC) are marked `noindex`, stripped of Project S.P.H.E.R.E. schema/analytics/footer badges, removed from `sitemap.xml` and `robots.txt` AI allowlists, and queued for off-domain migration (see [`/about/#entity-separation`](/about/#entity-separation)).

## Appendix F: Exploratory Governance & Funding Options (Quarantined — Not Active Commitments)

*Notice: This appendix records exploratory decentralized-science mechanisms discussed in broader DeSci literature strictly for historical completeness. **None of the items below are active commitments, planned fundraising vehicles, or approved legal structures for Project S.P.H.E.R.E.***

- Any future consideration of decentralized governance wrappers (DAOs), tokenized funding, IP-NFTs, or specialized offshore/onshore entity structures is explicitly excluded from active operations and **prohibited** without prior written securities, tax, intellectual-property, and governance counsel review.

## Verified Claim-Matched Bibliography

1. **JCGM 100:2008(E)** — *Evaluation of measurement data — Guide to the expression of uncertainty in measurement (GUM)*. [`https://doi.org/10.59161/JCGM100-2008E`](https://doi.org/10.59161/JCGM100-2008E)
2. **JCGM 101:2008** — *Supplement 1 to the GUM — Propagation of distributions using a Monte Carlo method*. [`https://doi.org/10.59161/JCGM101-2008`](https://doi.org/10.59161/JCGM101-2008)
3. **JCGM 102:2011** — *Supplement 2 to the GUM — Extension to any number of output quantities*. [`https://doi.org/10.59161/JCGM102-2011`](https://doi.org/10.59161/JCGM102-2011)
4. **JCGM GUM-1:2023** — *Guide to the expression of uncertainty in measurement — Part 1: Introduction*. [`https://doi.org/10.59161/JCGMGUM-1-2023`](https://doi.org/10.59161/JCGMGUM-1-2023)
5. **JCGM GUM-6:2020** — *Guide to the expression of uncertainty in measurement — Part 6: Developing and using measurement models*. [`https://doi.org/10.59161/JCGMGUM-6-2020`](https://doi.org/10.59161/JCGMGUM-6-2020)
6. **JCGM 100:2008/Amd.1:2026** — *Amendment 1: Non-linearity in measurement models* (BIPM catalog-verified; clause verification pending independent metrologist review). [`https://www.bipm.org/en/committees/jc/jcgm/publications`](https://www.bipm.org/en/committees/jc/jcgm/publications)
7. **Riley, W. J. (2008)** — *Handbook of Frequency Stability Analysis*, NIST Special Publication 1065. [`https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication1065.pdf`](https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication1065.pdf)
8. **ISO 16063-41:2011** — *Methods for the calibration of vibration and shock transducers — Part 41: Calibration of laser vibrometers* (scope 0.4 Hz–50 kHz; iTeh Standards preview). [`https://cdn.standards.iteh.ai/samples/40381/8d5e16a050cb42c783fb9039735479de/ISO-16063-41-2011.pdf`](https://cdn.standards.iteh.ai/samples/40381/8d5e16a050cb42c783fb9039735479de/ISO-16063-41-2011.pdf)
9. **Lamb, H. (1882)** — *On the Vibrations of a Spherical Shell*, Proc. London Math. Soc. s1-14(1), 50–56. [`https://doi.org/10.1112/plms/s1-14.1.50`](https://doi.org/10.1112/plms/s1-14.1.50)
10. **Ledbetter, H. M. & Naimon, E. R. (1974)** — *Elastic Properties of Metals and Alloys. II. Copper*, J. Phys. Chem. Ref. Data 3, 897. [`https://doi.org/10.1063/1.3253150`](https://doi.org/10.1063/1.3253150)
11. **Overton, W. C. Jr. & Gaffney, J. (1955)** — *Temperature Variation of the Elastic Constants of Cubic Elements. I. Copper*, Phys. Rev. 98, 969. [`https://doi.org/10.1103/PhysRev.98.969`](https://doi.org/10.1103/PhysRev.98.969)
12. **NIST Cryogenic Technologies Group** — *Material Properties: OFHC Copper (UNS C10100/C10200)*. [`https://trc.nist.gov/cryogenics/materials/OFHC%20Copper/OFHC_Copper_rev1.htm`](https://trc.nist.gov/cryogenics/materials/OFHC%20Copper/OFHC_Copper_rev1.htm)
13. **LNE-CNAM (2018)** — *Measuring shell resonances of spherical acoustic resonators*, HAL `hal-01511297`. [`https://hal.science/hal-01511297/document`](https://hal.science/hal-01511297/document)
14. **Allemang, R. J. (2003)** — *The Modal Assurance Criterion — Twenty Years of Use and Abuse*, Sound and Vibration 37(8), 14–21. [`https://www.semanticscholar.org/paper/50ea282b109aa89258ad4b65e3f429cbaec2588f`](https://www.semanticscholar.org/paper/50ea282b109aa89258ad4b65e3f429cbaec2588f)
15. **Schuirmann, D. J. (1987)** — *A comparison of the Two One-Sided Tests Procedure and the Power Approach for assessing the equivalence of average bioavailability*, J. Pharmacokinet. Biopharm. 15(6), 657–680. [`https://pubmed.ncbi.nlm.nih.gov/3450848/`](https://pubmed.ncbi.nlm.nih.gov/3450848/)
16. **Lakens, D. (2017)** — *Equivalence Tests: A Practical Primer for t Tests, Correlations, and Meta-Analyses*, Soc. Psychol. Personal. Sci. 8(4), 355–362. [`https://doi.org/10.1177/1948550617697177`](https://doi.org/10.1177/1948550617697177)
17. **Simmons, J. P., Nelson, L. D., & Simonsohn, U. (2011)** — *False-Positive Psychology*, Psychol. Sci. 22(11), 1359–1366. [`https://doi.org/10.1177/0956797611417632`](https://doi.org/10.1177/0956797611417632)
18. **Munafò, M. R. et al. (2017)** — *A manifesto for reproducible science*, Nat. Hum. Behav. 1, 0021. [`https://doi.org/10.1038/s41562-016-0021`](https://doi.org/10.1038/s41562-016-0021)
19. **Baker, M. (2016)** — *1,500 scientists lift the lid on reproducibility*, Nature 533, 452–454. [`https://doi.org/10.1038/533452a`](https://doi.org/10.1038/533452a)
20. **Klein, J. R. & Roodman, A. (2005)** — *Blind Analysis in Nuclear and Particle Physics*, Annu. Rev. Nucl. Part. Sci. 55, 141–163. [`https://doi.org/10.1146/annurev.nucl.55.090704.151521`](https://doi.org/10.1146/annurev.nucl.55.090704.151521)
21. **Brack, T. et al. (2023)** — *Dynamic measurement of gravitational coupling between resonating beams in the hertz regime*, Commun. Phys. [`https://www.nature.com/articles/s42005-023-01389-5`](https://www.nature.com/articles/s42005-023-01389-5)
22. **Kramer, J. et al. (2025)** — *Acoustic resonators above 100 GHz*, Appl. Phys. Lett. 127, 012204 (thin-film piezo; not transferable to macroscopic copper shells). [`https://doi.org/10.1063/5.0275691`](https://doi.org/10.1063/5.0275691)
23. **Diamandi, H. H. et al. (2025)** — *Optomechanical control of long-lived bulk acoustic phonons in the quantum regime*, Nat. Phys. 21, 1482–1488. [`https://doi.org/10.1038/s41567-025-02989-4`](https://doi.org/10.1038/s41567-025-02989-4)
24. **Sensors (2025)** — *Resonant Ultrasound Spectroscopy Detection Using a Non-Contact Optomechanical Ultrasound Microphone*, Sensors 25(19), 6154. [`https://doi.org/10.3390/s25196154`](https://doi.org/10.3390/s25196154)
25. **Phil. Trans. R. Soc. A (2026)** — *Challenges of primary thermometry above 300 K*, 384(2312), 20240449. [`https://doi.org/10.1098/rsta.2024.0449`](https://doi.org/10.1098/rsta.2024.0449)
26. **Spengler, F. et al. (2022)** — *Influence of cosmological expansion in local experiments*, Class. Quantum Grav. 39, 055005. [`https://doi.org/10.1088/1361-6382/ac4954`](https://doi.org/10.1088/1361-6382/ac4954)
27. **Wilkinson, M. D. et al. (2016)** — *The FAIR Guiding Principles for scientific data management and stewardship*, Sci. Data 3, 160018. [`https://doi.org/10.1038/sdata.2016.18`](https://doi.org/10.1038/sdata.2016.18)
28. **W3C (2013)** — *PROV-DM: The PROV Data Model*. [`https://www.w3.org/TR/prov-dm/`](https://www.w3.org/TR/prov-dm/)
29. **ASME** — *Verification, Validation, and Uncertainty Quantification (VVUQ)*. [`https://www.asme.org/codes-standards/publications-information/verification-validation-uncertainty`](https://www.asme.org/codes-standards/publications-information/verification-validation-uncertainty)
30. **Taylor & Francis (2026)** — *Identifying and characterising uncertainty in digital twin engineering*. [`https://doi.org/10.1080/27525783.2026.2668886`](https://doi.org/10.1080/27525783.2026.2668886)
31. **Shilina, S. (2025)** — *DeScAI: the convergence of decentralized science and artificial intelligence*, Front. Blockchain 8, 1657050. [`https://doi.org/10.3389/fbloc.2025.1657050`](https://doi.org/10.3389/fbloc.2025.1657050)
32. **White House OSTP (2022)** — *Ensuring Free, Immediate, and Equitable Access to Federally Funded Research*. [`https://bidenwhitehouse.archives.gov/wp-content/uploads/2022/08/08-2022-OSTP-Public-Access-Memo.pdf`](https://bidenwhitehouse.archives.gov/wp-content/uploads/2022/08/08-2022-OSTP-Public-Access-Memo.pdf)
33. **Project S.P.H.E.R.E. (2026-10-23)** — *Protocol LOC-1 Preregistration (OSF)*. [`https://osf.io/5b6mj/overview`](https://osf.io/5b6mj/overview)
34. **Goodman, M. P. (2026-10-22)** — *Project S.P.H.E.R.E. Technical Whitepaper v1.0 (Zenodo archive; superseded by v2.0)*. [`https://doi.org/10.5281/zenodo.23583932`](https://doi.org/10.5281/zenodo.23583932)
