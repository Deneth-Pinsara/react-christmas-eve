# react-christmas-eve

Add animated snowfall and a flying Santa sleigh to a React 18 or 19 app. Both effects support full-screen and container layouts. The package uses native browser animations and needs no separate stylesheet or additional runtime libraries.

## Install

```sh
npm install react-christmas-eve
```

## Use both effects

```jsx
import { ChristmasTheme } from "react-christmas-eve";

export default function App() {
  return (
    <ChristmasTheme
      config={{
        snow: { count: 120, speed: 1.5, wind: 0.4 },
        santa: { duration: 12, interval: 20, reindeerCount: 4 }
      }}
    >
      <main>Merry Christmas!</main>
    </ChristmasTheme>
  );
}
```

Both effects are enabled by default. Use `enabled={false}` on the wrapper to disable both, or set `snow.enabled` or `santa.enabled` to `false` in the config. Set `config.scope` to `"container"` to clip both effects to the wrapper.

## Use an effect on its own

```jsx
import { Snowfall, SantaSleigh } from "react-christmas-eve";

export default function HolidayCard() {
  return (
    <section style={{ position: "relative", overflow: "hidden", minHeight: 180 }}>
      <Snowfall scope="container" count={40} color="#e0f2fe" />
      <SantaSleigh scope="container" size={160} altitude="20%" />
      <h2>Happy holidays!</h2>
    </section>
  );
}
```

| Effect | Options |
| --- | --- |
| `Snowfall` | `count`, `speed`, `wind`, `color`, `size` (radius range), `opacity` (range), `scope`, `zIndex` |
| `SantaSleigh` | `enabled`, `size` (width), `duration` (flight seconds), `interval` (seconds between flights), `direction` (`"left-to-right"` or `"right-to-left"`), `altitude` (CSS top offset), `reindeerCount` (0–12), `opacity`, `bobbing`, `image` (optional image URL), `scope`, `zIndex` |

Container effects need a positioned parent. Both overlays allow pointer interactions with the content beneath them and respect reduced-motion settings.

To preview animation in a local test regardless of your system setting, pass `config={{ respectReducedMotion: false }}` to `ChristmasTheme`. Standalone effects accept `respectReducedMotion={false}` directly.

## License

MIT
