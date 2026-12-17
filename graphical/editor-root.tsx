// The React island BaseLayout mounts in development. It has no Graphical
// imports of its own: the editor loads behind Vite's compile-time DEV flag.
import { useEffect, useState, type ComponentType, type ReactNode } from "react";

type HostProps = { children?: ReactNode; route: string; navigationRoute?: string };
const loadDevelopmentEditor = import.meta.env.DEV
  ? () => import("./development-editor")
  : null;

export default function EditorRoot(props: HostProps) {
  const [Editor, setEditor] = useState<ComponentType<HostProps> | null>(null);
  useEffect(() => {
    if (!loadDevelopmentEditor) return;
    let active = true;
    void loadDevelopmentEditor().then(
      ({ default: editor }) => {
        if (active) setEditor(() => editor as ComponentType<HostProps>);
      },
      (error) => {
        if (active) console.error("Graphical shell unavailable; app retained.", error);
      },
    );
    return () => {
      active = false;
    };
  }, []);

  // The editor re-renders the page from Astro's server HTML, so the elements
  // site.js bound on astro:page-load are replaced. When the layout shell is
  // replaced, run the site's own teardown and startup again on the new nodes.
  useEffect(() => {
    if (!loadDevelopmentEditor) return;
    let shell = document.querySelector(".shell, .page-shell");
    const island = shell?.closest("astro-island");
    let frame = 0;
    const observer = new MutationObserver(() => {
      if (island && !island.isConnected) return observer.disconnect();
      const next = document.querySelector(".shell, .page-shell");
      if (!next || next === shell) return;
      shell = next;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        document.dispatchEvent(new Event("astro:before-swap"));
        document.dispatchEvent(new Event("astro:page-load"));
      });
    });
    observer.observe(document.body, { childList: true, subtree: true });
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return Editor ? <Editor {...props} /> : <>{props.children}</>;
}
