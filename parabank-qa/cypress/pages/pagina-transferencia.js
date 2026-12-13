class PaginaTransferencia {
  preencher(origem, destino, valor) {
    cy.contains('a', 'Transfer Funds').click();
    cy.get('#fromAccountId option').should('have.length.greaterThan', 1);
    cy.get('#fromAccountId').select(origem);
    cy.get('#toAccountId').select(destino);
    cy.get('#amount').clear().type(String(valor));
  }
  confirmar() { cy.get('input[value="Transfer"]').click(); }
  validarSucesso() { cy.contains('h1', 'Transfer Complete!').should('be.visible'); }
  validarRejeicao() {
    cy.get('#rightPanel').should($painel => {
      expect($painel.find('h1:visible').text()).not.to.contain('Transfer Complete!');
      expect($painel.text()).to.match(/error|invalid|insufficient|positive|required/i);
    });
  }
}
export default new PaginaTransferencia();
