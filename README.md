[![Brand Context System. Which word would you circle?](assets/cover.svg)](proof-points.md)

# Brand Context System

Applications are up. Great. **How many got approved?**

I’d circle *approved*. Leave it out of the WEX story and you change the result. Put it in small type at the bottom of a slide and most people will miss it.

I’m Jared Silverman. I write the copy, mark up the design, and check what reaches the screen. [Follow one word through the work](proof-points.md).

## My portfolio

- [What the copy needs to say](context/jared-silverman.json) covers the question, the result, and the limits of the claim.
- [How the page should look](design-system/portfolio.json) defines the colors, type, and paper treatment. The build turns those choices into [CSS](design-system/portfolio.css).
- [View the source](examples/portfolio.html) or open the local HTML file in a browser. Try the headline with and without the word *approved*. Check the source before you decide which version to use.

[My brand guidelines](https://github.com/silvermanjared-web/growth-architecture-os/blob/main/08-brand-and-voice/personal-brand-system.md) · [Editorial guidelines](https://github.com/silvermanjared-web/growth-architecture-os/blob/main/08-brand-and-voice/writing-style-guide.md)

## A fictional brand

Northstar Growth Studio has its own [brief](source-docs/sample-brand-brief.md), [voice](company/voice-and-tone.md), and [design rules](claude-notes/design-system-requirements.md). I use it to show what happens when a design changes between the brief and the build.

1. Compare the [button on the sample page](selected-frontend-subfolder/sample-landing-page.html) with the [component guide](design-system/components.md).
2. Check the proposed color pair against the [Northstar values](design-system/tokens.json). The sample retains its [original styles](selected-frontend-subfolder/sample-styles.css) for comparison.
3. Follow the [handoff instructions](claude-prompts/build-design-system-from-context.md) and compare your findings with the [example](examples/example-output.md).

## Check a change

~~~sh
npm run build:tokens
npm test
~~~

The build writes separate stylesheets for the two identities. The tests check the generated values, copy, color contrast, and source files. Open the example at phone size and use a keyboard to check both versions. A person still reviews the work before release.

[Growth Architecture OS](https://github.com/silvermanjared-web/growth-architecture-os) · [Jared Silverman](https://github.com/silvermanjared-web) · [How the projects connect](FEDERATION.md) · [Security](SECURITY.md) · [Usage terms](USAGE.md)
