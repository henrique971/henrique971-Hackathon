# 🎭 Casos de Uso

## Atores
| Ator | Descricao |
|------|-----------|
| Usuário | Pessoa que usa a plataforma para monitorar o uso digital |
| Sistema | Módulo automatizado de monitoramento, cálculo e notificações |

---

## Casos de Uso do Usuário

### UC-01 Fazer Login / Cadastro
Ator: Usuário
O usuário cria uma conta ou autentica-se na plataforma.
Fluxo: Acessa tela inicial > escolhe Criar Conta ou Entrar > preenche email e senha > sistema redireciona ao painel.

### UC-02 Visualizar Painel
Ator: Usuário
Visualiza resumo do uso digital do dia: tempo total, sites mais acessados, pontos acumulados, metas do dia.

### UC-03 Iniciar Sessão de Foco
Ator: Usuário
Define duração (ex: 25 min), seleciona sites a bloquear, confirma.
Sistema ativa bloqueios e inicia cronômetro. Ao concluir, recebe pontos.

### UC-04 Visualizar Estatísticas
Ator: Usuário
Consulta histórico de uso por dia/semana/mês com gráficos por site/categoria.

### UC-05 Adicionar Limite de Uso
Ator: Usuário | Pré-condição: dentro da janela de edição
Informa domínio (ex: instagram.com) e tempo limite (ex: 30 min/dia). Sistema salva e ativa monitoramento.

### UC-06 Editar Limite de Uso
Ator: Usuário | Pré-condição: dentro da janela de edição
Seleciona limite existente, altera valor e salva.

### UC-07 Excluir Limite de Uso
Ator: Usuário | Pré-condição: dentro da janela de edição
Seleciona limite e confirma exclusão.

### UC-08 Definir Bloqueio Permanente
Ator: Usuário
Adiciona domínio com opção "Bloqueio Permanente". Sistema bloqueia acesso indefinidamente.

### UC-09 Definir Limite Diário
Ator: Usuário
Variação do UC-05 com foco em tempo por dia.

### UC-10 Visualizar Pontos
Ator: Usuário
Acessa aba Recompensas: total de pontos, histórico de ganhos, itens disponíveis para resgate.

---

## Casos de Uso do Sistema

### UC-S01 Verificar Limites as 23:59
Sistema verifica quais metas foram cumpridas e prepara reset para o dia seguinte.

### UC-S02 Calcular Pontos
Ao fim de sessões de foco ou ao verificar limites, calcula pontos a conceder.

### UC-S03 Atualizar Pontuação Total
Adiciona pontos calculados ao saldo total do usuário.

### UC-S04 Enviar Aviso de 10 Minutos
Quando restam 10 minutos do limite diário de um site, envia notificação ao usuário.

### UC-S05 Exibir Mensagem de Bloqueio
Ao atingir o limite, substitui acesso ao site por mensagem reflexiva de conscientização.

---

## Ligações Usuário -> Sistema

O usuário interage com UC-01 a UC-10.
O Sistema executa UC-S01 a UC-S05 automaticamente.
