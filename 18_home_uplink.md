# 18_home_uplink.md
## Seção 07: The Uplink — Transmissão de Dados (Contato)

---

## 1. INTENÇÃO NARRATIVA
Esta não é uma seção de "Fale Conosco". É um terminal de **Uplink**.
O usuário não está "mandando uma mensagem"; ele está **submetendo dados para uma missão**.
A interface deve parecer uma projeção holográfica de um painel de controle (HUD) flutuando no espaço, aguardando input do operador.

---

## 2. MECÂNICA: "LOCK & KEY" (HEURÍSTICA DE RECOMPENSA)
O objetivo é gerar curiosidade e valor sobre o canal de WhatsApp.

**Estado 1: Bloqueado (Default)**
- O usuário vê o formulário de dados.
- Ao lado do botão de envio, existe um indicador visual de "Canal Seguro (WPP)" em estado **OFF/LOCKED** (cinza, opacidade baixa, ícone de cadeado ou sinal fraco).
- Mensagem implícita: "O canal direto existe, mas você precisa se identificar primeiro."

**Ação: Envio (Uplink)**
- Botão: `[ INICIAR_UPLINK ]`
- Feedback: Barra de progresso técnica. Texto: `> CRIPTOGRAFANDO PACOTES...`
- **Regra de Progresso:** A barra de upload conta apenas os pacotes essenciais (Nome, Email, Empresa). O campo MSG é opcional e não afeta o cálculo de "100% Completo".

**Estado 2: Desbloqueado (Sucesso)**
- Barra atinge 100%.
- Efeito sonoro de sucesso (se áudio on).
- O indicador "Canal Seguro" acende (Verde/Ciano).
- O formulário desaparece (retrai).
- Novo Botão Principal surge: `[ ACESSAR_CANAL_PRIORITÁRIO_WPP ]`.

---

## 3. CAMPOS DE DADOS (INPUTS)
Estética de linha de comando. Sem caixas brancas. Apenas uma linha inferior brilhante e o label mono.

1. `ID:` (Nome) - **OBRIGATÓRIO**
2. `FREQ:` (Email) - **OBRIGATÓRIO**
3. `DATA:` (Empresa) - **OBRIGATÓRIO**
4. `MSG:` (Detalhes) - *OPCIONAL*

---

## 4. COMPORTAMENTO VISUAL (HOLOGRAMA)
- **Fundo:** Vidro fosco (Blur) com bordas sutis.
- **Interação:** Ao focar num campo, ele brilha e talvez sofra um leve "shift" de cor (glitch sutil).
- **Posição:** Centralizado verticalmente e horizontalmente. Flutuando sobre a galáxia (que deve estar mais lenta e escura aqui).

---
