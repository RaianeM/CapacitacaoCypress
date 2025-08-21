/// <reference types="cypress" />

import Menu from "../support/Pages/Menu";

describe('Validação do menu principal', () => {
  const linksMenu = [
    { texto: 'Home', url: '/' },
    { texto: 'Products', url: '/products' },
    { texto: 'Cart', url: '/view_cart' },
    { texto: 'Signup / Login', url: '/login' },
    { texto: 'Test Cases', url: '/test_cases' },
    { texto: 'API Testing', url: '/api_list' },
    { texto: 'Video Tutorials', url: 'https://www.youtube.com/c/AutomationExercise' },
    { texto: 'Contact us', url: '/contact_us' }
  ];

  beforeEach(() => {
    cy.visit('/');
  });

  it('Deve validar todos os links do menu', () => {
    Menu.validarTodosLinks(linksMenu);
  });
});
