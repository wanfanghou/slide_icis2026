---
theme: none
layout: academic-cover
title: "Closed No More — DeepSeek-R1 and AI Innovation"
info: |
  ICIS 2026 research presentation based on the short paper
  "Closed No More: How DeepSeek-R1 Reshaped the Productivity, Direction,
  and Openness of AI Innovation" by Wanfang Hou, Zhewen Liang, and Lele Kang.
aspectRatio: 16/9
routerMode: hash
transition: fade
colorSchema: light
---

<div class="cover-eyebrow">ICIS 2026 · Short Paper</div>

<h1 class="cover-title">Closed No More</h1>

<p class="cover-subtitle">How DeepSeek-R1 Reshaped the Productivity, Direction, and Openness of AI Innovation</p>

<div class="cover-rule"></div>

<div class="cover-authors">
  <span><span class="cover-author-name">Wanfang Hou</span> <span class="cover-author-affiliation">· National University of Singapore</span></span>
  <span><span class="cover-author-name">Zhewen Liang</span> <span class="cover-author-affiliation">· Nanjing University</span></span>
  <span><span class="cover-author-name">Lele Kang</span> <span class="cover-author-affiliation">· Nanjing University</span></span>
</div>

<div class="cover-venue">ICIS 2026 · Research Presentation</div>

<!--
[~0:30] Good morning. I am presenting "Closed No More: How DeepSeek-R1 Reshaped the Productivity, Direction, and Openness of AI Innovation," joint work with Zhewen Liang and Lele Kang. The paper asks what happens to an innovation ecosystem when a frontier model is released with open weights, but without an equivalently open production process.
-->

---
layout: academic
section: Motivation
heading: "The frontier was closed. Then R1 shipped open weights."
---
<TwoColumn ratio="1fr 1fr" gap="20px">
<template #left>
<AcademicPanel kicker="Before R1" title="Closed frontier logic">
<ul class="clean-list">
<li>Frontier capability came from a few <strong>capital-intensive, closed-source incumbents</strong>.</li>
<li>Leading models were distributed mainly as <strong>black-box APIs</strong> — no weights, training data, or training procedures.</li>
<li>Open-weight models used <strong>bespoke or restrictive licenses</strong>; capability and permissive openness were treated as substitutes.</li>
</ul>
</AcademicPanel>
</template>
<template #right>
<AcademicPanel kicker="January 20, 2025" title="The DeepSeek-R1 release" accent>
<ul class="clean-list">
<li><strong>Trained weights</strong> under permissive terms, with a public reasoning and distillation approach.</li>
<li>Capabilities became <strong>executable, adaptable, and transmissible</strong> to downstream organizations.</li>
<li>But <strong>data, code, engineering decisions, and compute</strong> were not equivalently disclosed.</li>
</ul>
</AcademicPanel>
</template>
</TwoColumn>

<div style="margin-top: 14px;">
<Callout label="Key distinction">
<strong>Asymmetric openness:</strong> high artifact-level openness without equivalent process-level reproducibility.
</Callout>
</div>

<!--
[~1:10] Before R1, the frontier was dominated by a few closed incumbents. Their systems were available mainly through APIs, with no public disclosure of weights, data, or training procedures. Open-weight models often came with bespoke or restrictive licenses, so high-end capability and permissive openness were widely treated as substitutes.

On January 20, 2025, DeepSeek-R1 released trained weights under permissive terms and publicly documented its reasoning and distillation approach. Downstream organizations could execute, adapt, and transmit the capability. But the complete data, code, engineering decisions, and compute needed to reproduce it were not equivalently available. We call this configuration asymmetric openness: high artifact-level openness without equivalent process-level reproducibility.
-->

---
layout: academic
section: Research Question
heading: "What does asymmetric openness do to follow-on innovation?"
---
<Callout label="Research question" tone="neutral">
How does the asymmetric openness of a high-capability foundation-model release reshape the <strong>volume</strong> and <strong>technical direction</strong> of follow-on innovation, and which organizations are positioned to exploit it?
</Callout>

<div style="margin-top: 12px;">
<AsymmetricOpennessDiagram />
</div>

<!--
[~1:10] This gives us the paper's research question: how does the asymmetric openness of a high-capability foundation-model release reshape the volume and technical direction of follow-on innovation, and which organizations are positioned to exploit it? As a secondary governance implication, we also ask whether it is associated with a higher permissive-license share across portfolios.

The key conceptual move is the distinction between artifact openness and process openness. A model can be highly open at the artifact level — weights and legal rights are available — while remaining only partially reproducible at the process level. This creates capability-based generativity, but it may also create an openness–dependence paradox.
-->

---
layout: academic
section: Theory & Hypotheses
heading: "Prior related knowledge conditions who can exploit the shock"
---
<TwoColumn ratio="0.9fr 1.1fr" gap="22px">
<template #left>
<AcademicPanel kicker="Boundary condition" title="Absorptive capacity">
<p>Pre-event text-generation share proxies <strong>prior related knowledge</strong>: compatible data pipelines, model-development routines, and evaluation practices.</p>
<p style="margin-top: 10px;"><strong>Common opportunity, heterogeneous response.</strong> The released capability is available to everyone; prior related knowledge determines who can recognize and deploy it.</p>
<div style="margin-top: 12px;">
<span class="chip chip-accent">TreatProp<sub>i</sub> = pre-R1 text-generation share</span>
</div>
</AcademicPanel>
</template>
<template #right>
<div class="stack-sm">
<HypothesisCard code="H1 · Productivity" title="Release volume">
Following the DeepSeek-R1 release, organizations with higher pre-event text-generation relatedness exhibit a greater increase in monthly model release volume.
</HypothesisCard>
<HypothesisCard code="H2 · Direction" title="Portfolio redirection">
Higher-relatedness organizations exhibit greater increases in <strong>DeepSeek-derived</strong> and <strong>distilled</strong> shares, and a greater decrease in <strong>from-scratch base-model</strong> share.
</HypothesisCard>
<HypothesisCard code="H3 · Openness" title="Secondary governance implication">
Higher-relatedness organizations exhibit a greater increase in the share of permissively licensed releases.
</HypothesisCard>
</div>
</template>
</TwoColumn>

<!--
[~1:10] Absorptive capacity enters as a boundary condition. Because released weights make an already trained capability reusable, organizations with more pre-event text-generation experience can combine R1's weights, outputs, and distillation routes with their existing pipelines and evaluation routines. We measure this as TreatProp, the pre-R1 share of text-generation models.

This yields three hypotheses. H1, productivity: higher-relatedness organizations should increase monthly release volume more. H2, direction: they should increase DeepSeek-derived share (2a) and distilled share (2b), and decrease from-scratch base-model share (2c). H3, openness: we examine whether they also increase the permissive-license share across their portfolios. We treat H3 as a secondary governance implication, not a separate theory of institutional diffusion.
-->

---
layout: academic
section: Data & Setting
heading: "Hugging Face as a registry of executable innovation inputs"
---
<div class="kpi-row">
<StatCard value="2,715,140" label="Model records" note="Public API · Mar 2022 – Mar 2026" tone="accent" />
<StatCard value="3,787" label="Organizations" note="Unbalanced organization–month panel" />
<StatCard value="108,119" label="Org-months" note="After excluding Jan 2025 (111,906 before)" />
<StatCard value="51" label="Bulk orgs excluded" note="Any single-month releases &gt; 200" />
</div>

<div style="margin-top: 14px;">
<TwoColumn ratio="1fr 1fr" gap="20px">
<template #left>
<AcademicPanel kicker="Platform telemetry" title="Three measured constructs">
<ul class="clean-list">
<li><span class="mono">base_model</span> — parent–child edges for <strong>lineage reconstruction</strong>.</li>
<li><span class="mono">pipeline_tag</span> — release task classification, the basis for <strong>text-generation relatedness</strong>.</li>
<li><strong>Declared license</strong> per release — direct measurement of <strong>licensing choice</strong>.</li>
</ul>
</AcademicPanel>
</template>
<template #right>
<AcademicPanel kicker="Sample rules" title="Stable pre-event behavior">
<ul class="clean-list">
<li><strong>At least 3 pre-R1 releases</strong> per organization.</li>
<li>Exclude <strong>51 bulk publishers</strong> above 200 releases in any month (automated quantization pipelines, mirrors, scripted derivatives).</li>
<li>Exclude <strong>January 2025</strong> as partially treated; February 2025 is the first post month.</li>
</ul>
</AcademicPanel>
</template>
</TwoColumn>
</div>

<!--
[~0:55] The setting is Hugging Face. We collected 2,715,140 model records from March 2022 through March 2026 and aggregated them into an organization–month panel covering 3,787 organizations. The sample has 111,906 organization-month observations before excluding January 2025, and 108,119 after that exclusion. Organizations need at least three pre-R1 releases. We also exclude 51 organizations with any single-month release volume above 200, because manual inspection shows these are automated quantization pipelines, mirror sites, or scripted bulk publishers.

Hugging Face gives us three useful pieces of telemetry: base_model for lineage reconstruction, pipeline_tag for task classification and text-generation relatedness, and a declared license per release for licensing choice.
-->

---
layout: academic
section: Method
heading: "Continuous-treatment difference-in-differences"
---
<div class="equation-block">

$$
Y_{it} = \beta\,(\mathrm{TreatProp}_i \times \mathrm{Post}_t) + \gamma X_{i,t-1} + \alpha_i + \lambda_t + \varepsilon_{it}
$$

</div>
<div class="equation-caption">Organization and year-month fixed effects · lagged controls X<sub>i,t−1</sub> · standard errors clustered by organization</div>

<div style="margin-top: 13px;">
<TwoColumn ratio="1.05fr 0.95fr" gap="20px">
<template #left>
<AcademicPanel kicker="Measurement" title="Five outcomes, three dimensions">
<ul class="clean-list">
<li><strong>Productivity:</strong> <span class="mono">ModelCount</span> — monthly releases (<strong>PPML</strong>).</li>
<li><strong>Direction:</strong> <span class="mono">ShareBase</span>, <span class="mono">ShareDeepSeek</span>, <span class="mono">ShareDistill</span> (<strong>OLS</strong>, active org-months).</li>
<li><strong>Openness:</strong> <span class="mono">SharePermissive</span> (<strong>OLS</strong>, license-declared org-months).</li>
</ul>
</AcademicPanel>
</template>
<template #right>
<AcademicPanel kicker="Design details" title="Identification choices">
<ul class="clean-list">
<li><strong>Post</strong> = 2025m2 onward; <strong>January 2025</strong> is excluded as partially treated.</li>
<li><strong>Six lagged controls:</strong> HHITag, ln(CumModel+1), ln(Tenure+1), ln(TaskBreadth+1), ln(FrameBreadth+1), Active6M.</li>
<li>PPML accommodates <strong>zeros and heteroskedasticity</strong>; OLS is used for share outcomes.</li>
</ul>
</AcademicPanel>
</template>
</TwoColumn>
</div>

<!--
[~1:10] Our design is a continuous-treatment difference-in-differences at the organization–month level. TreatProp is each organization's pre-R1 share of text-generation models. Post equals one from February 2025 onward. We include lagged controls, organization fixed effects, and year-month fixed effects, with standard errors clustered by organization. For ModelCount we use PPML to handle zeros and heteroskedasticity; for the four share outcomes we use OLS.

The three direction outcomes are constructed from the structural child-to-parent edge list: ShareBase is the share of monthly releases with no identifiable parent, ShareDeepSeek is the share whose multi-hop ancestry resolves to a deepseek-ai model, and ShareDistill is the share flagged as distilled in release metadata. SharePermissive is the permissive-license share among license-declared releases.
-->

---
layout: academic
section: Descriptive Evidence
heading: "Release activity is sparse and heavily zero-inflated"
---
<TwoColumn ratio="1.05fr 0.95fr" gap="22px">
<template #left>
<DescriptiveChart />
<div class="chart-caption">Table 1 outcomes: mean vs. 90th percentile (P90).</div>
</template>
<template #right>
<div class="stack-sm">
<AcademicPanel kicker="ModelCount">
<p class="small">Mean <strong>0.803</strong>, SD <strong>4.805</strong>; <strong>P75 = 0</strong> and <strong>P90 = 1</strong>. Most organization-months release no model.</p>
</AcademicPanel>
<AcademicPanel kicker="Derivative shares">
<p class="small"><span class="mono">ShareDeepSeek</span> mean <strong>0.006</strong>; <span class="mono">ShareDistill</span> mean <strong>0.011</strong>; both have <strong>P90 = 0</strong>.</p>
</AcademicPanel>
<AcademicPanel kicker="Portfolio composition">
<p class="small"><span class="mono">ShareBase</span> mean <strong>0.757</strong>; <span class="mono">SharePermissive</span> mean <strong>0.673</strong> among license-declared org-months.</p>
</AcademicPanel>
</div>
</template>
</TwoColumn>

<!--
[~0:45] Table 1 shows why these outcomes need careful modeling. ModelCount has a mean of 0.803, but a 75th percentile of zero and a 90th percentile of one. DeepSeek-derived and distilled shares are even more zero-inflated: their means are 0.006 and 0.011, and both have a 90th percentile of zero. Among organization-months with declared licenses, the permissive-license share averages 0.673. This sparsity is why we use PPML for the count outcome and restrict the share outcomes to active organization-months or license-declared organization-months.
-->

---
layout: academic
section: Findings
heading: "Higher-relatedness organizations expand, redirect, and open up"
---
<ResultsTable />

<div style="margin-top: 10px;">
<div class="kpi-row" style="grid-template-columns: repeat(3, minmax(0, 1fr));">
<StatCard value="+54.3%" label="H1 · ModelCount at full treatment" note="β = 0.434** · +24.2% at P75 (0.50) · +49.3% at P90 (0.923)" tone="accent" />
<StatCard value="+2.0 / +2.4 / −7.6 pp" label="H2 · Direction at full treatment" note="DeepSeek-derived / distilled / from-scratch base (β = 0.020***, 0.024**, −0.076**)" />
<StatCard value="β = 0.156***" label="H3 · Permissive-license share" note="Ecosystem-level openness response; may include inherited licenses" />
</div>
</div>

<!--
[~1:40] Table 2 reports the main DID estimates. All five interaction coefficients are consistent with our hypotheses.

For H1, the PPML coefficient is 0.434, significant at the five-percent level. At full treatment intensity, that corresponds to roughly a 54.3 percent increase in expected monthly releases. The effect is 24.2 percent at the 75th percentile of treatment, 0.50, and 49.3 percent at the 90th percentile, 0.923.

For H2, higher-relatedness organizations increase DeepSeek-derived share by 0.020 and distilled share by 0.024, and decrease from-scratch base-model share by 0.076. At full treatment intensity, these are about plus 2.0 percentage points, plus 2.4 percentage points, and minus 7.6 percentage points.

For H3, the permissive-license share rises by 0.156. We interpret this carefully: because the measure covers the overall licensing composition of releases, it can include licenses inherited through DeepSeek-derived models as well as licensing choices for other releases. It is an ecosystem-level openness response, not direct evidence of an isolated organizational licensing decision.
-->

---
layout: academic
section: Interpretation
heading: "Capability-based generativity meets lineage concentration"
---
<TwoColumn ratio="1fr 1fr" gap="20px">
<template #left>
<AcademicPanel kicker="More output" title="Capability-based generativity" accent>
<div style="display: flex; align-items: baseline; gap: 10px; margin: 2px 0 7px;">
<span style="font-family: var(--font-serif); font-size: 38px; font-weight: 600; color: var(--accent); line-height: 1;">+54.3%</span>
<span class="tiny">monthly releases at full treatment<br/>(β = 0.434**)</span>
</div>
<ul class="clean-list">
<li>Trained capability is <strong>reusable without reproducing R1's process</strong>.</li>
<li>One-to-many propagation: execute, fine-tune, quantize, merge, <strong>distill</strong>.</li>
<li>High-relatedness organizations expand output more strongly (H1).</li>
</ul>
</AcademicPanel>
</template>
<template #right>
<AcademicPanel kicker="More concentration" title="Lineage dependence">
<ul class="clean-list">
<li><strong>+2.0 pp</strong> DeepSeek-derived share (β = 0.020***).</li>
<li><strong>+2.4 pp</strong> distilled-model share (β = 0.024**).</li>
<li><strong>−7.6 pp</strong> from-scratch base-model share (β = −0.076**).</li>
</ul>
<p class="small" style="margin-top: 8px;">Building on R1 became cheaper; building an independent alternative did not become equivalently cheaper.</p>
</AcademicPanel>
</template>
</TwoColumn>

<div style="margin-top: 12px;">
<Callout label="Openness–dependence paradox">
<strong>Greater ecosystem output</strong> coexists with <strong>stronger concentration around a shared technical lineage</strong>. Absorptive capacity determines who converts the opportunity into output.
</Callout>
</div>
<p class="tiny" style="margin-top: 8px;">H3: permissive-license share β = 0.156*** — interpreted as an ecosystem-level openness response that may include mechanical license inheritance among DeepSeek-derived models.</p>

<!--
[~1:10] How should we interpret this pattern? The positive volume result shows capability-based generativity: because weights are executable and adaptable, organizations can reuse a trained capability without reproducing its complete production process. Distillation is especially important because it allows one model to generate training signals for many student models.

But the same configuration directs innovation toward a shared lineage. Organizations increase DeepSeek-derived and distilled releases and reduce from-scratch base models. Artifact openness lowers the cost of building on R1 more than the cost of building an independent alternative. That is the openness–dependence paradox: the ecosystem produces more artifacts, while a larger share remains technically connected to a shared foundation-model lineage. Absorptive capacity remains a boundary condition: it determines who can convert the common opportunity into output.
-->

---
layout: academic
section: Robustness & Limitations
heading: "Pre-trends, exclusion thresholds, and influence checks"
dense: true
---
<TwoColumn ratio="1fr 1fr" gap="20px">
<template #left>
<AcademicPanel kicker="Joint pre-trend tests" title="Common window k = −5 to k = −3">
<PretrendChart />
<div class="chart-caption">The null of parallel pre-trends is not rejected for any of the five outcomes (all p &gt; 0.37).</div>
</AcademicPanel>
</template>
<template #right>
<div class="stack-sm">
<AcademicPanel kicker="Threshold 300" title="Signs and significance preserved">
<p class="small">ModelCount β = 0.619 (p = 0.008); ShareBase −0.076 (p = 0.024); ShareDeepSeek 0.021 (p &lt; 0.001); ShareDistill 0.024 (p = 0.032); SharePermissive 0.154 (p &lt; 0.001).</p>
</AcademicPanel>
<AcademicPanel kicker="Leave-one-out" title="15 largest organizations">
<p class="small">Dropping each of the 15 largest organizations one at a time leaves all five estimates with their expected signs and significance.</p>
</AcademicPanel>
<AcademicPanel kicker="Limitations" title="What the design cannot rule out">
<p class="small">Single focal release · proxy for absorptive capacity · incomplete self-reported metadata · public Hugging Face releases only · license measure may reflect mechanical inheritance.</p>
</AcademicPanel>
</div>
</template>
</TwoColumn>

<!--
[~0:55] On identification, event-study specifications using a common window from k equals minus five to minus three yield joint pre-trend p-values of 0.799 for ModelCount, 0.533 for ShareBase, 0.454 for ShareDeepSeek, 0.905 for ShareDistill, and 0.379 for SharePermissive. We cannot reject parallel pre-trends for any of the five outcomes.

Two common robustness checks also hold: relaxing the monthly exclusion threshold from 200 to 300 preserves the signs and significance of all five estimates, and dropping each of the 15 largest organizations one at a time also leaves all five with their expected signs and significance.

We are explicit about limitations: this is one focal release, the treatment is a proxy for absorptive capacity, Hugging Face metadata are self-reported and incomplete, we observe only public releases, and the license measure may partly reflect mechanical inheritance. We therefore read H3 as an ecosystem-level openness response rather than an isolated strategic licensing shift.
-->

---
layout: academic-closing
section: Contribution
heading: "From production instructions to portable capability"
---
<div class="contribution-grid">
<article class="contribution-card">
<div class="contribution-num">01</div>
<div class="contribution-title">Artifact vs. process openness</div>
<div class="contribution-body">Open weights transfer a trained capability even when the production process remains only partially reproducible.</div>
</article>
<article class="contribution-card">
<div class="contribution-num">02</div>
<div class="contribution-title">Capability-based generativity</div>
<div class="contribution-body">Portable capability expands follow-on production without full upstream disclosure; prior related knowledge conditions who exploits it.</div>
</article>
<article class="contribution-card">
<div class="contribution-num">03</div>
<div class="contribution-title">Openness–dependence paradox</div>
<div class="contribution-body">Generativity and lineage concentration can rise together: openness increases output without equivalent technological independence.</div>
</article>
</div>

<div style="margin-top: 14px;">
<Callout label="Takeaway" tone="positive">
Openness can increase <strong>generativity</strong> without producing equivalent <strong>technological independence</strong>.
</Callout>
</div>

<div class="closing-thanks">
Thank you · <strong>Questions welcome</strong>
</div>

<!--
[~0:40] To conclude, the paper makes three linked contributions. First, it distinguishes artifact openness from process openness in foundation-model ecosystems. Second, it identifies capability-based generativity: released weights make a trained capability reusable without requiring full upstream reproducibility. Third, it documents the openness–dependence paradox: generativity and lineage concentration can increase together, and prior related knowledge determines who can exploit the opportunity.

The takeaway is that openness can increase generativity without producing equivalent technological independence. Thank you. I am happy to take questions.
-->
