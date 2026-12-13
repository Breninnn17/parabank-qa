import login from '../pages/pagina-login';
describe('Cadastro e autenticação', () => {
  it('CT001 - Cadastro válido', () => { cy.criarUsuario(); login.validarSessao(); });
  it('CT002 - Login válido', () => {
    cy.criarUsuario().then(u => { login.sair(); login.entrar(u.nome, u.senha); login.validarSessao(); });
  });
  it('CT003 - Login inválido', () => {
    cy.criarUsuario().then(u => { login.sair(); login.entrar(u.nome, 'senha-incorreta'); cy.contains('h1', 'Error!').should('be.visible'); cy.contains('a', 'Log Out').should('not.exist'); });
  });
});
