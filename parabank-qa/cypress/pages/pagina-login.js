class PaginaLogin {
  acessar() { cy.visit('/parabank/index.htm'); }
  entrar(usuario, senha) {
    this.acessar();
    cy.get('input[name="username"]').type(usuario);
    cy.get('input[name="password"]').type(senha, { log: false });
    cy.get('input[value="Log In"]').click();
  }
  sair() { cy.contains('a', 'Log Out').click(); }
  validarSessao() { cy.contains('a', 'Log Out').should('be.visible'); }
}
export default new PaginaLogin();
