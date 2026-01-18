import Navbar from "../../../src/components/Navbar";
import { MemoryRouter } from "react-router-dom";

describe("Navbar Component", () => {
  it("renders all links", () => {
    cy.mount(
      <MemoryRouter initialEntries={["/"]}>
        <Navbar />
      </MemoryRouter>
    );

    cy.contains("Home").should("exist");
    cy.contains("About").should("exist");
    cy.contains("Contact").should("exist");
  });

  it("highlights the active link when route changes", () => {
    cy.mount(
      <MemoryRouter initialEntries={["/about"]}>
        <Navbar />
      </MemoryRouter>
    );

    // check About is active (has dark background)
    cy.contains("About")
      .should("have.class", "bg-slate-900")
      .and("have.class", "text-white");

    // other links should not have active classes
    cy.contains("Home").should("not.have.class", "bg-slate-900");
    cy.contains("Contact").should("not.have.class", "bg-slate-900");
  });

  it("navigates when links are clicked", () => {
    cy.mount(
      <MemoryRouter initialEntries={["/"]}>
        <Navbar />
      </MemoryRouter>
    );

    cy.contains("About").click();
    // Note: MemoryRouter changes the location internally
    // Cypress can confirm class changes after click
    cy.contains("About").should("have.class", "bg-slate-900");
  });
});
