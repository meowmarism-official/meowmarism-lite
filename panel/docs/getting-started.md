# Getting started

meowmarism LITE runs your Minecraft servers on your own machine and manages them in the browser.

## The panel

One **controller** serves the panel on one port (8090 unless you chose another). Every server gets its own small **instance panel** that starts and stops the Minecraft process. The menu on the left holds the server list, users, settings, system information, these docs and updates. The API and Database menus appear when those features are switched on.

## Create your first server

1. Open **Server** and press **+**.
2. Pick a name, the software, the version, a port and the memory.
3. Wait for the progress view to finish. The panel downloads the server and, if needed, the right Java version.
4. Open the server and press **Start**. It is ready when the overview turns green.

## Good to know

- Players connect to the port of the server, not to the panel port. Open it in your firewall.
- Switch on **Autostart** under Manage, Startup, if a server should start together with the panel.
- Opening the panel from the internet needs HTTPS in front of it, see the README on GitHub.

## Next

- [Servers](servers.md)
- [Proxy and network](proxy.md)
- [Accounts and permissions](accounts.md)
