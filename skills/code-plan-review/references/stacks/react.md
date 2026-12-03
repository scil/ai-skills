# Binding: React

How the tree's nodes show up in a React UI (web or React Native). Load this file when the manifest holds `react`. The node is the tree's. This file only says what it looks like here. Version-dependent notes name the version.

Each entry: **shows up as** · **look for** · **fix**.

## S · Scenarios

**S1.2 — the response lands after the screen is gone.**
- *Shows up as:* a `fetch` in an effect or handler whose `.then` sets state or navigates after the component unmounted or the route changed. Since React 18 there is no warning; the write still happens, and a navigate still fires.
- *Fix:* an `AbortController` aborted in the effect's cleanup; or a data library that ties the request to the component (`useMutation`, a route loader).

**S1.3 — state seeded once.**
- *Shows up as:* `const [draft, setDraft] = useState(props.value)` (or from a session or query) — the initializer runs on the first render only.
- *Fix:* derive during render; where a local draft is needed, mount the editor with `key={resolvedValue.id}` so it starts fresh when the source changes, and only after the source has arrived.

**S1.3 — an effect that copies a value.**
- *Shows up as:* `useEffect(() => setY(f(x)), [x])` — one render late, and a second source of truth.
- *Fix:* `const y = f(x)` during render (memoised only if measured); or set both in the event handler that changes `x`. An effect is for synchronising with something outside React (a subscription, a DOM API, a timer).

**S1.4.3 — a re-ask keyed on identity.**
- *Shows up as:* an effect whose dependency array holds a callback or object recreated each render, so it re-runs every render (a storm), or a re-ask that depends on a value which never changes again (it fires once and waits forever).
- *Fix:* depend on the disagreement itself (the mismatching id or version); read the latest callback with `useEffectEvent` (stable from React 19.2) or a ref; cap the attempts and render a visible retry.

**S1.5 — an overlay that forgets on close.**
- *Shows up as:* `{open && <Panel/>}`. A close unmounts the panel, so every `useState` in it (filters, selection, scroll, a draft) starts over at the next open.
- *Look for:* a panel, drawer or overlay that holds its own filter or selection state behind a conditional render.
- *Fix:* mount on the first open and then hide (`{seen && <Panel hidden={!open}/>}` with `display: none`), or lift the state into the parent. A hidden panel still runs its effects.

**S6.2 — a parent's error branch hides a child.**
- *Look for:* an early `return <Error/>` above children that read their own queries; an error boundary placed so high that one section's failure blanks the page.
- *Fix:* an error boundary (or `Suspense` + boundary) per section.

## L · Logical

**L5.1 — the conditional render that leaks `0`.**
- *Shows up as:* `{items.length && <List/>}` renders the text `0` when empty (on React Native, a crash: text outside `<Text>`).
- *Fix:* `{items.length > 0 && …}` or a ternary.

## D · Development

**D3.1.1 — an interaction hand-written as a hook.**
- *Shows up as:* a new `useClickOutside`, `useFocusTrap`, `useDebounce`, `useHotkeys`, `useVirtualizer`, `useMediaQuery` in a tree whose manifest already holds Radix / React Aria / Headless UI / a `use-*` utility package, TanStack Virtual, or a form library.
- *Fix:* search the manifest and those packages' exports first; the headless kits already handle focus return, nested layers, IME, RTL and touch.

**D3.1.2 — icons drawn as components.**
- *Shows up as:* an icons module of components each returning an `<svg viewBox="0 0 24 24">` with hand-written `<path d=…>`, and each later change adding one more.
- *Look for:* `<path d=` inside component files; a design document naming an icon set the manifest does not hold.
- *Fix:* an icon package (Lucide `lucide-react` / `lucide-react-native`, Phosphor, Tabler) wrapped by the project's icons module, which sets the stroke and size once and keeps the export names, so call sites never import the package. The module keeps hand-drawn components beside the wrapped ones for the glyphs the package has no honest equivalent for, each with a one-line reason.
