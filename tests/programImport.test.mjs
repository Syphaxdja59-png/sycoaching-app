import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
// Load as ESM without changing the app package's module format.
const source=await readFile(new URL("../src/services/programImport.js",import.meta.url),"utf8");
const {parseDelimited,spreadsheetToProgram,readProgramFile}=await import("data:text/javascript;base64,"+Buffer.from(source).toString("base64"));
test("preserves quoted delimiters and embedded newlines",()=>{
 assert.deepEqual(parseDelimited('A;B\r\n"Squat; barre";"note\nligne 2"',';'),[["A","B"],["Squat; barre","note\nligne 2"]]);
});
test("preserves all training columns and groups weeks and sessions",()=>{
 const actual=spreadsheetToProgram("Semaine;Séance;Exercice;Séries;Répétitions;Repos;RIR\n1;Push;Développé couché;4;6–8;120 s;3\n;Push;Triceps;3;12;60 s;2\n2;Legs;Squat;4;8;120 s;2","plan.csv");
 assert.match(actual,/Semaine 1 :/);
 assert.match(actual,/Séance : Push/);
 assert.match(actual,/Exercice : Développé couché \| Séries : 4 \| Répétitions : 6–8 \| Repos : 120 s \| RIR : 3/);
 assert.match(actual,/Semaine 2 :/);
});
test("TSV preserves zero values and empty cells",()=>{
 assert.match(spreadsheetToProgram("Exercice\tCharge\tRepos\nPompes\t0\t","plan.tsv"),/Charge : 0/);
});
test("rejects malformed or empty files",async()=>{
 assert.throws(()=>parseDelimited('A;"unfinished',';'));
 await assert.rejects(readProgramFile(new File([""],"empty.txt")),/vide/);
 await assert.rejects(readProgramFile(new File(["data"],"plan.xlsx")),/Exporte/);
});
test("keeps TXT unchanged",async()=>{
 assert.equal(await readProgramFile(new File(["Semaine 1 :\n- Squat 4 × 8"],"plan.txt")),"Semaine 1 :\n- Squat 4 × 8");
});
