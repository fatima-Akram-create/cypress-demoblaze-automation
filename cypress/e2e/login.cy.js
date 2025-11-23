describe("Login functionality", () => {
  beforeEach(() => {
    cy.fixture("user").as("userData");
  });

  it("should login successfully", function () {
    cy.login(this.userData.username, this.userData.password);
  });
});
