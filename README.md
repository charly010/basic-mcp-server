## Utiliser le serveur dans VS Code

Ouvrir le dossier `UdemyMCP` dans VS Code. La configuration du projet ajoute
automatiquement `server-mcp-basic` à la liste des serveurs MCP.

1. Ouvrir la palette avec `Cmd+Shift+P`.
2. Exécuter `MCP: List Servers`, puis sélectionner `server-mcp-basic`.
3. Choisir `Start Server` si le serveur n'est pas déjà démarré.
4. Dans Copilot Chat, ouvrir la liste des outils et activer les outils du serveur
   (`ping-server` et `reverse-word`).

Node.js et npm doivent être installés. Au premier démarrage, `npx` télécharge
`tsx` si nécessaire.

## Tester avec MCP Inspector

Pour lancer le serveur avec l'inspecteur MCP :

```sh
npx -y @modelcontextprotocol/inspector npx -y tsx main.ts
```