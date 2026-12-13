# ParaBank - Projeto de QA baseado em risco

## Sobre o projeto
Aplicação prática de qualidade de software em um sistema bancário de demonstração, com foco em integridade financeira, pensamento crítico e priorização de riscos.

## Sistema testado
https://parabank.parasoft.com/parabank/index.htm

## Tecnologias e ferramentas
Cypress, JavaScript, Postman, Git e GitHub Actions.

## Etapas do projeto
- [x] Plano de testes e matriz de riscos
- [x] 17 cenários BDD
- [x] 14 cenários Cypress
- [x] 3 consultas de API no Postman
- [x] Modelo de classificação de bugs
- [x] Pipeline manual
- [ ] Execução e evidências

## Estrutura
- [Plano de testes](docs/plano-de-testes.md)
- [Cenários BDD](docs/cenarios-de-testes.md)
- [Matriz de riscos](docs/matriz-de-riscos.md)
- [Registro de bugs](docs/registro-de-bugs.md)
- [Collection Postman](postman/testes-api-parabank.json)
- `cypress/e2e`: testes; `cypress/pages`: Page Objects; `cypress/support`: comandos.

## Como executar
Node.js 22 e npm. Instale com `npm install`. Execute `npm test`, `npm run teste:abrir` ou `npm run teste:chrome`. Os testes criam usuários fictícios próprios; o ambiente público pode ser reiniciado por terceiros e não oferece limpeza individual confirmada. Evite execuções repetitivas desnecessárias. A pipeline é manual na aba Actions. Sem lockfile inicialmente; gere e versione após instalação para permitir npm ci futuramente.

Importe a collection no Postman e informe IDs de cliente e conta pertencentes exclusivamente à sua massa fictícia. Confira as rotas no OpenAPI antes de executar. Não publique IDs nem credenciais.

## Status e limitações
Nenhum teste funcional executado. Seletores, rotas REST e regras de negócio são propostas a validar. CT006, CT016 e CT017 permanecem planejados para ambiente isolado; não são contabilizados como automação. Não há bugs confirmados. Os exemplos de triagem são hipotéticos. A rejeição de valores inválidos e saldo insuficiente é hipótese de negócio. O projeto não garante cobertura de concorrência nem idempotência no servidor. Screenshots e vídeos desativados por padrão para evitar exposição de dados em ambiente público.

Breno Neves - Analista de Qualidade de Software (QA)
