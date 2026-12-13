import { knex } from "@/server/db/knex-database-connection.js";

const SECTION_TABLE = "sections";

/**
 * Creates a new section in the database.
 * @param {string} name - The name of the section to create.
 * @return {Promise<Knex.QueryBuilder<TRecord, DeferredKeySelection<TRecord, never>[]>>} A promise that resolves to the newly created section record.
 */
async function createSection(name) {
  return await knex(SECTION_TABLE).insert({ name }).returning("*");
}

/**
 * Finds a section by its name in the database.
 * @param {string} name - The name of the section to find.
 * @return {Promise<Knex.QueryBuilder<TRecord, DeferredKeySelection<TRecord, never>[]>>} A promise that resolves to the found section record, or undefined if not found.
 */
async function findSectionByName(name) {
  return await knex(SECTION_TABLE).where({ name }).first();
}

/**
 * Finds all sections in the database.
 * @return {Promise<awaited Knex.QueryBuilder<TRecord, ArrayIfAlready<TResult, DeferredKeySelection<TRecord, string>>>>} A promise that resolves to an array of all section records.
 */
async function findAllSections() {
  return await knex(SECTION_TABLE).select("*");
}

export { createSection, findAllSections, findSectionByName };
