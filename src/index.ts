import { BasePlugin, type PluginTool } from "@phantasy/agent/plugins";

export class GamesChessPlugin extends BasePlugin {
  name = "games-chess";
  version = "2.0.0";
  description = "Chess game plugin for Phantasy companions.";

  protected displayName = "Games Chess";
  protected category = "games";
  protected tags = ["chess","games","play","companion"];
  protected permissions = [];
  protected workspace = "character" as const;
  protected extensionKind = "behavior" as const;
  protected adminSurface =   {
    "tabId": "games-chess",
    "label": "Games Chess",
    "section": "character",
    "workspace": "character",
    "kind": "generic",
    "keywords": [
      "chess",
      "games",
      "play",
      "companion"
    ]
  } as const;
  protected configSchema =   {
    "type": "object",
    "properties": {
      "enabled": {
        "type": "boolean",
        "default": true
      }
    }
  };

  getTools(): PluginTool[] {
    return [];
  }
}

export default GamesChessPlugin;
