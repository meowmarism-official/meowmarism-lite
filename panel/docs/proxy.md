# Proxy and network

A Velocity proxy lets players join one address and move between several servers.

## Set it up

1. Create a server with the software **Velocity** and start it once, so it writes its configuration.
2. Create your Paper or Purpur servers (Minecraft 1.19 or newer) and start each once.
3. Open the proxy, then **Network**. Tick the servers and choose the **entry server**, where players join first.
4. Press **Apply** and restart what the panel lists.

Players now connect to the port of the proxy.

## What the panel changes

On the proxy it writes the server list and switches on modern forwarding with a shared secret. On each linked server it sets up that secret, sets `online-mode=false` and makes the server listen on `127.0.0.1` only, so nobody can join it directly. Removing a server from the network undoes this.

Fabric, Forge and NeoForge servers need a forwarding mod, which the panel does not set up.

## Seeing the network

The proxy card in the server list shows the linked servers with a status dot, and the Network page shows the status of each. Servers you added to `velocity.toml` by hand that are not panel servers are not listed.

## Forced hosts

Send players who join through a certain address straight to one server, for example `build.example.com` to your building server.

## New servers from a template

Save a server as a template (Manage, Template). On the Network page of the proxy, press **Add server** next to the template. The new server is built and linked in one step, which is handy for more lobbies.

## Stop order

If one proxy has to keep running longer than another, set it under [Servers](servers.md), Start order.
