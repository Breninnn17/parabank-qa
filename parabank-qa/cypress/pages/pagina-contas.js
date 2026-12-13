class PaginaContas {
  acessar() { cy.contains('a', 'Accounts Overview').click(); }
  listar() {
    this.acessar();
    return cy.get('#accountTable tbody tr a').should('have.length.greaterThan', 0).then($links => [...$links].map(a => a.textContent.trim()));
  }
  abrirConta(origem) {
    cy.contains('a', 'Open New Account').click();
    cy.get('#fromAccountId option').should('have.length.greaterThan', 0);
    cy.get('#fromAccountId').select(origem);
    cy.get('input[value="Open New Account"]').click();
    return cy.get('#newAccountId').should('be.visible').invoke('text');
  }
  saldo(id) {
    this.acessar();
    return cy.contains('#accountTable tbody tr a', new RegExp(`^${id}$`)).closest('tr').find('td').eq(1).invoke('text').then(texto => {
      const valor = Number(texto.replace(/[$,\s]/g, ''));
      expect(valor).to.be.finite;
      return Math.round(valor * 100);
    });
  }
  historico(id, tipo, valor) {
    this.acessar();
    cy.contains('#accountTable a', new RegExp(`^${id}$`)).click();
    cy.contains('#transactionTable tbody tr', 'Funds Transfer').should('be.visible').find('td').eq(tipo === 'debito' ? 2 : 3).should('contain.text', valor);
  }
}
export default new PaginaContas();
