class ModalLoginPage {
selectorList() {
    const selectors = {
      openLoginButton: "li > .undefined",
      username: "[data-cy='email']",
      password: "[data-cy='password']",
      submitLoginButton: "button.undefined.w-full",
      wrongCreadentialAlertEmail: "div.text-red-500",
      wrongCreadentialAlertUser: "div.text-red-500",
      logoutButton: "button",
    };
    return selectors;
    }
  loginWithAnyUser(username, password) {
    cy.get(this.selectorList().openLoginButton).click();
    cy.get(this.selectorList().username).type(username);
    cy.get(this.selectorList().password).type(password);
    cy.get(this.selectorList().submitLoginButton).click();
  }
    CheckAccessInvalidEMAIL() {
    cy.get(this.selectorList().wrongCreadentialAlertEmail).should('contain', 'Email is not valid');
  }
    CheckAccessInvalidUSER() {
    cy.get(this.selectorList().wrongCreadentialAlertUser).should('contain', 'Invalid email or password');
  }
    CheckLoginSuccess() {
    cy.contains(this.selectorList().logoutButton, 'Logout').should('be.visible');
  }
}
export default ModalLoginPage;

