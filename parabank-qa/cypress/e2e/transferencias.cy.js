import contas from '../pages/pagina-contas';
import transferencia from '../pages/pagina-transferencia';
import login from '../pages/pagina-login';

describe('Transferências e integridade financeira', () => {
  let origem, destino, saldoOrigem, saldoDestino, usuario;
  beforeEach(() => {
    cy.criarUsuario().then(u => { usuario = u; });
    contas.listar().then(ids => { origem = ids[0]; return contas.abrirConta(origem); }).then(id => { destino = id.trim(); expect(destino).not.to.equal(origem); });
    cy.then(() => contas.saldo(origem)).then(s => { saldoOrigem = s; expect(s).to.be.at.least(2000); });
    cy.then(() => contas.saldo(destino)).then(s => { saldoDestino = s; });
  });
  function transferir(valor) {
    transferencia.preencher(origem, destino, valor);
    transferencia.confirmar();
    transferencia.validarSucesso();
  }
  function validarSaldos(centavos) {
    contas.saldo(origem).should('equal', saldoOrigem - centavos);
    contas.saldo(destino).should('equal', saldoDestino + centavos);
  }
  function rejeitar(valor) {
    transferencia.preencher(origem, destino, valor);
    transferencia.confirmar();
    transferencia.validarRejeicao();
    validarSaldos(0);
  }
  it('CT004 - Transferência com saldo disponível', () => { transferir(10); validarSaldos(1000); });
  it('CT005 - Transferência acima do saldo', () => { rejeitar(saldoOrigem / 100 + 1); });
  it('CT007 - Valor zero', () => { rejeitar(0); });
  it('CT008 - Valor negativo', () => { rejeitar(-1); });
  it('CT009 - Duas transferências intencionais', () => { transferir(10); transferir(10); validarSaldos(2000); });
  it('CT010 - Atualização dos saldos', () => { transferir(10); validarSaldos(1000); });
  it('CT011 - Histórico de origem e destino', () => { transferir(10); contas.historico(origem, 'debito', '10.00'); contas.historico(destino, 'credito', '10.00'); });
  it('CT012 - Logout antes da confirmação', () => { transferencia.preencher(origem, destino, 10); login.sair(); cy.contains('a', 'Log Out').should('not.exist'); login.entrar(usuario.nome, usuario.senha); validarSaldos(0); });
  it('CT013 - Atualização antes da confirmação', () => { transferencia.preencher(origem, destino, 10); cy.reload(); validarSaldos(0); });
  it('CT014 - Atualização após confirmação', () => { transferir(10); cy.reload(); validarSaldos(1000); });
});
