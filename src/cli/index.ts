import { Command } from "commander";
import path from "node:path";
import fs from "node:fs";
import { scaffold } from "./tasks/scaffold.js";

const program = new Command();

program
  .name("ndm")
  .description("Next Dark Mode CLI")
  .version("0.1.0");

program
  .command("init")
  .description("Scaffold provider and toggle into a Next.js app")
  .option("--app", "Use app/ router (Next 13+).")
  .option("--pages", "Use pages/ router.")
  .option("-d, --dir <path>", "Project directory", ".")
  .action((opts) => {
    const dir = path.resolve(process.cwd(), opts.dir);
    const hasApp = fs.existsSync(path.join(dir, "app"));
    const hasPages = fs.existsSync(path.join(dir, "pages"));
    const router: "app" | "pages" =
      opts.app ? "app" : opts.pages ? "pages" : hasApp ? "app" : "pages";
    const note = scaffold(dir, router);
    console.log(note);
  });

program.parse();
