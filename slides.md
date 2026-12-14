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
clickAnimation: fade-in up
colorSchema: light
selectable: true
---

<h1 class="cover-title">Closed No More</h1>

<p class="cover-subtitle">How DeepSeek-R1 Reshaped the Productivity, Direction, and Openness of AI Innovation</p>

<div class="cover-rule"></div>

<p class="cover-authors">
  <span class="cover-author-name">Wanfang Hou</span> <span class="cover-author-affiliation">(National University of Singapore)</span>,
  <span class="cover-author-name">Zhewen Liang</span> <span class="cover-author-affiliation">(Nanjing University)</span>,
  <span class="cover-author-name">Lele Kang</span> <span class="cover-author-affiliation">(Nanjing University)</span>
</p>

<p class="cover-venue">ICIS 2026</p>

<!--
[~0:30] Good morning. I am presenting "Closed No More: How DeepSeek-R1 Reshaped the Productivity, Direction, and Openness of AI Innovation," joint work with Zhewen Liang and Lele Kang. The paper asks what happens to an innovation ecosystem when a frontier model is released with open weights, but without an equivalently open production process.
-->

---
layout: academic
heading: "The frontier was closed."
---
<TwoColumn ratio="1fr 1fr" gap="36px">
<template #left>
<AcademicPanel title="Closed frontier">
<p>Frontier capability came from a few closed incumbents.</p>
<p style="margin-top: 8px;">Open weights came with restrictive licenses.</p>
</AcademicPanel>
</template>
<template #right>
<AcademicPanel v-click title="DeepSeek-R1 — January 20, 2025" accent>
<p>Open weights and a public distillation route.</p>
<p style="margin-top: 8px;">But data, code, and compute stayed closed.</p>
</AcademicPanel>
</template>
</TwoColumn>

<div style="margin-top: 22px;">
<Callout v-click>
<strong>Asymmetric openness:</strong> open artifact, partially open process.
</Callout>
</div>

<!--
[~1:10] Before R1, the frontier was dominated by a few closed incumbents. Their systems were available mainly through APIs, with no public disclosure of weights, data, or training procedures. Open-weight models often came with bespoke or restrictive licenses, so high-end capability and permissive openness were widely treated as substitutes.

On January 20, 2025, DeepSeek-R1 released trained weights under permissive terms and publicly documented its reasoning and distillation approach. Downstream organizations could execute, adapt, and transmit the capability. But the complete data, code, engineering decisions, and compute needed to reproduce it were not equivalently available. We call this configuration asymmetric openness: high artifact-level openness without equivalent process-level reproducibility.
-->

---
layout: academic
heading: "What does asymmetric openness change?"
---
<Callout tone="neutral">
How does DeepSeek-R1's asymmetric openness reshape <strong>follow-on innovation</strong> — and which organizations exploit it?
</Callout>

<div v-click style="margin-top: 22px;">
<AsymmetricOpennessDiagram />
</div>

<!--
[~1:10] This gives us the paper's research question: how does the asymmetric openness of a high-capability foundation-model release reshape the volume and technical direction of follow-on innovation, and which organizations are positioned to exploit it? As a secondary governance implication, we also ask whether it is associated with a higher permissive-license share across portfolios.

The key conceptual move is the distinction between artifact openness and process openness. A model can be highly open at the artifact level — weights and legal rights are available — while remaining only partially reproducible at the process level. This creates capability-based generativity, but it may also create an openness–dependence paradox.
-->

---
layout: academic
heading: "Three hypotheses"
---
<TwoColumn ratio="0.85fr 1.15fr" gap="36px">
<template #left>
<AcademicPanel title="Prior related knowledge">
<p>Pre-event text-generation share proxies prior related knowledge.</p>
<p style="margin-top: 10px;">A common opportunity — but unequal ability to exploit it.</p>
</AcademicPanel>
</template>
<template #right>
<div class="stack-sm">
<HypothesisCard v-click code="H1 · Productivity" title="More releases">
Higher monthly model release volume.
</HypothesisCard>
<HypothesisCard v-click code="H2 · Direction" title="More derivatives">
More DeepSeek-derived and distilled models; fewer from-scratch base models.
</HypothesisCard>
<HypothesisCard v-click code="H3 · Openness" title="More permissive licensing">
Higher permissive-license share (secondary).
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
heading: "Data from Hugging Face"
---
<div class="kpi-row">
<StatCard value="2,715,140" label="Model records" tone="accent" />
<StatCard value="3,787" label="Organizations" />
<StatCard value="108,119" label="Org-months" />
<StatCard value="51" label="Bulk orgs excluded" />
</div>

<div v-click style="margin-top: 28px;">
<TwoColumn ratio="1fr 1fr" gap="36px">
<template #left>
<AcademicPanel title="Hugging Face telemetry">
<p><span class="mono">base_model</span> · <span class="mono">pipeline_tag</span> · <span class="mono">license</span></p>
</AcademicPanel>
</template>
<template #right>
<AcademicPanel title="Sample rules">
<p>≥ 3 pre-R1 releases · exclude Jan 2025 · exclude bulk publishers (&gt; 200/month)</p>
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
heading: "Continuous-treatment difference-in-differences"
---
<div class="equation-block">

$$
Y_{it} = \beta\,(\mathrm{TreatProp}_i \times \mathrm{Post}_t) + \gamma X_{i,t-1} + \alpha_i + \lambda_t + \varepsilon_{it}
$$

</div>
<div class="equation-caption">Organization and year-month fixed effects · standard errors clustered by organization</div>

<div style="margin-top: 22px;">
<ul class="clean-list">
<li v-click><strong>TreatProp:</strong> pre-R1 text-generation share; <strong>Post:</strong> 2025m2 onward.</li>
<li v-click><strong>Outcomes:</strong> ModelCount · ShareBase · ShareDeepSeek · ShareDistill · SharePermissive.</li>
<li v-click><strong>Estimation:</strong> PPML for counts, OLS for shares; six lagged controls.</li>
</ul>
</div>

<!--
[~1:10] Our design is a continuous-treatment difference-in-differences at the organization–month level. TreatProp is each organization's pre-R1 share of text-generation models. Post equals one from February 2025 onward. We include lagged controls, organization fixed effects, and year-month fixed effects, with standard errors clustered by organization. For ModelCount we use PPML to handle zeros and heteroskedasticity; for the four share outcomes we use OLS.

The three direction outcomes are constructed from the structural child-to-parent edge list: ShareBase is the share of monthly releases with no identifiable parent, ShareDeepSeek is the share whose multi-hop ancestry resolves to a deepseek-ai model, and ShareDistill is the share flagged as distilled in release metadata. SharePermissive is the permissive-license share among license-declared releases.
-->

---
layout: academic
heading: "Release activity is sparse"
---
<TwoColumn ratio="1.05fr 0.95fr" gap="36px">
<template #left>
<DescriptiveChart />
<div class="chart-caption">Table 1: mean vs. 90th percentile (P90).</div>
</template>
<template #right>
<div class="point-list">
<p v-click><strong>ModelCount:</strong> mean 0.803 — P75 = 0, P90 = 1.</p>
<p v-click><strong>DeepSeek &amp; distilled shares:</strong> P90 = 0.</p>
<p v-click><strong>Permissive share:</strong> mean 0.673.</p>
</div>
</template>
</TwoColumn>

<!--
[~0:45] Table 1 shows why these outcomes need careful modeling. ModelCount has a mean of 0.803, but a 75th percentile of zero and a 90th percentile of one. DeepSeek-derived and distilled shares are even more zero-inflated: their means are 0.006 and 0.011, and both have a 90th percentile of zero. Among organization-months with declared licenses, the permissive-license share averages 0.673. This sparsity is why we use PPML for the count outcome and restrict the share outcomes to active organization-months or license-declared organization-months.
-->

---
layout: academic
heading: "They expand, redirect, and open up"
---
<ResultsTable />

<div style="margin-top: 14px;">
<div class="kpi-row" style="grid-template-columns: repeat(3, minmax(0, 1fr));">
<StatCard v-click value="+54.3%" label="H1 · releases at full treatment" tone="accent" />
<StatCard v-click value="+2.0 / +2.4 / −7.6 pp" label="H2 · DeepSeek / distilled / base" />
<StatCard v-click value="β = 0.156***" label="H3 · permissive-license share" />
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
heading: "The openness–dependence paradox"
---
<TwoColumn ratio="1fr 1fr" gap="36px">
<template #left>
<AcademicPanel v-click title="Capability-based generativity" accent>
<div style="display: flex; align-items: baseline; gap: 12px; margin: 4px 0 10px;">
<span style="font-family: var(--font-serif); font-size: 42px; font-weight: 600; color: var(--accent); line-height: 1;">+54.3%</span>
</div>
<p>Reusable capability expands follow-on production (β = 0.434**).</p>
</AcademicPanel>
</template>
<template #right>
<AcademicPanel v-click title="Lineage dependence">
<p><strong>+2.0 pp</strong> DeepSeek-derived</p>
<p><strong>+2.4 pp</strong> distilled</p>
<p><strong>−7.6 pp</strong> from-scratch base</p>
<p style="margin-top: 8px;">Building on R1 got cheaper; building an alternative did not.</p>
</AcademicPanel>
</template>
</TwoColumn>

<div v-click style="margin-top: 20px;">
<Callout>
Openness increases <strong>generativity</strong> without equivalent <strong>technological independence</strong>.
</Callout>
</div>

<!--
[~1:10] How should we interpret this pattern? The positive volume result shows capability-based generativity: because weights are executable and adaptable, organizations can reuse a trained capability without reproducing its complete production process. Distillation is especially important because it allows one model to generate training signals for many student models.

But the same configuration directs innovation toward a shared lineage. Organizations increase DeepSeek-derived and distilled releases and reduce from-scratch base models. Artifact openness lowers the cost of building on R1 more than the cost of building an independent alternative. That is the openness–dependence paradox: the ecosystem produces more artifacts, while a larger share remains technically connected to a shared foundation-model lineage. Absorptive capacity remains a boundary condition: it determines who can convert the common opportunity into output.
-->

---
layout: academic
heading: "Robustness"
---
<TwoColumn ratio="1.05fr 0.95fr" gap="36px">
<template #left>
<AcademicPanel title="Pre-trend tests">
<PretrendChart />
<div class="chart-caption">Common window k = −5 to −3 · all p &gt; 0.37.</div>
</AcademicPanel>
</template>
<template #right>
<div class="point-list">
<p v-click><strong>Threshold 300:</strong> all five signs and significance preserved.</p>
<p v-click><strong>Drop 15 largest organizations:</strong> all five hold.</p>
<p v-click><strong>Limits:</strong> single release · proxy · self-reported metadata.</p>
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
heading: "From production instructions to portable capability"
---
<div class="contribution-grid">
<article v-click class="contribution-card">
<div class="contribution-num">01</div>
<div class="contribution-title">Artifact vs. process openness</div>
<div class="contribution-body">Open weights transfer capability without full reproducibility.</div>
</article>
<article v-click class="contribution-card">
<div class="contribution-num">02</div>
<div class="contribution-title">Capability-based generativity</div>
<div class="contribution-body">Portable capability expands follow-on production.</div>
</article>
<article v-click class="contribution-card">
<div class="contribution-num">03</div>
<div class="contribution-title">Openness–dependence paradox</div>
<div class="contribution-body">Generativity rises with lineage concentration.</div>
</article>
</div>

<div v-click style="margin-top: 20px;">
<Callout tone="positive">
Openness can increase <strong>generativity</strong> without equivalent <strong>technological independence</strong>.
</Callout>
</div>

<div class="closing-thanks">
Thank you · <strong>Questions welcome</strong>
</div>

<!--
[~0:40] To conclude, the paper makes three linked contributions. First, it distinguishes artifact openness from process openness in foundation-model ecosystems. Second, it identifies capability-based generativity: released weights make a trained capability reusable without requiring full upstream reproducibility. Third, it documents the openness–dependence paradox: generativity and lineage concentration can increase together, and prior related knowledge determines who can exploit the opportunity.

The takeaway is that openness can increase generativity without producing equivalent technological independence. Thank you. I am happy to take questions.
-->
