import { BasePlugin, PluginManifest, PluginTool } from "@phantasy/core";

export class UgamesUchessPlugin extends BasePlugin {
  readonly name = "games-chess";
  readonly version = "1.0.0";

  getManifest(): PluginManifest {
    return {
      name: this.name,
      version: this.version,
      description: "games-chess plugin for Phantasy",
      author: "Phantasy",
      license: "BUSL-1.1",
      repository: "https://github.com/phantasy-bot/plugin-games-chess",
    };
  }

  getTools(): PluginTool[] {
    return [];
  }

  async initialize(): Promise<void> {
    console.log("[UgamesUchessPlugin] Initialized");
  }
}

export default UgamesUchessPlugin;
