# How I check a design change

If someone changes a color, I want to see every label that uses it. I use AI to scale those checks across versions. The [build](../scripts/build-design-tokens.js) and [tests](../tests/design-system.test.js) run locally with Node.js.

1. Pick the [portfolio](../context/jared-silverman.json) or the [fictional Northstar brief](../context/brand-context.json).
2. Compare the proposed change with that brief, its source, and its intended use.
3. Generate the stylesheets and review the differences. Check the label against its actual background.
4. Open the page and review the wording, spacing, and keyboard controls. Keep unresolved decisions with the person who owns the brand.

The [technical reference](https://github.com/silvermanjared-web/growth-architecture-os/tree/main/04-ai-systems/ai-operating-system-reference) explains how other projects record the source, the action, and the result.
