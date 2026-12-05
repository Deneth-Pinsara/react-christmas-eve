import Snowfall from "./Snowfall";
import SantaSleigh from "./SantaSleigh";

export default function ChristmasTheme({
  children,
  config = {},
  enabled = true
}) {
  const {
    snow = {},
    santa = {},
    scope = "screen",
    respectReducedMotion = true
  } = config;

  return (
    <div
      style={
        scope === "container"
          ? {
              position: "relative",
              overflow: "hidden"
            }
          : undefined
      }
    >
      {children}

      {enabled && snow.enabled !== false && (
        <Snowfall
          scope={scope}
          respectReducedMotion={respectReducedMotion}
          {...snow}
        />
      )}

      {enabled && santa.enabled !== false && (
        <SantaSleigh
          scope={scope}
          respectReducedMotion={respectReducedMotion}
          {...santa}
        />
      )}
    </div>
  );
}
