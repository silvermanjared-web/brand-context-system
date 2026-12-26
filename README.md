![Which design did we approve?](assets/cover.svg)

# Brand context system

A designer changes a button in one file. A developer has a different version, and the next brief references a screenshot. Which decision should carry into the product?

I use one reviewed description of the brand to connect the brief, design values, component guidance, and implementation. The example here uses a fictional brand. [My portfolio identity](https://github.com/silvermanjared-web/growth-architecture-os/tree/main/08-brand-and-voice) has its own palette and type.

## Follow a change

1. Check the [brand context](context/brand-context.json) for the audience, voice, and design constraints.
2. Review the [implementation brief](claude-prompts/build-design-system-from-context.md) and [example output](examples/example-output.md). Flag anything the source material leaves open.
3. Edit approved values in [tokens.json](design-system/tokens.json). Generate [tokens.css](design-system/tokens.css) and inspect the diff.
4. Compare the result with [component guidance](design-system/components.md) and check the interface in its actual setting.

~~~bash
npm run build:tokens
npm test
~~~

The build regenerates CSS. Tests check the project structure, context, manifest, and security expectations. Visual approval still belongs to the people responsible for the brand.

[Earlier design system starter](https://github.com/silvermanjared-web/brand-design-system-starter) · [Inspect Figma and code](claude-prompts/inspect-figma-and-code.md)

[What you can verify](proof-points.md) · [Growth Architecture OS](https://github.com/silvermanjared-web/growth-architecture-os) · [Jared Silverman](https://github.com/silvermanjared-web) · [Repository relationships](FEDERATION.md) · [Security](SECURITY.md) · [Usage terms](USAGE.md)
