# Regras Obrigatórias do Projeto — Padronização Visual e Componentes (`web/src/ui/`)

Toda e qualquer modificação visual, nova aba, nova seção ou novo componente neste repositório **deve** obrigatoriamente seguir a padronização centralizada em `web/src/ui/` (documentada em `web/src/ui/STANDARDS.md`).

## Regras Invioláveis

1. **Fonte única de padrões (`web/src/ui/`):**
   - Sempre leia `web/src/ui/STANDARDS.md` antes de criar ou editar qualquer elemento de UI.
   - Importe componentes e constantes em arquivos `.astro` exclusivamente a partir de `@ui` (`web/src/ui/index.ts`).
   - Importe contratos de classes CSS em scripts client-side (`web/src/lib/*.ts`) exclusivamente de `@ui/contracts` (nunca importe `@ui` em scripts de navegador, pois o barrel re-exporta componentes `.astro`).
   - Nunca recrie `web/src/styles/` ou folhas CSS globais fora de `web/src/ui/styles/`. O único ponto de entrada CSS do site é `@ui/styles/index.css` importado em `web/src/layouts/DatasheetLayout.astro`.

2. **Proibido hardcoding visual fora de `web/src/ui/`:**
   - Não declare cores hex/rgb literais, famílias de fonte, tamanhos de botão, espessuras de borda ou raios ad-hoc em `web/src/components/` ou `web/src/pages/`. Use exclusivamente os tokens de `web/src/ui/styles/tokens.css`.
   - Todo número funcional (porcentagens, contadores, datas, estrelas, passos `01–04`, períodos) deve usar `.ui-num`, `.ui-num--mono` ou `.mono` (`font-variant-numeric: tabular-nums`).

3. **Botões e Cards:**
   - **Botões:** use sempre `<Button>` de `@ui` com um dos 4 tamanhos oficiais (`sm`, `md`, `lg`, `icon`), preservando área mínima clicável `>= 44px` (WCAG 2.5.8). Nunca sobrescreva altura ou padding de botão em abas individuais.
   - **Cards:** use `<Card>` de `@ui` para herdar borda, `--radius-card` (`1rem`), superfícies (`paper`/`subtle`) e tons (`code`/`hardware`). Não force dimensões fixas iguais entre cards — o grid de cada aba dita as dimensões do card.

4. **Evolução do Design System:**
   - Ao criar qualquer novo padrão visual reutilizável, implemente-o **primeiro** em `web/src/ui/` (token em `styles/tokens.css`, estilo em `styles/components.css`, componente em `components/`, export em `index.ts` e documentação em `STANDARDS.md`), e só então consuma nas abas.

5. **Escopo estrutural e segurança:**
   - Este projeto **não possui footer**; não adicione componentes `Footer.astro` nem rodapés de site sem solicitação explícita.
   - Mantenha zero `innerHTML` em scripts client-side (use DOM APIs seguras e `UI_CLASSES` de `@ui/contracts` para compatibilidade com a CSP estrita).
   - Mantenha `:focus-visible`, `prefers-reduced-motion` e `forced-colors` ativos em qualquer novo componente.
