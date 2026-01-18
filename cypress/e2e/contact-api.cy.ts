// describe("Contact Form UI Test", () => {
//   it("submits demo form and shows success message", () => {
//     cy.visit("/contact");

//     cy.get("input[placeholder='e.g. Frank Okolie']").type("Frank Okolie");
//     cy.get("input[placeholder='e.g. frank@email.com']").type("frank@email.com");
//     cy.get("textarea").type("Hello, I want to build a website for my business.");

//     cy.get("input[type='checkbox']").check();

//     cy.contains("Send message").click();

//     cy.contains("Message sent (demo)!").should("be.visible");
//   });
// });
import ContactPage from "../pages/ContactPage";

describe("Contact Form POM Test", () => {
  it("submits contact form", () => {
    cy.visit("/contact");

    ContactPage.fillForm({
      fullName: "Frank Okolie",
      email: "frank@email.com",
      message: "Hello, I want to build a business website.",
    });

    ContactPage.submit();

    cy.contains("Message sent").should("be.visible");
  });
});
