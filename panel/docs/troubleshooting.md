# Troubleshooting

## A server does not start

Open its **Console**. The panel writes the reason there. Common ones:

- **Wrong Java version.** Open Manage, Startup, and install the Java it asks for.
- **Port in use.** Change the port (`server-port` under Settings, for a proxy `bind` in `velocity.toml`) or stop the other program.

## The panel of a server is not reachable

The API answers "the instance panel did not answer" or lists the panel as `unreachable`. Wait a short moment after an update. If it stays that way, look at the service log:

```
sudo journalctl -u meowmarism -n 100
```

A Minecraft process left over from before can keep its port busy. Stop that process, then start the server from the panel.

## Linking to a proxy fails

- Start the proxy and each server once before linking them.
- Only Paper and Purpur 1.19 or newer can be linked.
- Restart everything the panel lists after **Apply**.

## The panel is not reachable from another computer

Check the firewall for the panel port and the service with `sudo systemctl status meowmarism`.

## Still stuck?

Open an issue on GitHub with the message you see.
