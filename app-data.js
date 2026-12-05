/* Shared validation for saved boards and portable JSON backups. */
(function (root) {
  "use strict";

  function requireValue(condition, message) {
    if (!condition) throw new Error(message);
  }

  function text(value, fallback = "") {
    requireValue(value === undefined || typeof value === "string", "Expected a text value.");
    return value ?? fallback;
  }

  function uniqueIds(items, label) {
    const ids = new Set();
    for (const item of items) {
      requireValue(item && typeof item.id === "string" && item.id.trim(), label + " must have an ID.");
      requireValue(!ids.has(item.id), "Duplicate " + label + " ID.");
      ids.add(item.id);
    }
    return ids;
  }

  function board(input) {
    requireValue(input && ["cards", "categories", "conflicts", "reviews", "history"].every(
      key => Array.isArray(input[key])
    ), "The board is missing cards, categories, concerns, reviews, or history.");

    const result = structuredClone(Object.fromEntries(
      ["cards", "categories", "conflicts", "reviews", "history"].map(key => [key, input[key]])
    ));
    const categoryNames = new Set();
    for (const category of result.categories) {
      requireValue(category && typeof category.name === "string" && category.name.trim(), "A category needs a name.");
      requireValue(!categoryNames.has(category.name), "Duplicate category name.");
      categoryNames.add(category.name);
      requireValue(category.archived === undefined || typeof category.archived === "boolean", "Invalid category status.");
      category.archived = category.archived ?? false;
      requireValue(category.hue === undefined || (Number.isInteger(category.hue) && category.hue >= 0 && category.hue < 360), "Invalid category color.");
    }
    requireValue(result.categories.some(category => !category.archived), "Keep at least one active category.");

    const cardIds = uniqueIds(result.cards, "card");
    for (const card of result.cards) {
      requireValue(typeof card.title === "string" && card.title.trim(), "A card needs a title.");
      requireValue(categoryNames.has(card.category), "A card refers to an unknown category.");
      requireValue(["active", "fog", "corn"].includes(card.status), "Invalid card status.");
      requireValue(card.rank === null || (Number.isInteger(card.rank) && card.rank >= 1), "Invalid card rank.");
      for (const key of ["description", "definition", "notes", "reason", "stack", "source", "createdBy", "updatedBy"]) {
        card[key] = text(card[key]);
      }
      requireValue(card.status !== "corn" || card.reason.trim(), "Cornfield cards need a reason.");
      requireValue(Array.isArray(card.promises), "A card needs a promise-links array.");
      requireValue(card.promises.every(id => cardIds.has(id) && id !== card.id), "A promise link refers to an unavailable card.");
      requireValue(!card.source || (cardIds.has(card.source) && card.source !== card.id), "A split link refers to an unavailable card.");
    }
    for (const concern of result.conflicts) {
      requireValue(concern && cardIds.has(concern.left) && cardIds.has(concern.right) && concern.left !== concern.right, "A concern needs two available cards.");
      requireValue(["Conflict", "Mixed message"].includes(concern.kind), "Invalid concern type.");
      concern.note = text(concern.note);
      requireValue(typeof concern.resolved === "boolean", "Invalid concern status.");
    }
    for (const review of result.reviews) {
      requireValue(review && cardIds.has(review.promise), "A review refers to an unavailable card.");
      requireValue(typeof review.date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(review.date), "Invalid review date.");
      review.notes = text(review.notes);
      review.outcome = text(review.outcome);
    }
    for (const event of result.history) {
      requireValue(event && typeof event.description === "string", "Invalid activity entry.");
      event.when = text(event.when);
      requireValue(!event.when || Number.isFinite(Date.parse(event.when)), "Invalid activity date.");
      if (event.actor !== undefined) text(event.actor);
    }
    return result;
  }

  function workspace(input) {
    requireValue(input && Array.isArray(input.projects), "Expected a workspace containing projects.");
    uniqueIds(input.projects, "project");
    return {
      ...input,
      projects: input.projects.map(project => {
        requireValue(typeof project.name === "string" && project.name.trim(), "A project needs a name.");
        return { ...project, concept: text(project.concept), board: board(project.board) };
      })
    };
  }

  function backup(input) {
    if (input?.format === "waystage-workspace") {
      requireValue(input.version === 1, "This backup version is not supported.");
      return workspace(input.workspace);
    }
    if (Array.isArray(input?.projects)) return workspace(input);
    if (typeof input?.board === "string") {
      const project = {
        id: input.projectId || "imported-project",
        name: input.board,
        concept: text(input.concept),
        board: board(input)
      };
      return workspace({ activeId: project.id, projects: [project] });
    }
    throw new Error("Choose a WayStage JSON project export or workspace backup.");
  }

  function supportingCardCounts(cards) {
    const counts = new Map();
    for (const card of cards) {
      for (const promiseId of new Set(card.promises)) {
        counts.set(promiseId, (counts.get(promiseId) ?? 0) + 1);
      }
    }
    return counts;
  }

  const api = { board, workspace, backup, supportingCardCounts };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.WaystageData = api;
})(globalThis);
