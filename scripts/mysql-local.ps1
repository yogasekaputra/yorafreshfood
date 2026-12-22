$base = (Resolve-Path "$PSScriptRoot/../storage/mysql-local").Path
Start-Process -WindowStyle Hidden -FilePath "$base/mysql-8.4.11-winx64/bin/mysqld.exe" -ArgumentList @('--no-defaults','--mysqlx=OFF','--bind-address=127.0.0.1','--port=34306',("--datadir=$base/data"))
