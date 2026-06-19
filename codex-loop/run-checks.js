#!/usr/bin/env node

const fs = require("fs");
const { execSync } = require("child_process");

let score = 100;
const results = [];

function hasFile(path) {
  return fs.existsSync(path);
}

function readJson(path) {
  return JSON.parse(fs.readFileSync(path, "utf8"));
}

function run(command) {
  try {
    execSync(command, { stdio: "inherit" });
    return true;
  } catch {
    return false;
  }
}

function check(name, command, penalty) {
  console.log(`\nChecking: ${name}`);
  const ok = run(command);
  results.push({ name, ok });
  if (!ok) score -= penalty;
}

function scanForForbiddenContent() {
  const forbidden = [
    "OPENAI_API_KEY",
    "FIFA logo",
    "betting odds",
    "wager",
  ];

  const scanDirs = ["src", "app", "components", "lib"];
  let found = [];

  function walk(dir) {
    if (!fs.existsSync(dir)) return;
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = `${dir}/${entry.name}`;
      if (entry.isDirectory()) {
        walk(full);
      } else if (/\.(ts|tsx|js|jsx|md|css)$/.test(entry.name)) {
        const text = fs.readFileSync(full, "utf8");
        for (const term of forbidden) {
          if (text.includes(term)) {
            found.push({ file: full, term });
          }
        }
      }
    }
  }

  for (const dir of scanDirs) walk(dir);

  if (found.length > 0) {
    console.error("\nForbidden content found:");
    for (const item of found) {
      console.error(`- ${item.file}: ${item.term}`);
    }
    score -= 10;
    results.push({ name: "forbidden content scan", ok: false });
  } else {
    results.push({ name: "forbidden content scan", ok: true });
  }
}

if (!hasFile("package.json")) {
  console.log("No package.json found. Basic evaluator only.");
  score -= 20;
  results.push({ name: "package.json", ok: false });
} else {
  const pkg = readJson("package.json");
  const scripts = pkg.scripts || {};

  if (scripts.build) {
    check("build", "npm run build", 40);
  } else {
    results.push({ name: "build", ok: "missing" });
  }

  if (scripts.test) {
    check("test", "npm test", 30);
  } else {
    results.push({ name: "test", ok: "missing" });
  }

  if (scripts.lint) {
    check("lint", "npm run lint", 20);
  } else {
    results.push({ name: "lint", ok: "missing" });
  }
}

scanForForbiddenContent();

console.log("\nEvaluator Results");
console.log("-----------------");

for (const result of results) {
  console.log(`${result.name}: ${result.ok}`);
}

console.log(`\nFinal Score: ${score}`);

if (score < 70) {
  console.error("Evaluator failed.");
  process.exit(1);
}

console.log("Evaluator passed.");
