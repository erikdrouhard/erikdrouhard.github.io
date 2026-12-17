// Development-only adapter. Reached only through development-editor.tsx,
// which editor-root.tsx imports behind import.meta.env.DEV.
import type { ReactNode } from "react";
import {
  GraphicalInstalledEditor,
  readGraphicalProject,
} from "@graphical/editor/native";
import "@graphical/editor/styles.css";
import project from "./project.json";
import theme from "./themes/graphical.json";
import roleMap from "./role-map.json";

const current = readGraphicalProject(
  project,
  { "themes/graphical.json": theme },
  roleMap,
);

export default function InstalledEditor({
  children,
  route,
  navigationRoute,
}: {
  children: ReactNode;
  route: string;
  navigationRoute?: string;
}) {
  return (
    <GraphicalInstalledEditor
      document={current.document}
      roleMap={current.roleMap}
      handoffContext={current.handoffContext}
      route={route}
      navigationRoute={navigationRoute}
      initialPanelOpen
    >
      {children}
    </GraphicalInstalledEditor>
  );
}
