class Menu {
  elementos = {
    linkMenu: (texto) => cy.contains('a', texto)
  }

  // Valida um link individual
  validarLink(texto, url) {
    // 1. Verifica se está visível
    this.elementos.linkMenu(texto).should('be.visible');

    // 2. Se for link externo, só valida o href
    if (url.startsWith('http')) {
      this.elementos.linkMenu(texto)
        .should('have.attr', 'href', url)

    } else {
      // Links internos: clica e valida URL
      this.elementos.linkMenu(texto).click();
      cy.url().should('include', url);

      // Volta para a página inicial para validar o próximo link
      if (texto !== 'Home') {
        cy.go('back');
      }
    }
  }

  // Valida todos os links do menu a partir de uma lista
  validarTodosLinks(links) {
    links.forEach(link => {
      this.validarLink(link.texto, link.url);
    });
  }

  clicarBotaoProdutos() {
    cy.get('a[href="/products"]')
      .should('contain.text', 'Products')
      .click();

  }
}

export default new Menu();
