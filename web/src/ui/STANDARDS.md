# Padrões de UI e Design System (`web/src/ui/`)

Esta pasta é a **única fonte de verdade** de toda a padronização visual e de componentes do portfólio.
Qualquer aba (`web/src/components/*View.astro`), seção (`web/src/components/*.astro`), página (`web/src/pages/*.astro`) ou script client-side (`web/src/lib/*.ts`) **deve** importar componentes, tokens e contratos exclusivamente daqui via alias `@ui`.

> **Regra de ouro:** não declare cores hex/rgb literais, famílias de fonte, tamanhos de botão, bordas ou raios ad-hoc fora de `web/src/ui/`. Se surgir um novo padrão visual reutilizável, crie ou evolua o token/componente aqui primeiro, exporte em `web/src/ui/index.ts`, documente neste arquivo e então importe nas abas.

---

## 1. Arquitetura de Estilos (`web/src/ui/styles/`)

O layout raiz ([DatasheetLayout.astro](../layouts/DatasheetLayout.astro)) importa apenas `@ui/styles/index.css`, que organiza a cascata em camadas CSS explícitas (`@layer`):

1. `reset` (`reset.css`) — `box-sizing`, normalização mínima de elementos semânticos, `text-wrap` e `scroll-padding-top`.
2. `tokens` (`tokens.css`) — todos os tokens CSS em `:root` (cores, fontes, escalas, números, bordas, raios, botões, espaçamentos, motion e foco).
3. `base` (`base.css`) — tipografia base, links, `:focus-visible`, `.container`, `.visually-hidden`, `.skip-link`, `.mono`, `.ui-num`, `.ui-num--mono` e suporte a `forced-colors`.
4. `components` (`components.css`) — estilos compartilhados entre componentes Astro (SSR) e hidratação client-side (`projects-client.ts`).
5. `motion` (`motion.css`) — `@view-transition`, `@keyframes ui-enter`, animações orientadas a scroll (`animation-timeline: view()`) e respeito rigoroso a `prefers-reduced-motion`.

Os estilos com escopo de layout dentro de `web/src/components/*.astro` permanecem fora de `@layer` apenas para composição estrutural (grids, áreas e espaçamentos locais), consumindo exclusivamente variáveis de `tokens.css`.

---

## 2. Tokens Oficiais (`styles/tokens.css`)

### 2.1 Cores
- **Superfícies:** `--bg-paper` (`#ffffff`), `--bg-surface` (`#f7f8f9`), `--bg-surface-strong` (`#e4e9ed`), `--bg-ink-invert` (`#111523`), `--bg-header`, `--bg-backdrop`.
- **Texto (Ink):** `--ink-primary` (`#111523`), `--ink-secondary` (`#50596b`), `--ink-muted` (`#60697b`), `--ink-on-dark` (`#ffffff`).
- **Bordas:** `--rule` (`#dce1e5`), `--rule-strong` (`#dce1e5`).
- **Marca e Ação:** `--primary` (`#535b61`), `--secondary` (`#6a94cc`), `--accent` (`var(--primary)`), `--accent-hover` (`#363e45`), `--accent-soft` (`#eef3f9`).
- **Status:** `--status-ok`, `--status-ok-bg`.
- **Tons Semânticos (Contato):** `--tone-code` / `--tint-code`, `--tone-hardware` / `--tint-hardware`.
- **Fundos de Arte (Projetos compactos):** `--tint-project-default`, `--tint-project-studio`, `--tint-project-portfolio`, `--tint-project-education`, `--tint-project-irrigation`.
- **Linguagens e Tecnologias:** `--lang-*` (cores predominantes dos ícones de linguagem, compartilhadas entre `LanguageIcon` e `LanguageChart`) e `--tech-*` (cores de marca de `TechnologyIcon` e `TechnologyList`).

### 2.2 Fontes, Letras e Números
- **Famílias:** `--font-sans` (`Calibri`), `--font-mono` (`IBM Plex Mono`), `--font-num` (`Inter`, com `tabular-nums` para números e porcentagens).
- **Escala tipográfica fluida** *(todas as razões `max / min <= 2.5x` para garantir WCAG 1.4.4 a 200% de zoom)*:
  - `--text-hero`: H1 principal da Home
  - `--text-h1`: H1 padrão de sub-abas (`PageIntro`)
  - `--text-h2`: Títulos de seção (`Section`)
  - `--text-subtitle`: Subtítulo de cargo no Hero
  - `--text-h3-lg`: Títulos de cards de destaque (`ProjectCard`, cards de projetos em destaque na Home, cards de Contato)
  - `--text-h3`: Títulos de cards e subseções padrão (`HardwareSpec`, `Process`, empresas, cargos, graduação, domínios de skills)
  - `--text-lead`: Texto introdutório de página/seção
  - `--text-body`: `1rem` (corpo padrão, links de navegação, botões `md`/`lg`)
  - `--text-body-sm`: `0.9375rem` (descrições internas de cards e checklists)
  - `--text-sm`: `0.875rem` (filtros, status de feedback, botões `sm`)
  - `--text-mono`: `0.8125rem` (chips de linguagem, skip-link, localização, switcher PT/EN)
  - `--text-mono-xs`: `0.75rem` (metadados, datas, passos `01–04`, períodos, tags/pills, status tags, kickers)
- **Pesos, alturas e tracking:** `--weight-regular` (400), `--weight-medium` (500), `--weight-semibold` (600), `--weight-bold` (700); `--leading-tight` (1.1), `--leading-heading` (1.18), `--leading-snug` (1.3), `--leading-body` (1.6); `--tracking-display`, `--tracking-heading`, `--tracking-tight`, `--tracking-mono-tight`, `--tracking-mono-wide`.
- **Padrão obrigatório para números:** todo número funcional (porcentagens de linguagem, contadores de filtro, datas, estrelas, números de passo `01–04`, períodos de experiência/formação) **deve** usar `.ui-num` (ou `.ui-num--mono` / `.mono`), garantindo `font-variant-numeric: tabular-nums`.

### 2.3 Bordas e Raios
- **Espessuras:** `--border-width` (`1px`), `--border-width-accent` (`2px`), `--border-width-active` (`3px`).
- **Compostos:** `--border-default`, `--border-strong`, `--border-dashed`.
- **Raios:**
  - `--radius-pill`: `0.5rem` (status tags, pills/tags, filtros)
  - `--radius-control`: `0.5625rem` / `9px` (botões, dialogs, controles)
  - `--radius-gallery`: `0.375rem` (fotos e capturas da galeria de projetos)
  - `--radius-media`: `0.75rem` (miniaturas e artes de projetos)
  - `--radius-card`: `1rem` (todos os cards do site)

### 2.4 Espaçamentos e Grid
- Escala: `--space-1` (`0.25rem`) até `--space-12` (`3rem`).
- Estruturais: `--container-max` (`77rem`), `--gutter`, `--section-gap`, `--header-height` (`5.25rem`), `--meta-col-min` (`14rem`), `--meta-col-max` (`19rem`).

---

## 3. Tamanhos Padronizados de Botões (`Button`)

Todo botão ou link com aparência de botão **deve** usar `<Button>` de `@ui` com um dos 4 tamanhos oficiais (todos respeitando alvo mínimo WCAG `>= 44px`):

| `size` | Altura mínima | Padding | Fonte | Gap | Uso principal |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `sm` | `2.75rem` (44px) | `0.4rem 0.85rem` | `--text-sm` (ou `--text-mono-xs` com `mono`) | `0.45rem` | Controles compactos (`Menu`, `Fechar`, ações secundárias compactas) |
| `md` *(padrão)* | `2.75rem` (44px) | `0.6rem 1.25rem` | `--text-body` | `0.6rem` | Botões padrão de ação (Hardware CTA, Contato geral, 404, modal mobile) |
| `lg` | `3.25rem` (52px) | `0.85rem 1.5rem` | `--text-body` | `0.85rem` | CTAs primários de destaque (Hero Home, cards de projeto em Contato) |
| `icon` | `2.75rem × 2.75rem` | `0` | — | `0` | Botões/links somente com ícone (GitHub, LinkedIn) com `aria-label` obrigatório |

Variantes oficiais: `primary`, `accent`, `secondary`, `ghost`, `surface`, `tone`, `icon-plain`.
Modificadores: `arrow="right" | "up-right"`, `mono`, `fullWidth`.

---

## 4. Política de Cards (`Card`)

- **Dimensões livres:** `Card` **nunca** fixa largura ou altura; cada aba define seu próprio grid e proporção conforme o conteúdo.
- **Visual padronizado:** todos os cards herdam borda (`--border-default` / `--border-strong`), raio (`--radius-card`: `1rem`), superfície (`paper` ou `subtle`), padding opcional (`none`, `compact`, `default`, `spacious`), elevação interativa opcional (`interactive`) e tom semântico opcional (`tone="code" | "hardware"`).

---

## 5. Catálogo de Componentes Exportados (`@ui`)

Importe sempre a partir de `@ui`:

```astro
import {
  ActionLink,
  BulletList,
  Button,
  Card,
  ContactActions,
  Container,
  FilterButton,
  Icon,
  LanguageChart,
  LanguageChip,
  LanguageIcon,
  MetaSplit,
  PageIntro,
  Section,
  StatusTag,
  Tag,
  TechnologyIcon,
  TechnologyList,
  THEME_COLOR,
  UI_CLASSES,
} from '@ui';
```

| Componente | Responsabilidade |
| :--- | :--- |
| `Container` | Wrapper centralizado com `--container-max` e `--gutter` |
| `PageIntro` | Cabeçalho padrão de aba (slot `top`, `kicker`, `h1`, `lead`, `hiddenTitle`) |
| `Section` | Bloco de seção com divisória superior, `Container`, cabeçalho opcional e slot `action` |
| `Card` | Superfície padrão (bordas, raio `1rem`, superfícies e tons semânticos — sem tamanho fixo) |
| `Button` | Botão/link padronizado com tamanhos rígidos (`sm`, `md`, `lg`, `icon`) e variantes |
| `ActionLink` | Link inline com seta animada (`→` / `↗`) e variante `github` |
| `ContactActions` | Grupo de ações seguras (`WhatsApp`, `E-mail`, `Copiar e-mail`) + região `data-contact-status` |
| `StatusTag` | Indicador de status estático com ponto de cor (`default` / `ok`) |
| `Tag` | Pill mono para áreas de foco e marcadores técnicos |
| `FilterButton` | Botão de filtro com `aria-pressed`, ícone opcional e contador tabular |
| `LanguageIcon` | Ícone vetorial self-hosted de linguagens (zero CDN externa, cor `--lang-*`) |
| `LanguageChart` | Gráfico de rosca interativo em layout vertical (anel centralizado acima da legenda interativa em largura total), com destaque central sincronizado (hover, foco e clique/toque para fixar) e fatias coloridas pela cor predominante `--lang-*` de cada ícone. A legenda interativa permanece disponível em alto contraste. |
| `LanguageChip` | Item de linguagem com `LanguageIcon`, nome e percentual tabular |
| `TechnologyIcon` | Ícone vetorial self-hosted de frameworks, ferramentas e plataformas (zero CDN externa, cor `--tech-*`) |
| `TechnologyList` | Lista em chips (`flex-wrap`) em ordem alfabética com `TechnologyIcon` e nome; quando recebe `project`, hidrata ao vivo via `topics` do GitHub (`/api/github/projects`) sem `innerHTML` |
| `BulletList` | Lista padronizada com marcador `+` ou `—` em `--secondary` |
| `MetaSplit` | Grid responsivo 2 colunas (metadados à esquerda + conteúdo à direita) |
| `Icon` | Biblioteca centralizada de SVGs inline da interface (`brand`, `menu`, `pin`, `github`, `linkedin`, `mail`, `copy`, `globe`, `document`, `image`) |

---

## 6. Contratos Client-Side e Acessibilidade

- **SSR + Hidratação sem drift:** scripts client-side como `web/src/lib/projects-client.ts` importam `UI_CLASSES` de `@ui/contracts` (nunca `@ui`, que re-exporta componentes `.astro` server-only) para gerar nós via DOM APIs (`document.createElement` / `createElementNS`, **zero `innerHTML`**), garantindo fidelidade total entre SSR e dados ao vivo do Worker.
- **Acessibilidade obrigatória:**
  - Alvos interativos com mínimo de `2.75rem` (44px).
  - Indicador de foco exclusivo em `:focus-visible` usando `--focus-ring` e `--focus-offset`.
  - Ícones decorativos com `aria-hidden="true"` e `focusable="false"`; controles apenas com ícone com `aria-label` descritivo.
  - Suporte completo a `prefers-reduced-motion: reduce` e `forced-colors: active`.
  - Não existe componente de footer neste projeto.

### Projetos

Na listagem, os cards ficam sem borda externa ou seta. A divisória acima da data e o foco de teclado permanecem visíveis.

O card inteiro usa `<Card href interactive padding="none">` com `UI_CLASSES.projectCard`. Não aninhe outros links. A atualização de métricas preserva o link renderizado pelo Astro. Na página de detalhe de projeto, a coluna principal reúne **Sobre o Projeto** e **Galeria do Projeto** (grade responsiva de até 5 colunas via `@container` abrindo `<dialog closedby="any">` sem moldura branca), enquanto a coluna lateral **Ficha Técnica** exibe `LanguageChart` vertical e `TechnologyList` em chips.
