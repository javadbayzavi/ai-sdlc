# Chapter 1: Layers

The development model has three concentric layers. Each layer wraps the one inside it and constrains it. Everything is built around AI.

## 1.1 The three layers

**[Value](04-value-layer.md).** Treats the product as a business entity that generates value over its lifecycle. Faces the organization, the market, and the users. Decides what is worth doing, how much risk is acceptable, when to stop or retire, and who is accountable for the result. Value here covers cost and risk as well as gain; it is not a value stream in the sense of a delivery flow.

**[Delivery](03-delivery-layer.md).** The translation layer. It maps business terms to technical terms per domain, per product feature, and for cross-cutting concerns such as technical debt, security, deployment, and infrastructure. The mapping runs in both directions: business intent is explained to the technical side, and technical reality is explained to the business side. Delivery knowledge is owned by the Agentic Engineer for its technical half and by the Product Manager for its business half. Where AI drafts it, its owner confirms it.

**[AI](02-ai-layer.md).** Where almost all the work is done. The AI is fast and cheap, but non-deterministic, limited to the context it is given, and unable to be accountable.

## 1.2 The role of AI in each layer

In the core, the AI is the **actor**: it does the work.

In the outer layers, the AI is an **instrument** of the humans who own the layer. It prepares evidence, drafts, and challenges. Decisions and accountability stay with people.

Any AI used in the Delivery and Value layers must be independent of the AI doing the work in the core. Otherwise the system ends up judging itself.

## 1.3 Contracts and behavior

Each layer works through two kinds of things:

- **Contracts** between neighboring layers: Value and Delivery, and Delivery and AI. A contract defines how two layers communicate in all cases: what is requested inward, what is returned outward, and what happens when the inner layer cannot deliver. Contracts change only deliberately, based on the layer's outcomes, and are known to everyone who relies on them before they change.
- **Behavior** inside each layer: how the layer plays its part so the product gets built.

Each contract is shaped by what its inner layer needs. The contract between Delivery and AI follows from what the AI needs to do reliable work and what it must return to be trusted. The contract between Value and Delivery follows from what Delivery needs.

AI used as an instrument inside a layer belongs to that layer's behavior, not to the contracts.

## 1.4 Product knowledge: a cross-cutting concern

Product knowledge is one body of knowledge that runs through all three layers. Each layer holds it at a different level of abstraction. The outer levels are written for humans and the business. The inner levels are more technical and written for AI.

| Layer | Level of knowledge | Example sources |
|---|---|---|
| [Value](04-value-layer.md#43-knowledge-sources) | Why the product is worth building | Strategy, customer evidence, market, business data |
| [Delivery](03-delivery-layer.md#33-knowledge-sources) | Why the product works the way it does | Business-to-technical mapping per domain and feature, cross-cutting concerns |
| [AI](02-ai-layer.md#23-knowledge-sources) | What the product does | Code, PR comments, commit messages, static analysis reports |

At both edges the model touches the product. The AI layer touches the product as it is built. The Value layer touches the product as it is experienced. Neither can be used raw: code repeats its own bad patterns, and feedback is noisy and late.

### 1.4.1 Consistency

The knowledge must be consistent across all levels. The code is explained by Delivery knowledge, and Delivery knowledge is justified by Value.

A gap between levels is a signal:

- Code that Delivery cannot explain: undocumented behavior or a bug.
- A feature that Value cannot justify: waste, or a candidate for retirement.
- A Value claim that Delivery and the code do not support: a false commitment.

Improving knowledge means finding and closing these gaps, not only writing more of it.

### 1.4.2 Sources of truth

Each kind of fact has exactly one source of truth across the whole framework. When another source disagrees with it, the other source is corrected.

| Kind of fact | Source of truth | Owning layer |
|---|---|---|
| What the product does | The code | AI |
| What the product should do | The committed intent and its specs | Delivery |
| Why it works this way | Recorded decisions | Delivery |
| What was delivered to whom | Delivery records | Delivery |
| How it is used | Usage data | Delivery |
| Why it is worth building | Value decisions | Value |
| The lifecycle stage of each feature | Value decisions | Value |

The code is the truth for what the product is; the intent and its specs are the truth for what it should be. When they disagree, either the code departs from what it should be, which is a bug, or knowledge departs from what the product is, which is stale knowledge.

### 1.4.3 An example

One area of an online shop, order cancellation, as it is known at each level:

| Layer | What is known |
|---|---|
| Value | Customers can cancel an order themselves. It keeps their trust and saves support work. |
| Delivery | Cancellation is allowed until the order reaches the warehouse. After that, it becomes a return, because goods already picked must be handled again. |
| AI | The cancel action is refused once the order's status is "picked". The refund is issued through the payment service. |

Questions about the area can be asked at any level, and each is answered from the knowledge held there: whether cancellation saves support work, from Value; why a packed order cannot be cancelled, from Delivery; what happens to the refund, from the code through the AI layer. A question such as "can a customer cancel by phone?" is answered from what is known, without anything being built.

If Value tells customers they can cancel within a day, while Delivery and the code allow it only until the order reaches the warehouse, the levels disagree. That is a false commitment, one of the gaps described in [1.4.1](#141-consistency).

## 1.5 Two kinds of maturity

The model uses two separate kinds of maturity. They answer different questions and must not be confused.

**Lifecycle stage** is the maturity of an area of the product: new idea, in development, mature, or retiring. It answers: *what does this work demand?* A new idea calls for fast, cheap learning. A feature in development calls for building towards completeness. A mature feature calls for preserving what already works. A retiring feature calls for removing it without breaking what still depends on it.

An **area** is a piece of the product that knowledge and a lifecycle stage are held for: the product as a whole, a domain, a feature, or the code that realizes it. Each layer holds the knowledge of an area at its own level.

**Adoption maturity** is how far this model is in place in the development of a product. It answers: *how ready is what this work relies on?* It is assessed for each element of a layer on its own: the knowledge of each area, the implementation of each behavior, each role, and each outcome. There is no level for a layer or for a product as a whole. Its levels and how they are assessed are defined in [the Maturity chapter (Chapter 5)](05-maturity.md).

The layers are not parts of a product; they define how its development is done. In a real development, any element may exist or not, and at any level: code may come before the business case, and knowledge follows the work. An element that does not exist yet is at the lowest level. The work still goes ahead, and what is missing is stated, not assumed. This is what lets the model be applied to any product, including an existing product with poor knowledge.

Work adapts to the lowest adoption maturity among the elements it relies on: the knowledge of the areas it touches, the implementation of the behavior that does it, and the roles that run and judge it. Strength in one element does not make up for weakness in another.

The [principles](#17-principles) hold at every level, including the lowest. Adoption maturity measures how far the model is in place, never whether the principles are followed. Work that breaks a principle is not at a low level; it is outside this framework.

The two combine. A mature area whose knowledge is at low adoption maturity is the riskiest combination: the work must preserve behavior that is not yet understood.

Maturity adapts only the elements of a layer it actually affects. It does not apply to every element.

## 1.6 Running the layers

Layers do not run themselves; roles run them: the [Product Manager](roles/07-product-manager.md), the [Agentic Engineer](roles/08-agentic-engineer.md), and the [AI Enablement Lead](roles/09-ai-enablement-lead.md). When something fails, such as a failed validation, it is handled by the judgment of whoever runs the layer, not by a mechanism inside the layer.

## 1.7 Principles

Principles are what the framework stands on. They apply to every layer, every behavior, and every adoption of the framework, and they are never tailored: work that does not follow them is not done under this framework. Everything else, including contracts, behaviors, policies, and their implementation, is adopted and adapted to the product.

A principle is not checked directly. It shows in the policies and behaviors that realize it.

### 1.7.1 Accountability
**People are accountable; AI never is.** Every decision has one accountable person. The AI prepares, does, and challenges work, but never takes a decision that belongs to a person.

### 1.7.2 Independence
**No one judges their own work.** Verification is independent of whoever produced the work, whether a person or an AI.

### 1.7.3 Honesty
**Uncertainty is stated, never filled with assumptions.** "Could not be determined" is a valid answer; a confident guess is not.

### 1.7.4 Knowledge outside the model
**Knowledge lives outside the model.** Everything the AI needs and everything it produces exists outside the model, where its layer records it. Nothing depends on what a model or a session remembers, so models can be replaced.

### 1.7.5 Given context
**Context is given, never inferred.** The AI works on the context it receives: the request, its boundary, the lifecycle stage of the areas it concerns, and the adoption maturity of what it relies on. What is not given is asked for, not assumed.

### 1.7.6 Shared, not personal
**AI contributions are shared, not personal.** A contribution does not depend on who asks for it. It is made through instructions that are written down and open to everyone who does that work, never through personal prompts, habits, preferences, or tool defaults. How good and how consistent those instructions are grows with adoption maturity.

### 1.7.7 Adaptation
**Adapt to lifecycle stage and adoption maturity.** How a layer works, and how much autonomy the AI is given, follow the stakes of the work and how ready the layer is to carry it. The principles themselves are never adapted.

## 1.8 Framework policies

Policies turn principles into what must or must not be done. Each policy realizes a principle of this framework, or an external principle the organization is bound by, such as information security or privacy. The principle a policy realizes is cited with it.

Framework policies apply to every layer. A layer may make a framework policy stricter or give it a concrete interpretation, but never make it looser. Each layer adds its own policies in its chapter.

### 1.8.1 Authority
- A layer acts only within its purpose and on requests that come through its contracts. ([1.7.5](#175-given-context))
- A layer never fills gaps with assumptions. When intent is unclear, conflicts with reality, or would cross a boundary, it stops and asks. ([1.7.3](#173-honesty))
- A layer acts only within the boundary it was given. The boundary states what the work may look at or change, and which of it is sensitive. The layer that gives the boundary is accountable for it. What the receiving layer notices outside that boundary, including sensitivity the boundary did not state, it reports to that layer. The Value layer receives its boundary from outside the framework: company strategy, governance, and the external principles the organization is bound by. ([1.7.5](#175-given-context), [1.7.1](#171-accountability))

### 1.8.2 Autonomy
- Autonomy is lowest where the stakes are highest and understanding is lowest: mature areas whose knowledge is at low adoption maturity. ([1.7.7](#177-adaptation))
- Work touching a sensitive area is never fully autonomous, at any stage or maturity. ([1.7.1](#171-accountability))
- Autonomy can be tightened for a single request, but never loosened beyond the layer's interpretation. ([1.7.7](#177-adaptation))

### 1.8.3 Trace
- Every AI contribution leaves a trace with its output: what it served, the adaptation parameters, the skill version, the model used, and, where a person confirms the result, who confirmed it. Before a behavior has a skill, the trace records the version of the written instructions it followed. ([1.7.1](#171-accountability), [1.7.4](#174-knowledge-outside-the-model))

### 1.8.4 Data protection
- No personal data, secrets, or credentials enter the context of any AI, in any layer. (External: information security and privacy, see [Appendix A.4](appendix-a-alignment.md#a4-principles-and-policies))

## 1.9 What defines each layer

Each layer is described by the same elements:

| Element | Question |
|---|---|
| Purpose | The layer's main duties: what would be lost without the layer, which no other layer can take over |
| Contracts | How it communicates with its neighboring layers in all cases |
| Knowledge sources | What product knowledge it owns, keeps alive, and learns from |
| Policies | The rules the layer must follow, including what it must never do, each realizing a principle or an external principle |
| Behavior | How the layer is expected to act, for each contract it serves or, where it owns no contracts, for each of its activities |
| AI contributions | How AI is used in this layer, as actor or as instrument, and how that use is materialized |
| Role contributions | What each role is responsible for in this layer |
| Outcomes | What the layer has actually achieved over time against its purpose. Outputs of an individual request, including proof of change, are not part of this element. |
| Adaptation | How lifecycle stage and adoption maturity change the layer. Stated within each element where it applies. |

## 1.10 Model

![The layered model](model.svg)

- **Rings:** Value (outer), Delivery (middle), AI (core).
- **Frame:** the [principles](#17-principles), around all three layers. They hold in every layer and are never tailored.
- **[Value layer](04-value-layer.md#45-behavior):** the seven behaviors as slices around a band naming the elements of the layer.
- **[Delivery layer](03-delivery-layer.md#35-behavior):** the five behaviors as slices around a band naming the elements of the layer.
- **[AI layer](02-ai-layer.md#25-behavior):** the five behaviors as slices around a core naming the elements of the layer.
- Each Delivery behavior sits directly outside its AI counterpart: Explain and Explore, Evaluate and Assess, Deliver and Change, Validate and Verify, Confirm and Reconcile.
- **[Product knowledge](#14-product-knowledge-a-cross-cutting-concern):** the cross-cutting slice through all layers, at a different level of abstraction in each: what the product does (AI), why it works this way (Delivery), and why it is worth building (Value).
- **[Alignment with PDCA](appendix-a-alignment.md#a2-pdca):** the behaviors of every layer cover the Plan-Do-Check-Act cycle at that layer's level.
