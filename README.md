
# ParaBank - Quality Assurance | Risk-Based Testing

Projeto de garantia de qualidade de um sistema bancário, com foco em testes baseados em risco, integridade financeira, validação de regras de negócio e automação dos principais fluxos de movimentação bancária.

A estratégia considera que falhas em sistemas financeiros possuem diferentes níveis de criticidade, podendo comprometer o saldo dos clientes, a confiabilidade das transações e a credibilidade da instituição.

## Objetivo do projeto

Avaliar a confiabilidade das operações bancárias, identificando possíveis falhas que possam comprometer a integridade das informações financeiras e a experiência do usuário.

O projeto busca demonstrar competências em:

- Testes baseados em risco (Risk-Based Testing);
- Planejamento e estratégia de testes;
- Pensamento crítico e investigativo;
- Priorização de cenários críticos;
- Validação de regras de negócio;
- Validação de integridade financeira;
- Testes positivos e negativos;
- Classificação de defeitos;
- Automação de testes Web e API;
- Integração contínua.

## Sistema testado

**ParaBank - Parasoft**

https://parabank.parasoft.com/parabank/index.htm

Aplicação bancária de demonstração que disponibiliza funcionalidades de cadastro, autenticação, gerenciamento de contas, transferências financeiras, pagamentos e consulta de movimentações.

## Escopo dos testes

| Funcionalidade | Objetivo da validação |
|---|---|
| Cadastro | Validar a criação de usuários |
| Login | Validar o acesso à conta bancária |
| Contas bancárias | Validar as informações das contas |
| Transferências | Validar a movimentação de valores entre contas |
| Saldo disponível | Validar a consistência dos valores financeiros |
| Valores inválidos | Avaliar a rejeição de valores negativos, zerados e superiores ao saldo |
| Transferências repetidas | Investigar possíveis duplicações de movimentações |
| Histórico | Validar o registro das transações |
| Pagamentos | Validar o fluxo de pagamento de contas |
| Logout | Validar o encerramento da sessão |
| Interrupção de operações | Avaliar o comportamento diante de logout ou atualização da página durante uma transação |

## Estratégia de testes

A estratégia foi elaborada utilizando Risk-Based Testing (RBT), abordagem que direciona os esforços de teste para funcionalidades com maior risco e impacto no negócio.

Em um sistema bancário, uma inconsistência visual não possui necessariamente a mesma criticidade de uma transferência duplicada ou de um saldo calculado incorretamente.

Por esse motivo, a priorização considera:

- Probabilidade de ocorrência da falha;
- Impacto financeiro;
- Impacto na experiência do usuário;
- Integridade das informações;
- Segurança da sessão;
- Continuidade das operações bancárias;
- Confiança do cliente na instituição.

As técnicas e abordagens contempladas no planejamento incluem:

- Testes funcionais;
- Testes End-to-End (E2E);
- Testes de API;
- Testes positivos e negativos;
- Análise de valores limites;
- Particionamento de equivalência;
- Validação de regras de negócio;
- Validação de consistência de dados;
- Testes de gerenciamento de sessão.

Os cenários foram documentados utilizando BDD (Behavior Driven Development), seguindo a estrutura Dado, Quando e Então.

Cada cenário possui um identificador associado ao risco correspondente, permitindo a rastreabilidade entre o planejamento, a análise de riscos e a automação.

## Matriz de riscos

Os riscos foram classificados considerando a probabilidade de ocorrência e o impacto de uma possível falha.

### Critérios de classificação

| Pontuação | Probabilidade | Impacto |
|---|---|---|
| 1 | Baixa | Baixo |
| 2 | Média | Médio |
| 3 | Alta | Alto |

A pontuação do risco é calculada pela multiplicação:

**Risco = Probabilidade x Impacto**

| Pontuação | Classificação |
|---|---|
| 1 a 2 | Baixo |
| 3 a 4 | Médio |
| 6 a 9 | Alto |

### Riscos identificados

| ID | Risco | Probabilidade | Impacto | Pontuação |
|---|---|---:|---:|---:|
| R01 | Saldo incorreto | 3 | 3 | 9 |
| R02 | Valores inválidos ou saldo insuficiente | 3 | 3 | 9 |
| R03 | Transferência para conta inexistente | 2 | 3 | 6 |
| R04 | Duplicação de transações | 3 | 3 | 9 |
| R05 | Histórico de movimentações inconsistente | 2 | 3 | 6 |
| R06 | Problemas de autenticação e sessão | 2 | 3 | 6 |
| R07 | Pagamento incorreto | 2 | 3 | 6 |

As pontuações representam estimativas realizadas durante o planejamento, não probabilidades comprovadas por resultados de execução.

A documentação completa está disponível em:

[Matriz de riscos](docs/matriz-de-riscos.md)

## Impacto dos riscos no negócio

| Risco | Impacto no usuário | Impacto no negócio |
|---|---|---|
| Saldo incorreto | Informações financeiras não confiáveis | Prejuízo financeiro e perda de credibilidade |
| Transferência acima do saldo | Movimentação indevida de recursos | Inconsistência financeira |
| Transferência para conta inexistente | Possível perda ou retenção de valores | Falhas operacionais e necessidade de investigação |
| Transferência duplicada | Débito indevido | Prejuízo financeiro e necessidade de estorno |
| Histórico incorreto | Dificuldade para acompanhar movimentações | Comprometimento da rastreabilidade |
| Sessão não encerrada | Possibilidade de acesso indevido | Risco de segurança e exposição de informações |
| Pagamento incorreto | Cobrança ou pagamento indevido | Reclamações e perdas financeiras |

## Priorização dos testes

A ordem de execução proposta considera inicialmente os riscos com maior pontuação.

### Prioridade 1 - Integridade financeira

- Transferências com saldo disponível;
- Transferências acima do saldo;
- Transferências com valor zero;
- Transferências com valores negativos;
- Transferências repetidas;
- Atualização do saldo após movimentações.

### Prioridade 2 - Consistência das operações

- Transferências para contas inexistentes;
- Histórico de movimentações;
- Pagamentos;
- Consistência das informações bancárias.

### Prioridade 3 - Autenticação e continuidade

- Cadastro e login;
- Encerramento da sessão;
- Logout durante uma operação;
- Atualização da página durante uma transação.

A ordem proposta pode ser revisada caso novas informações ou falhas sejam identificadas durante a execução.

## Cobertura dos cenários

Foram elaborados 17 cenários funcionais em BDD, contemplando operações bancárias, regras de negócio e situações de risco.

Entre os principais cenários estão:

- Cadastro de usuário com dados válidos;
- Autenticação no sistema;
- Transferência com saldo disponível;
- Transferência acima do saldo;
- Transferência para conta inexistente;
- Transferência com valor zero;
- Transferência com valor negativo;
- Transferências repetidas;
- Atualização do saldo;
- Consulta ao histórico de movimentações;
- Pagamento de contas;
- Encerramento da sessão;
- Logout durante uma operação;
- Atualização da página durante uma transação.

Dos 17 cenários documentados, 14 possuem implementação automatizada com Cypress.

Os cenários CT006, CT016 e CT017 permanecem planejados para execução em ambiente isolado, devido à necessidade de maior controle sobre os dados e as condições das operações.

[Cenários de testes BDD](docs/cenarios-de-testes.md)

## Testes de API

Foram elaborados três cenários de consulta utilizando Postman, com foco na validação das informações bancárias disponibilizadas pelos serviços REST.

A estratégia contempla:

- Validação dos códigos de resposta HTTP;
- Validação da estrutura das respostas;
- Consulta de informações bancárias;
- Consistência dos dados retornados;
- Utilização de dados pertencentes exclusivamente à massa de teste.

As rotas e os contratos devem ser conferidos na documentação OpenAPI antes da execução.

[Collection Postman](postman/testes-api-parabank.json)

## Automação de testes

A automação Web foi desenvolvida utilizando Cypress e JavaScript, priorizando a organização, reutilização e manutenção do código.

A estrutura contempla:

- Page Object Model (POM);
- Comandos personalizados;
- Separação entre ações e validações;
- Geração dinâmica de usuários fictícios;
- Validação de regras de negócio;
- Rastreabilidade entre riscos e cenários BDD;
- Validação da consistência dos saldos;
- Captura de evidências de execução;
- Pipeline de integração contínua com GitHub Actions.

A automação busca validar o comportamento das operações bancárias, não apenas a interação com os elementos da interface.

## Tecnologias e ferramentas

| Ferramenta | Finalidade |
|---|---|
| Cypress | Automação de testes Web |
| JavaScript | Desenvolvimento dos testes automatizados |
| Postman | Testes de API REST |
| BDD | Documentação dos cenários |
| Risk-Based Testing | Análise e priorização de riscos |
| Node.js | Ambiente de execução |
| Git | Controle de versionamento |
| GitHub | Versionamento e documentação |
| GitHub Actions | Integração contínua |

## Bugs encontrados e classificação de defeitos

Até o momento, não existem defeitos confirmados, pois os testes ainda não foram executados na aplicação.

Foi elaborado um modelo de registro e classificação de defeitos considerando:

- Identificador do defeito;
- Título e descrição;
- Cenário de teste relacionado;
- Risco associado;
- Passos para reprodução;
- Resultado esperado;
- Resultado obtido;
- Severidade;
- Prioridade;
- Impacto no usuário;
- Impacto no negócio;
- Evidências.

### Severidade e prioridade

A severidade representa o impacto causado pela falha no sistema.

A prioridade representa a urgência com que o defeito deve ser corrigido.

Essas classificações devem considerar o contexto da operação e suas consequências para o usuário e para o negócio.

### Exemplos hipotéticos de classificação

| Possível defeito | Severidade | Prioridade |
|---|---|---|
| Transferência debitada duas vezes | Crítica | P1 |
| Saldo atualizado incorretamente | Crítica | P1 |
| Transferência negativa aceita | Crítica | P1 |
| Pagamento realizado com valor incorreto | Crítica | P1 |
| Sessão permanece ativa após logout | Alta | P1 |
| Histórico não apresenta uma movimentação | Alta | P2 |
| Erro visual sem impacto na operação | Baixa | P3 |

Os exemplos acima são hipotéticos e demonstram como possíveis defeitos poderiam ser classificados. Não representam bugs encontrados na aplicação.

A classificação definitiva depende da reprodução da falha, das evidências e do impacto observado.

[Registro e classificação de bugs](docs/registro-de-bugs.md)

## Estrutura do projeto

- [Plano de testes](docs/plano-de-testes.md)
- [Cenários de testes BDD](docs/cenarios-de-testes.md)
- [Matriz de riscos](docs/matriz-de-riscos.md)
- [Registro de bugs](docs/registro-de-bugs.md)
- [Collection Postman](postman/testes-api-parabank.json)
- `cypress/e2e`: testes automatizados;
- `cypress/pages`: Page Objects;
- `cypress/support`: comandos personalizados;
- `.github/workflows`: pipeline de testes.

## Como executar o projeto

### Pré-requisitos

- Node.js 22;
- npm;
- Git;
- Postman.

### Clonar o repositório

```bash
git clone https://github.com/Breninnn17/parabank-qa.git
```

### Acessar o projeto

```bash
cd parabank-qa
```

### Instalar as dependências

```bash
npm install
```

O projeto inicialmente não possui um arquivo `package-lock.json`.

Após a instalação, recomenda-se versionar esse arquivo para garantir maior consistência nas futuras instalações e permitir a utilização do comando `npm ci`.

### Executar os testes automatizados

Executar todos os testes:

```bash
npm test
```

Abrir a interface do Cypress:

```bash
npm run teste:abrir
```

Executar utilizando o navegador Chrome:

```bash
npm run teste:chrome
```

Os testes criam usuários fictícios próprios, evitando a dependência de contas bancárias previamente cadastradas.

Como a aplicação utiliza um ambiente público de demonstração, os dados podem ser reiniciados por terceiros e não existe um mecanismo confirmado de limpeza individual das contas criadas.

Evite execuções repetitivas desnecessárias.

### Executar os testes de API

Importe a collection disponível na pasta `postman`.

Configure os identificadores de cliente e conta pertencentes exclusivamente à sua massa de teste.

Confira as rotas na documentação OpenAPI antes da execução.

Não utilize ou publique credenciais e identificadores de terceiros.

### Executar pelo GitHub Actions

Acesse a aba Actions do repositório e acione manualmente o workflow de testes automatizados.

A execução manual foi definida para evitar disparos desnecessários de testes contra o ambiente público.

## Resultados e indicadores

| Indicador | Resultado |
|---|---:|
| Cenários funcionais documentados | 17 |
| Cenários automatizados com Cypress | 14 |
| Cenários de API elaborados | 3 |
| Riscos mapeados | 7 |
| Riscos classificados como altos | 7 |
| Cenários funcionais pendentes de automação | 3 |
| Total de cenários implementados | 17 |
| Cobertura de automação dos cenários BDD | 82,35% |
| Testes executados | 0 |
| Defeitos confirmados | 0 |

A cobertura de automação representa a proporção dos cenários BDD que possuem implementação automatizada, não a cobertura total da aplicação.

Ainda não existem indicadores de aprovação ou reprovação dos testes.

## Limitações do projeto

- Os testes funcionais e de API ainda não foram executados.
- Os seletores e endpoints precisam ser validados em execução.
- A rejeição de valores inválidos e transferências acima do saldo representa uma hipótese de regra de negócio.
- O ambiente público pode sofrer alterações ou reinicializações.
- Não existe garantia de limpeza individual dos dados criados.
- Os cenários CT006, CT016 e CT017 exigem condições mais controladas.
- O projeto não garante cobertura de concorrência entre transações.
- A idempotência das operações no servidor não foi comprovada.
- Os exemplos de classificação de defeitos são hipotéticos.

## Status do projeto

- [x] Planejamento e estratégia de testes
- [x] Identificação e classificação dos riscos
- [x] Elaboração da matriz de riscos
- [x] Priorização dos cenários críticos
- [x] Documentação de 17 cenários BDD
- [x] Implementação de 14 cenários Cypress
- [x] Elaboração de 3 cenários de API
- [x] Modelo de classificação de defeitos
- [x] Configuração do GitHub Actions

## Conclusão

O projeto demonstra uma abordagem de qualidade de software orientada ao risco, considerando não apenas o funcionamento da aplicação, mas também as consequências de possíveis falhas para o usuário e para o negócio.

O principal diferencial está na análise da criticidade das operações financeiras, na priorização dos testes e na validação da integridade das informações bancárias.

A automação é utilizada como parte da estratégia de qualidade, contribuindo para a validação dos fluxos críticos e para a prevenção de regressões.

## Autor

**Breno Neves**

Analista de Qualidade de Software (QA)

GitHub: https://github.com/Breninnn17
