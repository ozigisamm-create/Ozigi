/**
 * A template (unlike a layout) re-mounts on every navigation, which gives each
 * page a gentle fade-and-rise entrance. The animation is disabled for visitors
 * who prefer reduced motion (see globals.css).
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-enter">{children}</div>;
}
