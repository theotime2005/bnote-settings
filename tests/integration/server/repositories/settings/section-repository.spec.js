import { createSection } from "@/server/repositories/settings/section-repository.js";

describe("Integration | Server | Repositories | Settings | Section repository", () => {
  describe("#createSection", () => {
    it("should create a new section in the database", async () => {
      // given
      const sectionName = "Test Section";

      // when
      const createdSection = await createSection(sectionName);

      // then
      expect(createdSection).toBeDefined();
      expect(createdSection[0].name).toBe(sectionName);
    });

  });
});
