class PaginaCadastro {
  cadastrar(usuario) {
    cy.visit('/parabank/register.htm');
    const dados = {
      'firstName': 'Usuario', 'lastName': 'QA', 'address.street': 'Rua Teste 10',
      'address.city': 'Toronto', 'address.state': 'Ontario', 'address.zipCode': '12345',
      'phoneNumber': '5550100', 'ssn': '000000000', 'username': usuario.nome,
      'password': usuario.senha
    };
    Object.entries(dados).forEach(([campo, valor]) => {
      cy.get(`[name="customer.${campo}"]`).type(valor, { log: campo !== 'password' });
    });
    cy.get('[name="repeatedPassword"]').type(usuario.senha, { log: false });
    cy.get('input[value="Register"]').click();
    cy.contains('a', 'Log Out').should('be.visible');
  }
}
export default new PaginaCadastro();
