# Diagnóstico MEI — v1.1.0

Diagnóstico gratuito para Microempreendedores Individuais — Everton Sousa Contabilidade (CRC-PB 013847/O-6).

O MEI informa o CNPJ e responde três perguntas. A página consulta os dados públicos do CNPJ, calcula a situação do limite de faturamento e gera um PDF timbrado com pontos de atenção, DAS, declaração anual, mudanças de 2027/2028 (LC 238/2026) e o contato do escritório.

## Configuração

Tudo que muda fica em `config.js`:

- `SHEETS_URL`: URL do App da Web do Apps Script (código em `apps-script/Codigo.gs`). Vazio = não grava leads.
- `WHATSAPP`: número do escritório com DDI e DDD (ex.: `5583999999999`). Vazio = botão oculto.

## Publicação

GitHub Pages (branch `main`, pasta raiz). Cada commit na `main` atualiza o site em cerca de 1 minuto.

## Histórico

- v1.1.0 (26/11/2026): retirada mensal de referência — pró-labore de 1 salário mínimo (base do INSS do DAS) + lucro isento pela presunção do Lucro Presumido (8% comércio/indústria, 32% serviços; LC 123/2006 art. 14, Res. CGSN 140/2018 art. 145); pergunta de proporção de serviços para quem faz os dois.
- v1.0.1 (26/11/2026): não trata como "desenquadrado" o CNPJ que nunca foi MEI (a base pública repete a data de opção na exclusão).
- v1.0.0 (26/11/2026): primeira versão — consulta de CNPJ (BrasilAPI), perguntas, consentimento LGPD, PDF timbrado, envio de lead para Google Sheets, botão de WhatsApp.
