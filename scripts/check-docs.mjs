// Verifica se a documentação para o Claude Code acompanha o código:
// caminhos citados existem, globs das regras casam com algo e os módulos estão no catálogo.
import { existsSync, globSync, readFileSync } from "node:fs"

const CATALOG = "docs/ARCHITECTURE.md"
const docs = ["CLAUDE.md", ...globSync("docs/**/*.md"), ...globSync(".claude/rules/**/*.md")]
const problems = []

for (const doc of docs) {
  const text = readFileSync(doc, "utf8")

  for (const [, path] of text.matchAll(/(?<=[`\s])((?:src|docs|scripts|\.claude)\/[\w./-]+)/g)) {
    if (!existsSync(path)) problems.push(`${doc}: caminho inexistente ${path}`)
  }

  const frontmatter = text.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? ""
  for (const [, glob] of frontmatter.matchAll(/^\s*- "(.+)"$/gm)) {
    if (globSync(glob).length === 0) problems.push(`${doc}: glob sem arquivos ${glob}`)
  }
}

const catalog = readFileSync(CATALOG, "utf8")
for (const file of globSync("src/{core,hooks,utils}/*.ts")) {
  const path = file.replaceAll("\\", "/")
  if (!path.endsWith(".test.ts") && !catalog.includes(path)) problems.push(`${CATALOG}: falta o módulo ${path}`)
}

if (problems.length > 0) {
  console.error(problems.join("\n"))
  process.exit(1)
}
console.log(`Documentação consistente (${docs.length} arquivos).`)
