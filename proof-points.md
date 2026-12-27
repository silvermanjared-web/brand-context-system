# Which word would you circle?

**Approved.** At NP Digital, I led a paid search rebuild for WEX. Approved applications grew about 500% after the rebuild.

Leave out *approved* and a reader could reasonably think we measured everyone who applied. That changes what a media buyer might do next. A campaign can bring in more applications and fewer customers.

## What I’d put on the page

| Decision | Why it matters |
| --- | --- |
| Keep “approved applications” together. | The reader sees what we counted, even on a phone. |
| Put “about” beside 500%. | The figure is approximate. |
| Keep “after the rebuild.” | We changed several things together. The result alone can’t tell us what each change contributed. |

I’d set the question in Bodoni Moda and mark *approved* in italic Oxblood. The word stays in the sentence when a reader turns off color or reads it aloud.

[Read the WEX case](https://github.com/silvermanjared-web/growth-architecture-os/blob/main/01-case-studies/wex-app-growth-rebuild.md) · [Inspect the language](context/jared-silverman.json) · [Inspect the HTML](examples/portfolio.html)

## What changes when a button changes color?

In the fictional Northstar example, the [sample page](selected-frontend-subfolder/sample-landing-page.html) says “See the workflow.” The link goes straight to the three steps. I’d keep the words. I’d check whether anyone can still read them on the new background.

| Pair | Text | Background | Contrast |
| --- | --- | --- | ---: |
| [Original sample](selected-frontend-subfolder/sample-styles.css) | White | Navy | 17.13∶1 |
| Change only the background | White | Amber | 2.43∶1 |
| [Proposed pairing](design-system/tokens.json) | Ink | Amber | 6.48∶1 |

I’d use ink on amber. White on amber falls below the 4.5∶1 target for ordinary text. The sample still uses navy, so you can compare the two versions.

[Run the checks](README.md#check-a-change) · [Read the button guidance](design-system/components.md)
