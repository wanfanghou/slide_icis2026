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

<div class="cover-bottom">ICIS 2026 · December 16</div>

<!--
[~0:25] This draft keeps the paper's title and authors while testing the new opening: why an IS-specific model might need to be built at the organization level, the choice between building on open weights and building from scratch, and the research question that follows from DeepSeek-R1.
-->

---
layout: academic
heading: "Claude cracks the Riemann Hypothesis — not a UTD paper"
class: anthropic-slide
---
<div class="anthropic-grid">
  <div class="claude-card claude-chat-card">
    <div class="claude-card-head">
      <svg class="claude-spark" viewBox="0 0 24 24" aria-hidden="true">
        <g stroke="#d97757" stroke-width="2.4" stroke-linecap="round">
          <line x1="12" y1="2.2" x2="12" y2="21.8" />
          <line x1="2.2" y1="12" x2="21.8" y2="12" />
          <line x1="5" y1="5" x2="19" y2="19" />
          <line x1="19" y1="5" x2="5" y2="19" />
          <line x1="7.4" y1="2.7" x2="16.6" y2="21.3" />
          <line x1="16.6" y1="2.7" x2="7.4" y2="21.3" />
          <line x1="2.7" y1="7.4" x2="21.3" y2="16.6" />
          <line x1="21.3" y1="7.4" x2="2.7" y2="16.6" />
        </g>
      </svg>
      <span class="claude-word">Claude</span>
    </div>
    <div class="claude-chat">
      <div v-click.display-none="1" class="claude-msg claude-msg-user">Please solve the Riemann Hypothesis.</div>
      <div v-click.display-none="[2,3]" class="claude-msg claude-msg-thinking">Thinking…</div>
      <div v-click.display-none="3" class="claude-msg claude-msg-assistant">Sure — I believe I can prove it. Working with Levent Alpöge, we proved the Generalized Riemann Hypothesis.</div>
      <div v-click.display-none="4" class="claude-msg claude-msg-user">Please write a paper accepted at ISR, MISQ, or Management Science.</div>
      <div v-click.display-none="[5,6]" class="claude-msg claude-msg-thinking">Thinking…</div>
      <div v-click.display-none="6" class="claude-msg claude-msg-assistant claude-msg-fail">Sorry, I can't. What I write is a piece of shit.</div>
    </div>
    <div class="claude-composer">
      <span>Message Claude…</span>
      <span class="claude-send">↑</span>
    </div>
  </div>
  <div class="verdict-stack">
    <div class="verdict">
      <div v-click.display-none="3" class="verdict-value">Can solve the Riemann Hypothesis.</div>
      <div v-click.display-none="3" class="verdict-note">with Levent Alpöge</div>
    </div>
    <div class="verdict verdict-fail">
      <div v-click.display-none="6" class="verdict-value">Can't write a UTD paper.</div>
      <div v-click.display-none="6" class="verdict-note">ISR · MISQ · Management Science</div>
    </div>
    <div v-click.display-none="7" class="verdict verdict-final">
      <div class="verdict-value">Build our own model to solve the IS paper problem.</div>
    </div>
  </div>
</div>

<!--
[~0:55] Start with Claude. We ask: please solve the Riemann Hypothesis. Claude thinks, and then says: sure, I believe I can prove it — working with Levent Alpöge, we proved the Generalized Riemann Hypothesis. Days later, Alpöge claimed further results on abc, Roth, Mordell, Vojta, and Zilber–Pink.

Now the same model gets a different prompt: please write a paper accepted at ISR, MISQ, or Management Science. Claude thinks again — and this time says sorry, it can't. What it writes is a piece of shit, not a publishable IS paper. So Claude can operate at the frontier of mathematics, but not at the frontier of IS research.

And we cannot expect Anthropic to solve this for us — they do not even sponsor ICIS. So we should build our own model to solve the IS paper problem.

Once we decide to build, the next question is what to build it on: from scratch, or open weights.
-->

---
layout: academic
heading: "Open-source AI model or from scratch?"
---
<BuildChoiceDiagram />

<!--
[~1:00] Building independently requires high effort, but once we get there we have full control. Building on top of an open-weight model is much faster, but it creates dependence: the base may become closed, or its limitations may become our limitations.

The open-weight path therefore has three preconditions. First, the open model has to be capable — close enough to closed frontier models that the resulting IS model is credible. Second, it has to be permissive — we need legal rights to use, modify, and distribute it. Third, it has to be modifiable — the weights must actually be available so we can build on top.
-->

---
layout: academic
heading: "If we build on an open model, three factors matter"
class: factors-slide
---
<ThreeFactors />

<!--
[~0:45] Before we pick a path, three factors matter for the open-source option. First, capability: is the open model smart enough, close enough to the closed frontier? Second, openness: does it give us permissive legal rights to use it without legal risk? Third, modifiability: can we actually modify the weights and build freely on top?
-->

---
layout: academic
heading: "DeepSeek-R1: the first open model to meet all three factors"
---
<div class="precondition-grid">
  <div class="precondition-heads">
    <div class="precondition-head">Three factors</div>
    <div class="precondition-head" />
    <div class="precondition-head" />
    <div class="precondition-head">DeepSeek-R1 · January 20, 2025</div>
  </div>
  <div class="precondition-row">
    <div class="precondition-name">Capable</div>
    <div class="precondition-desc">Close enough to the closed frontier.</div>
    <div class="precondition-arrow">→</div>
    <div class="precondition-example">Score close to the frontier.</div>
  </div>
  <div v-click class="precondition-row">
    <div class="precondition-name">Openness</div>
    <div class="precondition-desc">Legal rights — no legal risk.</div>
    <div class="precondition-arrow">→</div>
    <div class="precondition-example">MIT license.</div>
  </div>
  <div v-click class="precondition-row">
    <div class="precondition-name">Modifiable</div>
    <div class="precondition-desc">Free to adapt and modify.</div>
    <div class="precondition-arrow">→</div>
    <div class="precondition-example">Open weights — build on top.</div>
  </div>
</div>

<!--
[~0:50] Go back to January 20, 2025. DeepSeek-R1 is the shock: the first open-source model to satisfy all three factors at once. It is capable: its reasoning performance is close to the frontier. It is permissive: it is released under an MIT license, so we can use it without major legal uncertainty. And it is modifiable: the weights are open, so we can build on top.

That makes the open-base strategy genuinely available — not just theoretically possible.
-->

---
layout: academic
heading: "How does DeepSeek-R1 shift the build choice?"
---
<VendorShockDiagram />

<div class="rq-line">
  <div v-click="2"><span class="rq-lead">Research Question:</span> How does <strong>DeepSeek-R1</strong> affect an AI model vendor's choices?</div>
  <div v-click="3" class="rq-sub"><strong>(1)</strong> Build on an existing model, or train from scratch?</div>
  <div v-click="4" class="rq-sub"><strong>(2)</strong> Model characteristics — a similar technical trajectory, and more open?</div>
</div>

<!--
[~1:00] Here is the choice again: we are an AI model vendor, and we can either build on an existing model or train from scratch. Now place DeepSeek-R1 in the middle. On one hand, a capable, permissive, modifiable base lowers the cost of building on top, pushing vendors toward existing open models. On the other hand, dependence on a shared base raises the value of full control, pushing vendors back toward training from scratch.

So our research question has two parts. First, the build choice: do vendors build on an existing model, or train from scratch? Second, model characteristics: do the models they release follow a similar technical trajectory — and are they more open?
-->

---
layout: academic
heading: "Three hypotheses"
---
<div class="factor-list">
  <div class="factor-row">
    <div class="factor-name">H1 · Productivity</div>
    <div class="factor-desc">Will DeepSeek-R1 lead AI model vendors to release more models, or fewer?</div>
  </div>
  <div v-click class="factor-row">
    <div class="factor-name">H2 · Direction</div>
    <div class="factor-desc">Will they release more DeepSeek-derived and distilled models — or more original foundation models?</div>
  </div>
  <div v-click class="factor-row">
    <div class="factor-name">H3 · Openness</div>
    <div class="factor-desc">Will they be more open, or more closed?</div>
  </div>
</div>

<!--
[~0:50] Three questions follow from the framework. H1, productivity: will DeepSeek-R1 lead AI model vendors to release more models, or fewer? H2, direction: will they release more DeepSeek-derived and distilled models — or more original foundation models? H3, openness: will they be more open, or more closed? We treat H3 as a secondary governance implication.
-->

---
layout: academic
heading: "Empirical design"
---
<div class="design-equation">

$$
Y_{it} = \beta\,(\mathrm{TreatProp}_i \times \mathrm{Post}_t) + \gamma X_{i,t-1} + \alpha_i + \lambda_t + \varepsilon_{it}
$$

</div>

<DesignBlocks style="margin-top: 12px;" />

<!--
[~1:00] Our design is a continuous-treatment difference-in-differences. The independent variable is the pre-R1 text-generation share times Post — Post equals one from February 2025 onward, excluding January 2025. The dependent variables are five outcomes: ModelCount, the number of monthly releases; ShareDeepSeek, the share built on DeepSeek lineage; ShareDistill, the share of distilled models; ShareBase, the share of from-scratch base models; and SharePermissive, the share of permissive-license releases. We include six lagged controls, organization and year-month fixed effects, and standard errors clustered by organization.
-->

---
layout: academic
heading: "Data: Hugging Face model releases"
---
<DataBlocks style="margin-top: 12px;" />

<!--
[~0:50] The setting is Hugging Face. We crawled the public API in March 2026, collecting 2,715,140 model records covering March 2022 through March 2026, and aggregated them into an organization–month panel of 3,787 organizations and 108,119 organization-months. We exclude 51 organizations with any single-month release volume above 200 — automated quantization pipelines, mirror sites, and scripted bulk publishers. Sample rules: at least three pre-R1 releases, observed monthly from first release through March 2026, and January 2025 excluded.
-->

---
layout: academic
heading: "Regression results"
---
<RegressionReveal />

<!--
[~1:20] Table 2 reports the main estimates, one column at a time. Column 1, ModelCount: vendors with more pre-R1 text-generation models release more models after DeepSeek-R1 — the PPML coefficient is 0.434, about plus 54.3 percent at full exposure. Column 2, ShareBase: they release fewer from-scratch base models — minus 7.6% at full exposure. Column 3, ShareDeepSeek: they release more DeepSeek-derived models — plus 2.0%. Column 4, ShareDistill: they release more distilled models — plus 2.4%. Column 5, SharePermissive: they license more permissively — more open, not more closed.
-->

---
layout: academic
heading: "Findings"
---
<div class="factor-list is-wide">
  <div class="factor-row">
    <div class="factor-name">More releases</div>
    <div class="factor-desc">DeepSeek-R1 leads vendors to release more models.</div>
  </div>
  <div v-click class="factor-row">
    <div class="factor-name">More derivatives</div>
    <div class="factor-desc">Vendors build on DeepSeek-R1 — more DeepSeek-derived and distilled models, fewer original foundation models.</div>
  </div>
  <div v-click class="factor-row">
    <div class="factor-name">More open</div>
    <div class="factor-desc">Vendors license more permissively.</div>
  </div>
</div>

<div v-click class="finding-close">
  DeepSeek-R1 shifts vendors toward <strong>building on an existing model</strong> — not <strong>training from scratch</strong>.
</div>

<!--
[~1:00] So how does DeepSeek-R1 affect the choice? Three findings. First, vendors release more models. Second, they build on DeepSeek-R1 — more DeepSeek-derived and distilled models, and fewer original foundation models. Third, they license more permissively. Together, DeepSeek-R1 shifts vendors toward building on an existing model rather than training from scratch.
-->

---
layout: academic
heading: "Future work: four questions"
---
<FutureWork />

<!--
[~0:50] Four questions for future work. First, profit: how do open-source AI models make profit? Second, innovation form: what new forms of innovation do open-source models enable — fine-tune, adapter, merge, quant? Third, organizational form: how do open-source models change organizational forms — e.g. one-person companies, OPC? Fourth, business model: how do open-source models change business models — e.g. Unsloth?
-->

---
layout: academic
heading: "Unsloth: training models as a business"
---
<UnslothSlide />

<!--
[~0:50] Take Unsloth as an example of the business-model question. What does it do for companies? It helps them train AI models faster, with less memory. How does it make money? It sells training tooling on top of the free open-source core, in three plans: Free for the library and desktop app; Pro for faster kernels, longer context, and priority support; and Enterprise for thirty-times faster training, multi-node support, and dedicated support. So the revenue comes from helping companies train models.
-->

---
layout: academic-closing
heading: "Thank you"
---
<div class="closing-takeaway">
  DeepSeek-R1 shifts vendors toward <strong>building on an existing model</strong> — not <strong>training from scratch</strong>.
</div>

<div class="closing-thanks">
  Questions welcome
</div>

<div class="closing-bottom">
  <div class="closing-authors">
    Wanfang Hou (National University of Singapore) · Zhewen Liang (Nanjing University) · Lele Kang (Nanjing University)
  </div>
  <div class="closing-venue">ICIS 2026</div>
</div>

<!--
[~0:30] To conclude: DeepSeek-R1 leads vendors to release more models, to build on DeepSeek-R1 with more derived and distilled models and fewer original foundation models, and to license more permissively. The core takeaway: DeepSeek-R1 shifts vendors toward building on an existing model — not training from scratch. Thank you. Questions welcome.
-->
