# SPHERE-WP-001 v2.3 — FINAL CANDIDATE FOR AUTHOR SIGN-OFF

## LOC-1: A Pre-Results Test for a Position-Associated Resonance Residual in a Thin Hollow Copper Sphere

**Author:** Michael P. Goodman (ORCID 0009-0008-3796-5857)  
**Organization:** SPHERE Research, LLC  
**Version:** 2.3 (final candidate; becomes the release version only on author exact-text sign-off)  
**Date:** 2026-12-20  
**Document status:** **FINAL CANDIDATE — PENDING AUTHOR EXACT-TEXT SIGN-OFF. Not yet a release; do not publish, deposit, or circulate as a published version until that sign-off is recorded.** Pre-results. Decisions marked **RECOMMENDED FOR SIGN-OFF** in this candidate (swap kinematics, A/B pilot rule, budget framing, vacuum operating-point rule, estimator defaults) become adopted only when the author signs the accompanying approval packet; decisions marked **FROZEN** were approved 2026-12-19.  
**Registration:** OSF project osf.io/5b6mj. Sealed historical LOC-1 registration: osf.io/pd3st. **Identifiers — verify before publish:** the ORCID, OSF identifiers, Zenodo DOI, and every reference DOI/URL in this candidate must be checked before any publication to confirm that each resolves, belongs to the stated person/project/version, and is cited for the correct version; record checker and date. They were not verified by the automated review that produced this candidate.  
**Archive note:** Zenodo DOI 10.5281/zenodo.23583932 is stated to apply to v1.0 only. It does not archive v2.0, v2.1, v2.2, or this v2.3 candidate (verify before publish, above).  
**License:** CC BY 4.0 for this document.

---

> ### Epistemic and funding ledger (authoritative status summary)
> * **Hardware and data:** No physical LOC-1 measurement has been taken. No laboratory, platform, chamber, sphere, or instrument is owned or built. Every architecture, figure, and performance value below is a planned specification, requirement, or planning estimate — not demonstrated performance.
> * **Funding and costing:** **$0** has been raised as of 2026-12-20. Earlier $10k readiness and $50k staged figures are superseded planning figures: not a budget cap, not a design constraint, and not asserted to cover the twin build. **RECOMMENDED FOR SIGN-OFF (budget framing):** a public-price floor of approximately **$105,000–$123,000** has been identified for the twin design, **excluding quote-only items** (two chambers, LDV pair, mu-metal, sphere fabrication). That floor is not a total budget, not a vendor quote, and not a funding ask. The completed twin design is to be independently re-costed from vendor quotes by category after design freeze (Section 10, Gate 2), funding is staged (qualification first; confirmatory build only after Gate 1–6 evidence), and the ask is set from the re-costed figure.
> * **Registration boundary:** This candidate post-dates the sealed historical OSF registration (osf.io/pd3st; verify before publish) and does not amend it. A formal **LOC-1A** amendment must be filed before any confirmatory data collection.
> * **Swap kinematics — RECOMMENDED FOR SIGN-OFF:** whole-platform exchange on a common rail/translation system (Section 4.4, option 1): each complete sealed platform moves between lab positions A and B, so vacuum and shielding are never broken for a swap and a stable sphere-plus-platform offset cancels in the Section 3 estimator. Dimensioned envelope, transport/settling disturbance, and sham-move controls remain Gate 1 qualification evidence; if Gate 1 shows whole-platform exchange is not buildable at the pilot separations, the design returns for a new decision rather than silently switching kinematics.

## Abstract

LOC-1 is a proposed twin-platform differential resonance experiment. Two nominally identical controlled measurement platforms will each hold a nominally identical thin hollow copper sphere. Each planned platform combines seismic and vibration damping, a fully enclosed double Faraday-layered enclosure, a $10^{-7}$ mbar-class UHV chamber, and a piezo/flexure vacuum positioner with independent position metrology that places its sphere at programmed coordinates. The experiment will test whether the measured resonant frequencies of the two spheres differ, beyond a pre-registered smallest effect size of interest, when the spheres are simultaneously assigned to two programmed positions, A and B, and the assignments are then swapped in a pre-registered logical time sequence.

The twin design addresses a time confound in any sequential single-sphere design: Earth rotation, Earth orbital motion, and the motion of the solar system change the apparatus's absolute position from moment to moment, so a measurement at A followed later by a measurement at B cannot separate a hypothesized position-associated frequency difference from a change between the two measurement epochs. Simultaneous, synchronized measurement of both spheres makes the Earth-motion state, and other common environmental drift, common to both channels at each epoch, so that it cancels to first order in the paired difference. It does not stop or shield Earth motion, and residual effects from finite separation, inter-enclosure gradients, and imperfect synchronization remain systematics to be bounded in qualification.

The frozen basis (v2.1, approved 2026-12-19) freezes the sphere geometry at 4 inches outside diameter with a 1/16-inch wall and identifies the spheroidal breathing mode, with a planning estimate near 21 kHz, as the candidate primary mode; the measured mode identity remains **QUALIFICATION-GATED** pending finite-element modeling and an experimental modal survey. The operating frequency and acceptance band are not frozen: they must be established by finite-element modeling and an experimental modal survey during qualification, then filed before any confirmatory data collection. **FROZEN architecture (approved 2026-12-19):** the twin platforms sit side by side in a common laboratory frame; positions A and B are at the same height with matched sphere seam azimuth, sphere 1 at A and sphere 2 at B in one assignment and swapped in the other, starting at 0.40 m inter-sphere separation. Vacuum is $10^{-7}$ mbar-class ultra-high vacuum (UHV), matched between chambers, with metal seals, bakeable in-vacuum materials, and a default-deny in-vacuum polymer rule (Section 4.3). Each platform has a double, independently closed Faraday enclosure with staggered, filtered penetrations and fiber-optic data egress; electrostatic non-contact excitation; a minimal-contact, nominally identical support; and a piezo/flexure vacuum positioner with independent position metrology and a repeatability requirement of $\le 1\ \mu$m to be demonstrated in vacuum under load. Both channels share a single simultaneous-sampling DAQ on a common clock at $\ge 250$ kS/s per channel with GPS-disciplined-oscillator (GPSDO) timestamps. **QUALIFICATION-GATED:** the confirmatory A/B separation (pilot scaling at 0.2/0.4/0.8 m, then one value frozen in LOC-1A before confirmatory data), operating pressure and inter-chamber pressure-difference limit, shielding-effectiveness and thermal-gradient halt thresholds, maximum synchronization skew and drift budget, the smallest effect size of interest $\delta$, sample size, and every numeric control threshold. Nothing gated is claimed as achieved performance.

No physical LOC-1 measurement has been taken. No laboratory, platform, chamber, or instrument is owned or built, and $0 has been raised as of 2026-12-20. The twin platform is a planned design, not existing hardware. The twin design is the design: the budget will be adjusted to the completed design by independent re-costing from vendor quotes after design freeze, and staged funding will be revised to the re-costed figure. Earlier readiness/staging figures are superseded planning figures, not a cap or constraint that blocks or shrinks the design, and no price is asserted in this version. This document is a proposal, correction, and qualification plan. It is not evidence for or against the motivating hypothesis, and it reports no result.

This v2.3 text is a **proposed final candidate**, built on the full v2.1 text (so detail dropped in the shorter v2.2 patched draft is restored) with the approved-direction v2.2 patches re-applied in corrected form: a consolidated status ledger, a proposed paired log-frequency estimator with a four-outcome equivalence decision rule (Section 3), a mechanical-envelope clearance note (Section 4.4), an explicit in-vacuum polymer exclusion with a default-deny exception rule (Section 4.3), a paired-versus-two-sample sample-size clarification (Section 8), a finite-element verification flag for the classical mode estimate (Section 5.1), a null/equivalence publication commitment (Section 10, Gate 11), and dependency ordering of open items (Section 14.2). The recommended resolutions carried into this final candidate for author sign-off are: whole-platform rail exchange for swap kinematics (Section 4.4), a buildable-separation pilot rule centered on 0.40 m (Section 4.4), the $105,000–$123,000 public-price floor framing with staged qualification-first funding (ledger above), a $10^{-7}$ mbar-class design target with a qualification-gated operating point (Section 4.3), and the Section 3 estimator defaults (log estimand, equal block weights, missing-block rule, block-level variance, four-outcome decision rule). Qualification-gated numerics (SESOI $\delta$, sample size, uncertainty budget, thresholds, mode/band) remain gated and are not resolved by sign-off of this document.

The geometry and platform design post-date the sealed historical OSF registration. They therefore do not retroactively amend that registration. A formal LOC-1A update must be filed, with the frozen geometry, the Gate 1 swap-kinematics decision, platform and position definitions, measured mode and band, numeric effect-size and sample-size justification, final estimator and its variance/missing-data rules, uncertainty budget, and control thresholds, before confirmatory data are collected under this design.

**Keywords:** spherical shell; breathing mode; resonance metrology; twin differential measurement; vacuum chamber; Faraday enclosure; laser Doppler vibrometry; preregistration; equivalence testing; uncertainty budget; qualification

## 1. Status and scope

Pre-results, and proposed: this is a final candidate, not an approved or published version. No physical LOC-1 measurement has been taken, no laboratory, platform, chamber, sphere, or instrument is owned or built, and $0 has been raised as of 2026-12-20. The twin controlled measurement platform described in this version is planned, not owned or built. This document is a proposal and qualification plan, not evidence for or against the motivating hypothesis.

SPHERE is the Spatial Positioning Harmonic Empirical Resonance Experiment. LOC-1 asks one narrow question:

> After the controls and corrections specified in a filed confirmatory protocol, is there a reproducible position-associated difference in the selected resonant frequency between programmed positions A and B, estimated from simultaneous paired measurements of two nominally identical spheres in two nominally identical platforms with swapped assignments, that exceeds both the pre-registered smallest effect size of interest and the demonstrated systematics floor?

Standard physics predicts no intrinsic frequency difference for an equal-height horizontal position change of this kind. Thermal, mounting, gas-loading, handling, excitation, positioning, enclosure, and estimator effects are expected to be far larger than any small residual of interest unless they are measured and controlled. A candidate residual, if one were ever observed, would therefore require artifact challenge and independent replication before any physical interpretation.

Earth motion is treated in this design as a confound to be controlled, not as an established cause of frequency change. Because Earth rotation, orbital motion, and solar-system motion continually change the absolute position of the apparatus, sequential measurements at A and then at B would confound position with epoch under the hypothesis being tested: if a locational frequency existed and varied with absolute position, it could differ at every measurement interval. The twin design therefore measures both spheres at the same calibrated, synchronized epochs in a fixed logical time sequence, so the Earth-motion state is common to both channels and cancels to first order in their difference (Sections 4.3-4.5). This cancellation is first-order only; it is not a claim that Earth motion has been eliminated or that any locational effect has been shown to exist.

LOC-1 does not test movement, propulsion, consciousness, or energy generation. No result from LOC-1 will be presented as supporting claims of those kinds, or any specific mechanism.

## 2. Version history and amendment status

### 2.1 What v2.3 proposes, and the v2.1 basis it builds on

Version 2.3 is a proposed final candidate. It makes no new empirical claim and adopts no new decision. Relative to v2.1 it proposes to: (a) restore, by using the full v2.1 text as its base, detail that the shorter v2.2 patched draft dropped; (b) consolidate the pre-results / $0 / unbuilt status into the ledger above; (c) state a proposed paired log-frequency estimator — with its estimand defined on the log scale, block and missing-epoch rules, and a block-level variance — and a four-outcome TOST/NHST decision rule, all conditional on the unresolved Gate 1 swap-kinematics decision (Sections 3, 4.4); (d) flag the mechanical-envelope clearance constraint and the swap-kinematics ambiguity explicitly instead of treating either as resolved (Section 4.4); (e) close the polymer loophole with a default-deny materials rule covering subcomponents, coatings, adhesives, insulation, and lubricants (Section 4.3); (f) normalize spelling to US English (fiber, center, modeling, neighboring, labeled, analyzed) and correct "peaking" to "peeking" for optional stopping (Section 8); (g) use "nominally identical" wherever sphere/platform identity is a specification rather than a demonstrated property; (h) add a verify-before-publish requirement for all identifiers; and (i) add a null/equivalence publication commitment and dependency ordering of open items (Sections 10, 14.2). Wording such as "exact estimator" or "resolves the clearance constraint" in v2.2 is **not** carried forward: nothing in (a)–(i) is exact or resolved until the relevant gate evidence exists and the author approves a release version.

The v2.1 basis was a correction and geometry-freeze release. In particular, it:

1. supersedes the earlier compact-shell geometry and the earlier higher-frequency selection criterion;
2. freezes the nominal sphere geometry specified in Section 4, for both spheres in the twin design;
3. replaces a frequency criterion inherited from an earlier design choice with a measured-mode requirement: the candidate breathing mode must be found, identified, and bounded by qualification measurements;
4. supersedes any earlier single-sphere, open-air, sequential A-then-B apparatus concept with the planned twin controlled measurement platform of Section 4.3: two nominally identical setups, each with seismic/vibration damping, a fully enclosed double Faraday-layered enclosure, a $10^{-7}$ mbar-class UHV chamber, and a piezo/flexure vacuum positioner, measured simultaneously at synchronized epochs. Any earlier flat-surface apparatus description is historical only and is not the LOC-1 apparatus;
5. records the architecture decisions approved 2026-12-19 as **FROZEN** (common-frame side-by-side A/B geometry starting at 0.40 m inter-sphere separation; $10^{-7}$ mbar-class matched UHV with metal seals, bakeable materials, and a default-deny in-vacuum polymer rule; double independently closed Faraday enclosures with staggered filtered penetrations and fiber egress; electrostatic non-contact excitation with minimal-contact nominally identical supports; piezo/flexure vacuum positioners with independent metrology and a $\le 1\ \mu$m repeatability requirement; a single simultaneous DAQ, common clock, $\ge 250$ kS/s per channel, GPSDO timestamps; symmetric thermal management; and the ABBA/swap/sham control architecture of Section 7), while marking values that require qualification evidence as **QUALIFICATION-GATED** for LOC-1A (confirmatory separation after 0.2/0.4/0.8 m pilot scaling, pressure and pressure-difference limit, operating frequency and band, $\delta$, sample size, numeric uncertainty budget, skew/drift and gradient limits, and control thresholds); and
6. corrects archive statements so that the v1.0 Zenodo DOI is not represented as archiving any later version.

### 2.2 Relationship to the OSF registration

The sealed historical LOC-1 registration at osf.io/pd3st remains the historical record of the design as registered. The geometry freeze in this version was decided after that registration. Publishing or circulating any later version does not amend the registration, and no statement here should be read as claiming that the frozen geometry was part of the originally registered design. This v2.3 draft itself must not be published or deposited as a release; if a release is later approved, its identifiers must first be verified as required in the header.

Draft Amendment LOC-1A is pending. Confirmatory data collection under this geometry will not begin until a formal OSF update or amendment (LOC-1A) is filed that freezes, at minimum:

- the as-built geometry and fabrication tolerances of both spheres, and their matching tolerances;
- the Gate 1 swap-kinematics decision (Section 4.4): what physically moves, transfer/settling procedure, and which sphere/platform/channel identity offsets the final estimator does and does not cancel, re-derived for the chosen kinematics;
- the twin-platform specification and matching tolerances: damping, double Faraday enclosure, vacuum pressure and stability, positioner repeatability ($\le 1\ \mu$m requirement) and absolute accuracy, and nominally identical measurement hardware;
- the as-built A/B coordinates in the common laboratory frame and the single confirmatory inter-sphere separation frozen after the 0.2/0.4/0.8 m pilot scaling study (Section 4.4; 0.40 m is the frozen starting separation, not yet the frozen confirmatory separation);
- the demonstrated synchronization performance of the frozen single-DAQ/common-clock/GPSDO architecture: maximum permitted timestamp skew, drift budget, integration-window mismatch, and the logical epoch sequence;
- the primary mode as measured in qualification, its identification evidence, and its acceptance band;
- the primary estimand (log-scale, Section 3.1), the final estimator, its block definition, missing-epoch and incomplete-block rules, and its variance estimator;
- the smallest effect size of interest, paired-difference variance, design effect, error rates, power, and sample size in epochs;
- the numeric uncertainty budget;
- every control acceptance threshold and halt rule; and
- the randomization, blinding, exclusion, and analysis rules.

Qualification and pilot measurements taken before that filing are for instrument and procedure development. They will be labeled as such and will not be pooled into a confirmatory dataset.

## 3. Hypotheses, estimand, and proposed estimator

**Status of this section: RECOMMENDED FOR SIGN-OFF as the estimator architecture; numeric parameters remain QUALIFICATION-GATED.** The estimator below formalizes the frozen difference-in-differences architecture (Decision D10) under the recommended whole-platform-exchange kinematics (Section 4.4), under which the identity offset $\Delta_k$ is the combined sphere-plus-platform-plus-channel offset that travels with each sealed platform. LOC-1A must still validate the implementation on synthetic data with known offsets, drift, autocorrelation, and missingness, file the numeric parameters ($\delta$, $\alpha$ values, block size/counts, balance tolerance, weights, variance estimator), and freeze the result before confirmatory data. Nothing here is an "exact estimator" for the as-built apparatus, which does not exist.

### 3.1 Estimand on the log scale

Let the primary estimand be the protocol-defined mean log-frequency position contrast

$$
\lambda \;=\; \mathbb{E}\!\left[\ln f_A - \ln f_B\right],
$$

where $f_A$ and $f_B$ are resonant frequencies measured under the filed protocol at programmed positions A and B after the corrections frozen in LOC-1A, and the expectation is over the filed epoch sequence (Section 4.5). $\lambda$ is dimensionless and will be reported in parts per billion (ppb), where $1\ \mathrm{ppb} = 10^{-9}$ on the log scale. The corresponding fractional contrast is $\exp(\lambda)-1$, which equals $\lambda$ to error $\mathcal{O}(\lambda^2)$; the two must not be conflated in reporting, and the SESOI $\delta$ (Section 8) is defined on the $\lambda$ (log) scale. Defining the estimand directly on the log scale avoids the mismatch in earlier drafts between a ratio-of-means estimand $(\mu_A-\mu_B)/\mu_B$ and a log-difference estimator, which estimate different quantities in general.

$\lambda$ is estimated from simultaneous paired epochs, not from sequential single-sphere visits. At each epoch, one sphere is assigned to A and the other to B; across epochs the assignments are swapped in a pre-registered ABBA-type sequence (Section 4.5), by whatever physical motion Gate 1 selects.

### 3.2 Proposed paired log-frequency difference-in-differences estimator

For each synchronized paired epoch $k$, let $f_{1,k}$ and $f_{2,k}$ be the simultaneous resonant frequencies of sphere 1 and sphere 2 (each in its platform, as defined by the Gate 1 kinematics) after pre-registered corrections, and define

$$
d_k = \ln f_{1,k} - \ln f_{2,k}, \qquad
s_k = \begin{cases} +1 & \text{sphere 1 at A, sphere 2 at B} \\ -1 & \text{sphere 1 at B, sphere 2 at A.} \end{cases}
$$

Under an additive log-scale model $d_k = s_k\lambda + \Delta_k + \varepsilon_k$, where $\Delta_k$ is the sphere/platform/channel identity offset applicable under the chosen kinematics and $\varepsilon_k$ is epoch noise, a balanced ABBA block cancels a *stable* $\Delta_k = \Delta_0$ and, within each simultaneous pair, epoch-common drift including the common Earth-motion state, to first order. Which physical offsets are inside $\Delta_k$ — sphere only, platform only, sphere-plus-platform, channel — is kinematics-dependent (Section 4.4) and must be stated in LOC-1A; drift in $\Delta_k$ across swaps does not cancel under any kinematics and is a residual systematic bounded by the controls of Section 7. ABBA ordering cancels linear-in-time drift only to the extent epoch timing within the block is symmetric as filed; asymmetric timing, settling, or transfer disturbance reintroduces drift aliasing and must be modeled or bounded, not assumed away.

**Block estimator.** A block $b$ is a pre-registered set of epochs (filed size, assignment pattern, and timing) containing $n_{b,+}$ valid epochs with $s_k=+1$ and $n_{b,-}$ valid epochs with $s_k=-1$. The proposed block estimate is

$$
\hat{\lambda}_b \;=\; \tfrac{1}{2}\left(\bar{d}_{b,+} - \bar{d}_{b,-}\right),
$$

where $\bar{d}_{b,+}$ and $\bar{d}_{b,-}$ are the means of $d_k$ over the valid epochs of each assignment in block $b$. (Earlier draft algebra of the form $(1/m)\sum s_k d_k$ is not used: its factor depends on whether $m$ counts epochs or pairs and it silently assumes balance.) The overall estimate is $\hat{\lambda} = \sum_b w_b \hat{\lambda}_b$ over valid blocks, with weights $w_b$ filed in LOC-1A before unblinding: equal block weights are the default proposal. Inverse-variance weights, if used, must be computed only from pre-registered qualification or environmental/SNR quantities, never from confirmatory outcome magnitudes, and their effect must be checked in synthetic validation.

**Missing epochs and incomplete blocks.** If either channel of epoch $k$ fails synchronization, acceptance-band, or halt rules, the whole pair is missing: the surviving channel is never re-paired with another epoch, and no imputation is used in the primary analysis. A block is valid only if both assignments are present at or above filed minimum counts and within a filed balance tolerance; otherwise the block is excluded from the primary estimate under the filed rule, not repaired post hoc. Missingness must be reported by assignment, platform, and cause; differential missingness between assignments, or missingness correlated with environmental or outcome-adjacent quantities, is a gating-control failure (Section 7), because outcome-dependent exclusion can bias $\hat{\lambda}$ even when each exclusion looks individually justified. Replacement epochs, if any, may be collected only under a filed, blinded rule that does not inspect $\hat{\lambda}$ or its sign; optional stopping and peeking are governed by Section 8.

**Variance.** The epoch is the unit of analysis (Section 8), but epochs within a block are not assumed independent. The filed variance estimator must account for within-block autocorrelation, covariance between $\bar{d}_{b,+}$ and $\bar{d}_{b,-}$, swap-to-swap drift of $\Delta_k$, and between-block heterogeneity — for example, a block-level variance from the scatter of $\hat{\lambda}_b$ across blocks (with the number of blocks, not epochs, setting the relevant degrees of freedom), or a filed model/HAC estimator validated on synthetic and qualification data. A naive $\sigma_d/\sqrt{N}$ using a single-epoch paired-difference standard deviation $\sigma_d$ is not sufficient and must not be reported as the standard error unless qualification demonstrates negligible autocorrelation, drift, and block effects. The design effect relative to independent epochs must be reported.

### 3.3 Hypotheses and the four-outcome decision rule

Two distinct questions are pre-registered, with $\delta > 0$ the SESOI on the $\lambda$ scale:

- **Difference (NHST):** $H_0: \lambda = 0$ versus $\lambda \ne 0$, tested two-sided at filed level $\alpha_{\mathrm{NHST}}$.
- **Equivalence (TOST):** $H_{0,\mathrm{eq}}: |\lambda| \ge \delta$ versus $|\lambda| < \delta$, tested by two one-sided tests at filed level $\alpha_{\mathrm{TOST}}$; equivalently, the $(1-2\alpha_{\mathrm{TOST}})$ confidence interval for $\lambda$ lies strictly inside $(-\delta, +\delta)$.

**RECOMMENDED defaults for LOC-1A:** $\alpha_{\mathrm{NHST}} = 0.05$ two-sided (95% interval) and $\alpha_{\mathrm{TOST}} = 0.05$ (90% interval), with a claim that $|\lambda|$ exceeds $\delta$ requiring the 95% interval to lie entirely beyond $+\delta$ or $-\delta$. LOC-1A may file different values only with derived error rates and power; both intervals, both $\alpha$ values, and the multiplicity/error-rate interpretation must be filed in advance. Crossing the two binary outcomes gives **four** possible results, all of which are reportable outcomes:

| NHST ($\lambda=0$) | TOST ($|\lambda|<\delta$) | Interpretation |
|---|---|---|
| Reject | Reject non-equivalence (equivalent) | Statistically distinguishable from zero **and** smaller than $\delta$ in magnitude: a nonzero-but-below-SESOI result. Not a candidate residual at the SESOI scale. |
| Reject | Do not reject | **Candidate residual only in the weak sense** that zero is excluded and equivalence is not established. This alone does **not** show $|\lambda| > \delta$: the interval may still cross $\pm\delta$. A claim of exceeding the SESOI requires the filed interval to lie entirely above $+\delta$ or entirely below $-\delta$. Any candidate requires artifact challenge and independent replication (Gate 11) before physical interpretation. |
| Do not reject | Reject non-equivalence (equivalent) | Equivalence established at the $\delta$ scale: $|\lambda| < \delta$ under the filed rule. This is the informative null/equivalence outcome and is published as such (Gate 11). |
| Do not reject | Do not reject | **Inconclusive:** neither a difference nor equivalence is established (interval too wide). No claim in either direction; reported as inconclusive, not as "no effect." |

A candidate residual is a position-associated observation requiring artifact challenge and independent replication. It is not, by itself, evidence of a locational variable or of any specific mechanism. No numeric value of $\delta$ is claimed in this candidate; Section 8 states the gate that must be satisfied before $\delta$, the $\alpha$ values, and the sample size can be frozen, including power for *both* the NHST and TOST questions and the probability of the inconclusive outcome.

## 4. Frozen geometry and planned twin platform (swap kinematics unresolved — Gate 1)

**Status labels used throughout this candidate.** **FROZEN** means an approved design decision (2026-12-19) that qualification must implement and demonstrate; it is not a claim that hardware exists or performs to specification. **PROPOSED** means text or a patch direction in this final candidate that the author has not adopted as a decision. **QUALIFICATION-GATED** means the value, threshold, or demonstration must come from qualification evidence and be filed in LOC-1A before confirmatory data collection. No gated value may be chosen after inspecting confirmatory outcomes, and no proposed item may be cited as decided.


### 4.1 Sphere geometry (both spheres)

The nominal test-sphere geometry is frozen as follows:

| Parameter | Frozen nominal value |
|---|---:|
| Form | Thin hollow sphere |
| Material | Copper |
| Outside diameter | 4 in (101.6 mm) |
| Wall thickness | 1/16 in (1.5875 mm) |
| Inside span, derived | 3.875 in (98.425 mm) |
| Mid-surface span, derived | 100.0125 mm |
| Mid-surface radius \(R\), derived | 50.00625 mm |
| Wall-to-mid-surface-radius ratio \(t/R\), derived | 0.0317 |

This is a single frozen size. It is not a size range, and confirmatory measurements will not mix spheres of different nominal diameters as if they were the same artifact.

Using a planning density for copper of \(8{,}940\ \mathrm{kg\,m^{-3}}\), the nominal shell mass is approximately 0.446 kg and, using a planning specific heat of \(385\ \mathrm{J\,kg^{-1}\,K^{-1}}\), its heat capacity is approximately 172 J/K. These are planning calculations from the nominal geometry, not measurements of an existing artifact. No sphere conforming to this specification is claimed to exist or to be owned.

The following fabrication details are **not** frozen by this candidate and must be specified and recorded before procurement or fabrication is treated as qualification hardware:

- copper grade, temper, and material certification;
- forming and joining method, including seam location and azimuth marking;
- dimensional tolerances for diameter, roundness, wall thickness, and wall-thickness variation;
- surface finish, cleaning, oxidation control, and any coating or reflective treatment;
- dimensional and wall-thickness metrology method; and
- acceptance limits for rejecting a shell as non-conforming.

Any surface treatment applied to improve optical readout changes mass and possibly surface stress. If such a treatment is used, it is part of the artifact definition and must be included in the uncertainty and control analysis.

Two spheres conforming to this specification are required, one per platform. They must be nominally identical, fabricated to the same specification, and matched within tolerances to be frozen in LOC-1A. Nominal identity does not make their resonant frequencies or systematics nominally identical; residual sphere-to-sphere differences are handled by the swapped-assignment estimator (Section 3) and bounded by the controls of Section 7, not assumed away.

### 4.2 Twin nominally identical setups

The design uses two nominally identical setups — nominally, not exactly: identity is a specification with matching tolerances to be filed and as-built differences to be measured, never an assumed property. Each setup comprises a nominally identical sphere (Section 4.1), nominally identical measurement hardware, and a nominally identical enclosure and positioning system (Section 4.3). There is no separate stationary reference sphere: each platform serves as the other's simultaneous reference, and the roles of A and B swap between platforms across epochs. This replaces the earlier test-plus-stationary-reference arrangement, in which the reference could not share the test sphere's epoch-by-epoch position assignments.

**FROZEN:** the two platforms sit side by side in one common laboratory frame (Section 4.4). Sphere 1 occupies A while sphere 2 occupies B in one assignment; the swapped assignment places sphere 1 at B and sphere 2 at A. Both spheres present the same seam azimuth and orientation at A and at B.

"Nominally identical" is a specification and qualification requirement, not a demonstrated property. Matching tolerances for the spheres, enclosures, vacuum systems, positioners, excitation, readout channels, and environmental sensors must be specified, and the as-built differences measured, before confirmation. Residual inter-platform differences, and especially gradients between the two enclosures, are a leading systematic of this design (Sections 7, 9, 11).

### 4.3 Controlled measurement platform (planned, not owned or built)

The apparatus is a controlled measurement platform, duplicated in twin. Each platform is planned to provide:

- **Seismic and vibration damping:** an isolation/damping stage that attenuates floor and building vibration at the sphere, with its transfer function to be measured in qualification rather than taken from a vendor curve. Damping elements inside or coupled through the vacuum boundary must be assessed for outgassing, creep, and thermal conduction. **QUALIFICATION-GATED:** damping design values and measured transfer functions.
- **Double Faraday enclosure — FROZEN architecture:** two nested conductive shielding layers, each independently closed (its own continuous conductive boundary, seams, and closures; neither layer relies on the other to complete its enclosure), enclosing the sphere and its measurement volume. Penetrations through the two layers are staggered so that no straight, unfiltered path crosses both layers, and every electrical penetration is filtered at the boundary. Data leave the enclosure by fiber optics, not by conductive data cables. Shielding effectiveness is tested as built following IEEE Std 299.1-2013 (enclosures with all dimensions between 0.1 m and 2 m), including every seam, door, feedthrough, and the optical window. Thin conductive layers are weak against low-frequency magnetic fields, so a high-permeability magnetic-shielding layer or equivalent low-frequency magnetic mitigation is a **QUALIFICATION-GATED** consideration: the ambient low-frequency magnetic spectrum inside and outside each enclosure must be surveyed, and LOC-1A must either include the mitigation or record evidence that residual magnetic coupling is negligible against $\delta$. Shielding does not attenuate acoustic, thermal, gravitational, or Earth-motion effects. **QUALIFICATION-GATED:** numeric shielding-effectiveness acceptance thresholds per layer and as built, and the magnetic-mitigation decision.
- **Ultra-high vacuum — FROZEN class and materials rules:** each chamber operates in the $10^{-7}$ mbar class (UHV), matched between the two chambers, to remove gas loading and air-current disturbances. The inter-chamber pressure difference $\Delta p$ is logged every epoch. Seals are metal seals; every in-vacuum material is bakeable and entered in a controlled in-vacuum materials inventory. **Polymer rule — PROPOSED default-deny (closing the named-list loophole):** no polymer or organic material is permitted inside the vacuum boundary, on vacuum-facing surfaces, or in a permeation path into the vacuum, unless a specific exception is filed in LOC-1A before confirmatory data. A short banned list (for example Kapton, PTFE, Viton, epoxies, wet lubricants, uncertified adhesives) is illustrative only and is **not** the rule: compliance is determined by the full inventory, not by absence from a list. The inventory must cover subcomponents and hidden materials — piezo stack insulation and bonding, wire and cable insulation/jackets, feedthrough potting, window bonds and coatings, support pads, sensor packaging, adhesives, lubricants, O-rings, thread-locking compounds, labels, and surface treatments — supported by vendor material declarations or certificates; a component of unknown composition is non-compliant until characterized. Each filed exception must state material identity, mass and exposed area, bakeout compatibility, measured or bounded outgassing, creep/thermal behavior, and frequency/$Q$ back-action, with its contribution entered in the uncertainty budget (Section 9). If a required component (for example a piezo actuator or insulated lead) cannot be obtained polymer-free, the options are redesign or a filed exception at Gate 1 — never a silent waiver, and never re-labeling the material as outside the boundary while it outgasses or permeates into the vacuum. Chamber material, surface treatment, bakeout procedure, pumping method, and leak/outgassing budget are specified together, since outgassing — water before bake, hydrogen from bulk metal after bake — sets the achievable pressure for a given pumping speed. **RECOMMENDED vacuum rule:** design and procure for the $10^{-7}$ mbar class (metal seals, bakeable materials, default-deny polymers), but freeze the *operating* pressure in LOC-1A at the highest pressure at which qualification shows the residual gas-loading frequency shift and its differential component are negligible against $\delta$ (comparing, at minimum, $10^{-6}$ and $10^{-7}$ mbar-class operating points), with the permitted inter-chamber $\Delta p$ limit filed alongside. This keeps the UHV design margin without paying operating cost (bake time, pumping, settling) for pressure the measurement does not need. Until qualification, $10^{-7}$ mbar class is a design target, not demonstrated performance.
- **Piezo/flexure vacuum positioner — FROZEN architecture and requirement:** a piezo-driven flexure positioner, vacuum-compatible with dry lubrication only (no wet lubricants in vacuum), moves the sphere to programmed coordinates. Position is read by independent position metrology, not by commanded steps or actuator voltage alone. **FROZEN requirement, QUALIFICATION-GATED demonstration:** repeatability $\le 1\ \mu$m, demonstrated in vacuum under load, with the same approach direction, same specified motion profile, and same specified settling procedure for every move in both platforms, including heat-matched sham moves (Section 7). Commanded position is not achieved position: absolute accuracy, backlash/hysteresis, settling, metrology calibration, thermal expansion of the positioning chain, and chamber deformation under vacuum load must each be measured. No positioning performance is claimed in this candidate. Note also what the positioner does **not** by itself provide: a positioner inside one platform's enclosure moves its sphere within that enclosure; it does not, without a Gate 1 kinematics decision (Section 4.4), exchange the two spheres between lab-frame positions A and B.
- **Excitation and support — FROZEN method:** electrostatic non-contact excitation through filtered feedthroughs, with drive-level controls and excitation-off sham epochs; the sphere rests on a minimal-contact support nominally identical in both platforms. Support and excitation back-action on frequency and $Q$ must be measured (Section 6.2), not assumed negligible. **QUALIFICATION-GATED:** electrode geometry, drive level, support contact geometry, and measured back-action magnitudes.
- **Thermal management — FROZEN approach:** both platforms share a common thermal environment with symmetric, matched heat loads. Heat-producing items (positioner drive, gauges, electronics) are duty-matched between platforms or switched off during measurement epochs under the same specified schedule, so neither platform receives a systematically different heat input. Differential temperature is logged every epoch, and a gradient halt rule applies (Section 6.4). **QUALIFICATION-GATED:** per-sphere temperature coefficients and the numeric gradient halt threshold.

No platform, chamber, enclosure, positioner, or sphere is owned or built. Every performance attribute in this section is a requirement to be demonstrated in qualification. Costing follows design freeze: the completed twin design will be independently re-costed from vendor quotes and staged funding revised accordingly (Sections 10, 11); no earlier funding figure constrains the design in this section.

### 4.4 Positions A and B and inter-sphere separation

**FROZEN geometry.** Positions A and B are programmed coordinates in a single common laboratory frame. The twin platforms sit side by side. A and B are at the same height, and sphere orientation, seam azimuth, support, excitation geometry, and readout geometry are reproduced to filed tolerances at both positions. In one assignment sphere 1 occupies A and sphere 2 occupies B simultaneously; in the swapped assignment sphere 1 occupies B and sphere 2 occupies A (Sections 4.2, 4.5, 7). The starting inter-sphere separation — center-to-center distance between the two spheres in a simultaneous A/B epoch — is 0.40 m (pilot center; confirmatory separation pending pilot evidence).

**Swap kinematics — RECOMMENDED FOR SIGN-OFF: option 1, whole-platform exchange; Gate 1 must still prove it buildable.** The frozen architecture says sphere 1 and sphere 2 exchange assignments between lab-frame positions A and B, each sphere remaining in its own UHV chamber inside its own double Faraday enclosure, with the platforms side by side. As stated, that does not yet describe a physical motion: if the enclosures are fixed side by side, position A lies inside one enclosure and position B inside the other, so an in-enclosure positioner cannot move a sphere from A to B. On author sign-off, option 1 is the selected kinematics; Gate 1 must document, dimension, and cost it before procurement or pilot, and no offset-cancellation claim is demonstrated until sham-move qualification exists. The alternatives are recorded so the choice is auditable:

1. **Whole-platform exchange:** each complete platform (sphere, chamber, enclosures, positioner, readout) is moved between lab positions A and B. Sphere-plus-platform identity then follows the assignment, so a stable combined offset can cancel in the Section 3 estimator — but moving UHV/Faraday assemblies adds transport disturbance, re-leveling/re-alignment, cable/fiber re-routing, settling, and gradient-history systematics that need sham-move controls.
2. **Sphere exchange between fixed platforms:** spheres are transferred between the two fixed chambers/enclosures. Sphere identity then swaps while platform identity stays with position, so the estimator cancels stable sphere offsets but **not** platform/enclosure gradients, which alias directly into the A-minus-B contrast and must be bounded independently — and transfer presumably breaks vacuum and/or shielding, adding handling, re-pump/bake, oxidation, and re-seating systematics, plus epoch dead time that weakens simultaneity claims across a swap.
3. **Common-envelope / shared-wall layout:** both spheres share a partitioned common vacuum/Faraday envelope with two stages that can cross or exchange coordinates inside it. This changes the meaning of "two independently closed enclosures" and of inter-enclosure gradients, and must be reconciled explicitly with Decisions D3–D4 rather than assumed compatible.
4. **Replicated internal offsets:** A and B are redefined as offset coordinates replicated inside each enclosure. This is **not** the same experiment as exchanging lab-frame positions: the estimand becomes a within-enclosure offset contrast, and adopting it requires an explicit redefinition and amendment, not a reinterpretation of existing text.

For the chosen kinematics, Gate 1/LOC-1A must state: the motion sequence and what breaks or stays sealed; transfer, settling, and re-qualification time per swap; which identity offsets cancel in the final estimator (re-derived, Section 3) and which alias into $\lambda$; sham/transfer controls that reproduce every disturbance without a position contrast; and how simultaneity and ABBA timing symmetry are maintained. Under option 1 the estimator's identity offset is the combined sphere-plus-platform-plus-channel offset, which cancels only insofar as it is stable across transport and settling; that stability is a Gate 1/qualification measurement, not an assumed property. If Gate 1 evidence rejects whole-platform exchange, options 2–4 each require a new author decision and, for options 3–4, an explicit estimand/enclosure amendment.

**Mechanical-envelope clearance — PROPOSED note, not resolved.** At 0.20 m and 0.40 m center-to-center separation, two 0.1016 m-OD spheres leave only about 0.098 m and 0.298 m of surface-to-surface gap, respectively, for both platforms' vacuum walls, flanges, pumps, isolation frames, positioner travel, swap motion (above), and two nested independently closed Faraday layers per platform. Gate 1 must show, with dimensioned layouts for the chosen kinematics, that the pilot separations are physically realizable with all controls intact, or revise the pilot triad to a buildable set in LOC-1A before procurement. This candidate does not resolve the envelope; the v2.2 wording suggesting resolution is not carried forward.

**QUALIFICATION-GATED confirmatory separation.** 0.40 m is the frozen starting and pilot-center separation, not yet the frozen confirmatory separation. Before LOC-1A is filed, a pilot scaling study must qualify the apparatus at buildable separations centered on 0.40 m — nominally 0.2 m, 0.4 m, and 0.8 m, with any separation that the Gate 1 dimensioned envelope shows is not physically realizable with all controls intact replaced by the nearest buildable separation and the substitution recorded before pilot data are taken — measuring at each separation the paired-difference variance, swap drift, inter-enclosure gradients, and control (sham) distributions. Table-scale separations (6–10 ft) are not the primary design: they enlarge inter-enclosure environmental gradients, transport disturbance, and cost without a scaling law predicting a larger residual; a larger separation may be added as a later filed amendment only. Exactly one separation is then frozen in LOC-1A, before any confirmatory data collection, with the pilot evidence and the reason for the choice recorded. The separation may not be changed after inspecting confirmatory outcomes, and pilot data at any separation are qualification data, not confirmatory data, and are not pooled into a confirmatory dataset.

No quantitative scaling law is available that predicts how a hypothesized position-associated residual would vary with separation, so the pilot study qualifies measurement performance versus separation; it cannot identify a separation at which an effect should be largest, and pilot outcomes must not be used to select the separation that maximizes an apparent residual. Accordingly:

- a null or equivalence result at the frozen separation would not rule out a residual at a different separation;
- a candidate residual at the frozen separation would not establish how the residual scales with separation; and
- any future change of separation requires a new filed amendment and new confirmatory data.

### 4.5 Earth motion, synchronization, and the logical time sequence

Earth rotation, orbital motion, and solar-system motion continually change the absolute position of both platforms. Under the hypothesis being tested, a locational frequency could therefore differ at every measurement interval, and no sequential design can hold the epoch fixed while changing position. The twin design responds to this in three ways:

1. **Simultaneity.** Both spheres are measured over the same, matched integration windows at each epoch, so both share the same Earth-motion state and the same common environmental drift. In the paired difference, common-mode terms cancel to first order.
2. **Synchronized timestamps — FROZEN architecture.** Both channels are acquired by a single simultaneous-sampling DAQ on a common clock (Section 6.3), so there are not two independent clocks to reconcile; every record carries GPSDO-disciplined timestamps. The maximum permitted residual skew, drift budget, and window mismatch are **QUALIFICATION-GATED** numeric limits filed in LOC-1A and verified by a common-signal test in every block. Synchronization is the design goal, never literally exact; the achieved skew and jitter are finite, must be measured, and enter the uncertainty budget. A timestamp offset between channels reintroduces exactly the epoch confound the design exists to remove, scaled by the rate of change of any epoch-dependent term.
3. **Logical time sequence.** Epochs carry monotonic sequence numbers in a pre-registered order: simultaneous A/B assignment, swapped B/A assignment, and ABBA repetition, interleaved with sham epochs (Section 7). Assignment order is balanced against time (subject to the Gate 1 kinematics: transfer/settling intervals are not measurement epochs, their duration and disturbance are logged, and any asymmetry they introduce into ABBA timing is filed and bounded) so that linear drift and slow Earth-motion phase change do not alias into the A-minus-B contrast. Records are analyzed in sequence order; epochs may not be reordered, dropped, or re-paired after outcomes are inspected, except under exclusion rules filed in advance.

First-order cancellation has stated limits. The two spheres occupy different coordinates, so any genuinely position-dependent term is the signal, not a cancelled common mode; gradients of temperature, pressure, vibration, and electromagnetic field between the two enclosures do not cancel; and averaging over epochs samples a range of Earth-motion phases rather than measuring at one frozen absolute position. The design estimates a position contrast averaged over the sampled epochs under the filed sequence. It does not measure an absolute locational frequency at a single instant, and no result will be described that way.

## 5. Candidate mode and frequency band

### 5.1 Breathing-mode estimate

The candidate primary mode is the spheroidal breathing mode (\(\ell = 0\)) of the frozen shell. For a thin spherical shell, the classical planning estimate is

\[
f_0 \approx \frac{1}{2\pi R}\sqrt{\frac{2E}{\rho(1-\nu)}},
\]

where \(R\) is the mid-surface radius, \(E\) is Young's modulus, \(\rho\) is density, and \(\nu\) is Poisson's ratio.

For the frozen geometry, this estimate is near 21 kHz. The estimate is sensitive to the modulus actually realized after forming, joining, and any heat treatment. For illustration, with \(R = 50.00625\) mm, \(\rho = 8{,}940\ \mathrm{kg\,m^{-3}}\), and \(\nu = 0.34\), the formula gives approximately 20.0 kHz at \(E = 117\) GPa and approximately 21.1 kHz at \(E = 130\) GPa. These values are planning estimates only. They are not measurements, and neither value is a promised operating frequency. **PROPOSED audit flag:** the classical thin-shell formula is not to be relied on analytically for the as-built shell — finite wall thickness ($t/R \approx 0.032$), seam stiffness, support coupling, and forming/joining effects shift the eigenfrequency and may split or mix modes — so 3D finite-element modeling (Gate 3) and an experimental modal survey (Gate 6) must verify the mode identity, frequency, and coefficient before any band is filed.

### 5.2 What is frozen and what is not

The geometry is frozen. The operating frequency and acceptance band are not.

Before LOC-1A can be filed, qualification must establish, by finite-element modeling and experimental modal survey:

- that an isolated breathing mode exists in the as-built artifact;
- how it is distinguished from neighboring flexural modes and from split or degenerate mode multiplets;
- its measured frequency, quality factor \(Q\), and linewidth;
- its sensitivity to support, suspension, excitation, readout spot position, orientation, and seam azimuth;
- the frequency-estimator bias and variance at the qualification-measured \(Q\) and signal-to-noise ratio; and
- a numeric acceptance band outside which an epoch is invalid or confirmation halts under a pre-registered rule;
- the mode frequency, $Q$, and linewidth in the operating vacuum, since removing gas loading changes both frequency and damping relative to air, and the support and positioner become the dominant mechanical loss and conduction paths; and
- that both spheres exhibit the identified mode within a common acceptance band, since the paired estimator requires the same mode in both platforms at every epoch.

No confirmatory claim will use a mode outside its frozen band. If qualification does not find an isolated, identifiable, support-insensitive-enough breathing mode, the design must be revised and re-filed before confirmation; a different mode will not be substituted after confirmatory data are inspected.

## 6. Measurement chain requirements

No instrument is owned or selected, and no platform is built. Vendor or model names, if mentioned in project materials outside this document, are illustrative only unless a procurement record states otherwise. This section states requirements that a future measurement chain must demonstrate in qualification. The chain is duplicated in nominally identical form in both platforms, and "full-scope" measurement at each epoch means, for both spheres simultaneously: resonant frequency, $Q$, amplitude and phase; sphere, chamber, and positioner temperatures; chamber pressure; vibration at the platform; electromagnetic environment inside and outside the enclosure; commanded and independently measured position; excitation level; and synchronized timestamps with sequence number. A channel that records only frequency, without the environmental and positioning record needed to challenge it, does not meet this specification.

### 6.1 Readout

Laser Doppler vibrometry (LDV) is the proposed primary readout, with any electrical or acoustic channel treated as diagnostic unless LOC-1A states otherwise.

A candidate mode near 21 kHz lies within the typical 0.4 Hz to 50 kHz scope of ISO 16063-41:2011 for calibration of vibration and shock measuring instruments. That removes the standards-scope gap that would apply to a substantially higher operating frequency, but it does not by itself confer traceability on a future LOC-1 measurement. Qualification must still demonstrate:

- calibration of the complete readout chain at or near the operating frequency;
- velocity or displacement amplitude calibration and demodulator verification, including synthetic-Doppler or equivalent known-signal injection where applicable;
- noise floor and speckle behavior on the curved copper surface at the actual spot size, angle, and standoff;
- sensitivity to spot position, sphere orientation, and surface condition;
- channel-to-channel gain, phase, and delay differences, tested by channel swap; and
- a known-frequency phantom or equivalent end-to-end check of the frequency estimator.

Frequency traceability through the timebase and amplitude calibration of the vibrometer are separate requirements. An accurate clock does not by itself validate mode identification or estimator bias.

Optical access is in direct tension with the enclosure design, and its resolution is **FROZEN** as follows. Each platform has one small, thick, wedged optical window for the LDV beam: small aperture to minimize the shielding and vacuum-boundary opening, thick for stiffness against pressure load and vibration, wedged to suppress etalon reflections, with a conductive coating bonded through 360° to the enclosure layer it penetrates so the coating continues the shielding boundary. A reference beam measures window motion, and window-motion subtraction is applied to the sphere channel; the residual after subtraction, not the raw window motion, enters the uncertainty budget. The two platforms' windows, coatings, bonds, and reference-beam geometry are matched within filed tolerances. **PROPOSED caveat:** reference-beam subtraction cancels window motion only to the extent the reference and interrogation beams share footprint, incidence angle, and optical path; non-common-path speckle, angular leverage, and coating/bond differences leave a residual that must be measured and budgeted, not assumed to vanish. **QUALIFICATION-GATED:** window dimensions, material, coating sheet resistance and bond method, reference-beam implementation, and the demonstrated window-motion subtraction residual, each verified in the as-built IEEE Std 299.1-2013 shielding test and in modal qualification. Readout electronics remain outside the shielded vacuum volume; data egress is by fiber (Section 4.3).

### 6.2 Excitation and support

The breathing mode displaces the shell surface radially everywhere; it has no nodal point at which the sphere can be supported without perturbing the mode. Excitation and support are therefore part of the measurement, not neutral accessories. The support is also part of the positioning chain: whatever holds the sphere is what the piezo/flexure positioner moves, so support stiffness, contact geometry, and settling after each move directly affect both achieved position and measured frequency.

**FROZEN excitation and support.** Excitation is electrostatic and non-contact: electrodes drive the shell through filtered feedthroughs, so no contacting actuator mass-loads or stiffness-loads the mode and no acoustic path is needed inside the vacuum. Drive level is controlled and logged, drive-level dependence is measured, and excitation-off sham epochs are part of every block (Section 7), so any drive-correlated frequency shift is measured rather than assumed absent. The sphere rests on a minimal-contact support, nominally identical in geometry and material in both platforms and at both positions (matched within filed tolerances; as-built differences measured); because the support is also what the positioner moves, its contact geometry, stiffness, and settling after each move are part of the measurement. Support and excitation back-action on frequency and $Q$ — including electrode forces, charging, alignment sensitivity, electromagnetic leakage through the filtered feedthroughs, and support contact repeatability across moves, epochs, and platforms — must be measured in qualification and entered in the uncertainty budget. **QUALIFICATION-GATED:** electrode geometry and gap, drive level and linearity limits, support contact design, settling time, and the measured back-action magnitudes, all frozen numerically in LOC-1A.

Vacuum operation changes the mode itself. Removing gas loading shifts the resonant frequency and raises $Q$ by removing gas damping, leaving support, material, and thermoelastic losses dominant; a higher $Q$ narrows the linewidth and lengthens ring-down and settling times, which interacts with epoch duration and the logical sequence. Vacuum also removes convective thermal coupling, so the sphere exchanges heat mainly by radiation and by conduction through its support, slowing thermal equilibration after handling, positioner motion, and excitation. Mode frequency, $Q$, and thermal behavior measured in air therefore do not qualify the vacuum operating point; qualification measurements must be made at the operating pressure.

### 6.3 Data acquisition and timing

At a planning frequency near 21 kHz, one period is approximately 47.6 µs. The Nyquist floor for sampling a 21 kHz signal is therefore above 42 kS/s, but that floor is not an adequate design specification.

**FROZEN acquisition architecture:** a single DAQ samples both platform channels simultaneously on one common clock, at no less than 250 kS/s per channel (approximately 11.9 samples per cycle at 21 kHz), with matched integration windows and GPSDO-disciplined timestamps on every record. A common-signal test — the same known signal injected into both channels — is run in every block to measure residual inter-channel skew and drift in situ. Raw time-series records are retained for every epoch (below). **QUALIFICATION-GATED:** the sample rate at or above the 250 kS/s floor, resolution, input range, anti-alias filter, record length, and the numeric maximum-skew and drift budgets, frozen in LOC-1A from measured signal-to-noise ratio, linewidth, estimator performance, common-signal results, and alias testing. None of this is claimed as a property of owned equipment.

Qualification must measure, rather than assume, with timebase stability reported by an appropriate measure such as Allan deviation following NIST SP 1065, and any distributed-clock implementation (e.g. IEEE 1588 Precision Time Protocol with hardware timestamping, or a GPS-disciplined/atomic reference) verified end-to-end for sample-window alignment, not merely clock agreement:

- simultaneous-sampling skew between the two channels of the single DAQ, end to end, including cable, filter, and timestamping delays, measured by the per-block common-signal test against the LOC-1A maximum-skew and drift budgets;
- integration-window alignment and duration match between platforms at each epoch;
- anti-alias filter cutoff, passband ripple, and group delay;
- trigger delay and jitter;
- timebase accuracy and stability over an epoch and over a full block, reported with an appropriate stability measure such as Allan deviation;
- alias response to out-of-band excitation and environmental signals; and
- end-to-end estimator bias on synthetic signals with known frequency, linewidth, noise, and drift.

Raw time-series records, acquisition settings, environmental and positioning logs, synchronized timestamps, epoch sequence numbers, and estimator code version will be retained for every epoch and both platforms so that the primary analysis can be reproduced and audited. Any epoch in which either platform's record is missing, unsynchronized beyond the filed tolerance, or out of its acceptance band is handled only under the exclusion rules filed in advance; the surviving platform's record may not be re-paired with a different epoch.

### 6.4 Thermal sensitivity

Temperature is expected to be a dominant systematic. For planning, the fractional temperature coefficient of the breathing-mode frequency is taken to be of order (copper-class value: half the modulus temperature coefficient, approximately $-3.6\times10^{-4}\,\mathrm{K^{-1}}$, minus the linear expansion coefficient, approximately $1.65\times10^{-5}\,\mathrm{K^{-1}}$; an earlier $-1.0\times10^{-4}\,\mathrm{K^{-1}}$ planning value understated this and is superseded; each sphere's coefficient is measured in qualification regardless)

\[
\frac{1}{f}\frac{df}{dT} \approx -2.0 \times 10^{-4}\ \mathrm{K^{-1}},
\]

equivalent to approximately \(-200\) ppb per millikelvin of differential temperature change. At 21 kHz this is approximately \(-4.2\) Hz/K.

The scale of the problem follows directly. Without correction, a differential temperature error of 0.01 mK corresponds to approximately 2 ppb, 0.1 mK to approximately 20 ppb, 1 mK to approximately 200 ppb, and 10 mK to approximately 2 ppm. These are planning equivalences, not a demonstrated thermal performance.

The larger frozen shell has greater thermal mass than a compact shell and will therefore respond more slowly to some disturbances, but that does not remove differential gradients, handling heat, drive heating, or lag between a temperature sensor and the shell. Chamber-wall or mount temperature is not shell temperature. The vacuum chamber is intended to improve thermal stability by removing air currents and convective coupling, but it also slows equilibration: heat deposited by positioner motion, excitation, and any in-vacuum electronics leaves mainly by radiation and support conduction, so thermal settling after each position change may be long and may differ between the two enclosures. A temperature difference between the two enclosures, or between the two spheres at the same epoch, maps directly into a false paired difference at approximately 200 ppb per millikelvin; inter-enclosure thermal gradients are therefore a first-order systematic of the twin design, not a detail.

Qualification must therefore measure, for each artifact:

- its own frequency-versus-temperature coefficient over the operating range;
- thermal settling time after handling, positioning, and excitation;
- the relationship between shell temperature and every temperature sensor used for correction;
- gradients between positions A and B, between the two enclosures, and between the two spheres at simultaneous epochs, including positioner and excitation heat loads; and
- the residual thermal contribution to \(\lambda\) after the pre-registered correction.

**FROZEN thermal approach** (Section 4.3): a common thermal environment for both platforms, symmetric construction, and matched heat loads — positioner drive, pressure gauges, and electronics are duty-matched between platforms or off during measurement epochs on the same specified schedule, with heat-matched sham moves so a move deposits the same heat in both platforms. Each sphere's own frequency-versus-temperature coefficient is measured in qualification and used for its correction; differential temperature between the spheres and between the enclosures is logged every epoch; and confirmation halts when the differential gradient exceeds the **QUALIFICATION-GATED** halt threshold filed in LOC-1A.

No ppb-scale claim will be made unless the demonstrated differential thermal uncertainty supports it.

## 7. Controls

**FROZEN control architecture; QUALIFICATION-GATED numeric acceptance rules.** The control set below is part of the design, not an optional menu. Its numeric acceptance thresholds remain gated on qualification data and the frozen $\delta$. Controls to be specified in LOC-1A include, as applicable:

- **Simultaneous A/B and swapped B/A epochs** in ABBA order, the core assignment sequence of Section 4.5;
- **same-position sham epochs:** both spheres assigned to the same nominal coordinate (A/A and B/B), for which the paired difference must be consistent with the residual sphere-plus-platform offset and its drift;
- **move-and-return sham:** each positioner executes a full move away and back to the same coordinate, testing positioner repeatability, hysteresis, settling, and move-induced heating without a position contrast;
- zero-move repeats without a position change;
- rotation of each sphere, including seam-azimuth variation, in both platforms;
- **assignment swap** (which platform holds A) as part of every block, and, where hardware permits, **physical sphere swap** between platforms and readout channel swap, to separate sphere identity, platform identity, and channel identity;
- dummy or non-resonant artifact checks in each platform;
- excitation-off sham epochs and drive-level checks in both platforms (electrostatic drive, Section 6.2);
- heat-matched sham moves and gauge/electronics duty-matched or off epochs, so thermal load is matched when no position contrast is present (Sections 4.3, 6.4);
- per-block common-signal synchronization test on the single DAQ (Section 6.3);
- vacuum pressure, temperature, vibration, acoustic, and electromagnetic environment logging inside and outside each enclosure, with inter-enclosure differences reported per epoch;
- synchronization checks: injected common timing signals and known-frequency phantom signals recorded simultaneously by both platforms; and
- synthetic-signal and known-frequency phantom checks of the full analysis pipeline, including known-offset/drift/missingness simulations for the Section 3 estimator;
- **swap/transfer shams matched to the Gate 1 kinematics** (Section 4.4): every motion, transfer, re-seating, re-pump, or re-alignment disturbance reproduced without a position contrast, so transfer disturbance is measured rather than aliased into $\lambda$; and
- missing-epoch monitoring by assignment, platform, and cause, with a filed differential-missingness halt rule (Section 3.2).

Each control must have a pre-registered numeric acceptance rule tied to $\delta$, a stated consequence for failure, and a rule for whether data may be pooled after requalification. Failure of a gating control halts confirmation. Data collected before and after a failed control and requalification will not be pooled unless the filed protocol explicitly permits pooling under stated conditions.

All control acceptance thresholds remain **TBD**. This candidate does not invent numeric thresholds for them. They must be set from qualification data and the frozen $\delta$, then filed in LOC-1A before confirmatory data collection.

**FROZEN:** epoch order is randomized within the ABBA/block constraints, assignments are concealed from the analyst, and analysis is blinded until the filed unblinding step. **QUALIFICATION-GATED (filed in LOC-1A):** the randomization procedure and seed custody, allocation concealment mechanism, analyst blinding implementation, key custody, and the unblinding log. The operator and the analyst roles, and any case in which the same person holds both, must be disclosed in the filed protocol.

## 8. SESOI, power, and sample size

No numeric SESOI, paired-difference variance, design effect, or final sample size is frozen in this candidate.

Confirmatory data collection will not begin until \(\delta\) in ppb, paired-difference standard deviation \(\sigma\) from qualification epochs, the design effect from ABBA blocking and autocorrelation, the significance level \(\alpha\), power, and the number of paired epochs \(N\) are frozen in a filed OSF amendment. $\delta$ is **not frozen** in this candidate and no numeric value is asserted. **QUALIFICATION-GATED route to $\delta$:** qualification must first measure the paired-difference variance across epochs and the swap-to-swap drift of sphere and platform offsets, and demonstrate the systematics floor from the numeric uncertainty budget (Section 9) and control distributions (Section 7). Only then is $\delta$ set, in LOC-1A, with its justification and the factor by which it exceeds the demonstrated systematics floor stated explicitly. A $\delta$ below or comparable to the systematics floor cannot support a confirmatory claim and must not be filed as if it could.

The synchronized paired epoch, not the individual sweep or spectrum within an epoch and not either platform's record alone, is the unit of analysis. Repeated sweeps within an epoch are subsamples and will not be counted as independent epochs. The relevant variance is therefore the variance of the paired, assignment-aligned difference across epochs, including swap-to-swap drift of sphere and platform offsets, which qualification must measure directly; single-platform variance does not determine it.

For scale only, under a simple two-sample normal approximation at two-sided \(\alpha = 0.01\) and 90% power, the required number of observations per position is approximately

\[
n \approx 29.8 \left(\frac{\sigma}{\delta}\right)^2.
\]

On that approximation, 40 observations per position would detect only an effect of approximately \(0.86\sigma\); detecting \(0.5\sigma\) would require approximately 119 observations per position, and detecting \(0.25\sigma\) would require approximately 477 observations per position. This two-sample form is illustrative only: the twin paired design has a different variance structure: for a paired-difference test the leading factor is $1\times$, not $2\times$ — illustratively $N_{\mathrm{eff}} \approx 14.9\,(\sigma_d/\delta)^2$ effective paired epochs at the same $\alpha$ and power, where $\sigma_d$ is the paired-difference standard deviation — **before** inflation for ABBA blocking, autocorrelation/design effect, block-level variance (Section 3.2), missing epochs, and TOST power. The filed calculation must use the measured paired-difference and block-level variance, the ABBA structure, and its autocorrelation, not either illustration. Power must be computed for both questions in Section 3.3 (NHST and TOST) across plausible true values of $\lambda$, including the probability of the inconclusive outcome; equivalence testing may require as many or more epochs depending on the true value of $\lambda$. These numbers illustrate why an epoch count cannot be justified before \(\sigma\) and \(\delta\) are known. They are not a sample-size commitment for LOC-1.

Earlier planning values for \(\alpha\), power, block structure, settling time, and epoch counts do not carry over automatically to the frozen geometry and twin design. Each must be re-justified from qualification data at the qualification-measured mode and filed in LOC-1A. No sequential peeking at confirmatory outcomes and no optional stopping will be used to decide whether to continue sampling unless an alpha-spending or equivalent rule, covering both the NHST and TOST decisions, is filed in advance.

## 9. Uncertainty budget

No numeric combined uncertainty is claimed in this candidate.

Before confirmation, LOC-1A must publish a numeric uncertainty budget for \(\lambda\) following the Guide to the Expression of Uncertainty in Measurement (GUM), with each component's magnitude in ppb, sensitivity coefficient, distribution, Type A or Type B classification, correlation with the paired platform channel, and evidence source. The budget must state the combined standard uncertainty \(u(\lambda)\) at \(k = 1\), the expanded uncertainty \(U\) at \(k = 2\), and the dominant terms. Type A scatter must not be double-counted as Type B uncertainty, and common-mode cancellation may be claimed only for terms demonstrated to be correlated between channels.

At minimum, the budget must address:

- differential temperature between the two spheres and enclosures, and thermal correction residuals, including positioner and excitation heating in vacuum;
- positioner repeatability ($\le 1\ \mu$m requirement) and absolute accuracy, backlash, settling, and chamber deformation under vacuum load;
- support, orientation, and seam-azimuth repeatability in each platform;
- excitation level, heating, electromagnetic leakage, and back-action;
- readout calibration, noise, speckle, spot-position sensitivity, and optical-window motion;
- mode identification, neighboring modes, and estimator bias, in both spheres;
- timebase, inter-platform synchronization skew, integration-window mismatch, filtering, and aliasing;
- chamber pressure level and per-epoch inter-chamber pressure difference $\Delta p$, residual gas loading against the $10^{-7}$ mbar-class target, and outgassing drift;
- window-motion subtraction residual and conductive-coating bond integrity (Section 6.1);
- low-frequency magnetic coupling and any high-permeability mitigation residual (Section 4.3);
- gauge/electronics duty and heat-load asymmetry between platforms (Sections 4.3, 6.4);
- Faraday shielding effectiveness as built, including feedthrough and window penetrations, and residual electromagnetic coupling;
- vibration and seismic-isolation performance of each platform, and differences between them;
- residual Earth-motion and epoch effects after first-order common-mode cancellation, including assignment-order aliasing;
- inter-enclosure gradients of every logged environmental quantity, which do not cancel in the paired difference;
- sphere and platform offset drift between assignment swaps;
- artifact drift, oxidation, and surface change; and
- swap/transfer disturbance under the Gate 1 kinematics (motion, re-seating, re-pump/bake, re-alignment, settling), including any component correlated with assignment;
- outgassing, creep, and back-action from any filed polymer/organic exception (Section 4.3);
- estimator variance components: within-block autocorrelation, between-block heterogeneity, and missing-epoch effects (Section 3.2), without double-counting Type A scatter; and
- imperfect common-mode rejection generally, demonstrated rather than asserted.

Common-mode cancellation of Earth-motion, thermal, and environmental drift may be claimed only to first order and only for terms shown in qualification to be common to both platforms at the same epoch, with correlated terms handled through covariance in the GUM budget rather than assumed to vanish. Gradient terms between enclosures are differential by construction and must appear in the budget at their measured magnitude.

Until that budget exists and is supported by qualification measurements, statements about achievable ppb sensitivity are planning targets, not demonstrated performance.

## 10. Qualification gates

The project proceeds in gated stages. A later stage does not begin until the gate for the earlier stage is met and recorded.

1. **Specification gate (whole-platform exchange recommended for sign-off; buildability proven here).** The architecture is FROZEN (Section 4) except as noted; this gate must first document the whole-platform rail-exchange kinematics and mechanical envelope (Section 4.4) — dimensioned layouts showing the pilot separations are buildable or the nearest buildable substitutions recorded — and the default-deny polymer inventory/exception list (Section 4.3), since procurement, costing, controls, and the estimator all depend on those choices. It then freezes the remaining numeric specifications: fabrication, damping, enclosure shielding thresholds, vacuum operating point, positioner demonstration protocol, support/excitation parameters, readout, synchronization budgets, and environmental limits, including matching tolerances between nominally identical platforms and acceptance limits.
2. **Re-costing gate (after design freeze).** The twin design is the design. Once the design is frozen at the specification gate, independently re-cost the full twin build as designed from vendor quotes, by category: two $10^{-7}$ mbar-class UHV chambers with metal seals, bakeout, and pumping; two double independently closed Faraday enclosures including windows, filtered feedthroughs, and fiber egress; seismic damping; two piezo/flexure vacuum positioners with independent metrology; electrostatic excitation; duplicated LDV readout; the single simultaneous DAQ with GPSDO timing; thermal management and environmental logging; calibration; facility requirements; qualification program including the 0.2/0.4/0.8 m separation pilot; operations; replication reserve; and contingency. Vendor quotes, not catalog estimates, are the basis for each category, and quote dates and validity are recorded. The budget is then adjusted to the completed design, and the readiness plan, staging, and staged funding requirement are revised to the re-costed figure before procurement. Earlier $10k readiness and $50k staged figures are superseded planning figures: they are not a budget cap, not a design constraint, and must not be used to block, shrink, or de-scope the twin design, nor assumed to cover it. The only price figure asserted is the $105,000–$123,000 public-price floor excluding quote-only items (ledger), which is not a total or an ask; no procurement or funding claim may be made from the superseded figures or from the floor alone. Single-platform work, if staged first for cash-flow, is development only: it is not partial confirmatory data, satisfies no part of the twin confirmatory design, and its measurements are never pooled into a confirmatory dataset.
3. **Modeling gate.** Complete finite-element modal analysis of the as-specified shell, including seam, support, and tolerance sensitivity, and identify the candidate breathing mode and its neighbors, verifying the classical estimate of Section 5.1 rather than assuming it.
4. **Artifact gate.** Fabricate or procure both spheres to specification and record dimensional, wall-thickness, mass, and surface metrology. No artifact is claimed to exist before this gate.
5. **Platform gate.** Build or procure both platforms and demonstrate, as built: $10^{-7}$ mbar-class pressure, stability, per-epoch $\Delta p$, and negligible gas loading against the proposed $\delta$; IEEE Std 299.1-2013 shielding effectiveness of each independently closed layer and of the assembly, including staggered filtered penetrations, fiber egress, and the bonded conductive-coated window, plus the low-frequency magnetic survey and mitigation decision; seismic/vibration damping transfer functions; piezo/flexure positioner repeatability $\le 1\ \mu$m in vacuum under load with the same specified approach/profile/settling, absolute accuracy, and hysteresis; electrostatic excitation and minimal-contact support back-action; and inter-platform matching of every logged environmental quantity. The buildable-separation pilot scaling study centered on 0.40 m (nominally 0.2/0.4/0.8 m, Section 4.4) is completed in this gate and the following gates, before LOC-1A freezes one separation.
6. **Modal gate.** Measure, in qualification, the mode spectrum, $Q$, linewidth, support and excitation sensitivity, and estimator performance in both spheres at operating vacuum. Freeze the operating band from measured evidence.
7. **Metrology gate.** Demonstrate readout calibration including window-motion subtraction residual, single-DAQ common-clock timing with per-block common-signal skew/drift within budget, per-sphere thermal coefficients, differential-gradient behavior and halt threshold, and the numeric uncertainty budget.
8. **Control gate.** Measure sham (A/A, B/B, move-and-return), rotation, swap, dummy, and other control distributions and set numeric acceptance thresholds tied to a proposed $\delta$.
9. **Statistical gate.** Justify $\delta$ on the log scale, estimate paired-difference and block-level variance and the design effect from qualification epochs, and freeze $\alpha_{\mathrm{NHST}}$, $\alpha_{\mathrm{TOST}}$, power for both decisions (including inconclusive-outcome probability), $N$ in epochs and blocks, estimand, final kinematics-specific estimator with missing/incomplete-block and variance rules, and analysis code validated on synthetic data.
10. **Amendment gate.** File the formal LOC-1A OSF update containing every frozen item in Section 2.2, including the single confirmatory separation chosen from the buildable-separation pilot evidence (Section 4.4) and the $\delta$ justification against the demonstrated systematics floor (Section 8). Only after this gate may confirmatory data collection begin.
11. **Replication and publication gate.** The complete LOC-1A result will be published regardless of outcome — candidate residual, equivalence, below-SESOI nonzero, or inconclusive (Section 3.3) — to prevent publication bias; a null/equivalence/inconclusive result is a result, not a reason to withhold. Any candidate residual must additionally survive artifact challenge and independent replication, with different artifacts and preferably a different laboratory and operator, before any physical interpretation is proposed.

Funding, laboratory access, and instrument access are readiness requirements for these gates. None is claimed in this candidate beyond the status statement in Section 1.

## 11. Limitations

- **Pre-results.** There are no LOC-1 measurements, no laboratory, no platform, chamber, or instrument, and no raised funds as of the date of this version. The twin platform is planned, not owned or built. Every performance figure in this document is a planning estimate or a requirement to be demonstrated.
- **Costing follows design.** The twin design is not constrained by the previously discussed $10k readiness or $50k staged figures; those are superseded planning figures, not a cap. The completed design — two $10^{-7}$ mbar-class UHV chambers with double independently closed Faraday enclosures, seismic damping, piezo/flexure vacuum positioners with independent metrology, electrostatic excitation, and duplicated readout on a single simultaneous DAQ — will be independently re-costed from vendor quotes by category after design freeze, the budget adjusted accordingly, and staged funding revised to the re-costed figure before any procurement or funding claim. Until that re-costing exists, the required total funding is unknown: the $105,000–$123,000 figure is a public-price floor excluding quote-only items, not a total, quote, or ask; no vendor capability is assumed, and $0 has been raised.
- **Unmeasured mode.** The breathing-mode frequency of approximately 21 kHz (planning estimate) is calculated, not observed. The as-built mode may differ, may be split or obscured by neighboring modes, or may prove too sensitive to support and excitation for the intended estimand, in either sphere.
- **Confirmatory separation gated.** A/B geometry is FROZEN (common frame, same height, matched seam azimuth, side-by-side twin, sphere 1/2 assignment swap, 0.40 m starting inter-sphere separation), but the single confirmatory separation is QUALIFICATION-GATED on the buildable-separation pilot scaling study centered on 0.40 m and LOC-1A (Section 4.4). Results at the eventual frozen separation will not generalize across separations without a scaling law or additional pre-registered separations, and pilot data must not be used to pick the separation maximizing an apparent residual.
- **Earth motion is controlled, not removed.** Simultaneous twin measurement cancels the common Earth-motion state and common drift to first order. It does not hold absolute position fixed, shield Earth motion, or measure an absolute locational frequency at a single instant. Residual epoch effects from synchronization skew, window mismatch, assignment-order aliasing, and gradients remain and must be bounded.
- **Nominally identical is not identical.** Two nominally identical platforms will differ in thermal gradients, pressure, vibration, shielding leakage, positioning error, and drift. Inter-enclosure gradients enter the paired difference directly and may dominate it. Swapped assignments cancel only stable offsets.
- **Vacuum and enclosure trade-offs.** $10^{-7}$ mbar-class UHV removes gas loading but changes mode frequency and $Q$, slows thermal equilibration, traps positioner and electronics heat, and is limited by outgassing of everything inside the chamber — hence metal seals, bakeable materials, a controlled materials inventory, and the default-deny in-vacuum polymer rule with filed exceptions only (Section 4.3). The double independently closed Faraday enclosure attenuates electromagnetic interference, but its window and filtered feedthroughs remain potential leaks, the window is a vibrating element in the readout path (mitigated, not eliminated, by the small thick wedged conductive-coated bonded window and reference-beam subtraction), and thin conductive layers are weak at low-frequency magnetic fields pending the gated magnetic survey/mitigation decision. Electrostatic excitation avoids contact and acoustic paths but introduces electrode-force and charging systematics. Each mitigation creates a new systematic that qualification must measure.
- **Positioning accuracy unproven.** Programmed coordinates are not achieved coordinates. The piezo/flexure positioner architecture, independent metrology, and $\le 1\ \mu$m repeatability requirement are FROZEN, but demonstration in vacuum under load, absolute accuracy, hysteresis, settling, thermal expansion, and chamber deformation under vacuum load are QUALIFICATION-GATED, and position error that correlates with assignment is indistinguishable from a position effect.
- **Thermal dominance.** The planning thermal coefficient implies that sub-millikelvin differential temperature knowledge between the two spheres is required for ppb-scale inference. That capability has not been demonstrated.
- **Unfrozen inference.** Without numeric $\delta$, paired-difference variance, $N$, estimator, uncertainty budget, and control thresholds, no confirmatory conclusion of any sign is currently available from this design.
- **Single-pair risk.** A residual observed with one sphere pair and one platform pair in one laboratory could reflect artifact or platform identity, fabrication asymmetry, or local environment. Role swaps, additional artifacts, and independent replication are therefore mandatory, not optional enhancements.
- **Prior physical constraints.** Established physics predicts no intrinsic effect of the kind sought and places very tight bounds on several related classes of anisotropy. A small residual would be an extraordinary observation and must be treated first as a likely systematic until the control and replication gates are passed.
- **Swap kinematics recommended, not yet demonstrated.** Whole-platform rail exchange is recommended for sign-off (Section 4.4) because it never breaks vacuum/shielding and keeps the combined sphere-plus-platform offset with the assignment. Transport disturbance, settling, re-leveling, service-loop behavior, and envelope buildability at the pilot separations are Gate 1 evidence; no cancellation or feasibility claim is established until sham-move qualification exists.
- **Final candidate, not published.** This v2.3 text becomes a release only on recorded author exact-text sign-off. Its identifiers must pass the header verify-before-publish check, and until release it must not be cited as a published version.
- **Registration status.** The geometry and twin-platform design are not part of the sealed historical registration. Until LOC-1A is filed, work under this design is qualification and protocol development, not confirmatory testing.

## 12. Data, code, and materials availability

No LOC-1 dataset exists at the date of this candidate. When qualification or confirmatory data are collected, the project intends to release epoch-level paired data for both platforms, raw time-series records or a stated reason they cannot be released, acquisition settings, environmental logs, analysis code with version identifiers, and the randomization and unblinding records after any pre-registered blinding period ends. The release schedule and repository must be stated in LOC-1A.

Simulation inputs, modal-survey records, calibration records, and fabrication metrology produced during qualification should be released with the qualification report so that the frozen band, uncertainty budget, and thresholds can be audited.

## 13. Author contributions, conflicts, and disclosures

Michael P. Goodman is the author of this version and the founder of SPHERE Research, LLC. That dual role is a conflict of interest for any future confirmatory claim and is the reason independent replication and, where practicable, independent analysis and key custody are required by Sections 7 and 10.

No funder, partner, reviewer, laboratory, or instrument provider is claimed for LOC-1 in this candidate. Any such relationship must be added by dated amendment when, and only when, it exists in writing.

AI tools assisted with drafting and audit of this candidate, including model reviews of the v2.2 patched draft; model-review output was treated as critique to be checked, not as evidence. The author is responsible for its contents, including every frozen value, limitation, and unresolved item.

## 14. Decision and open-items register

### 14.1 Decided — FROZEN (approved 2026-12-19; closed as decisions, demonstration still gated where stated)

| # | Frozen decision | Where |
|---:|---|---|
| D1 | Sphere geometry, both spheres: 4 in (101.6 mm) OD, 1/16 in (1.5875 mm) wall, thin hollow copper; candidate breathing mode approximately 21 kHz (planning estimate), mode identity qualification-gated | §4.1, §5 |
| D2 | Twin nominally identical side-by-side platforms in a common laboratory frame; A/B same height, matched seam azimuth/orientation; sphere 1 at A / sphere 2 at B, then swapped (whole-platform rail exchange recommended for sign-off — Gate 1 buildability, §4.4); starting inter-sphere separation 0.40 m (pilot center, pending pilot) | §4.2, §4.4 |
| D3 | Vacuum: $10^{-7}$ mbar-class UHV, matched chambers, $\Delta p$ logged every epoch; metal seals; bakeable in-vacuum materials inventory; default-deny in-vacuum polymer rule, filed exceptions only (§4.3); operating pressure gated by the §4.3 vacuum rule | §4.3 |
| D4 | Faraday: double, independently closed layers; staggered, filtered penetrations; fiber-optic data egress; IEEE Std 299.1-2013 as-built test | §4.3 |
| D5 | LDV window: small, thick, wedged, conductive-coated, 360° bonded; reference-beam window-motion subtraction | §6.1 |
| D6 | Excitation electrostatic non-contact via filtered feedthroughs, drive controls and excitation-off shams; minimal-contact nominally identical supports; back-action measured | §4.3, §6.2 |
| D7 | Positioner: piezo/flexure, vacuum dry lubrication, independent position metrology; repeatability requirement $\le 1\ \mu$m demonstrated in vacuum under load; same specified approach/profile/heat shams/settling | §4.3 |
| D8 | Acquisition: single simultaneous DAQ, common clock, $\ge 250$ kS/s per channel, GPSDO timestamps, per-block common-signal skew test, raw records retained | §6.3 |
| D9 | Thermal: common environment, symmetric matched heat loads, gauge/electronics duty matched or off, per-sphere coefficients, differential logging, gradient halt rule | §4.3, §6.4 |
| D10 | Controls/estimator architecture: ABBA assignment swap per block, A/A and B/B shams, move-and-return, channel and physical sphere swaps, difference-in-differences on paired log-frequency differences, randomization and analyst blinding. **§3 formalization (log-scale estimand, block/missing/variance rules, four-outcome TOST/NHST, α defaults) recommended for sign-off; numeric parameters gated for LOC-1A** | §3, §7 |
| D11 | Budget route: $105,000–$123,000 public-price floor excl. quote-only items (not a total/quote/ask); independent re-costing from vendor quotes by category after design freeze; staged qualification-first funding; earlier readiness/staging figures superseded, not a constraint; single-platform work is development only, never partial confirmatory data | Ledger, §10 |
| R1 | **RECOMMENDED FOR SIGN-OFF:** whole-platform rail exchange; buildable-separation pilot centered on 0.40 m (nominal 0.2/0.4/0.8 m, substitutions recorded pre-pilot); table-scale not primary | §4.4 |
| R2 | **RECOMMENDED FOR SIGN-OFF:** vacuum design target $10^{-7}$ mbar class; operating pressure frozen at highest pressure with negligible differential gas loading vs $\delta$ | §4.3 |
| R3 | **RECOMMENDED FOR SIGN-OFF:** estimator defaults — log estimand, equal block weights, whole-pair missing rule, block-level variance, four-outcome rule, $\alpha_{\mathrm{NHST}}=\alpha_{\mathrm{TOST}}=0.05$ defaults | §3 |

### 14.2 Open — QUALIFICATION-GATED (must be evidenced and filed in LOC-1A before confirmatory data)

Dependency order: kinematics/envelope proof and materials inventory (Gate 1) precede re-costing (Gate 2), modeling (Gate 3), build/platform/modal/metrology qualification (Gates 4–7), controls and statistics (Gates 8–9), LOC-1A filing (Gate 10), and replication/publication (Gate 11). An item whose inputs are undecided cannot be closed by assertion; in particular the estimator, control thresholds, $\delta$, and $N$ cannot be finalized before the kinematics and qualification variance exist.

| # | Open item | Required before |
|---:|---|---|
| 0a | **Whole-platform exchange buildability** (§4.4): dimensioned rail/translation design, transport/settling, service loops, re-leveling, sham-move controls; author sign-off adopts the kinematics | Gate 1, before procurement/pilot |
| 0b | Mechanical-envelope layouts proving nominal 0.2/0.4/0.8 m pilot separations buildable, or nearest buildable substitutions recorded pre-pilot (§4.4) | Gate 1 |
| 0c | Default-deny polymer inventory incl. subcomponents/coatings/adhesives/insulation/lubricants; filed exceptions with outgassing/back-action (§4.3) | Gate 1 / LOC-1A |
| 0d | Verify-before-publish check of ORCID, OSF, Zenodo, and reference identifiers (header); checker/date recorded | Before any publication |
| 1 | Copper grade, temper, joining method, seam treatment, tolerances, surface finish, for both spheres, plus sphere matching tolerances | Fabrication |
| 2 | Inter-platform matching tolerances and as-built differences for every logged quantity | Qualification |
| 3 | UHV operating pressure and permitted $\Delta p$ limit, after gas loading shown negligible against $\delta$; pumping, leak/outgassing budget, bakeout procedure | LOC-1A filing |
| 4 | Numeric shielding-effectiveness thresholds (each layer and as built, IEEE Std 299.1-2013); low-frequency magnetic survey and high-permeability mitigation decision | Platform gate / LOC-1A |
| 5 | Seismic/vibration damping design values and measured transfer functions, per platform | Platform gate |
| 6 | Demonstrated positioner repeatability $\le 1\ \mu$m in vacuum under load; absolute accuracy, hysteresis, settling, metrology calibration, chamber-deformation correction | Platform gate |
| 7 | Pilot scaling at buildable separations centered on 0.40 m (nominal 0.2/0.4/0.8 m) and the single confirmatory separation frozen in LOC-1A, chosen on measurement performance, never on apparent residual | LOC-1A filing |
| 8 | Numeric maximum synchronization skew, drift budget, and window-mismatch limit, verified by per-block common-signal test | Metrology gate / LOC-1A |
| 9 | Support contact geometry and measured frequency/$Q$ back-action, integrated with the positioner | Modal gate |
| 10 | Electrode geometry/gap, drive level, linearity, charging, heating, electromagnetic leakage of the electrostatic excitation | Modal gate |
| 11 | Measured breathing-mode frequency, $Q$, linewidth, neighboring modes, acceptance band, in both spheres at operating vacuum (FEM + modal survey) | LOC-1A filing |
| 12 | LDV selection, window dimensions/material/coating/bond, window-motion subtraction residual, calibration at operating frequency, speckle and spot sensitivity | Metrology gate |
| 13 | Sample rate ($\ge 250$ kS/s floor frozen), resolution, anti-alias design, timing measurements | Metrology gate |
| 14 | Per-sphere thermal coefficients, settling times in vacuum, sensor-to-shell relationships, numeric differential-gradient halt threshold | Metrology gate / LOC-1A |
| 15 | Numeric GUM uncertainty budget for $\lambda$, including gradient, synchronization, positioning, $\Delta p$, window-subtraction, magnetic, and residual epoch terms | LOC-1A filing |
| 16 | Numeric acceptance thresholds for every control in §7, including all thresholds carried as TBD from the prior draft | LOC-1A filing |
| 17 | SESOI $\delta$ — not frozen — set only after qualification paired-difference variance, swap drift, and demonstrated systematics floor are known, with justification and margin over that floor | LOC-1A filing |
| 18 | Paired-difference and block-level variance, design effect, $\alpha_{\mathrm{NHST}}$/$\alpha_{\mathrm{TOST}}$, power for both decisions incl. inconclusive probability, final $N$ in epochs and blocks | LOC-1A filing |
| 19 | Final kinematics-specific estimator implementation, block/missing/incomplete-block/variance rules, fit bounds, exclusion rules, synthetic-data validation (architecture and §3 defaults recommended for sign-off; implementation/numerics gated) | LOC-1A filing |
| 20 | Randomization procedure/seed custody, allocation concealment, blinding implementation, key custody, operator/analyst roles (randomization/blinding architecture frozen, §7) | LOC-1A filing |
| 21 | Independent re-costing from vendor quotes by category after design freeze; budget adjusted to the design and staged funding revised (earlier $10k/$50k figures superseded, not a design constraint) | Procurement |
| 22 | Formal LOC-1A OSF update filing | Confirmatory data collection |
| 23 | Laboratory, platform, instrument, and funding access in writing ($0 raised, none owned or built) | Relevant qualification gate |
| 24 | Independent replication plan, artifacts, and site; null/equivalence/inconclusive publication commitment (§10 Gate 11) | Interpretation of any candidate residual; publication regardless of outcome |

## References

- Lamb, H. (1882). On the vibrations of an elastic sphere. *Proceedings of the London Mathematical Society*, s1-14, 50–56. DOI: 10.1112/plms/s1-14.1.50.
- JCGM 100:2008. *Evaluation of measurement data — Guide to the expression of uncertainty in measurement.* Joint Committee for Guides in Metrology.
- Lakens, D. (2017). Equivalence tests: A practical primer for t tests, correlations, and meta-analyses. *Social Psychological and Personality Science*, 8(5), 503–513. DOI: 10.1177/1948550617697177.
- Lakens, D., Scheel, A. M., & Isager, P. M. (2018). Equivalence testing for psychological research: A tutorial. *Advances in Methods and Practices in Psychological Science*, 1(2), 259–269. DOI: 10.1177/2515245918770963.
- Hurlbert, S. H. (1984). Pseudoreplication and the design of ecological field experiments. *Ecological Monographs*, 54(2), 187–211.
- IEEE Std 299-2006. *IEEE Standard Method for Measuring the Effectiveness of Electromagnetic Shielding Enclosures.* https://standards.ieee.org/ieee/299/493
- IEEE Std 299.1-2013. *IEEE Standard Method for Measuring the Shielding Effectiveness of Enclosures and Boxes Having All Dimensions between 0.1 m and 2 m.* https://standards.ieee.org/ieee/299.1/4061
- ISO 16063-41:2011. *Methods for the calibration of vibration and shock transducers — Part 41: Calibration of laser vibrometers.* https://www.iso.org/standard/40381.html
- Riley, W. J., & Howe, D. A. (2008). *Handbook of Frequency Stability Analysis.* NIST Special Publication 1065. https://www.nist.gov/publications/handbook-frequency-stability-analysis
- Outgassing rate comparison of seven geometrically similar vacuum chambers of different materials and heat treatments. *Journal of Vacuum Science and Technology A* (2021), via NIST. https://www.NIST.gov/publications/outgassing-rate-comparison-seven-geometrically-similar-vacuum-chambers-different
- Sefa, M., Fedchak, J., & Scherschligt, J. (2017). Investigations of medium-temperature bakes to achieve low outgassing rates in stainless steel ultra-high vacuum chambers. *Journal of Vacuum Science and Technology A*, via NIST. https://www.nist.gov/node/1258496
- Chiggiato, P. (CERN). *Outgassing of vacuum materials and its reduction.* https://indico.cern.ch/event/264020/attachments/467855/648233/SEMINAR_OUTGASSING-2004-06-17-PChiggiato.pdf
- Baglin, V. (CERN). *Vacuum Systems* lecture. https://indico.cern.ch/event/977332/contributions/4116423/attachments/2189661/3702937/Lecture%202%20Vacuum%20Systems%20-%20V%20Baglin%20-%20JUAS%202021%20-%2017%20feb%202021%20with%20complementary%20info.pdf
- Passive performance, analysis, and upgrades of a 1-ton seismic attenuation system. *Classical and Quantum Gravity.* https://iopscience.iop.org/article/10.1088/1361-6382/aa5e1f
- IEEE Technology Navigator. *Synchronization* (IEEE 1588 Precision Time Protocol; GPS-disciplined oscillators). https://technav.ieee.org/topic/synchronization/

---

**End of SPHERE-WP-001 v2.3 final candidate — pending author exact-text sign-off; not yet a release.**
