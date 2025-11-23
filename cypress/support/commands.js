Cypress.Commands.add("login", (username, password) => {
  cy.visit("/");
  cy.contains("Log in").click();
  cy.get("#loginusername").type(username);
  cy.get("#loginpassword").type(password);
  cy.contains("Log in").click();
  cy.contains(username, { timeout: 5000 }).should("be.visible");
});
