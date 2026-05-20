class CyHeroPage {
selectorList() {
    const selectors = {
      AppName: ".flex justify-between max-w-6xl",
      LoginButton: ".flex.gap-8",
      Herocards: "div.border",
      ButtonCreateNewHero: "button.text-white.undefined",
      ButtonEditHero: "button.text-sm.undefined[data-cy='pencil']",  
      ButtonDeleteHero: "button.text-sm.undefined[data-cy='trash']",
      NunberFans: "span.uppercase[data-cy='fans']",  
    };
    return selectors;
    }

    CheckCards() {
    cy.get(this.selectorList().Herocards).should('have.length.at.least', 8);
  }
    AccessPage() {
      cy.visit('/heroes');
      cy.url().should('include', '/heroes');
      cy.get('a > img').should('exist');
    }
    
    CheckButtonEditHero() {
      cy.get(this.selectorList().ButtonEditHero).should('not.exist');
    }
    CheckButtonDeleteHero() {
      cy.get(this.selectorList().ButtonDeleteHero).should('not.exist');
    }

    CheckButtonCreateHero() {
      cy.get(this.selectorList().ButtonCreateNewHero).should('not.exist');
    }
  }
export default CyHeroPage;

