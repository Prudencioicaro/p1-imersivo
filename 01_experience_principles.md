# 01_experience_principles.md
## Princípios de Experiência, Comportamento e Interação

---

## PROPÓSITO DESTE ARQUIVO

Este documento define **como o site se comporta**.

Não fala de estética.  
Não fala de layout.  
Não fala de tendências.

Ele estabelece as **leis de funcionamento da experiência**.

Se o `00_vision.md` define *o que este site precisa ser*,  
este arquivo define *como ele age em resposta ao usuário*.

Qualquer implementação que viole estes princípios
deve ser considerada **incorreta**, mesmo que seja visualmente atraente.

---

## PRINCÍPIO CENTRAL (IMUTÁVEL)

> **Este site é um sistema que responde ao usuário.**

Nada acontece sozinho.  
Nada acontece por tempo.  
Nada acontece por efeito.

Tudo acontece porque o usuário:
- rola
- move
- foca
- clica

O usuário é o gatilho.  
O site é a resposta.

---

## SCROLL = INPUT (REGRA ABSOLUTA)

O scroll **não é deslocamento visual**.  
O scroll é **controle de estado**.

### Regras obrigatórias
- O scroll controla o tempo das animações
- O scroll controla a revelação de informação
- O scroll controla a progressão narrativa

❌ Proibido:
- animações automáticas
- timelines independentes
- efeitos que ignoram o gesto do usuário

✔ Permitido:
- animações “scrubbed”
- transformações progressivas
- respostas proporcionais ao movimento

O usuário deve sentir:
> “Estou conduzindo o site.”

---

## ESTADOS, NÃO EFEITOS

Cada seção deve ser projetada como um **conjunto de estados**, não como um bloco animado.

### Estados mínimos obrigatórios

### 1. Estado Inicial
- Baixa densidade
- Silêncio visual
- Pouca informação
- Expectativa

### 2. Estado Ativo
- Conteúdo se revela gradualmente
- Camadas entram em relação
- Hierarquia se constrói

### 3. Estado Resolvido
- Informação clara
- Estrutura organizada
- Preparação para a próxima seção

Se uma seção não tiver estados claros,
ela não está bem definida.

---

## MOVIMENTO COM FUNÇÃO (NUNCA DECORATIVO)

Todo movimento deve responder claramente a uma pergunta:

> “O que este movimento comunica?”

Movimento pode:
- revelar hierarquia
- indicar progressão
- reforçar foco
- guiar leitura

Movimento **não pode**:
- entreter
- distrair
- ornamentar
- competir com o conteúdo

Se um movimento não comunica nada,
ele deve ser removido.

---

## PROFUNDIDADE REAL (DEPTH)

Profundidade não é parallax bonito.  
É **hierarquia espacial consciente**.

### Camadas obrigatórias
- Primeiro plano: texto e informação crítica
- Plano intermediário: estruturas e sistemas
- Plano de fundo: atmosfera e contexto

### Regras
- Cada camada se move em velocidade distinta
- Nenhuma camada cruza outra sem intenção
- Profundidade reforça leitura, não confunde

Se parecer efeito visual, falhou.  
Se parecer espaço real, acertou.

---

## TIPOGRAFIA COMO INTERFACE

Texto não é conteúdo passivo.  
Texto é **objeto funcional**.

A tipografia:
- ocupa espaço
- define ritmo
- estabelece hierarquia
- responde ao scroll

### Permitido
- reorganização de blocos
- mudança de peso
- variação de espaçamento
- deslocamento sutil

### Proibido
- letras pulando
- animações lúdicas
- efeitos chamativos
- texto como ornamento

Elegância vem do controle absoluto.

---

## RITMO GLOBAL DA EXPERIÊNCIA

O site deve alternar conscientemente entre:

- silêncio → densidade
- pausa → informação
- impacto → clareza

Nenhuma sequência longa de seções densas.  
Nenhuma sequência longa de seções vazias.

O ritmo deve conduzir,
não cansar.

---

## INTERAÇÕES BÁSICAS (PADRÃO ÚNICO)

### Hover
- Confirma interatividade
- Resposta mínima
- Nunca rouba atenção

### Clique
- Sempre contextual
- Nunca troca seca de página
- Preserva continuidade visual

### Navegação
- Fluida
- Previsível
- Sem saltos abruptos

---

## ACESSIBILIDADE E RESPONSABILIDADE

Excelência técnica inclui respeito.

### Regras obrigatórias
- Respeitar `prefers-reduced-motion`
- Garantir legibilidade sem animação
- Ajustar intensidade em dispositivos fracos
- Priorizar performance

Nada deve comprometer:
- clareza
- fluidez
- estabilidade

---

## O QUE ESTE ARQUIVO EXISTE PARA IMPEDIR

Este documento existe para impedir:

- efeitos vazios
- soluções genéricas
- animação sem intenção
- comportamento inconsistente
- estética sem função

Se algo parecer “legal” mas não obedecer a estes princípios,
ele deve ser descartado.

---

## FRASE DE CONTROLE

Antes de implementar qualquer interação, pergunte:

> “Isso responde diretamente a uma ação do usuário  
ou apenas adiciona movimento?”

Se não houver resposta clara,
**remova**.

---

## CONCLUSÃO

Este site não impressiona pelo excesso.  
Ele impressiona pelo **controle**.

Movimento aqui não é espetáculo.  
Movimento aqui é **prova de competência técnica**.

Este documento define o comportamento.  
Todo o resto deve obedecer.

