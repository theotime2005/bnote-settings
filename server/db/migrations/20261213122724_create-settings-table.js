const TABLE_NAME = "settings";
const SETTINGS_TYPE = ["text", "number", "checkbox", "menu"];

/**
 * @param { import("knex").Knex } knex - The Knex instance
 * @returns { Promise<void> }
 */
async function up(knex) {
  await knex.schema.createTable(TABLE_NAME, (table) => {
    table.increments("id").primary().comment("Unic identifier for the setting");
    table.integer("sectionId").unsigned().notNullable().references("id").inTable("sections").onDelete("CASCADE").comment("Foreign key referencing the section this setting belongs to");
    table.string("key").notNullable().comment("Unic identifier for the setting");
    table.enu("type", SETTINGS_TYPE).notNullable().comment("The setting type to display it in the UI");
    table.string("values").comment("The possible values for the setting, stored as a comma-separated string");
    table.integer("min").comment("The minimum value for the setting, applicable for number type");
    table.integer("max").comment("The maximum value for the setting, applicable for number type");
    table.string("default").comment("The default value for the setting");
    table.timestamp("created_at").defaultTo(knex.fn.now());
    table.timestamp("updated_at").defaultTo(knex.fn.now());
  });
};

/**
 * @param { import("knex").Knex } knex - The Knex instance
 * @returns { Promise<void> }
 */
async function down(knex) {
  await knex.schema.dropTable(TABLE_NAME);
};

export { down, up };
