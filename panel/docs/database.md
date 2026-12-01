# Database

An optional MariaDB that the panel installs and runs for you. It is **off by default**.

Switch it on under **Update → Optional features → Database**. The panel downloads MariaDB (about 360 MB, checked against its published SHA-256) into its data folder, creates the storage and starts it. On hosts where it cannot download MariaDB (anything but Linux on x86_64), install `mariadb-server` with your package manager; the panel then runs its own copy of it with its own data folder.

- It listens on **127.0.0.1 only**, port 3307 (`MEOW_DB_PORT` changes it). Only programs on the same machine can connect.
- The panel keeps one internal account. Every database gets its own user with rights on that database only.
- Once MariaDB is installed and the feature is on, it stays on and cannot be switched off.

## Two kinds of databases

- **One per server**, `srv_<instance>`: open the **Database** page of an instance and create it. Only people who may change that instance's settings see it.
- **One for the whole network**, `network`: shared by every server, the right place for data several servers use. Only owners reach it. On an instance's Database page, switch to **Whole network**.

Each page shows host, port, database, user, password and a JDBC URL to give to a plugin that needs a database. **New password** replaces it; programs using the old one lose access until you update them.

## What you can do

The **Database** menu of the panel (owners) lists every database with its size and opens any of them. It and the API menu only show while the feature is switched on.

Create databases, create tables (column types, size, required, default, auto-increment, primary key), add and delete columns, browse rows page by page, add, edit and delete rows, and run SQL. Rows can only be edited in tables that have a primary key.

Deleting an instance does not delete its database; delete it on its Database page first if you want it gone.

The HTTP API reaches the same functions, see [api.md](api.md).

## Backups

The panel backs up all its databases once a day, while the servers keep running. The newest 14 backups are kept in the data folder under `database-backups`. The **Database** menu lists them; there you can also press **Back up now** and download a backup. Only owners and people who manage users can do that, because a backup holds every database.

A backup on the same machine does not help when the disk fails, so copy backups somewhere else now and then. Databases you created by hand outside the panel are not included.

To restore, stop the servers that use the database and load the file with the MariaDB client as `root`. The root password is in `~/.meowmarism-db.json`:

```
gunzip -c db-<date>.sql.gz | mariadb --protocol=tcp -h127.0.0.1 -P3307 -uroot -p
```

This replaces the tables in the backup. On a panel-installed MariaDB the client is in the data folder under `mariadb/server/bin`.

## Memory

On hosts with 16 GB of memory or more, the database caches 512 MB, otherwise 128 MB. `MEOW_DB_BUFFER_MB` sets another size. It applies the next time the database starts.
