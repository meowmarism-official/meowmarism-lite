# Accounts and permissions

## Owner and members

The owner is created by the installer and can do everything. Add members under **Manage users**. Each member has a default set of rights for all servers, which you can change per server.

| Right on a server | Allows |
|---|---|
| View | see the server |
| Console & players | run any server command and moderate players |
| Start / stop | start, stop and restart |
| Files | file manager, extra JVM arguments, Java binary |
| Mods | install and change mods and plugins |
| Backups | create, restore and delete backups |
| Settings | server settings, startup, scheduler, automation, categories |
| Remove instance | delete the server |

Panel-wide rights are managing users, creating servers and updating the panel.

## Granting rights

Only the owner can give the right to manage users. A member who manages users can only give rights they have themselves; anything more is removed when saving.

## Important

Servers run as the same system user as the panel. The **Files**, **Mods** and **Settings** rights let someone make a server run their own code, so treat them like administrator access to the machine. Run the panel under a user without sudo.

## Login protection

Repeated wrong passwords are slowed down per address and user name, up to a lock of 15 minutes. To reset a forgotten owner password, run the installer again and choose More options, then Owner reset.
