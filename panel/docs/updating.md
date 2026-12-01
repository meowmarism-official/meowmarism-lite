# Updating

Open **Update** and press **Update now**. A dot on the menu entry shows that a newer release exists.

## Your servers go down briefly

Running servers are stopped, the update is installed and they are started again. This also happens for updates of the core only. There is no update without downtime, because each server runs as a child of its instance panel.

The [start order](servers.md) is respected: servers that need others stop first, and on the way up each group has to be ready before the next one starts.

## Safety net

1. The download is checked before anything changes.
2. The new version is started on a spare port. If it does not answer, the old version stays.
3. The old version is kept until the new one has run without problems for a minute.
4. If the new version keeps crashing on startup, the old one comes back.

The Update page tells you when a rollback happened. An update replaces only the panel program; servers, backups, accounts and settings stay.

## From the terminal

Run the installer again and choose Update.
