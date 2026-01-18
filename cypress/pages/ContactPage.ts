class ContactPage {
  fullNameInput() {
    return cy.get("[data-cy=fullName]");
  }

  emailInput() {
    return cy.get("[data-cy=email]");
  }

  messageTextarea() {
    return cy.get("[data-cy=message]");
  }

  agreeCheckbox() {
    return cy.get("[data-cy=agree]");
  }

  sendButton() {
    return cy.get("[data-cy=sendBtn]");
  }

  fillForm(data: { fullName: string; email: string; message: string }) {
    this.fullNameInput().type(data.fullName);
    this.emailInput().type(data.email);
    this.messageTextarea().type(data.message);
    this.agreeCheckbox().check();
  }

  submit() {
    this.sendButton().click();
  }
}

export default new ContactPage();
