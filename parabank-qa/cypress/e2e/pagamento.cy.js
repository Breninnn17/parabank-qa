import contas from '../pages/pagina-contas';
describe('Pagamento de conta', () => {
  it('CT015 - Pagamento com saldo disponível', () => {
    cy.criarUsuario();
    contas.listar().then(ids => {
      const id = ids[0];
      contas.saldo(id).then(saldo => {
        expect(saldo).to.be.at.least(1000);
        cy.contains('a', 'Bill Pay').click();
        const dados = { 'payee.name': 'Fornecedor QA', 'payee.address.street': 'Rua Teste', 'payee.address.city': 'Toronto', 'payee.address.state': 'Ontario', 'payee.address.zipCode': '12345', 'payee.phoneNumber': '5550100', 'payee.accountNumber': '12345', 'verifyAccount': '12345', 'amount': '10' };
        Object.entries(dados).forEach(([campo, valor]) => cy.get(`[name="${campo}"]`).type(valor));
        cy.get('[name="fromAccountId"]').select(id);
        cy.get('input[value="Send Payment"]').click();
        cy.contains('h1', 'Bill Payment Complete').should('be.visible');
        contas.saldo(id).should('equal', saldo - 1000);
      });
    });
  });
});
