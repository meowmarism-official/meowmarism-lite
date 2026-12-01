# Servers

## Software

| Software | Extensions |
|---|---|
| Vanilla | none |
| Paper, Purpur | plugins |
| Fabric, Forge, NeoForge | mods |
| Velocity (proxy) | plugins |

## Categories

Group the server list with categories, for example lobbies and game servers. Press the **☰** button on a server card and enter a name. Servers with the same name are listed together, and you can open and close each category. Leave the name empty to remove it. Which categories are closed is remembered in your browser. This needs the Settings right on the server.

## Startup

Open a server, then **Manage**. The Startup card holds memory, JVM flags, the Java binary, CPU and RAM limits and **Autostart**. Changes apply the next time the server starts.

## Start order

On **Manage**, the Start order card sets which servers this one needs. Those start before it and stop after it, also when the panel is updated. For example, tick the standby proxy on the main proxy, so the main proxy stops first. Two servers cannot need each other.

## The pages of a server

| Page | What it does |
|---|---|
| Overview, Performance | live status and charts |
| Console | output and commands |
| Players, Access | players, whitelist, operators, bans |
| Settings | `server.properties` and the server icon |
| Mods | installed files, Modrinth search and updates |
| Files | browse and edit the server folder |
| Backups, Scheduler, Automation | backups, timed tasks, crash restart, sleep mode |
| Manage | startup, start order, templates, software upgrade, delete |

## Upgrading the software

On **Manage**, the Server software card upgrades Minecraft or the loader. Stop the server first. A world backup is taken before anything changes, and **Roll back** restores the old version.

## Templates

On **Manage**, the Template card saves a stopped server as a template: software, plugins or mods, configs and, if you want, the world. Build new servers from it on the Network page of a proxy, or with the [HTTP API](api.md).

## Deleting

Delete a server on **Manage**. You choose whether its folder and backups are deleted too. Its database is not deleted with it.
