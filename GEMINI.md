# 🛡️ SSOT - SPECIFICATION AND STATE OF TRUTH (PONTO 1 DIGITAL)

Este arquivo é a autoridade máxima do projeto. Nenhuma alteração de código ou copy pode contradizer este documento. Ele define o "Contrato de Engenharia" entre o usuário e a IA.

## 1. REGRAS DE ENGENHARIA (O FIREWALL)

### 🏗️ Hierarquia de Camadas (Z-Index)
- **Background [0]**: `canvas#canvas-container` (Three.js Galaxy). Jamais deve cobrir texto.
- **Atmosfera [1-5]**: Noise overlay, Vignette pulse e desfoques de transição.
- **Conteúdo [10]**: Todas as camadas `.layer-` de seções (Hero, Principle, etc).
- **HUD Global [10000]**: `#custom-cursor`, `omni-nav`, e `audio-visualizer`.
- **Portal [20000]**: `#project-portal` (Modal de visualização de projetos).

### 🖱️ Comportamento de Interação
- **Interação é Sagrada**: Nunca remova `pointer-events: auto` de elementos interativos ou desative o script de magnetic hover.
- **Magnetic Cursor**: Todos os elementos clicáveis (`a`, `button`, `.project-card`) devem atrair o cursor ou ativar o "Halo" de expansão.
- **Virtual Scroll**: O site é movido pela variável `p` (progress) no `main.js`. O ritmo deve ser fluido e reativo.

---

## 2. MAPA E CONTRATO DAS SEÇÕES

### [01] HERO: O DESPERTAR
- **Objetivo**: Estabelecer autoridade e impacto imediato.
- **Visual**: Mergulho cinemático em direção a uma nebulosa. Tipografia massiva em profundidade. As frases perdem opacidade e ganham blur no eixo Z conforme o scroll avança.
- **Copy**: 
  - Headline: "SOFTWARE BEM CONSTRUÍDO NÃO PRECISA EXPLICAR."
  - Tags Hud: `[ ESTRUTURA CLARA ]` | `[ INTERFACE INEVITÁVEL ]`
  - CTA: "EXPLORAR SISTEMA"

### [02] O PRINCÍPIO: FUNDAMENTAÇÃO
- **Objetivo**: Mostrar a filosofia por trás do código.
- **Visual**: Grid ortogonal surge ao fundo. Blocos de texto entram com parallax vertical e desfoque periférico.
- **Copy**: 
  - Título: "ORDEM ANTES DA FORMA."
  - Corpo: "Beleza sem estrutura é apenas ruído. Nós não decoramos telas. Nós projetamos lógica visual."
  - Rodapé: "// O invisível define o visível."
  - CTA: "> MATERIALIZAR MINHA VISÃO"

### [03] A MÁQUINA: CAPABILITIES
- **Objetivo**: Listar as competências técnicas.
- **Visual**: Scroll Horizontal (Belt System). Cards técnicos que deslizam lateralmente enquanto o fundo permanece estático.
- **Copy (Módulos)**:
  - 01: PERFORMANCE ABSOLUTA (Código purificado).
  - 02: DESIGN DE INTENÇÃO (Caminhos de conversão).
  - 03: ESCALABILIDADE (Arquitetura modular).
  - 04: SEU PROJETO (Slot reservado para visão).
- **CTA**: "> INICIAR SISTEMA"

### [04] PROCESSO: O SCANNER
- **Objetivo**: Demonstrar o rigor do workflow.
- **Visual**: Um laser vermelho percorre a tela verticalmente. Onde o laser passa, a camada de "Blueprint" (esqueleto) é substituída pela camada "Real" (acabamento final).
- **Copy (Fases)**:
  - 01: VISÃO CLARA ("Entendemos o que você não disse").
  - 02: DESIGN PURO ("Beleza matemática").
  - 03: SISTEMA VIVO ("Performance absoluta").
- **CTA**: "> INICIAR_PROTOCOLO"

### [05] ARQUIVOS: PROJETOS (THE MATRIX)
- **Objetivo**: Prova social e portfólio.
- **Visual**: Grid de cards com colunas que sobem em velocidades diferentes. Estética de terminal de alta segurança com scanlines.
- **Copy**: Cards individuais como "PLENA SAÚDE", "FINFLOW" e "NEOESTATE". 
- **Interação**: Clique em `[ ACESSAR_PORTAL ]` deve disparar a animação de loader antes de exibir o iframe.

### [06] THE CORE: FOUNDERS
- **Objetivo**: Humanizar e transmitir confiança.
- **Visual**: Hologramas Point Cloud de Roberto e Ícaro se materializam no vácuo galáctico através de um laser de reconstrução.
- **Copy**:
  - ROBERTO: FOUNDAÇÃO ESTRATÉGICA. "O alicerce que mantém a Ponto 1 resiliente."
  - ICARO: EVOLUÇÃO CRIATIVA. "Energia constante que desafia o presente."
  - Manifesto Final: "[ CONSTRUÍMOS O QUE O MERCADO AINDA NEM NOMEOU. O INEVITÁVEL É O NOSSO PADRÃO. ]"

---

## 3. ESTÉTICA "TECHNICAL LUXURY"
- **Minimalismo de Alto Nível**: Nenhum elemento existe apenas para decorar. Todo movimento comunica função.
- **Tone of Voice**: Sóbrio, direto, agressivo (Sales-Focused) e técnico.
- **Cores**: Predomínio de Preto Profundo e Cinzas Técnicos, com o Vermelho Identidade (#D22630) apenas em pontos de ação e lasers.

## 4. PROTOCOLO DE MANUTENÇÃO (ANTI-DELÍRIO)
1. **Verificação de SSOT**: Antes de editar qualquer seção, o Gemini deve ler este arquivo.
2. **Edições Cirúrgicas**: No `main.js`, modificar apenas a função correspondente à seção alvo.
3. **Preservação de Referências**: Jamais alterar IDs ou Classes no HTML sem atualizar as referências correspondentes no `main.js`.
