# Introduction

## Why this handbook

AI can now do most of the work of changing a product: reading the code, making changes, testing them, and explaining what it finds. It does this fast and cheaply. But it is non-deterministic, it knows only the context it is given, and it cannot be accountable for what it does.

That changes what product development has to get right. The question is no longer only how to write good code, but how to keep the work trustworthy when most of it is done by AI: who decides, who is accountable, how what is known about the product stays true, and how an organization grows into working this way without losing control of its product.

This handbook answers that question with a framework for product development that puts AI at its center.

## What it offers

The framework describes product development at three levels:

- **[Value](04-value-layer.md):** why the product is worth building, and whether what is delivered creates that value.
- **[Delivery](03-delivery-layer.md):** why the product works the way it does, and how intent becomes product change in users' hands.
- **[AI](02-ai-layer.md):** what the product does, and how it is understood and changed.

For each level, it sets out the behaviors that development needs once AI is at its center, the knowledge each level keeps, the policies it follows, and what each role contributes. Around the levels, it gives the principles that hold everywhere, a way to assess how far the framework is in place, guidance for implementing it, and the three roles that run it.

![The layered model](model.svg)

The picture is explained in [1.10](01-layers.md#110-model).

## Who it is for

- **Product Managers,** who decide what is worth building and are accountable for the value of the product.
- **Agentic Engineers,** who turn intent into product change with the AI doing the work, and are accountable for that change reaching users.
- **AI Enablement Leads,** who define and maintain how AI is used across the layers.
- **Leaders** who decide how their organization adopts AI in product development.

## How to use it

Use the handbook as a reference, the way frameworks such as ITIL, COBIT, or PRINCE2 are used. It does not prescribe a sequence of steps. Each organization takes what fits its product and how far it has adopted the framework, and builds its own way of working from it.

One part is never adapted: the [principles (1.7)](01-layers.md#17-principles). Everything else is adopted and adapted to the product.

The framework is itself a method, and how an organization adopts and tailors it improves over time. That improvement is governed by the organization's own frameworks for improvement and governance, not by the framework; see [Chapter 9](roles/09-ai-enablement-lead.md#91-purpose).

A practical way in:

1. Read [Chapter 1](01-layers.md) for the model as a whole.
2. Read the chapter of the layer you work in, and the chapter of your role.
3. Use [Chapter 5](05-maturity.md) to assess where your product's development stands, and [Chapter 6](06-implementation-guidelines.md) to set up what is missing.
4. Look up terms in the [glossary (Appendix B)](appendix-b-glossary.md).

Leaders deciding how their organization adopts the framework need less of the detail: [Chapter 1](01-layers.md) for the model and its principles, [Chapter 5](05-maturity.md) for how adoption is assessed and grows, [6.7](06-implementation-guidelines.md#67-implementation-by-adoption-maturity) for what is put in place at each level, and [Chapters 7 to 9](roles/07-product-manager.md) for the roles the framework relies on.

## How the handbook is organized

- **Chapter 1** sets out the layers, product knowledge, the two kinds of maturity, the principles, and the framework policies.
- **Chapters 2 to 4** describe the AI, Delivery, and Value layers, each by the [same elements (1.9)](01-layers.md#19-what-defines-each-layer).
- **Chapter 5** defines adoption maturity, and **Chapter 6** how the behaviors are implemented.
- **Chapters 7 to 9** describe the roles.
- **Appendix A** shows the alignment with established practices, and **Appendix B** is the glossary.
