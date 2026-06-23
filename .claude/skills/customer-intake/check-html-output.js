#!/usr/bin/env node

const fs = require("fs");
const path = require("path");

const logPath = path.join("outputs", "customer-intake-validation.log");

function writeLog(message) {
  const line = `[${new Date().toISOString()}] ${message}\n`;
  fs.mkdirSync("outputs", { recursive: true });
  fs.appendFileSync(logPath, line);
}

function fail(message) {
  writeLog("FAILED\n" + message);
  console.error(`Customer intake HTML validation failed:\n${message}`);
  process.exit(1);
}

function pass(filePath) {
  writeLog(`PASSED ${filePath}`);
  console.log(`Customer intake HTML validation passed: ${filePath}`);
  process.exit(0);
}

const filePath = process.argv[2];

if (!filePath) {
  fail(
    "Missing file path.\n\nUsage:\nnode .claude/skills/customer-intake/check-html-output.js outputs/customer-intake-request-01-student-laptop.html"
  );
}

writeLog(`START validation for ${filePath}`);

const normalized = filePath.replace(/\\/g, "/");

const isValidTarget =
  normalized.startsWith("outputs/customer-intake-") &&
  normalized.endsWith(".html");

if (!isValidTarget) {
  fail(
    `Invalid target file: ${filePath}\n\nExpected a file matching:\noutputs/customer-intake-*.html`
  );
}

const absolutePath = path.resolve(filePath);

if (!fs.existsSync(absolutePath)) {
  fail(`File does not exist: ${filePath}`);
}

const html = fs.readFileSync(absolutePath, "utf8");

const requiredFragments = [
  "<!doctype html>",
  "<html",
  "</html>",
  "Customer Intake Report",
  "Source request",
  "Human review required",
  "Customer Situation",
  "Explicit Requests",
  "Hidden Needs",
  "Budget Signals",
  "Product Direction",
  "Catalog & Stock Signals",
  "Missing Information",
  "Recommended Next Step",
  "Do Not Do Yet",
  "Intake only",
];

const missing = requiredFragments.filter((fragment) => !html.includes(fragment));

if (missing.length > 0) {
  fail(
    `File: ${filePath}\n\nMissing required fragments:\n` +
      missing.map((item) => `- ${item}`).join("\n")
  );
}

const unreplacedPlaceholders = html.match(/\{\{[^}]+\}\}/g);

if (unreplacedPlaceholders) {
  fail(
    `File: ${filePath}\n\nUnreplaced template placeholders found:\n` +
      [...new Set(unreplacedPlaceholders)].map((item) => `- ${item}`).join("\n")
  );
}

const catalogSectionMatch = html.match(
  /<h2>\s*Catalog\s*&(?:amp;)?\s*Stock Signals\s*<\/h2>([\s\S]*?)(<h2>|<\/section>)/i
);

if (!catalogSectionMatch) {
  fail(`File: ${filePath}\n\nMissing Catalog & Stock Signals section.`);
}

const catalogSection = catalogSectionMatch[1].toLowerCase();

const stockWords = [
  "stock",
  "in stock",
  "out of stock",
  "available",
  "availability",
  "inventory",
  "מלאי",
  "זמין",
  "זמינות",
];

const hasStockReference = stockWords.some((word) =>
  catalogSection.includes(word.toLowerCase())
);

if (!hasStockReference) {
  fail(
    `File: ${filePath}\n\nThe Catalog & Stock Signals section does not clearly refer to stock, availability, or inventory.`
  );
}

const forbiddenFinalLanguage = [
  "the customer should buy",
  "send this to the customer",
  "this is the final offer",
  "final customer reply",
  "הלקוח צריך לקנות",
  "שלח ללקוח",
  "זו ההמלצה הסופית",
];

const hasForbiddenLanguage = forbiddenFinalLanguage.some((phrase) =>
  html.toLowerCase().includes(phrase.toLowerCase())
);

if (hasForbiddenLanguage) {
  fail(
    `File: ${filePath}\n\nThe report appears to include final customer recommendation language. This skill is intake only.`
  );
}

pass(filePath);