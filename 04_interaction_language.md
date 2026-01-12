04_interaction_language.md
Linguagem de Interação, Movimento e Comportamento Global
FUNÇÃO DESTE DOCUMENTO

Este documento define a gramática única de interação do site.

Ele existe para garantir que:

todas as seções se comportem como parte do mesmo sistema

não existam interações conflitantes

o site não pareça uma colagem de ideias

o movimento seja coerente, intencional e controlado

Este arquivo não trata de estética.
Ele trata de comportamento padronizado.

Se uma interação não estiver descrita aqui,
ela não deve existir.

PRINCÍPIO CENTRAL DA INTERAÇÃO

O site não executa animações.
O site responde a ações.

Toda interação deve partir de um gatilho claro:

scroll

hover

foco

clique

Nada acontece por tempo.
Nada acontece automaticamente.
Nada acontece “porque fica bonito”.

SCROLL COMO MECANISMO PRIMÁRIO

O scroll é o principal input do sistema.

Ele controla:

progressão narrativa

revelação de informação

transformação de hierarquia

ritmo da experiência

Regras obrigatórias

O scroll controla o tempo das animações

O scroll controla o início e o fim dos estados

O scroll nunca é ignorado

Proibido

scroll hijacking agressivo

snapping forçado

timelines independentes do gesto

O usuário deve sentir:

Estou conduzindo o site.

ESTADOS DE INTERAÇÃO (PADRÃO GLOBAL)

Todas as seções do site devem possuir estados claros.

Estado Inicial

Silencioso

Baixa densidade visual

Informação mínima

Estado Ativo

Conteúdo se revela gradualmente

Elementos se reorganizam

Hierarquia se constrói

Estado Resolvido

Mensagem clara

Estrutura organizada

Preparação para a próxima seção

Se uma seção não possui estados identificáveis,
ela está mal definida.

MOVIMENTO COM FUNÇÃO

Todo movimento precisa responder à pergunta:

O que este movimento comunica?

Movimento pode:

guiar leitura

indicar progressão

reforçar foco

revelar hierarquia

Movimento não pode:

distrair

competir com o conteúdo

ornamentar

existir por estilo

Se não comunica nada, deve ser removido.

PROFUNDIDADE E CAMADAS (DEPTH)

Profundidade não é efeito visual.
É hierarquia espacial consciente.

Camadas padrão

Primeiro plano: tipografia e informação crítica

Plano intermediário: estruturas e elementos de apoio

Plano de fundo: atmosfera e contexto

Regras

Cada camada possui velocidade distinta

Nenhuma camada cruza outra sem intenção

Profundidade reforça leitura, não confunde

Se parecer parallax genérico, falhou.

TIPOGRAFIA COMO ELEMENTO INTERATIVO

Texto não é conteúdo passivo.
Texto é elemento funcional do sistema.

Permitido

reorganização de blocos

variação de peso

mudanças sutis de escala

deslocamento controlado

Proibido

letras pulando

animações lúdicas

efeitos chamativos

texto como ornamento

A tipografia deve:

ocupar espaço

definir ritmo

conduzir a leitura

HOVER (INTERAÇÃO SECUNDÁRIA)

Hover existe para confirmar interatividade, não para chamar atenção.

Regras

Resposta sutil

Mudanças mínimas

Nunca competir com o conteúdo

Hover exagerado quebra a elegância.

CLIQUE (TRANSIÇÃO)

Clique nunca é uma troca seca de página.

Toda navegação deve:

preservar contexto

manter continuidade visual

respeitar o ritmo do site

Transição é parte da experiência,
não um detalhe técnico.

RITMO GLOBAL

O site deve alternar conscientemente entre:

silêncio e densidade

pausa e informação

impacto e clareza

Nenhuma sequência longa de seções densas.
Nenhuma sequência longa de seções vazias.

Ritmo errado gera cansaço.

ACESSIBILIDADE E RESPONSABILIDADE

Excelência técnica inclui cuidado.

Regras obrigatórias

Respeitar prefers-reduced-motion

Garantir leitura sem animação

Ajustar intensidade em dispositivos fracos

Priorizar performance

Nada deve comprometer:

clareza

fluidez

estabilidade

O QUE ESTE DOCUMENTO EXISTE PARA EVITAR

Este arquivo existe para impedir:

efeitos vazios

interações inconsistentes

animação sem função

soluções genéricas

decisões isoladas

Se algo parecer “legal” mas não obedecer a estas regras,
não deve ser implementado.

FRASE DE CONTROLE

Antes de criar qualquer interação, pergunte:

Isso responde claramente a uma ação do usuário
ou apenas adiciona movimento?

Se não responde, remova.

CONCLUSÃO

Este site não impressiona pelo excesso.
Ele impressiona pelo controle absoluto.

Movimento aqui não é espetáculo.
Movimento aqui é prova de competência técnica.

Este documento define a linguagem.
Todo o resto deve obedecer.