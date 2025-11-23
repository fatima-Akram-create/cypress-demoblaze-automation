describe("Place an order", () => {
  beforeEach(() => {
    cy.fixture("user").as("userData");
    cy.login(this.userData.username, this.userData.password);

    cy.contains("Laptops").click();
    cy.contains("Sony vaio i5").click();
    cy.contains("Add to cart").click();

    cy.on("window:alert", () => true);
  });

  it("should place an order successfully", () => {
    cy.contains("Cart").click();
    cy.contains("Place Order").click();

    cy.get("#name").type("Fatima");
    cy.get("#country").type("Pakistan");
    cy.get("#city").type("Lahore");
    cy.get("#card").type("4242 4242 4242 4242");
    cy.get("#month").type("12");
    cy.get("#year").type("2025");

    cy.contains("Purchase").click();

    cy.contains("Thank you for your purchase!").should("be.visible");
  });
});
