class CyHeroPage {
selectorList() {
    const selectors = {
      AppName: ".flex justify-between max-w-6xl",
      LoginButton: ".flex.gap-8",
      Herocards: "div.border",
      ButtonCreateNewHero: "a[href='/heroes/new']",
      NameHero: "[data-cy='nameInput']",
      PriceHero: "[data-cy='priceInput']",
      NumberFans: "[data-cy='fansInput']",
      NumberSaves: "[data-cy='savesInput']",
      SelectPower: "[data-cy='powersSelect']",
      AvatarFile: "[data-cy='avatarFile']",
      SubmitButton: "button.text-white",
      ButtonEditHero: "button.text-sm.undefined[data-cy='pencil']",  
      ButtonLikeHero: "[data-cy='like']",
      FansDisplay: "[data-cy='fans']",
      ButtonDeleteHero: "button.text-sm.undefined[data-cy='trash']",
    };
    return selectors;
    }
    CreateNewHero(HeroName, Price, Fans, Saves, Power) {
    cy.get(this.selectorList().ButtonCreateNewHero)
      .should('be.visible')
      .click();
    cy.url().should('include', '/heroes/new');
    cy.get(this.selectorList().NameHero).should('be.visible').type(HeroName);
    cy.get(this.selectorList().PriceHero).type(Price);
    cy.get(this.selectorList().NumberFans).type(Fans);
    cy.get(this.selectorList().NumberSaves).type(Saves);
    cy.get(this.selectorList().SelectPower).select(Power);
    cy.get(this.selectorList().AvatarFile).attachFile('levi.jpg');
    cy.get(this.selectorList().SubmitButton).contains('Submit').click();
    }
    CheckCards() {
    cy.get(this.selectorList().Herocards).should("contain", "Levi Ackerman")
  }
likeHero() {
  cy.get(this.selectorList().FansDisplay).eq(7).invoke('text').then((initialFans) => {
    const expected = parseInt(initialFans) + 1;
    cy.get(this.selectorList().ButtonLikeHero)
      .should('have.length.greaterThan', 7)
      .eq(7)
      .click();
    cy.get(this.selectorList().FansDisplay).eq(7).should('contain', expected.toString());
  });
}

deleteHero() {
  cy.contains(this.selectorList().Herocards, 'Levi Ackerman')
    .find(this.selectorList().ButtonDeleteHero)
    .click();
  cy.contains('button', 'Yes').click();
  cy.contains(this.selectorList().Herocards, 'Levi Ackerman').should('not.exist');
}
  
}
export default CyHeroPage;

