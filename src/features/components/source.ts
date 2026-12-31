import "server-only";

import { readFile } from "node:fs/promises";
import { join } from "node:path";

export function componentSource(id: string) {
  return readFile(
    join(
      process.cwd(),
      "src",
      "features",
      "components",
      "examples",
      id + ".tsx",
    ),
    "utf8",
  );
}
