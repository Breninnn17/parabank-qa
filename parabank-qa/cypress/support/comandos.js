import cadastro from '../pages/pagina-cadastro';
Cypress.Commands.add('criarUsuario', () => {
  const usuario = { nome: `qa${Date.now()}${Cypress._.random(1000,9999)}`, senha: 'QaTeste123!' };
  cadastro.cadastrar(usuario);
  return cy.wrap(usuario, { log: false });
});
