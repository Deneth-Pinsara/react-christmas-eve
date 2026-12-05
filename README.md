# react-christmas-eve

Add animated snowfall and a flying Santa sleigh to a React app. Use both effects across the viewport or clip them to a card or section. The package uses Canvas, SVG and native browser animation. React 18 or 19 is required as a peer dependency. There are no additional runtime dependencies or stylesheet imports.

[View on npm](https://www.npmjs.com/package/react-christmas-eve) · [Source and issues on GitHub](https://github.com/Deneth-Pinsara/react-christmas-eve)

## Installation

```sh
npm install react-christmas-eve
```

The package provides ESM and CommonJS entry points. Effects start on the client after mounting. For frameworks with server and client components, import and render the effects in a client component.

## Quick start

```jsx
import { ChristmasTheme } from "react-christmas-eve";

export default function App() {
  return (
    <ChristmasTheme>
      <main>Merry Christmas!</main>
    </ChristmasTheme>
  );
}
```

Both effects run by default. Pass `enabled={false}` to disable the wrapper’s effects, or turn either effect off in the configuration.

```jsx
<ChristmasTheme
  config={{
    scope: "container",
    snow: { count: 120, wind: 0.4, color: "#e0f2fe" },
    santa: { enabled: false }
  }}
>
  <section style={{ minHeight: 240 }}>Season’s greetings</section>
</ChristmasTheme>
```

## Use standalone effects

For container scope, give a positioned parent a height or content, and use `overflow: hidden` to clip the effects. The wrapper sets these positioning and clipping styles automatically when `config.scope` is `"container"`.

```jsx
import { Snowfall, SantaSleigh } from "react-christmas-eve";

export default function HolidayCard() {
  return (
    <section style={{ position: "relative", overflow: "hidden", minHeight: 180 }}>
      <Snowfall scope="container" count={40} />
      <SantaSleigh scope="container" size={160} duration={6} interval={3} />
      <h2>Happy holidays!</h2>
    </section>
  );
}
```

## API

### ChristmasTheme

| Prop or config field | Default | Behavior |
| --- | --- | --- |
| `children` | — | Content inside the wrapper |
| `enabled` | `true` | Enables both effects at the wrapper level |
| `config.scope` | `"screen"` | Sets the scope to the viewport or `"container"` |
| `config.respectReducedMotion` | `true` | Shows still effects when the browser requests reduced motion |
| `config.snow` | `{}` | Passes options to `Snowfall`. Set `enabled: false` to omit it |
| `config.santa` | `{}` | Passes options to `SantaSleigh`. Set `enabled: false` to omit it |

Effect-level `scope` and `respectReducedMotion` options override the corresponding shared settings for that effect.

### Snowfall

| Prop | Default | Behavior |
| --- | --- | --- |
| `count` | `100` | Number of particles |
| `speed` | `2` | Vertical motion multiplier |
| `wind` | `0.5` | Horizontal motion. Use negative values for leftward drift |
| `color` | `"#ffffff"` | CSS color for the particles |
| `size` | `[1, 4]` | Minimum and maximum particle radius in CSS pixels |
| `opacity` | `[0.3, 1]` | Minimum and maximum particle opacity, from 0 to 1 |
| `scope` | `"screen"` | Viewport or `"container"` |
| `zIndex` | `9999` | Overlay stacking level |
| `respectReducedMotion` | `true` | Renders stationary snow when reduced motion is requested |

### SantaSleigh

| Prop | Default | Behavior |
| --- | --- | --- |
| `enabled` | `true` | Shows the sleigh effect |
| `size` | `180` | Width in CSS pixels |
| `duration` | `15` | Seconds per flight |
| `interval` | `30` | Seconds after each flight before the next one starts |
| `direction` | `"left-to-right"` | Use `"right-to-left"` for the reverse direction |
| `altitude` | `"15%"` | CSS top offset inside the effect area |
| `reindeerCount` | `4` | Reindeer in the built-in illustration, from 0 to 12 |
| `opacity` | `1` | Illustration opacity, from 0 to 1 |
| `bobbing` | `true` | Adds a small up-and-down motion |
| `image` | — | Optional image URL that replaces the built-in illustration |
| `scope` | `"screen"` | Viewport or `"container"` |
| `zIndex` | `9998` | Overlay stacking level |
| `respectReducedMotion` | `true` | Keeps the sleigh still when reduced motion is requested |

## Accessibility and troubleshooting

Both overlays are decorative, hidden from assistive technology, and let pointer input reach the underlying page. Keep reduced-motion support enabled in user-facing apps. For a manual animation preview, pass `config={{ respectReducedMotion: false }}` to the wrapper or `respectReducedMotion={false}` to a standalone effect.

If an effect is missing, check the `enabled` settings, container size and positioning, and overlay stacking. If Santa is briefly absent between flights, shorten `interval` while testing.

## Security and maintenance

Use [GitHub Issues](https://github.com/Deneth-Pinsara/react-christmas-eve/issues/new/choose) for bugs and feature requests. To contribute, branch from `open-dev` and submit a pull request back to it. See the [contributing guide](https://github.com/Deneth-Pinsara/react-christmas-eve/blob/main/CONTRIBUTING.md) for the full workflow.

Use a trusted source for custom sleigh images. An external `image` URL causes the browser to request that URL and is subject to the host app’s Content Security Policy. Follow the [security policy](https://github.com/Deneth-Pinsara/react-christmas-eve/blob/main/SECURITY.md) to report vulnerabilities privately.

<!-- See the [maintenance and release guide on GitHub](https://github.com/Deneth-Pinsara/react-christmas-eve/blob/dev/MAINTAINING.md) for contributor workflow, package verification and secure publishing. -->

## License

MIT. See [LICENSE](https://github.com/Deneth-Pinsara/react-christmas-eve/blob/dev/LICENSE).
