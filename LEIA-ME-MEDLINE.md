# MEDline — site (Next.js)

## Rodar localmente
```bash
npm install
npm run dev      # http://localhost:3000
# produção:
npm run build && npm start
```
> Este projeto usa `next/font` (Space Grotesk, Inter, IBM Plex Mono) baixadas do
> Google Fonts no build. Precisa de internet na primeira build — normal na sua máquina.

## O que já está pronto
- Navbar fixa com estado "frosted" no scroll + menu mobile
- Hero com a tese B2B, dois CTAs e campo de células SVG (sem foto de banco)
- Faixa de credibilidade (stats) — 1 valor em coral
- Portfólio em ficha técnica (a assinatura visual)
- "Como funciona" com numeração 01/02/03 honesta
- Vídeo do especialista: clica-pra-assistir, COM áudio, formato 9:16
- Depoimentos de médicos/clínicas (sóbrios, sem claim de resultado)
- Formulário B2B que NÃO envia dados sozinho (abre WhatsApp no clique do usuário)
- Rodapé com nota regulatória

## ANTES DE PUBLICAR — pendências que não são opcionais
1. **Trocar TODOS os `{/* TODO */}`**: números reais (anos, clínicas, cobertura),
   depoimentos com autorização e CRM verificável, CNPJ, razão social,
   responsável técnico e nº de registro/notificação ANVISA no rodapé.
2. **Copy regulatório**: nenhuma alegação de cura/eficácia/resultado. O site já
   está limpo — não reintroduza o texto das peças antigas.
3. **PRP**: você distribui KIT/CONSUMÍVEL/CENTRÍFUGA, não "PRP" como produto
   registrado. O uso clínico de PRP em ortopedia é tratado como experimental/em
   regulamentação pela ANVISA. Evite vender "PRP" como tratamento aprovado.
4. **Sem selo "FDA/USA certificado" como credencial.** O que vale é registro ANVISA.
5. **Padronizar o nome do produto**: é **BioLevox** (Biovico) — não "BieloVox".
6. **Vídeo**: substituir depois por um corte limpo e horizontal (16:9). O atual
   tem marca d'água/timer/legenda queimados (origem Reels). Ao trocar, ajuste o
   `aspect-[9/16]` para `aspect-[16/9]` em `components/especialista.tsx`.
7. **Formulário**: integrar `onSubmit` ao CRM/e-mail do cliente quando houver
   back-end (hoje abre WhatsApp). Confirmar se 61 98222-6443 é a linha de vendas.
