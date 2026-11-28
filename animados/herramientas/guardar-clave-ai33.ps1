# guardar-clave-ai33.ps1 - Guarda la clave de la API de AI33 (OpenSpeaker) FUERA del proyecto.
#
# La ejecuta una persona en su propia ventana de PowerShell (no desde Claude), desde la
# carpeta del proyecto:
#   powershell -NoProfile -ExecutionPolicy Bypass -File animados\herramientas\guardar-clave-ai33.ps1
#
# La clave se pega sin que se vea en pantalla y queda en
# %USERPROFILE%\.legion\ai33\clave.txt. No se sube a GitHub, no se pega en el chat y
# ningun agente la lee: solo la usa animados/herramientas/voz.mjs para pedir la voz.

$ErrorActionPreference = 'Stop'
[Net.ServicePointManager]::SecurityProtocol = [Net.ServicePointManager]::SecurityProtocol -bor [Net.SecurityProtocolType]::Tls12
$dir = Join-Path $env:USERPROFILE '.legion\ai33'
New-Item -ItemType Directory -Force -Path $dir | Out-Null

$segura = Read-Host 'Pega la clave de AI33 con CLIC DERECHO (no se ve al pegarla; Ctrl+V no sirve aqui) y presiona Enter' -AsSecureString
$ptr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($segura)
try {
  $clave = [Runtime.InteropServices.Marshal]::PtrToStringBSTR($ptr).Trim()
} finally {
  [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($ptr)
}
if (-not $clave) {
  Write-Host 'No se guardo nada: la clave quedo vacia.'
  exit 1
}
if ($clave -match '[\x00-\x1F\x7F]' -or $clave.Length -lt 20) {
  Write-Host 'No se guardo nada: no llego la clave (si pegaste con Ctrl+V, llega solo la tecla). Vuelve a correrlo y pega con clic derecho.'
  exit 1
}

$archivo = Join-Path $dir 'clave.txt'
[IO.File]::WriteAllText($archivo, $clave, (New-Object Text.UTF8Encoding $false))
Write-Host "Listo: clave guardada en $archivo"

# Comprobacion: pide los creditos (sin mostrar la clave).
try {
  $c = Invoke-RestMethod -Uri 'https://api.ai33.pro/v1/credits' -Headers @{ 'xi-api-key' = $clave }
  Write-Host ("La clave funciona. Creditos: {0}" -f $c.credits)
} catch {
  Write-Host 'No pude comprobar la clave. Revisa que este completa.'
  exit 1
}
