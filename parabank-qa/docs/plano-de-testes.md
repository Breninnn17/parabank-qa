# Plano de testes - ParaBank

## Objetivo
Validar integridade financeira, autenticação e rastreabilidade das operações, priorizando riscos de negócio.

## Ambiente
- https://parabank.parasoft.com/parabank/index.htm
- Chrome, Node.js 22, Cypress e Postman.
- Apenas contas fictícias próprias; não alterar dados de terceiros nem reiniciar o banco compartilhado.

## Escopo
Cadastro, login, contas, transferências, saldo, histórico, pagamento e logout. Testes positivos, negativos, limites e interrupções.

## Estratégia
Comparar saldos antes e depois em centavos, conferir histórico e distinguir dois envios intencionais de reenvio acidental. A rejeição de saldo insuficiente pressupõe ausência de crédito autorizado; confirmar essa regra e as demais com a aplicação antes de classificar falhas.

## Fora do escopo
Carga, segurança ofensiva, dinheiro real e alterações administrativas. CT006, CT016 e CT017 exigem ambiente isolado; não executar contra contas desconhecidas no serviço público.

## Critérios
Entrada: ambiente disponível e massa fictícia. Saída: riscos altos executados, evidências registradas e defeitos triados. Bloqueios e regras não confirmadas devem ser registrados.

## Referências
- https://parabank.parasoft.com/parabank/services.htm
- https://parabank.parasoft.com/parabank/api-docs/index.html

Status: planejamento e implementação, sem execução funcional.
