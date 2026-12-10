# Turno diario de El Plano del Golpe (D-32). Lo lanza Windows al iniciar sesion, desde el acceso directo
# "Legion - El Plano del Golpe" de la carpeta Inicio del usuario (shell:startup).
# Abre una ventana de Claude Code en modo auto con /turno-plano, una vez al dia: si el turno de hoy ya corrio
# (ultimo_turno de datos/plano-del-golpe/calendario.json), no hace nada.
# Para apagarlo: borrar el acceso directo de shell:startup.
$ErrorActionPreference = 'Stop'
$raiz = Split-Path -Parent $PSScriptRoot
Set-Location -LiteralPath $raiz
$cal = Join-Path $raiz 'datos\plano-del-golpe\calendario.json'
$hoy = (Get-Date).ToString('yyyy-MM-dd')
if (Test-Path -LiteralPath $cal) {
    $c = [IO.File]::ReadAllText($cal, (New-Object Text.UTF8Encoding $false)) | ConvertFrom-Json
    if ($c.ultimo_turno -and ([string]$c.ultimo_turno).StartsWith($hoy)) {
        Write-Host "El turno de El Plano del Golpe de hoy ($hoy) ya corrio. Nada que hacer."
        Start-Sleep -Seconds 8
        exit 0
    }
}
Write-Host 'Turno de El Plano del Golpe: arranca en 1 minuto (deja que la red se conecte).'
Start-Sleep -Seconds 60
$claude = Join-Path $env:USERPROFILE '.local\bin\claude.exe'
if (-not (Test-Path -LiteralPath $claude)) { Write-Host "No encuentro Claude Code en $claude"; Start-Sleep -Seconds 30; exit 1 }
# Sin ventana de chat: el 2026-12-10 la sesion interactiva abrio con la caja vacia y el turno nunca arranco.
# -p corre el turno de una vez y escribe el informe al final; el registro queda en %TEMP%\legion-turno-plano.log
$log = Join-Path $env:TEMP 'legion-turno-plano.log'
Write-Host "Turno corriendo (puede tardar de 30 minutos a 2 horas si produce un video). No cierres esta ventana."
Write-Host "Registro: $log"
"=== $(Get-Date -Format s) ===" | Out-File -FilePath $log -Append -Encoding utf8
# Con -p, Claude Code detiene los subagentes que siguen corriendo 10 minutos despues de su ultima respuesta
# (el 2026-12-10 corto las escenas de en-loomis-fargo a la mitad). 0 = esperarlos siempre.
$env:CLAUDE_CODE_PRINT_BG_WAIT_CEILING_MS = '0'
# Los avisos de reglas de permisos (pueden traer claves de otros proyectos) no se muestran ni se guardan
& $claude -p 'Invoca la skill turno-plano y sigue todos sus pasos, de principio a fin.' --permission-mode auto 2>&1 |
    ForEach-Object { [string]$_ } | Where-Object { $_ -notmatch 'Permission allow rule' } | Tee-Object -FilePath $log -Append
Write-Host ''
Write-Host 'Turno terminado. Esta ventana se puede cerrar.'
Read-Host 'Enter para cerrar'
