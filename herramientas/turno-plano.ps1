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
& $claude --permission-mode auto '/turno-plano'
