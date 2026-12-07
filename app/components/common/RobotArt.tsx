import { readFileSync } from "node:fs";
import { join } from "node:path";

/**
 * Server Component: inlines app/assets/robot.svg so CSS can animate its parts.
 * The SVG file is the only copy of the drawing; edit or replace it there.
 */
const svg = readFileSync(join(process.cwd(), "app/assets/robot.svg"), "utf8");

export default function RobotArt() {
  return <span style={{ display: "block" }} dangerouslySetInnerHTML={{ __html: svg }} />;
}
