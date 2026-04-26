import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import fs from "fs";
import { componentTagger } from "lovable-tagger";

// Vite plugin: dev-only endpoint that scans /src for hardcoded Tailwind color classes
function uiAuditPlugin() {
  const COLOR_RE =
    /\b(bg|text|border|ring|from|to|via|divide|placeholder|fill|stroke|outline|shadow|decoration|caret|accent)-(red|green|blue|yellow|gray|orange|purple|pink|indigo|emerald|amber|rose|sky|slate|zinc|neutral|stone|teal|cyan|lime|fuchsia|violet)-(50|100|200|300|400|500|600|700|800|900|950)(\/\d+)?\b/g;
  // Walk src/ and collect occurrences
  function walk(dir: string, out: string[] = []) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(p, out);
      else if (/\.(tsx?|jsx?|css)$/.test(entry.name)) out.push(p);
    }
    return out;
  }
  return {
    name: "ui-audit-plugin",
    configureServer(server: any) {
      server.middlewares.use("/__ui_audit", (_req: any, res: any) => {
        try {
          const root = path.resolve(__dirname, "src");
          const files = walk(root);
          const results: Array<{
            file: string;
            count: number;
            classes: string[];
            samples: { line: number; text: string; matches: string[] }[];
          }> = [];
          for (const file of files) {
            const content = fs.readFileSync(file, "utf8");
            const lines = content.split("\n");
            const fileMatches: Set<string> = new Set();
            const samples: { line: number; text: string; matches: string[] }[] = [];
            lines.forEach((line, idx) => {
              const lineMatches = line.match(COLOR_RE);
              if (lineMatches && lineMatches.length) {
                lineMatches.forEach((m) => fileMatches.add(m));
                if (samples.length < 6) {
                  samples.push({
                    line: idx + 1,
                    text: line.trim().slice(0, 220),
                    matches: lineMatches,
                  });
                }
              }
            });
            if (fileMatches.size > 0) {
              results.push({
                file: path.relative(__dirname, file),
                count: fileMatches.size,
                classes: Array.from(fileMatches).sort(),
                samples,
              });
            }
          }
          results.sort((a, b) => b.count - a.count);
          res.setHeader("Content-Type", "application/json");
          res.end(JSON.stringify({ totalFiles: results.length, results }));
        } catch (err: any) {
          res.statusCode = 500;
          res.setHeader("Content-Type", "application/json");
          res.end(JSON.stringify({ error: String(err?.message || err) }));
        }
      });
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [
    react(),
    mode === "development" && uiAuditPlugin(),
    mode === 'development' &&
    componentTagger(),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
