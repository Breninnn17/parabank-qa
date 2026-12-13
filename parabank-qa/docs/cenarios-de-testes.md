# Cenários de testes - ParaBank

Status de todos os cenários: não executado. Resultados esperados são hipóteses de negócio, não resultados observados.

## CT001 - Cadastro válido

**Risco:** R06

**Dado** que: Visitante com dados fictícios únicos

**Quando**: Preencher cadastro e confirmar

**Então**: Conta criada e sessão autenticada

## CT002 - Login válido

**Risco:** R06

**Dado** que: Usuário fictício cadastrado

**Quando**: Informar credenciais válidas

**Então**: Visão geral de contas disponível

## CT003 - Login inválido

**Risco:** R06

**Dado** que: Usuário fictício cadastrado

**Quando**: Informar senha incorreta

**Então**: Acesso negado

## CT004 - Transferência com saldo disponível

**Risco:** R01

**Dado** que: Duas contas próprias e saldo suficiente

**Quando**: Transferir 10 dólares

**Então**: Débito e crédito de 10, sem alteração do saldo agregado

## CT005 - Transferência acima do saldo

**Risco:** R02

**Dado** que: Duas contas próprias, sem limite de crédito previsto

**Quando**: Transferir saldo mais 1 dólar

**Então**: Operação rejeitada e saldos preservados

## CT006 - Destino inexistente

**Risco:** R03

**Dado** que: Ambiente isolado e identificador comprovadamente inexistente

**Quando**: Solicitar transferência pela API

**Então**: Rejeição e saldo de origem preservado

## CT007 - Valor zero

**Risco:** R02

**Dado** que: Duas contas próprias

**Quando**: Transferir 0

**Então**: Rejeição sem movimentação financeira

## CT008 - Valor negativo

**Risco:** R02

**Dado** que: Duas contas próprias

**Quando**: Transferir -1

**Então**: Rejeição sem alteração dos saldos

## CT009 - Transferências repetidas intencionais

**Risco:** R04

**Dado** que: Saldo suficiente para duas operações

**Quando**: Confirmar duas transferências distintas de 10

**Então**: Dois débitos e dois créditos, sem duplicação adicional

## CT010 - Atualização do saldo

**Risco:** R01

**Dado** que: Duas contas próprias

**Quando**: Transferir 10 e consultar visão geral

**Então**: Saldos atualizados conforme débito e crédito

## CT011 - Histórico da conta

**Risco:** R05

**Dado** que: Transferência concluída

**Quando**: Consultar histórico de origem e destino

**Então**: Movimentações correspondentes ao valor e tipo

## CT012 - Logout antes de confirmar

**Risco:** R06

**Dado** que: Formulário de transferência preenchido

**Quando**: Sair sem confirmar e consultar saldo após novo login

**Então**: Nenhuma movimentação e sessão anterior encerrada

## CT013 - Atualização antes de confirmar

**Risco:** R04

**Dado** que: Formulário preenchido sem envio

**Quando**: Atualizar a página e consultar saldos

**Então**: Nenhuma movimentação

## CT014 - Atualização após confirmação

**Risco:** R04

**Dado** que: Transferência concluída

**Quando**: Atualizar página de confirmação e consultar saldos

**Então**: Apenas uma transferência contabilizada

## CT015 - Pagamento de conta

**Risco:** R07

**Dado** que: Conta própria com saldo e favorecido fictício

**Quando**: Pagar 10 dólares

**Então**: Confirmação e débito de 10

## CT016 - Logout durante requisição

**Risco:** R06

**Dado** que: Ambiente isolado com controle de latência

**Quando**: Enviar transferência e encerrar sessão antes da resposta

**Então**: Resultado reconciliável: zero ou uma operação, nunca parcial ou duplicada

## CT017 - Atualização durante requisição

**Risco:** R04

**Dado** que: Ambiente isolado com controle de latência

**Quando**: Enviar transferência e atualizar antes da resposta

**Então**: Resultado reconciliável: zero ou uma operação, nunca parcial ou duplicada
