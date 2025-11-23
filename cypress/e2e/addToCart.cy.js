describe("Add product to cart", () => {
  beforeEach(() => {
    cy.fixture("user").as("userData");
    cy.login(this.userData.username, this.userData.password);
  });

  it("should add a product to cart", () => {
    cy.contains("Phones").click();
    cy.contains("Samsung galaxy s6").click();
    cy.contains("Add to cart").click();

    cy.on("window:alert", (txt) => {
      expect(txt).to.contains("added");
    });

    cy.contains("Cart").click();
    cy.contains("Samsung galaxy s6").should("be.visible");
  });
});
