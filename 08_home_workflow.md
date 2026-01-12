# 08_home_workflow.md
## Seção 04: Workflow — O Scanner de Realidade

---

## 1. INTENÇÃO NARRATIVA
Mostrar a **transmutação** de ideias em produtos.
O cliente não compra apenas código; ele compra a materialização de algo que só existia na cabeça dele.
O efeito "Scanner" prova que temos controle total sobre esse processo de materialização.

---

## 2. MECÂNICA DE INTERAÇÃO (THE SCANNER)
- **Estado Inicial:** O usuário vê um "Blueprint" (Wireframe) estilizado. Linhas finas, estética de CAD.
- **Ação:** Scroll vertical.
- **Reação:** Uma "luz de scanner" horizontal desce pela tela.
- **Resultado:** Por onde a luz passa, o Blueprint se torna "Realidade" (Preenchido, sólido, iluminado).

---

## 3. CONTEÚDO (ETAPAS)

**ETAPA 01: IMERSÃO**
> Wireframe: "Dados Brutos"
> Realidade: "Visão Clara"

**ETAPA 02: ARQUITETURA**
> Wireframe: "Grid Matemático"
> Realidade: "Interface Fluida"

**ETAPA 03: ENGENHARIA**
> Wireframe: "Sintaxe de Código"
> Realidade: "Sistema Vivo"

---

## 4. ARQUITETURA TÉCNICA
- **Dual Layer System:** Dois contêineres HTML idênticos sobrepostos.
    - `.layer-wireframe`: `z-index: 1`, opacidade total.
    - `.layer-render`: `z-index: 2`, mascarada por `clip-path`.
- **Sync:** O scroll controla a porcentagem do `clip-path: inset(0 0 N% 0)`.

---