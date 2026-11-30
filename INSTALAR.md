# Instalar o MCP da Resgata.ai

O piloto remoto usa o endereço `https://mcp.resgata.ai/mcp` e a conta corporativa do titular autorizado. A abertura
de cada aplicativo exige a API publicada e uma matrícula individual. O acesso do Mac provisionado continua disponível
pelo [guia de uso local](docs/LOCAL.md).

## 1. Antes de começar

O administrador confere a identidade da conta na plataforma de trabalho e confirma a abertura da matrícula para o
aplicativo escolhido. A conta do painel precisa dos papéis de acesso ao MCP e leitura de BI. O mesmo e-mail pode
aparecer em dois workspaces. Confira o nome da organização na própria plataforma de IA.

## 2. Escolha o cliente de trabalho

- **Claude.ai Team ou Enterprise.** No menu do perfil, selecione a organização autorizada. O administrador adiciona
  o conector em **Organization settings → Connectors**, com a identidade publicada do cliente e autenticação individual.
  Nesse workspace, o titular escolhe **Connect** e segue o login da Resgata. [Guia da Anthropic](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp)
- **Claude Code Team ou Enterprise.** No projeto corporativo, abra `/status` e confira **Organization**. O administrador
  configura o servidor HTTP no escopo desse projeto com um nome distinto de qualquer conexão local que já exista.
  Na sessão interativa, abra `/mcp`, escolha o servidor do piloto e inicie a autenticação. [Organização no Claude Code](https://code.claude.com/docs/en/chrome#extension-signed-in-to-a-different-organization)
- **Codex Business ou Enterprise.** Use um perfil corporativo separado. O administrador informa o ID do workspace e
  restringe o login desse perfil com `forced_login_method = "chatgpt"` e `forced_chatgpt_workspace_id`. Depois de
  confirmar a sessão de trabalho, configure o servidor HTTP no projeto e autentique com `codex mcp login resgata-piloto`
  nesse mesmo perfil. [Autenticação do Codex](https://developers.openai.com/codex/auth/)

## 3. Aprovar a conexão

Após o login, confira o aplicativo e as permissões na tela de consentimento. Ao aprovar, a próxima página exibe a
impressão digital SHA-256 dessa conexão. Confira-a com o administrador pelo canal corporativo e escolha
**Concluir no aplicativo**. A matrícula cria uma conexão sem ferramentas até o administrador conferir o recibo,
autorizar esse grant e fechar a matrícula. Cada aplicativo tem seu próprio recibo.

## 4. Conferir o acesso

O cliente aprovado apresenta três ferramentas.

- `resgata_quem_sou` mostra os dados verificados do próprio titular.
- `resgata_capacidades` lista o que esse grant pode consultar.
- `bi_hoje` traz os indicadores agregados do dia no fuso de São Paulo.

Para desconectar, abra **Perfil → Integrações de IA** no painel, selecione o seu grant do piloto e confirme.
A revogação vale para tokens já emitidos em até 30 segundos e a renovação passa a retornar `invalid_grant`.
Uma reconexão precisa de nova matrícula. Durante o aceite, o titular revoga somente uma conexão criada para esse teste.
O roteiro completo relaciona a prova de cada workspace e o que registrar. [Aceite por aplicativo](docs/aceite/inc1.md)

## 5. Testar sem conta (modo demonstração)

Roda o servidor na sua máquina com dados 100% sintéticos, envios simulados e um login de demonstração que entra sozinho
com um usuário fictício. Não usa nenhuma credencial e se recusa a subir se encontrar variáveis de produção. A única
busca externa é a dos documentos públicos de identificação do Claude e do Codex, feita quando um cliente conecta.

Requisito: Bun 1.3.12 ou mais novo.

```bash
git clone https://github.com/resgataai/resgata-mcp.git && cd resgata-mcp
bun install --frozen-lockfile --ignore-scripts
bun run dev:demo
```

O servidor fica em `http://localhost:8080/mcp` (outra porta: `PORT=8090 bun run dev:demo`). Para conferir que está no
ar, abra `http://localhost:8080/.well-known/oauth-protected-resource/mcp`.

Os testes automatizados (`bun run test`) fazem, contra o modo demonstração, o caminho completo de um cliente: login,
tela de autorização, token, lista de ferramentas, chamadas, renovação e dois usuários em paralelo. Conectar o Claude
Code ou o Codex ao endereço local ainda será conferido no aceite.

## Fontes

- Claude, conector por URL: https://claude.com/docs/connectors/custom/remote-mcp
- Claude, autenticação de conectores: https://claude.com/docs/connectors/building/authentication
- Claude Code e MCP: https://code.claude.com/docs/en/mcp
- Codex e MCP: https://learn.chatgpt.com/docs/extend/mcp?surface=cli
- Ajuda local dos clientes: `claude mcp --help`, `claude mcp add --help`, `codex mcp --help`, `codex mcp add --help`,
  `codex mcp login --help`
