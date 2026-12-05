const test = require("node:test");
const assert = require("node:assert/strict");
const data = require("../app-data.js");

function fixture() {
  return {
    cards: [{ id: "p", title: "Teamwork", category: "Creative Promises", status: "active", rank: 1, promises: [] }],
    categories: [{ name: "Creative Promises" }],
    conflicts: [], reviews: [], history: [{ description: "Created", when: "" }]
  };
}
test("older cards receive editable text defaults without mutating the input", () => {
  const original = fixture();
  const restored = data.board(original);
  assert.equal(restored.cards[0].notes, "");
  assert.equal(restored.categories[0].archived, false);
  assert.equal(original.cards[0].notes, undefined);
});
test("project export and workspace backup restore the same relationships", () => {
  const project = { board: "Rescue", projectId: "rescue", ...fixture() };
  const restored = data.backup(project);
  const backup = data.backup({ format: "waystage-workspace", version: 1, workspace: restored });
  assert.deepEqual(backup, restored);
});
test("dangling references, duplicate IDs, unknown categories, and malformed arrays fail before import", () => {
  for (const mutate of [
    board => board.cards[0].promises.push("missing"),
    board => board.cards.push({ ...board.cards[0] }),
    board => board.cards[0].category = "unknown",
    board => board.history = null
  ]) {
    const input = fixture();
    mutate(input);
    assert.throws(() => data.board(input));
  }
});
test("unsafe color values and reasonless Cornfield cards fail validation", () => {
  const input = fixture();
  input.categories[0].hue = "0; background:red";
  assert.throws(() => data.board(input));
  delete input.categories[0].hue;
  input.cards[0].status = "corn";
  assert.throws(() => data.board(input));
});
test("support counts count each linked card only once per promise", () => {
  const counts = data.supportingCardCounts([
    { promises: ["p1", "p1", "p2"] },
    { promises: [] },
    { promises: ["p1"] },
  ]);
  assert.deepEqual([...counts], [["p1", 2], ["p2", 1]]);
});

test("empty workspaces remain empty and unsupported backups are rejected", () => {
  assert.deepEqual(data.workspace({ activeId: null, projects: [] }).projects, []);
  assert.throws(() => data.backup({ format: "waystage-workspace", version: 9 }));
});
