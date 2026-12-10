# Herramienta del Publicador (Agente 03 de la Legion). Acciones:
#   estado
#       -> JSON con cada cuenta de cada plataforma: activa en config.json, credenciales, si el token funciona y su nombre
#   subir -Plataforma <p> -Datos <envio.json> [-Simular]
#       -> valida el envio y sube el clip a la cuenta que diga el envio ("cuenta"; sin ella, principal).
#          Con -Simular solo valida (no usa la red). Guarda <envio>.resultado.json junto al envio y nunca sube dos
#          veces el mismo envio, ni el mismo video a dos cuentas de la misma plataforma.
#          YouTube sigue el manual (legion/03-publicador/manual-youtube.md, D-22): el envio pasa antes las reglas del
#          manual (aviso educativo, 25 etiquetas, decisiones de audiencia, IA y promocion, canal_id, miniatura) y el
#          video SIEMPRE sube privado (estado "subido_privado"). Se publica o se programa despues, con completar.
#   revisar -Plataforma youtube -Datos <envio.json>
#       -> solo comprueba un envio contra el manual de YouTube, sin usar la red. Sirve tambien antes de subir a mano
#          por YouTube Studio (el "archivo" puede ser una ruta absoluta, p. ej. en Descargas).
#   completar -Plataforma youtube -Datos <envio.json>
#       -> termina una subida de YouTube (manual sec. 17.2): espera a que YouTube procese el video, pone la miniatura
#          aprobada, comprueba que en YouTube quedo lo aprobado (canal, titulo, aviso, etiquetas, audiencia, IA) y
#          solo entonces lo hace publico o lo programa ("programado": status.publishAt), segun el envio.
#          Si ya estaba programado y el envio trae otra hora, lo reprograma (vuelve a comprobar todo antes).
#          Con -NuevaMiniatura vuelve a poner la miniatura del envio en un video privado o programado (p. ej. tras
#          cambiarla por la de los protagonistas dibujados); comprueba todo otra vez y deja la misma hora.
#   videos -Plataforma youtube [-Cuenta <alias>]
#       -> JSON con los videos del canal (tambien los privados y los programados): titulo, privacidad, hora programada,
#          vistas, me gusta y comentarios.
#          Sirve para no volver a subir lo que el usuario ya subio a mano.
#   comprobar -Plataforma <p> -IdPublicacion <id> [-Cuenta <alias>]
#       -> estado del procesamiento en la plataforma (en Instagram publica el contenedor cuando ya esta listo)
#   panel [-SinRed]
#       -> lee las vistas de lo publicado (salvo con -SinRed), las guarda en datos/publicador/metricas.json y escribe
#          salidas/publicador/panel.html: por cada pieza, cuantas versiones tiene, donde se publico y cuanto trajo;
#          y el uso de cada cuenta.
#   metricas [-SinEnviar]
#       -> avance hacia la monetizacion de cada canal de YouTube autorizado en esta PC (raiz y todos los espacios):
#          suscriptores, vistas, horas de videos largos en 12 meses y vistas de Shorts en 90 dias (YouTube Analytics).
#          Lo escribe en Mission Control (coleccion metricas, pestana Monetizacion) salvo con -SinEnviar.
#   autorizar -Plataforma <p> [-Cuenta <alias>] [-ClienteDe <alias>]
#       -> SOLO LA EJECUTA EL USUARIO, en su propia ventana de PowerShell: pide los datos de la app,
#          abre el navegador si hace falta y guarda las credenciales fuera del proyecto.
#          YouTube: con -ClienteDe usa la app de Google de otra cuenta ya autorizada en esta PC (sin pegar sus datos),
#          y si en el navegador se elige un canal distinto del canal_id de config.json, no guarda nada.
# Plataformas: youtube, tiktok, instagram, facebook. Requisitos de cada una: legion/03-publicador/plataformas.md
# Cuentas: cada plataforma admite varias, declaradas en config.json -> plataformas.<p>.cuentas. "principal" es la de siempre.
# Espacios: si la PC tiene espacio.local.json en la raiz ({ "espacio": "lalo" }), todo se lee y se escribe en
#   espacios/lalo/ (su legion/03-publicador/config.json, sus datos/ y sus salidas/). Sin ese archivo, en la raiz.
# Uso: powershell -NoProfile -ExecutionPolicy Bypass -File legion/03-publicador/publicar.ps1 <accion> ...

param(
    [Parameter(Mandatory = $true, Position = 0)][ValidateSet('estado', 'subir', 'revisar', 'completar', 'videos', 'comprobar', 'panel', 'metricas', 'autorizar')][string]$Accion,
    [ValidateSet('youtube', 'tiktok', 'instagram', 'facebook')][string]$Plataforma,
    [string]$Datos,
    [string]$IdPublicacion,
    [string]$Cuenta,
    [string]$ClienteDe,
    [switch]$Simular,
    [switch]$SinRed,
    [switch]$SinEnviar,
    [switch]$NuevaMiniatura
)

$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

$raiz = (Resolve-Path (Join-Path $PSScriptRoot '..\..')).Path
$utf8 = New-Object Text.UTF8Encoding $false
$cultura = [Globalization.CultureInfo]::InvariantCulture
$plataformas = 'youtube', 'tiktok', 'instagram', 'facebook'

function LeerJson([string]$ruta) { [IO.File]::ReadAllText($ruta, $utf8) | ConvertFrom-Json }
function EscribirJson([string]$ruta, $obj) { [IO.File]::WriteAllText($ruta, (ConvertTo-Json -InputObject $obj -Depth 8), $utf8) }
function Ahora { (Get-Date).ToString("yyyy-MM-dd'T'HH:mm:sszzz") }
function Campo($obj, [string]$nombre) { if ($obj -and $obj.PSObject.Properties[$nombre]) { $obj.$nombre } else { $null } }
function Salir($obj, [bool]$ok) {
    Write-Output (ConvertTo-Json -InputObject $obj -Depth 8)
    if ($ok) { exit 0 } else { exit 1 }
}

# --- Espacio: una linea de contenido con su propio config.json, sus datos y sus salidas en espacios/<nombre>/ ---
# Cada PC dice en cual trabaja con espacio.local.json, en la raiz del proyecto (no se sube a GitHub).
# Sin ese archivo se trabaja en la raiz, como siempre. $prefijo es lo que se antepone a las rutas relativas.
# Excepcion para una sola ejecucion: la variable de entorno LEGION_ESPACIO manda sobre el archivo ('raiz' = sin espacio).
# Sirve para que la PC de un espacio publique los videos del Narrador de una cuenta de la raiz (p. ej. robos) sin
# tocar espacio.local.json, que seguiria valiendo para los loops que corren a la vez en otras ventanas.
$espacio = ''
$origenEspacio = 'espacio.local.json'
$rutaEspacio = Join-Path $raiz 'espacio.local.json'
if ($env:LEGION_ESPACIO) {
    $espacio = ([string]$env:LEGION_ESPACIO).Trim()
    if ($espacio -eq 'raiz') { $espacio = '' }
    $origenEspacio = 'LEGION_ESPACIO'
}
elseif (Test-Path -LiteralPath $rutaEspacio) { $espacio = ([string](Campo (LeerJson $rutaEspacio) 'espacio')).Trim() }
if ($espacio -and $espacio -notmatch '^[a-z0-9][a-z0-9-]{0,30}$') { throw "${origenEspacio}: nombre de espacio no valido ('$espacio'). Solo minusculas, numeros y guiones." }
$raizDatos = if ($espacio) { Join-Path $raiz "espacios\$espacio" } else { $raiz }
$prefijo = if ($espacio) { "espacios/$espacio/" } else { '' }
$dondeTrabaja = if ($espacio) { "el espacio $espacio ($origenEspacio)" } elseif ($env:LEGION_ESPACIO) { 'la raiz del proyecto (LEGION_ESPACIO=raiz)' } else { 'la raiz del proyecto, sin espacio' }
$rutaConfig = Join-Path $raizDatos 'legion\03-publicador\config.json'
if (-not (Test-Path -LiteralPath $rutaConfig)) { throw "Falta $($prefijo)legion/03-publicador/config.json. Esta PC trabaja en $dondeTrabaja." }
function Dentro([string]$ruta, [string]$carpeta) { $ruta.StartsWith($carpeta.TrimEnd('\') + '\', [StringComparison]::OrdinalIgnoreCase) }
# Una ruta (un envio o un video) es de esta PC si cae en su espacio; en la raiz, si no cae en ningun espacio
function EsDeAqui([string]$ruta) { if ($espacio) { Dentro $ruta $raizDatos } else { -not (Dentro $ruta (Join-Path $raiz 'espacios')) } }

$config = LeerJson $rutaConfig
$rutaCred = [Environment]::ExpandEnvironmentVariables($config.credenciales)
$graph = $config.graph_version
$ffprobe = Join-Path $raiz 'herramientas\bin\ffprobe.exe'

# --- Cuentas: cada plataforma admite varias (config.json -> plataformas.<p>.cuentas). Sin esa lista hay una sola: principal ---
$cuentaAct = 'principal'
function CuentasDe([string]$p) {
    $lista = @(Campo $config.plataformas.$p 'cuentas' | Where-Object { $_ })
    if (-not $lista.Count) { $lista = @([pscustomobject]@{ alias = 'principal'; activa = $true }) }
    $lista
}
function CfgCuenta([string]$p, [string]$alias) { @(CuentasDe $p) | Where-Object { $_.alias -eq $alias } | Select-Object -First 1 }
function AliasDe($obj) { $a = Campo $obj 'cuenta'; if ($a) { [string]$a } else { 'principal' } }
# Fija la cuenta con la que trabajan las funciones de credenciales y de cada plataforma
function UsarCuenta([string]$p, [string]$alias) {
    if (-not $alias) { $alias = 'principal' }
    if ($alias -notmatch '^[a-z0-9][a-z0-9_-]{0,30}$') { throw "Alias de cuenta no valido: '$alias'. Solo minusculas, numeros, guion y guion bajo." }
    if (-not (CfgCuenta $p $alias)) { throw "La cuenta '$alias' no esta en config.json -> plataformas.$p.cuentas. Anadela ahi antes de usarla." }
    $script:cuentaAct = $alias
}
# Las credenciales de principal se guardan bajo el nombre de la plataforma (como siempre); las demas, bajo plataforma@alias
function ClaveCred([string]$p) { if ($script:cuentaAct -eq 'principal') { $p } else { "$p@$($script:cuentaAct)" } }

# --- Credenciales: viven fuera del proyecto y nunca se imprimen ---
function LeerCred { if (Test-Path -LiteralPath $rutaCred) { LeerJson $rutaCred } else { New-Object psobject } }
function GuardarPlataforma([string]$p, $datos) {
    $cred = LeerCred
    $cred | Add-Member -NotePropertyName (ClaveCred $p) -NotePropertyValue $datos -Force
    $dir = Split-Path $rutaCred
    if (-not (Test-Path -LiteralPath $dir)) { New-Item -ItemType Directory -Force $dir | Out-Null }
    EscribirJson $rutaCred $cred
}
function CredDe([string]$p) {
    $c = Campo (LeerCred) (ClaveCred $p)
    if (-not $c) { throw "No hay credenciales de $p (cuenta $($script:cuentaAct)). El usuario debe ejecutar en su PowerShell: powershell -NoProfile -ExecutionPolicy Bypass -File legion/03-publicador/publicar.ps1 autorizar -Plataforma $p -Cuenta $($script:cuentaAct)" }
    $c
}
# Tokens de acceso ya pedidos en esta ejecucion, por cuenta (panel consulta muchas publicaciones seguidas)
$cacheTok = @{}
# Permisos (scopes) con que se autorizo cada cuenta; Google los devuelve al renovar el token
$cacheAlc = @{}
function LeerSecreto([string]$texto) {
    $s = Read-Host $texto -AsSecureString
    $p = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($s)
    try { [Runtime.InteropServices.Marshal]::PtrToStringBSTR($p) } finally { [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($p) }
}
# autorizar sin preguntas: si existe LEGION_CLIENT_KEY, los datos salen de variables de entorno (vacios si faltan)
$sinPreguntas = [bool]$env:LEGION_CLIENT_KEY
function Dato([string]$texto, [string]$variable, [switch]$Secreto) {
    if ($sinPreguntas) { return ([string][Environment]::GetEnvironmentVariable($variable)).Trim() }
    if ($Secreto) { (LeerSecreto $texto).Trim() } else { (Read-Host $texto).Trim() }
}

# --- HTTP ---
function ErrorHttp($e) {
    $cuerpo = ''
    if ($e.ErrorDetails -and $e.ErrorDetails.Message) { $cuerpo = $e.ErrorDetails.Message }
    elseif ($e.Exception.Response) {
        try { $cuerpo = (New-Object IO.StreamReader($e.Exception.Response.GetResponseStream())).ReadToEnd() } catch { }
    }
    $codigo = if ($e.Exception.Response) { [int]$e.Exception.Response.StatusCode } else { 0 }
    (("HTTP $codigo. $($e.Exception.Message) $cuerpo" -replace 'access_token=[^&\s"]+', 'access_token=***') -replace '\s+', ' ').Trim()
}
function Api([string]$metodo, [string]$url, $cuerpo = $null, [hashtable]$cabeceras = @{}, [string]$tipo = 'application/json; charset=UTF-8') {
    $p = @{ Method = $metodo; Uri = $url; Headers = $cabeceras; TimeoutSec = 120 }
    if ($null -ne $cuerpo) {
        $texto = if ($cuerpo -is [string]) { $cuerpo } else { ConvertTo-Json -InputObject $cuerpo -Depth 8 -Compress }
        $p.Body = $utf8.GetBytes($texto)
        $p.ContentType = $tipo
    }
    try { Invoke-RestMethod @p } catch { throw (ErrorHttp $_) }
}
$tipoForm = 'application/x-www-form-urlencoded'
function Formulario($campos) {
    @($campos.GetEnumerator() | ForEach-Object { [Uri]::EscapeDataString([string]$_.Key) + '=' + [Uri]::EscapeDataString([string]$_.Value) }) -join '&'
}
function Cabecera($respuesta, [string]$nombre) {
    foreach ($k in $respuesta.Headers.Keys) { if ($k -ieq $nombre) { return $respuesta.Headers[$k] } }
    $null
}
# Subida reanudable de Meta (rupload.facebook.com): el archivo entero en una peticion
function SubirBinarioMeta([string]$url, [string]$archivo, [string]$token) {
    $tam = (Get-Item -LiteralPath $archivo).Length
    try {
        Invoke-RestMethod -Method Post -Uri $url -InFile $archivo -ContentType 'application/octet-stream' -TimeoutSec 1800 `
            -Headers @{ Authorization = "OAuth $token"; offset = '0'; file_size = "$tam" } | Out-Null
    } catch { throw (ErrorHttp $_) }
}

# --- OAuth para escritorio: el navegador vuelve a 127.0.0.1 o localhost y aqui se recoge el codigo ---
function Aleatorio([int]$n) {
    $abc = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~'
    $b = New-Object byte[] $n
    [Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($b)
    -join ($b | ForEach-Object { $abc[$_ % $abc.Length] })
}
function Sha256([string]$s) { [Security.Cryptography.SHA256]::Create().ComputeHash([Text.Encoding]::ASCII.GetBytes($s)) }
function Base64Url([byte[]]$b) { [Convert]::ToBase64String($b).TrimEnd('=').Replace('+', '-').Replace('/', '_') }
function Hex([byte[]]$b) { -join ($b | ForEach-Object { $_.ToString('x2') }) }
# Si el puerto esta ocupado (p. ej. otra ventana de autorizar que sigue abierta), toma uno libre: los clientes OAuth de
# escritorio de Google aceptan cualquier puerto de 127.0.0.1. TikTok no: exige el de su redirect_uri.
function PuertoLibre([int]$puerto) {
    foreach ($n in $puerto, 0) {
        try { $l = New-Object Net.Sockets.TcpListener([Net.IPAddress]::Loopback, $n); $l.Start(); $libre = $l.LocalEndpoint.Port; $l.Stop(); return $libre } catch { }
    }
    $puerto
}
function PedirCodigo([string]$url, [string]$redir, [string]$estado) {
    $puerto = ([Uri]$redir).Port
    $escuchas = @()
    foreach ($ip in [Net.IPAddress]::Loopback, [Net.IPAddress]::IPv6Loopback) {
        try { $l = New-Object Net.Sockets.TcpListener($ip, $puerto); $l.Start(); $escuchas += $l } catch { }
    }
    if (-not $escuchas) { throw "No se pudo escuchar en el puerto $puerto. Cambia puerto_oauth (o redirect_uri de TikTok) en config.json." }
    Write-Host 'Se abre el navegador para autorizar la cuenta. Si no se abre, copia esta direccion:'
    Write-Host $url
    Start-Process $url
    $limite = (Get-Date).AddMinutes(10)
    try {
        while ((Get-Date) -lt $limite) {
            foreach ($l in $escuchas) {
                if (-not $l.Pending()) { continue }
                $cliente = $l.AcceptTcpClient()
                $q = @{}
                try {
                    $flujo = $cliente.GetStream()
                    $linea = (New-Object IO.StreamReader($flujo)).ReadLine()
                    $m = [regex]::Match([string]$linea, '^GET\s+[^?\s]*\?(\S*)')
                    if ($m.Success) {
                        foreach ($par in $m.Groups[1].Value -split '&') {
                            $kv = $par -split '=', 2
                            if ($kv.Count -eq 2) { $q[[Uri]::UnescapeDataString($kv[0])] = [Uri]::UnescapeDataString($kv[1].Replace('+', ' ')) }
                        }
                    }
                    # Una pestana de un intento anterior trae otro state: se le avisa y se sigue esperando la buena
                    $respuesta = $q.ContainsKey('code') -or $q.ContainsKey('error')
                    $valido = $respuesta -and ($q['state'] -eq $estado)
                    $html = if (-not $respuesta) { '' } elseif ($valido) { 'Listo. Ya puedes cerrar esta ventana y volver a PowerShell.' } else { 'Esta pestana es de un intento anterior. Cierrala y usa la pestana nueva.' }
                    $cuerpo = [Text.Encoding]::ASCII.GetBytes($html)
                    $cab = [Text.Encoding]::ASCII.GetBytes("HTTP/1.1 200 OK`r`nContent-Type: text/plain; charset=utf-8`r`nContent-Length: $($cuerpo.Length)`r`nConnection: close`r`n`r`n")
                    $flujo.Write($cab, 0, $cab.Length)
                    $flujo.Write($cuerpo, 0, $cuerpo.Length)
                    $flujo.Flush()
                } finally { $cliente.Close() }
                if (-not $respuesta) { continue }
                if (-not $valido) { Write-Host 'Llego la respuesta de una pestana vieja (state distinto); se ignora y se sigue esperando.'; continue }
                if ($q.ContainsKey('error')) { throw "La plataforma rechazo la autorizacion: $($q['error']) $($q['error_description'])" }
                return $q['code']
            }
            Start-Sleep -Milliseconds 200
        }
        throw 'No llego la autorizacion en 10 minutos.'
    } finally { foreach ($l in $escuchas) { $l.Stop() } }
}

# --- YouTube (Data API v3, subida reanudable) ---
function TokenYoutube {
    $k = ClaveCred 'youtube'
    if ($cacheTok[$k]) { return $cacheTok[$k] }
    $c = CredDe 'youtube'
    $t = Api Post 'https://oauth2.googleapis.com/token' (Formulario @{ client_id = $c.client_id; client_secret = $c.client_secret; refresh_token = $c.refresh_token; grant_type = 'refresh_token' }) @{} $tipoForm
    $cacheTok[$k] = $t.access_token
    $cacheAlc[$k] = [string](Campo $t 'scope')
    $t.access_token
}
# El permiso amplio (auth/youtube) hace falta para terminar la publicacion con videos.update (manual sec. 16.8)
$alcanceYoutube = 'https://www.googleapis.com/auth/youtube'
function AlcanceCompletoYoutube { $null = TokenYoutube; @(($cacheAlc[(ClaveCred 'youtube')] -split '\s+')) -contains $alcanceYoutube }
function CanalYoutube { @((Api Get 'https://www.googleapis.com/youtube/v3/channels?part=snippet,status&mine=true' $null @{ Authorization = "Bearer $(TokenYoutube)" }).items)[0] }
function UrlYoutube([string]$id, [string]$formato) { if ($formato -eq 'largo') { "https://www.youtube.com/watch?v=$id" } else { "https://www.youtube.com/shorts/$id" } }
# Lo que manda el manual de YouTube (legion/03-publicador/manual-youtube.md, D-22) y se configura en config.json
# Una cuenta que publica en otro idioma lleva su propio 'aviso' (traduccion fiel y revisada); si no, va el de youtube.aviso
function AvisoYoutube([string]$alias) {
    if (-not $alias) { $alias = $script:cuentaAct }
    $propio = [string](Campo (CfgCuenta 'youtube' $alias) 'aviso')
    if ($propio.Trim()) { return $propio.Trim() }
    ([string](Campo $config.plataformas.youtube 'aviso')).Trim()
}
function Veces([string]$texto, [string]$buscar) {
    if (-not $buscar) { return 0 }
    $n = 0; $i = 0
    while (($i = $texto.IndexOf($buscar, $i, [StringComparison]::Ordinal)) -ge 0) { $n++; $i += $buscar.Length }
    $n
}
# Largo de las etiquetas como lo cuenta la API (manual sec. 11.3): comas entre ellas y comillas en las que llevan espacio
function LargoEtiquetas([string[]]$tags) {
    $t = 0
    foreach ($e in $tags) { $t += $e.Length; if ($e -match '\s') { $t += 2 } }
    $t + [Math]::Max(0, $tags.Count - 1)
}
function RutaDe([string]$ruta) { if ([IO.Path]::IsPathRooted($ruta)) { $ruta } else { Join-Path $raiz $ruta } }
function DimImagen([string]$ruta) {
    try {
        Add-Type -AssemblyName System.Drawing
        $img = [System.Drawing.Image]::FromFile($ruta)
        try { [pscustomobject]@{ ancho = $img.Width; alto = $img.Height } } finally { $img.Dispose() }
    } catch { $null }
}
function DimVideo([string]$archivo) {
    if (-not (Test-Path -LiteralPath $ffprobe)) { return $null }
    try {
        $s = & $ffprobe -v error -select_streams v:0 -show_entries stream=width,height -of 'csv=p=0:s=x' $archivo
        $p = ([string]@($s)[0]).Trim() -split 'x'
        [pscustomobject]@{ ancho = [int]$p[0]; alto = [int]$p[1] }
    } catch { $null }
}
function SubirYoutube($envio, [string]$archivo) {
    $cfg = $config.plataformas.youtube
    $cta = CfgCuenta 'youtube' $cuentaAct
    $tok = TokenYoutube
    # Sin el permiso de gestionar videos, el video quedaria privado sin poder publicarse ni llevar su miniatura
    if (-not (AlcanceCompletoYoutube)) { throw "La cuenta $cuentaAct se autorizo sin el permiso de gestionar videos (auth/youtube), que el manual necesita para publicar despues de revisar. Vuelve a autorizarla: publicar.ps1 autorizar -Plataforma youtube -Cuenta $cuentaAct" }
    # Manual sec. 13.1: el canal del token tiene que ser el canal_id de config.json; el nombre no basta
    $canal = CanalYoutube
    if (-not $canal -or [string]$canal.id -ne [string](Campo $cta 'canal_id')) { throw "HOLD_CHANNEL_ID: el token de la cuenta $cuentaAct es del canal '$($canal.snippet.title)' ($($canal.id)), no del canal_id de config.json ($(Campo $cta 'canal_id')). No se sube nada (manual sec. 13.1)." }
    $categoria = if (Campo $cta 'categoria') { [string]$cta.categoria } else { [string]$cfg.categoria }
    $idioma = if (Campo $cta 'idioma') { [string]$cta.idioma } else { [string]$cfg.idioma }
    $snippet = [ordered]@{ title = $envio.titulo; description = $envio.texto; tags = @($envio.etiquetas | ForEach-Object { [string]$_ }); categoryId = $categoria; defaultLanguage = $idioma; defaultAudioLanguage = $idioma }
    # Manual sec. 13.20 y sec. 16.3: SIEMPRE privado al subir, con las decisiones de audiencia, IA y promocion dichas de forma expresa
    $status = [ordered]@{ privacyStatus = 'private'; selfDeclaredMadeForKids = [bool]$envio.para_ninos; containsSyntheticMedia = [bool]$envio.ia_realista; embeddable = $true; license = 'youtube' }
    $meta = [ordered]@{ snippet = $snippet; status = $status; paidProductPlacementDetails = [ordered]@{ hasPaidProductPlacement = [bool]$envio.promocion_pagada } }
    $hash = (Get-FileHash -Algorithm SHA256 -LiteralPath $archivo).Hash.ToLowerInvariant()
    $tam = (Get-Item -LiteralPath $archivo).Length
    $url = 'https://www.googleapis.com/upload/youtube/v3/videos?uploadType=resumable&part=snippet,status,paidProductPlacementDetails'
    if ((Campo $envio 'notificar') -eq $false) { $url += '&notifySubscribers=false' }
    try {
        $r = Invoke-WebRequest -UseBasicParsing -Method Post -TimeoutSec 120 -Uri $url `
            -Headers @{ Authorization = "Bearer $tok"; 'X-Upload-Content-Length' = "$tam"; 'X-Upload-Content-Type' = 'video/mp4' } `
            -ContentType 'application/json; charset=UTF-8' -Body $utf8.GetBytes((ConvertTo-Json -InputObject $meta -Depth 6 -Compress))
    } catch { throw (ErrorHttp $_) }
    $destino = Cabecera $r 'Location'
    if (-not $destino) { throw 'YouTube no devolvio la direccion de subida' }
    $v = SubirPartesYoutube $destino $archivo $tok
    $objetivo = if (FechaProgramada $envio) { 'programado' } elseif ($envio.privacidad) { [string]$envio.privacidad } else { [string]$cfg.privacidad }
    [ordered]@{ id_publicacion = $v.id; url = (UrlYoutube $v.id ([string]$envio.formato)); estado = 'subido_privado'; privacidad = $v.status.privacyStatus
        canal_id = [string]$canal.id; canal = [string]$canal.snippet.title; sha256 = $hash; objetivo = $objetivo; programado = $envio.programado; miniatura_aplicada = $false }
}
# Manual sec. 17.2 y sec. 21.1: despues de subir privado. Espera el procesamiento, pone la miniatura aprobada, comprueba que en
# YouTube quedo lo aprobado y solo entonces publica o programa. Devuelve estado: procesando | en_espera | privado |
# programado | publicado | error, con el detalle y lo comprobado.
function CompletarYoutube($envio, $previo) {
    $cfg = $config.plataformas.youtube
    $cta = CfgCuenta 'youtube' $cuentaAct
    $h = @{ Authorization = "Bearer $(TokenYoutube)" }
    $id = [string]$previo.id_publicacion
    $hechos = New-Object Collections.Generic.List[string]
    $q = [Uri]::EscapeDataString($id)
    try { $v = @((Api Get "https://www.googleapis.com/youtube/v3/videos?part=snippet,status,processingDetails,paidProductPlacementDetails&id=$q" $null $h).items)[0] }
    catch { $v = @((Api Get "https://www.googleapis.com/youtube/v3/videos?part=snippet,status,processingDetails&id=$q" $null $h).items)[0]; $hechos.Add('no se pudo leer paidProductPlacementDetails') }
    if (-not $v) { return [ordered]@{ estado = 'error'; detalle = 'YouTube no encuentra el video (borrado o de otra cuenta)'; comprobado = @($hechos) } }
    # 1. Canal (sec. 13.1)
    if ([string]$v.snippet.channelId -ne [string](Campo $cta 'canal_id')) { return [ordered]@{ estado = 'en_espera'; detalle = "HOLD_CHANNEL_ID: el video esta en el canal $($v.snippet.channelId), no en $(Campo $cta 'canal_id')"; comprobado = @($hechos) } }
    $hechos.Add('canal correcto')
    # 2. Procesamiento (sec. 16.4)
    $proc = [string](Campo $v.processingDetails 'processingStatus')
    $subida = [string]$v.status.uploadStatus
    if (@('failed', 'rejected', 'deleted') -contains $subida -or @('failed', 'terminated') -contains $proc) {
        return [ordered]@{ estado = 'error'; detalle = "YouTube no pudo procesarlo: $subida $proc $($v.status.failureReason) $($v.status.rejectionReason)".Trim(); comprobado = @($hechos) }
    }
    if ($subida -ne 'processed' -or ($proc -and $proc -ne 'succeeded')) { return [ordered]@{ estado = 'procesando'; detalle = "YouTube todavia lo procesa ($subida $proc)".Trim(); comprobado = @($hechos) } }
    $hechos.Add('procesado')
    # 3. Lo que quedo en YouTube es lo aprobado (sec. 18.5)
    $mal = New-Object Collections.Generic.List[string]
    if (([string]$v.snippet.title).Trim() -ne ([string]$envio.titulo).Trim()) { $mal.Add('el titulo no es el aprobado') }
    if ((Veces ([string]$v.snippet.description) (AvisoYoutube)) -ne 1) { $mal.Add('la descripcion guardada no lleva el aviso educativo una sola vez') }
    if (@($v.snippet.tags).Count -ne @($envio.etiquetas).Count) { $mal.Add("quedaron $(@($v.snippet.tags).Count) etiquetas, no $(@($envio.etiquetas).Count)") }
    if ([bool](Campo $v.status 'selfDeclaredMadeForKids') -ne [bool]$envio.para_ninos) { $mal.Add('la audiencia (creado para ninos) no es la decidida') }
    $sint = Campo $v.status 'containsSyntheticMedia'
    if ($null -ne $sint -and [bool]$sint -ne [bool]$envio.ia_realista) { $mal.Add('la declaracion de IA realista no es la decidida') }
    $pp = Campo (Campo $v 'paidProductPlacementDetails') 'hasPaidProductPlacement'
    if ($null -ne $pp -and [bool]$pp -ne [bool]$envio.promocion_pagada) { $mal.Add('la promocion pagada no es la decidida') }
    if ([string]$v.status.privacyStatus -ne 'private') { $mal.Add("ya no esta privado ($($v.status.privacyStatus)): alguien lo cambio a mano") }
    if ($mal.Count) { return [ordered]@{ estado = 'en_espera'; detalle = "No se publica: $($mal -join '; ') (manual sec. 18.5)"; comprobado = @($hechos) } }
    $hechos.Add('titulo, aviso, etiquetas, audiencia, IA y promocion como se aprobaron')
    # 4. Miniatura aprobada, despues del procesamiento (sec. 12.3 y sec. 12.7)
    $mini = [string](Campo $envio 'miniatura')
    $miniAplicada = [bool](Campo $previo 'miniatura_aplicada')
    if ($mini -and -not $miniAplicada) {
        $rutaMini = RutaDe $mini
        $tipo = if ($rutaMini -match '\.png$') { 'image/png' } else { 'image/jpeg' }
        try { $t = Invoke-RestMethod -Method Post -Uri "https://www.googleapis.com/upload/youtube/v3/thumbnails/set?videoId=$q&uploadType=media" -Headers $h -ContentType $tipo -InFile $rutaMini -TimeoutSec 300 }
        catch { return [ordered]@{ estado = 'en_espera'; detalle = "No se pudo poner la miniatura aprobada: $(ErrorHttp $_). No se publica sin ella (manual sec. 12.7)"; comprobado = @($hechos) } }
        if (-not @($t.items).Count) { return [ordered]@{ estado = 'en_espera'; detalle = 'YouTube no confirmo la miniatura. No se publica sin ella (manual sec. 12.7)'; comprobado = @($hechos) } }
        $miniAplicada = $true
    }
    if ($mini) { $hechos.Add('miniatura aprobada puesta (revisarla a ojo en Studio)') } else { $hechos.Add('miniatura automatica, aprobada por el usuario') }
    # 5. Publicar o programar (sec. 17.2, sec. 21.5); un status incompleto borra lo que falte, asi que va entero
    $st = [ordered]@{ privacyStatus = 'private'; embeddable = [bool](Campo $v.status 'embeddable'); license = [string]$v.status.license
        publicStatsViewable = [bool](Campo $v.status 'publicStatsViewable'); selfDeclaredMadeForKids = [bool]$envio.para_ninos; containsSyntheticMedia = [bool]$envio.ia_realista }
    $cuando = FechaProgramada $envio
    $base = [ordered]@{ miniatura_aplicada = $miniAplicada; comprobado = @($hechos) }
    if ($cuando) {
        if ($cuando -lt [DateTimeOffset]::Now.AddMinutes(5)) { $base.estado = 'en_espera'; $base.detalle = "La hora programada ($($envio.programado)) ya paso. No se publica por fecha vencida (manual sec. 13.21): hace falta una hora nueva"; return $base }
        $st.publishAt = $cuando.UtcDateTime.ToString("yyyy-MM-dd'T'HH:mm:ss'Z'", $cultura)
    } else {
        $obj = if ($envio.privacidad) { [string]$envio.privacidad } else { [string]$cfg.privacidad }
        if ($obj -eq 'private') { $base.estado = 'privado'; $base.detalle = 'Queda privado, como pide el envio'; $base.privacidad = 'private'; return $base }
        $st.privacyStatus = $obj
    }
    try { Api Put 'https://www.googleapis.com/youtube/v3/videos?part=status' ([ordered]@{ id = $id; status = $st }) $h | Out-Null }
    catch { $base.estado = 'en_espera'; $base.detalle = "YouTube no acepto publicar o programar: $_"; return $base }
    # Se relee: lo que vale es lo que YouTube dice, no la respuesta del cambio
    $v2 = @((Api Get "https://www.googleapis.com/youtube/v3/videos?part=status&id=$q" $null $h).items)[0]
    $base.privacidad = [string]$v2.status.privacyStatus
    if ($cuando) {
        $pa = Campo $v2.status 'publishAt'
        if ($base.privacidad -eq 'private' -and $pa -and ([DateTimeOffset]::Parse([string]$pa, $cultura) -eq $cuando)) { $base.estado = 'programado'; $base.programado = $cuando.ToString("yyyy-MM-dd'T'HH:mm:sszzz", $cultura); $base.detalle = "Programado para $($base.programado)" }
        else { $base.estado = 'en_espera'; $base.detalle = "YouTube no muestra la hora programada (privacidad $($base.privacidad), publishAt $pa)" }
    } elseif ($base.privacidad -eq $st.privacyStatus) { $base.estado = 'publicado'; $base.detalle = "Visibilidad $($base.privacidad) confirmada" }
    else { $base.estado = 'en_espera'; $base.detalle = "YouTube muestra $($base.privacidad), no $($st.privacyStatus)" }
    $base
}
# Un PUT a la direccion de subida reanudable: con $n bytes de $buf desde el byte $desde, o con $n = 0 solo pregunta
# cuanto ha recibido YouTube (Content-Range: bytes */total). Devuelve el codigo HTTP, la cabecera Range y el cuerpo.
function PutParteYoutube([string]$destino, [byte[]]$buf, [int]$n, [long]$desde, [long]$tam, [string]$tok) {
    $req = [Net.HttpWebRequest]::Create($destino)
    $req.Method = 'PUT'
    $req.AllowAutoRedirect = $false
    $req.Timeout = 300000
    $req.ReadWriteTimeout = 300000
    $req.AllowWriteStreamBuffering = $false
    $req.ServicePoint.Expect100Continue = $false
    $req.ContentType = 'video/mp4'
    $req.ContentLength = $n
    $req.Headers.Add('Authorization', "Bearer $tok")
    $rango = if ($n -gt 0) { "bytes $desde-$($desde + $n - 1)/$tam" } else { "bytes */$tam" }
    $req.Headers.Add('Content-Range', $rango)
    if ($n -gt 0) { $s = $req.GetRequestStream(); try { $s.Write($buf, 0, $n) } finally { $s.Close() } }
    try { $resp = $req.GetResponse() }
    catch [Net.WebException] { $resp = $_.Exception.Response; if (-not $resp) { throw } }
    try {
        $cuerpo = (New-Object IO.StreamReader($resp.GetResponseStream())).ReadToEnd()
        [pscustomobject]@{ codigo = [int]$resp.StatusCode; rango = [string]$resp.Headers['Range']; cuerpo = $cuerpo }
    } finally { $resp.Close() }
}
# Sube el archivo por partes de 8 MB (multiplo de 256 KB, como pide YouTube). Si una parte se corta (HTTP 0) o
# YouTube responde 5xx, pregunta cuantos bytes llegaron y sigue desde ahi; se rinde tras 6 fallos seguidos.
# Antes iba en un solo PUT: con un corte, el video quedaba creado pero incompleto ("uploaded" para siempre).
function SubirPartesYoutube([string]$destino, [string]$archivo, [string]$tok) {
    $tam = (Get-Item -LiteralPath $archivo).Length
    $parte = 8MB
    $buf = New-Object byte[] $parte
    $fs = [IO.File]::OpenRead($archivo)
    try {
        $desde = [long]0
        $fallos = 0
        while ($true) {
            $r = $null
            try {
                $fs.Position = $desde
                $n = 0
                while ($n -lt $parte) { $leidos = $fs.Read($buf, $n, $parte - $n); if ($leidos -le 0) { break }; $n += $leidos }
                $r = PutParteYoutube $destino $buf $n $desde $tam $tok
            } catch { $r = $null; $motivo = $_.Exception.Message }
            if ($r -and $r.codigo -in 200, 201) { return ($r.cuerpo | ConvertFrom-Json) }
            if ($r -and $r.codigo -eq 308) {
                # Range: bytes=0-N -> lo siguiente es N+1; sin Range no llego nada
                $desde = if ($r.rango -match '-(\d+)$') { [long]$Matches[1] + 1 } else { [long]0 }
                $fallos = 0
                continue
            }
            if ($r -and $r.codigo -lt 500) { throw "YouTube rechazo la subida: HTTP $($r.codigo) $($r.cuerpo -replace '\s+', ' ')" }
            if ($r) { $motivo = "HTTP $($r.codigo)" }
            $fallos++
            if ($fallos -ge 6) { throw "La subida se corto 6 veces seguidas en el byte $desde de $($tam): $motivo" }
            Write-Host "Se corto la subida en el byte $desde de $tam ($motivo). Se pregunta a YouTube cuanto llego y se sigue."
            Start-Sleep -Seconds ([math]::Min(30, 3 * $fallos))
            try {
                $q = PutParteYoutube $destino $buf 0 0 $tam $tok
                if ($q.codigo -in 200, 201) { return ($q.cuerpo | ConvertFrom-Json) }
                if ($q.codigo -eq 308) { $desde = if ($q.rango -match '-(\d+)$') { [long]$Matches[1] + 1 } else { [long]0 } }
            } catch { }
        }
    } finally { $fs.Close() }
}
# Hora de publicacion programada del envio ("programado", ISO 8601 con zona), o $null si no trae
function FechaProgramada($envio) {
    $p = [string](Campo $envio 'programado')
    if (-not $p.Trim()) { return $null }
    [DateTimeOffset]::Parse($p, $cultura)
}
function MetricasYoutube([string]$id) {
    $r = Api Get "https://www.googleapis.com/youtube/v3/videos?part=statistics&id=$([Uri]::EscapeDataString($id))" $null @{ Authorization = "Bearer $(TokenYoutube)" }
    $v = @($r.items)[0]
    if (-not $v) { throw 'YouTube no encuentra el video (borrado o de otra cuenta)' }
    [ordered]@{ vistas = $v.statistics.viewCount; me_gusta = $v.statistics.likeCount; comentarios = $v.statistics.commentCount; compartidos = $null; detalle = '' }
}
function ComprobarYoutube([string]$id) {
    $r = Api Get "https://www.googleapis.com/youtube/v3/videos?part=status&id=$([Uri]::EscapeDataString($id))" $null @{ Authorization = "Bearer $(TokenYoutube)" }
    $v = @($r.items)[0]
    if (-not $v) { return [ordered]@{ estado = 'error'; detalle = 'YouTube no encuentra el video (borrado o de otra cuenta)' } }
    # Procesado no es publicado (manual sec. 8.2): depende de la privacidad y de si tiene hora programada
    $estado = switch ($v.status.uploadStatus) {
        'processed' { if ($v.status.privacyStatus -ne 'private') { 'publicado' } elseif (Campo $v.status 'publishAt') { 'programado' } else { 'privado' } }
        'uploaded' { 'procesando' }
        default { 'error' }
    }
    [ordered]@{ estado = $estado; url = "https://www.youtube.com/shorts/$id"; privacidad = $v.status.privacyStatus; programado = (Campo $v.status 'publishAt'); detalle = "$($v.status.uploadStatus) $($v.status.rejectionReason) $($v.status.failureReason)".Trim() }
}

# --- Monetizacion (accion metricas): avance de cada canal hacia el Programa de socios de YouTube ---
# Requisitos: 1.000 suscriptores y 4.000 horas publicas de videos largos en 12 meses, o 1.000 suscriptores y
# 10 millones de vistas de Shorts en 90 dias. Las horas y las vistas salen de YouTube Analytics (llegan con 2 o 3 dias
# de retraso y son aproximadas: Analytics no separa lo publico de lo privado ni las vistas del feed de Shorts).
function AnalyticsYoutube([int]$dias) {
    $fin = (Get-Date).Date
    $ini = $fin.AddDays(1 - $dias)
    $q = "ids=channel%3D%3DMINE&startDate=$($ini.ToString('yyyy-MM-dd', $cultura))&endDate=$($fin.ToString('yyyy-MM-dd', $cultura))&metrics=views%2CestimatedMinutesWatched&dimensions=creatorContentType"
    $r = Api Get "https://youtubeanalytics.googleapis.com/v2/reports?$q" $null @{ Authorization = "Bearer $(TokenYoutube)" }
    $out = @{}
    foreach ($fila in @($r.rows)) { if ($fila) { $out[[string]$fila[0]] = @{ vistas = [long]$fila[1]; minutos = [long]$fila[2] } } }
    $out
}
# Ultimos 50 videos de la lista de subidas del canal (con el token de la cuenta, tambien privados y programados)
function SegundosIso([string]$d) {
    if ($d -notmatch '^P(?:(\d+)D)?T?(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$') { return $null }
    [int]$Matches[1] * 86400 + [int]$Matches[2] * 3600 + [int]$Matches[3] * 60 + [int]$Matches[4]
}
function UltimosVideosYoutube([string]$lista) {
    if (-not $lista) { return @() }
    $hdr = @{ Authorization = "Bearer $(TokenYoutube)" }
    $items = @((Api Get "https://www.googleapis.com/youtube/v3/playlistItems?part=contentDetails&maxResults=50&playlistId=$lista" $null $hdr).items)
    $ids = @($items | ForEach-Object { [string]$_.contentDetails.videoId } | Where-Object { $_ })
    if (-not $ids.Count) { return @() }
    $vs = @((Api Get "https://www.googleapis.com/youtube/v3/videos?part=snippet,statistics,contentDetails,status&id=$($ids -join ',')" $null $hdr).items)
    foreach ($v in $vs) {
        $seg = SegundosIso ([string]$v.contentDetails.duration)
        [ordered]@{ id = [string]$v.id; titulo = [string]$v.snippet.title
            formato = if ($null -ne $seg -and $seg -le 180) { 'short' } else { 'largo' }; duracion_s = $seg
            estado = [string]$v.status.privacyStatus; programado = [string](Campo $v.status 'publishAt'); publicado = [string]$v.snippet.publishedAt
            vistas = Entero (Campo $v.statistics 'viewCount'); likes = Entero (Campo $v.statistics 'likeCount'); comentarios = Entero (Campo $v.statistics 'commentCount') }
    }
}
function MedirCanalYoutube($cta, [string]$esp, [string]$pc) {
    # Responsable en Mission Control: la persona de la PC que mide (santiago o felipe); las demas PCs no tienen ficha
    $resp = if (@('santiago', 'felipe') -contains $pc) { $pc } else { $null }
    $f = [ordered]@{ plataforma = 'YouTube'; cuenta = [string]$cta.alias; espacio = $esp; pc = $pc; responsable = $resp; canal_id = $null; nombre = $null; handle = $null
        suscriptores = $null; suscriptores_ocultos = $false; vistas_total = $null; videos = $null
        horas_largos_12m = $null; horas_shorts_12m = $null; vistas_largos_12m = $null; vistas_shorts_12m = $null; vistas_shorts_90d = $null
        fuente = 'oauth'; analytics = 'sin_datos'; error = $null; actualizado = (Ahora); ultimos = @() }
    try {
        $c = @((Api Get 'https://www.googleapis.com/youtube/v3/channels?part=snippet,statistics,contentDetails&mine=true' $null @{ Authorization = "Bearer $(TokenYoutube)" }).items)[0]
        if (-not $c) { throw 'El token no tiene canal de YouTube' }
        $f.canal_id = [string]$c.id
        $f.nombre = [string]$c.snippet.title
        $f.handle = [string](Campo $c.snippet 'customUrl')
        $f.suscriptores = Entero $c.statistics.subscriberCount
        $f.suscriptores_ocultos = [bool](Campo $c.statistics 'hiddenSubscriberCount')
        $f.vistas_total = Entero $c.statistics.viewCount
        $f.videos = Entero $c.statistics.videoCount
    } catch { $f.error = "$_"; return $f }
    # D-35: los ultimos 50 videos con sus vistas, para saber que casos y formatos funcionan (lo lee /turno-plano)
    try { $f.ultimos = @(UltimosVideosYoutube ([string]$c.contentDetails.relatedPlaylists.uploads)) } catch { $f.ultimos = @() }
    try {
        $a = AnalyticsYoutube 365
        $minL = 0; $minS = 0; $vL = 0; $vS = 0
        foreach ($k in $a.Keys) { if ($k -eq 'SHORTS') { $minS += $a[$k].minutos; $vS += $a[$k].vistas } else { $minL += $a[$k].minutos; $vL += $a[$k].vistas } }
        $f.horas_largos_12m = [math]::Round($minL / 60, 1)
        $f.horas_shorts_12m = [math]::Round($minS / 60, 1)
        $f.vistas_largos_12m = $vL
        $f.vistas_shorts_12m = $vS
        $a90 = AnalyticsYoutube 90
        $f.vistas_shorts_90d = if ($a90['SHORTS']) { $a90['SHORTS'].vistas } else { 0 }
        $f.analytics = 'ok'
    } catch {
        # Lo normal es que falte activar la YouTube Analytics API en el proyecto de Google Cloud del cliente OAuth
        $f.analytics = 'error'
        $m = "$_"
        $f.error = if ($m -match 'SERVICE_DISABLED|accessNotConfigured') {
            $act = if ($m -match '(https://console\.developers\.google\.com/apis/api/youtubeanalytics\.googleapis\.com/overview\?project=\d+)') { $Matches[1] } else { 'Google Cloud > APIs > YouTube Analytics API' }
            "Falta activar la YouTube Analytics API en el proyecto de Google Cloud del cliente OAuth: $act"
        } else { "Analytics: $($m.Substring(0, [math]::Min(300, $m.Length)))" }
    }
    $f
}
# Mission Control: escribe un documento por canal en la coleccion "metricas" (yt-<canal_id>) con el token de agente.
# MC_URL y MC_AGENT_TOKEN salen de mission-control/.env.local de esta PC; el token nunca se imprime.
function EnviarMetricasMC($canales) {
    $envLocal = Join-Path $raiz 'mission-control\.env.local'
    if (-not (Test-Path -LiteralPath $envLocal)) { return 'sin mission-control/.env.local: no se envio' }
    $v = @{}
    foreach ($l in [IO.File]::ReadAllLines($envLocal)) { if ($l.Trim() -match '^([A-Z0-9_]+)=(.*)$') { $v[$Matches[1]] = $Matches[2].Trim().Trim('"') } }
    if (-not $v['MC_URL'] -or ([string]$v['MC_AGENT_TOKEN']).Length -lt 32) { return 'faltan MC_URL o MC_AGENT_TOKEN en mission-control/.env.local: no se envio' }
    $base = ([string]$v['MC_URL']).TrimEnd('/')
    $h = @{ Authorization = "Bearer $($v['MC_AGENT_TOKEN'])" }
    $hoy = (Get-Date).ToString('yyyy-MM-dd', $cultura)
    $ok = 0; $errores = @()
    foreach ($f in @($canales)) {
        if (-not $f.canal_id) { continue }
        $id = "yt-$($f.canal_id)"
        $url = "$base/api/agent/metricas/$id"
        try {
            $previo = $null
            try { $previo = (Api Get $url $null $h).doc } catch { if ("$_" -notmatch '^HTTP 404') { throw } }
            # Los datos publicos no pisan la medicion completa que otra PC hizo en las ultimas 36 h
            if ($f.fuente -eq 'publico' -and $previo -and [string](Campo $previo 'fuente') -eq 'oauth') {
                $t = [string](Campo $previo 'actualizado')
                if ($t -and ([DateTimeOffset]::Now - [DateTimeOffset]::Parse($t, $cultura)).TotalHours -lt 36) { continue }
            }
            # Un punto por dia: el ultimo dato del dia reemplaza al anterior
            $hist = @(@(Campo $previo 'historial') | Where-Object { $_ -and [string]$_.fecha -ne $hoy })
            $punto = [ordered]@{ fecha = $hoy; suscriptores = $f.suscriptores; vistas_total = $f.vistas_total; videos = $f.videos }
            # Si Analytics fallo hoy, el punto no borra las horas: solo se guardan cuando las hay
            if ($f.analytics -eq 'ok') { $punto.horas_largos_12m = $f.horas_largos_12m; $punto.vistas_shorts_90d = $f.vistas_shorts_90d }
            $hist = @($hist + [pscustomobject]$punto | Select-Object -Last 400)
            $doc = [ordered]@{}
            foreach ($k in $f.Keys) {
                # Sin Analytics se conservan las horas y vistas del ultimo dia que si las hubo
                if ($f.analytics -ne 'ok' -and $k -match '^(horas_|vistas_largos|vistas_shorts)') { continue }
                if ($f.fuente -eq 'publico' -and $null -eq $f[$k]) { continue }
                $doc[$k] = $f[$k]
            }
            $doc.historial = $hist
            if ($previo) { $null = Api Patch $url @{ data = $doc } $h } else { $null = Api Put $url @{ data = $doc } $h }
            $ok++
        } catch { $errores += "$($f.cuenta): $_" }
    }
    if ($errores.Count) { "enviados $ok; errores: $($errores -join ' | ')" } else { "enviados $ok canales a $base" }
}

# --- TikTok (Content Posting API) ---
function TokenTiktok {
    $k = ClaveCred 'tiktok'
    if ($cacheTok[$k]) { return $cacheTok[$k] }
    $c = CredDe 'tiktok'
    $r = Api Post 'https://open.tiktokapis.com/v2/oauth/token/' (Formulario @{ client_key = $c.client_key; client_secret = $c.client_secret; grant_type = 'refresh_token'; refresh_token = $c.refresh_token }) @{} $tipoForm
    if (-not $r.access_token) { throw "TikTok no renovo el token: $($r.error) $($r.error_description)" }
    # TikTok puede entregar un refresh_token nuevo: se guarda para el proximo uso
    if ($r.refresh_token -and $r.refresh_token -ne $c.refresh_token) {
        $c.refresh_token = $r.refresh_token
        GuardarPlataforma 'tiktok' $c
    }
    $cacheTok[$k] = $r.access_token
    $r.access_token
}
# El usuario (sin @) solo sirve para armar enlaces; si no se dio al autorizar, se toma de config.json
# (el de la cuenta en "cuentas" y, para principal, tambien el general de la plataforma)
function UsuarioTiktok($c) {
    $u = Campo $c 'usuario'
    if (-not $u) { $u = Campo (CfgCuenta 'tiktok' $script:cuentaAct) 'usuario' }
    if (-not $u -and $script:cuentaAct -eq 'principal') { $u = Campo $config.plataformas.tiktok 'usuario' }
    $u
}
function RevisarTiktok($r) { if ($r.error -and $r.error.code -and $r.error.code -ne 'ok') { throw "TikTok: $($r.error.code). $($r.error.message)" } }
function SubirTiktok($envio, [string]$archivo) {
    $cfg = $config.plataformas.tiktok
    $h = @{ Authorization = "Bearer $(TokenTiktok)" }
    $tam = (Get-Item -LiteralPath $archivo).Length
    # Un solo trozo hasta 64 MB; si no, trozos de 10 MB y el ultimo lleva el resto
    $trozo = if ($tam -le 64MB) { $tam } else { 10MB }
    $nTrozos = [int][math]::Floor($tam / $trozo)
    $fuente = [ordered]@{ source = 'FILE_UPLOAD'; video_size = $tam; chunk_size = $trozo; total_chunk_count = $nTrozos }
    if ($cfg.destino -eq 'directo') {
        $info = Api Post 'https://open.tiktokapis.com/v2/post/publish/creator_info/query/' '{}' $h
        RevisarTiktok $info
        $priv = if ($envio.privacidad) { $envio.privacidad } else { $cfg.privacidad }
        $opciones = @($info.data.privacy_level_options)
        if ($opciones -notcontains $priv) { throw "TikTok no permite la privacidad $priv en esta cuenta. Opciones: $($opciones -join ', ')" }
        $post = [ordered]@{ title = $envio.texto; privacy_level = $priv; disable_duet = $false; disable_comment = $false; disable_stitch = $false; video_cover_timestamp_ms = 1000 }
        $r = Api Post 'https://open.tiktokapis.com/v2/post/publish/video/init/' ([ordered]@{ post_info = $post; source_info = $fuente }) $h
    } else {
        # Borrador: el video llega a la bandeja de TikTok y el usuario termina de publicarlo desde la app
        $priv = 'borrador'
        $r = Api Post 'https://open.tiktokapis.com/v2/post/publish/inbox/video/init/' ([ordered]@{ source_info = $fuente }) $h
    }
    RevisarTiktok $r
    $fs = [IO.File]::OpenRead($archivo)
    try {
        for ($k = 0; $k -lt $nTrozos; $k++) {
            $ini = [long]$k * $trozo
            $largo = if ($k -eq $nTrozos - 1) { $tam - $ini } else { $trozo }
            $buf = New-Object byte[] $largo
            $leidos = 0
            while ($leidos -lt $largo) {
                $n = $fs.Read($buf, $leidos, $largo - $leidos)
                if ($n -le 0) { throw 'Lectura incompleta del video' }
                $leidos += $n
            }
            try {
                Invoke-RestMethod -Method Put -Uri $r.data.upload_url -Body $buf -ContentType 'video/mp4' -TimeoutSec 900 `
                    -Headers @{ 'Content-Range' = "bytes $ini-$($ini + $largo - 1)/$tam" } | Out-Null
            } catch { throw (ErrorHttp $_) }
        }
    } finally { $fs.Close() }
    [ordered]@{ id_publicacion = $r.data.publish_id; url = $null; estado = 'procesando'; privacidad = $priv }
}
function ComprobarTiktok([string]$id) {
    $r = Api Post 'https://open.tiktokapis.com/v2/post/publish/status/fetch/' ([ordered]@{ publish_id = $id }) @{ Authorization = "Bearer $(TokenTiktok)" }
    RevisarTiktok $r
    $estado = switch ($r.data.status) {
        'PUBLISH_COMPLETE' { 'publicado' }
        'SEND_TO_USER_INBOX' { 'en_borradores' }
        'FAILED' { 'error' }
        default { 'procesando' }
    }
    # "publicaly" (sic): asi se llama el campo en la API
    $post = @($r.data.publicaly_available_post_id)[0]
    $usuario = UsuarioTiktok (CredDe 'tiktok')
    $url = if ($post -and $usuario) { "https://www.tiktok.com/@$usuario/video/$post" } else { $null }
    [ordered]@{ estado = $estado; url = $url; detalle = "$($r.data.status) $($r.data.fail_reason)".Trim() }
}
# Las vistas de TikTok piden el scope video.list, que la app no trae por defecto: solo con tiktok.leer_metricas = true
function MetricasTiktok([string]$id) {
    $h = @{ Authorization = "Bearer $(TokenTiktok)" }
    $s = Api Post 'https://open.tiktokapis.com/v2/post/publish/status/fetch/' ([ordered]@{ publish_id = $id }) $h
    RevisarTiktok $s
    $post = @($s.data.publicaly_available_post_id)[0]
    if (-not $post) { return [ordered]@{ vistas = $null; me_gusta = $null; comentarios = $null; compartidos = $null; detalle = "TikTok aun no da el id publico del video ($($s.data.status))" } }
    $r = Api Post 'https://open.tiktokapis.com/v2/video/query/?fields=id,view_count,like_count,comment_count,share_count' ([ordered]@{ filters = [ordered]@{ video_ids = @("$post") } }) $h
    RevisarTiktok $r
    $v = @($r.data.videos)[0]
    if (-not $v) { return [ordered]@{ vistas = $null; me_gusta = $null; comentarios = $null; compartidos = $null; detalle = 'TikTok no devuelve el video (borrado o privado)' } }
    [ordered]@{ vistas = $v.view_count; me_gusta = $v.like_count; comentarios = $v.comment_count; compartidos = $v.share_count; detalle = '' }
}

# --- Instagram (Reels; subida reanudable) ---
function BaseInstagram { if ($config.plataformas.instagram.api -eq 'facebook') { "https://graph.facebook.com/$graph" } else { "https://graph.instagram.com/$graph" } }
function CredInstagram {
    $c = CredDe 'instagram'
    # Los tokens largos de la API de Instagram con inicio de sesion de Instagram duran 60 dias: se renuevan cada 20
    if ($config.plataformas.instagram.api -ne 'facebook') {
        $renovado = Campo $c 'renovado'
        if (-not $renovado -or ((Get-Date) - [datetime]::Parse($renovado, $cultura)).TotalDays -gt 20) {
            $r = Api Get "https://graph.instagram.com/refresh_access_token?grant_type=ig_refresh_token&access_token=$([Uri]::EscapeDataString($c.access_token))"
            $c.access_token = $r.access_token
            $c | Add-Member -NotePropertyName renovado -NotePropertyValue (Ahora) -Force
            GuardarPlataforma 'instagram' $c
        }
    }
    $c
}
# Instagram procesa el video antes de dejar publicarlo. Con $esperaSeg = 0 solo mira una vez.
function PublicarContenedor($c, [string]$id, [int]$esperaSeg) {
    $base = BaseInstagram
    $tok = [Uri]::EscapeDataString($c.access_token)
    $limite = (Get-Date).AddSeconds($esperaSeg)
    do {
        $s = Api Get "$base/$($id)?fields=status_code,status&access_token=$tok"
        if ($s.status_code -eq 'FINISHED' -or $s.status_code -eq 'PUBLISHED') { break }
        if ($s.status_code -eq 'ERROR' -or $s.status_code -eq 'EXPIRED') { throw "Instagram rechazo el video: $($s.status_code). $($s.status)" }
        if ($esperaSeg -gt 0) { Start-Sleep -Seconds 10 }
    } while ((Get-Date) -lt $limite)
    if ($s.status_code -eq 'PUBLISHED') { return [ordered]@{ id_publicacion = "contenedor:$id"; url = $null; estado = 'publicado'; privacidad = 'publico'; detalle = 'El contenedor ya estaba publicado' } }
    if ($s.status_code -ne 'FINISHED') { return [ordered]@{ id_publicacion = "contenedor:$id"; url = $null; estado = 'procesando'; privacidad = 'publico'; detalle = "$($s.status_code)" } }
    $pub = Api Post "$base/$($c.ig_user_id)/media_publish" (Formulario @{ creation_id = $id; access_token = $c.access_token }) @{} $tipoForm
    $enlace = $null
    try { $enlace = (Api Get "$base/$($pub.id)?fields=permalink&access_token=$tok").permalink } catch { }
    [ordered]@{ id_publicacion = $pub.id; url = $enlace; estado = 'publicado'; privacidad = 'publico'; detalle = '' }
}
function SubirInstagram($envio, [string]$archivo) {
    $c = CredInstagram
    $feed = if ($config.plataformas.instagram.compartir_en_feed) { 'true' } else { 'false' }
    $cont = Api Post "$(BaseInstagram)/$($c.ig_user_id)/media" (Formulario @{ media_type = 'REELS'; upload_type = 'resumable'; caption = $envio.texto; share_to_feed = $feed; access_token = $c.access_token }) @{} $tipoForm
    $destino = if ($cont.uri) { $cont.uri } else { "https://rupload.facebook.com/ig-api-upload/$graph/$($cont.id)" }
    SubirBinarioMeta $destino $archivo $c.access_token
    PublicarContenedor $c $cont.id 300
}
function ComprobarInstagram([string]$id) {
    $c = CredInstagram
    if ($id -like 'contenedor:*') { return PublicarContenedor $c $id.Substring(11) 0 }
    $m = Api Get "$(BaseInstagram)/$($id)?fields=permalink&access_token=$([Uri]::EscapeDataString($c.access_token))"
    [ordered]@{ estado = 'publicado'; url = $m.permalink; detalle = '' }
}
# Me gusta y comentarios salen con el permiso basico; las vistas piden el de estadisticas (manage_insights)
function MetricasInstagram([string]$id) {
    if ($id -like 'contenedor:*') { return [ordered]@{ vistas = $null; me_gusta = $null; comentarios = $null; compartidos = $null; detalle = 'El video sigue en proceso' } }
    $c = CredInstagram
    $tok = [Uri]::EscapeDataString($c.access_token)
    $m = Api Get "$(BaseInstagram)/$($id)?fields=like_count,comments_count&access_token=$tok"
    $o = [ordered]@{ vistas = $null; me_gusta = $m.like_count; comentarios = $m.comments_count; compartidos = $null; detalle = '' }
    try {
        $ins = Api Get "$(BaseInstagram)/$($id)/insights?metric=views,shares&access_token=$tok"
        foreach ($d in @($ins.data)) {
            $valor = if ($d.values) { @($d.values)[0].value } else { $d.total_value.value }
            if ($d.name -eq 'views') { $o.vistas = $valor } elseif ($d.name -eq 'shares') { $o.compartidos = $valor }
        }
    } catch { $o.detalle = "Sin vistas: el token no tiene el permiso de estadisticas (plataformas.md, seccion 11). $_" }
    $o
}

# --- Facebook (Reels de una pagina) ---
function SubirFacebook($envio, [string]$archivo) {
    $c = CredDe 'facebook'
    $base = "https://graph.facebook.com/$graph"
    $ini = Api Post "$base/$($c.page_id)/video_reels" (Formulario @{ upload_phase = 'start'; access_token = $c.page_token }) @{} $tipoForm
    SubirBinarioMeta $ini.upload_url $archivo $c.page_token
    $estado = if ($envio.privacidad) { $envio.privacidad } else { $config.plataformas.facebook.estado }
    Api Post "$base/$($c.page_id)/video_reels" (Formulario @{ upload_phase = 'finish'; video_id = $ini.video_id; video_state = $estado; description = $envio.texto; access_token = $c.page_token }) @{} $tipoForm | Out-Null
    [ordered]@{ id_publicacion = $ini.video_id; url = "https://www.facebook.com/reel/$($ini.video_id)"; estado = 'procesando'; privacidad = $estado }
}
function ComprobarFacebook([string]$id) {
    $c = CredDe 'facebook'
    $s = (Api Get "https://graph.facebook.com/$graph/$($id)?fields=status&access_token=$([Uri]::EscapeDataString($c.page_token))").status
    $estado = if ($s.video_status -eq 'error') { 'error' } elseif ($s.publishing_phase.status -eq 'complete') { 'publicado' } elseif ($s.video_status -eq 'ready') { 'en_borradores' } else { 'procesando' }
    [ordered]@{ estado = $estado; url = "https://www.facebook.com/reel/$id"; detalle = "video_status=$($s.video_status) publishing=$($s.publishing_phase.status)" }
}
function MetricasFacebook([string]$id) {
    $c = CredDe 'facebook'
    $tok = [Uri]::EscapeDataString($c.page_token)
    $o = [ordered]@{ vistas = $null; me_gusta = $null; comentarios = $null; compartidos = $null; detalle = '' }
    $v = Api Get "https://graph.facebook.com/$graph/$($id)?fields=views,likes.summary(true).limit(0),comments.summary(true).limit(0)&access_token=$tok"
    $o.vistas = Campo $v 'views'
    if ($v.likes) { $o.me_gusta = $v.likes.summary.total_count }
    if ($v.comments) { $o.comentarios = $v.comments.summary.total_count }
    if ($null -eq $o.vistas) {
        # Los reels pueden no traer "views" en el video: se piden las reproducciones en sus estadisticas
        try {
            $ins = Api Get "https://graph.facebook.com/$graph/$($id)/video_insights?metric=blue_reels_play_count&access_token=$tok"
            $d = @($ins.data)[0]
            if ($d) { $o.vistas = @($d.values)[0].value }
        } catch { $o.detalle = "Sin vistas: $_" }
    }
    $o
}

# --- Guardas de subir ---
# Clips que el usuario descarto expresamente: no van a ninguna plataforma
function Descartado([string]$clip) {
    $ruta = Join-Path $raizDatos 'datos\publicador\descartados.json'
    if (-not $clip -or -not (Test-Path -LiteralPath $ruta)) { return $false }
    @((LeerJson $ruta).clips) -contains $clip
}
# Cada cuenta lleva su propia version: el mismo video no se sube a dos cuentas de la misma plataforma.
# Devuelve la cuenta que ya lo tiene, o $null. Mira los resultados guardados junto a los envios.
function YaEnOtraCuenta([string]$dir, [string]$p, [string]$alias, [string]$archivo) {
    $mio = $archivo -replace '\\', '/'
    foreach ($f in @(Get-ChildItem -LiteralPath $dir -Filter '*.resultado.json')) {
        try {
            $r = LeerJson $f.FullName
            if (-not $r.ok -or $r.plataforma -ne $p) { continue }
            $e = LeerJson ($f.FullName -replace '\.resultado\.json$', '.json')
            $otra = AliasDe $e
            if ($otra -ne $alias -and (([string]$e.archivo) -replace '\\', '/') -ieq $mio) { return "$otra ($($r.fecha))" }
        } catch { }
    }
    $null
}

# --- Validacion previa (la usan subir y -Simular) ---
function Duracion([string]$archivo) {
    if (-not (Test-Path -LiteralPath $ffprobe)) { return $null }
    try {
        $s = & $ffprobe -v error -show_entries format=duration -of 'default=nw=1:nk=1' $archivo
        [math]::Round([double]::Parse(([string]@($s)[0]).Trim(), $cultura), 1)
    } catch { $null }
}
function Validar($envio, [string]$p, [string]$archivo) {
    $err = New-Object Collections.Generic.List[string]
    $avi = New-Object Collections.Generic.List[string]
    $dur = $null
    $texto = [string]$envio.texto
    if (-not $envio.archivo -or -not (Test-Path -LiteralPath $archivo)) { $err.Add("No existe el video: $($envio.archivo)") }
    elseif ((Get-Item -LiteralPath $archivo).Length -eq 0) { $err.Add('El video esta vacio') }
    else {
        $dur = Duracion $archivo
        if ($null -eq $dur) { $avi.Add('No se pudo medir la duracion (falta ffprobe en herramientas/bin)') }
    }
    if (-not $texto.Trim()) { $err.Add('Falta el texto') }
    $hashtags = [regex]::Matches($texto, '#[\p{L}\p{N}_]+').Count
    switch ($p) {
        'youtube' {
            # Reglas del manual de YouTube (legion/03-publicador/manual-youtube.md, D-22). Ninguna subida se las salta.
            $cfgY = $config.plataformas.youtube
            $aliasY = AliasDe $envio
            $ctaY = CfgCuenta 'youtube' $aliasY
            $titulo = [string]$envio.titulo
            if (-not $titulo.Trim()) { $err.Add('Falta el titulo') }
            elseif ($titulo.Length -gt 100) { $err.Add("Titulo de $($titulo.Length) caracteres; YouTube admite 100") }
            if (($titulo + $texto) -match '[<>]') { $err.Add('YouTube no admite < ni > en el titulo ni en la descripcion') }
            if ($utf8.GetByteCount($texto) -gt 5000) { $err.Add('Descripcion de mas de 5000 bytes') }
            if (($titulo + $texto) -match '[\x00-\x08\x0B\x0C\x0E-\x1F]') { $err.Add('Hay caracteres de control en el titulo o la descripcion') }
            foreach ($m in 'PENDIENTE', '[ENLACE]', '[TEMA]', '[NOMBRE', '{TEMA}', 'TODO: ', 'REEMPLAZAR') {
                if ($titulo.Contains($m) -or $texto.Contains($m)) { $err.Add("Queda un marcador sin reemplazar en el titulo o la descripcion: $m (manual sec. 18.3)") }
            }
            # sec. 10.1: el aviso educativo, exactamente una vez, en su propio parrafo y antes de los hashtags
            $aviso = AvisoYoutube (AliasDe $envio)
            if (-not $aviso) { $err.Add('Falta youtube.aviso en config.json: sin el aviso educativo no se sube nada (manual sec. 10.1)') }
            else {
                $n = Veces $texto $aviso
                if ($n -ne 1) { $err.Add("El aviso educativo tiene que ir exactamente una vez en la descripcion; va $n (manual sec. 10.1)") }
                else {
                    $pos = $texto.IndexOf($aviso, [StringComparison]::Ordinal)
                    $antes = $texto.Substring(0, $pos)
                    $despues = $texto.Substring($pos + $aviso.Length)
                    if ($antes.Trim() -and $antes -notmatch '\n[ \t]*\r?\n[ \t]*$') { $err.Add('El aviso educativo va en su propio parrafo: deja una linea en blanco antes (manual sec. 10.1)') }
                    if ($despues.Trim() -and $despues -notmatch '^[ \t]*\r?\n[ \t]*\r?\n') { $err.Add('El aviso educativo va en su propio parrafo: deja una linea en blanco despues (manual sec. 10.1)') }
                    if ([regex]::IsMatch($antes, '(^|\s)#[\p{L}\p{N}_]+')) { $err.Add('Hay hashtags antes del aviso educativo; van despues (manual sec. 10.1)') }
                }
            }
            # sec. 11.2 y sec. 11.3: exactamente 25 etiquetas, sin repetir, sin # ni comas, y 500 caracteres contados como la API
            $tags = @($envio.etiquetas | ForEach-Object { [string]$_ })
            $exactas = Campo $cfgY 'etiquetas_exactas'
            if ($null -eq $exactas) { $exactas = 25 }
            if ($tags.Count -ne [int]$exactas) { $err.Add("Van $($tags.Count) etiquetas; el manual pide exactamente $exactas (manual sec. 11.2)") }
            if (@($tags | Where-Object { -not $_.Trim() -or $_ -ne $_.Trim() }).Count) { $err.Add('Hay etiquetas vacias o con espacios al principio o al final') }
            if (@($tags | Where-Object { $_ -match '[#,]' }).Count) { $err.Add('Las etiquetas no llevan # ni comas (manual sec. 11.2)') }
            if (@($tags | ForEach-Object { $_.Trim().ToLowerInvariant() } | Select-Object -Unique).Count -ne $tags.Count) { $err.Add('Hay etiquetas repetidas (manual sec. 11.3)') }
            $largoTags = LargoEtiquetas $tags
            if ($largoTags -gt 500) { $err.Add("Las etiquetas suman $largoTags caracteres contados como la API (con comas y comillas); el maximo es 500 (manual sec. 11.3)") }
            # sec. 13.6 a sec. 13.9 y sec. 20.2: decisiones que no pueden quedar sin responder
            foreach ($d in 'para_ninos', 'ia_realista', 'promocion_pagada', 'restriccion_edad') {
                if ((Campo $envio $d) -isnot [bool]) { $err.Add("Falta la decision '$d' (true o false) en el envio (manual sec. 13.6 a sec. 13.9)") }
            }
            if ((Campo $envio 'restriccion_edad') -eq $true) { $err.Add('El envio pide restriccion de edad, que solo se pone en YouTube Studio: se sube a mano (manual sec. 15) o se corrige la decision') }
            # sec. 13.1: el canal se confirma por su ID, no por el nombre
            if (-not $ctaY) { $err.Add("La cuenta '$aliasY' no esta en config.json -> plataformas.youtube.cuentas") }
            elseif ([string](Campo $ctaY 'canal_id') -notmatch '^UC[\w-]{22}$') { $err.Add("La cuenta '$aliasY' no tiene canal_id (UC...) en config.json: sin el canal confirmado no se sube nada (manual sec. 13.1). El ID sale en 'estado'.") }
            # sec. 5 y sec. 20.2: formato, orientacion y duracion
            $formato = [string](Campo $envio 'formato')
            if (@('short', 'largo') -notcontains $formato) { $err.Add("Falta 'formato' (short o largo) en el envio (manual sec. 5)") }
            if ($dur -ne $null -and (Test-Path -LiteralPath $archivo)) {
                $dv = DimVideo $archivo
                if ($dv -and $formato -eq 'short' -and $dv.ancho -gt $dv.alto) { $err.Add("Un Short va vertical o cuadrado; este video es $($dv.ancho)x$($dv.alto) (manual sec. 5)") }
                if ($dv -and $formato -eq 'largo' -and $dv.ancho -le $dv.alto) { $err.Add("Un video largo va horizontal (16:9); este es $($dv.ancho)x$($dv.alto) (manual sec. 5)") }
            }
            $maxShort = Campo $cfgY 'short_max_seg'
            if ($null -eq $maxShort) { $maxShort = 60 }
            if ($formato -eq 'short' -and $null -ne $dur -and $dur -gt [double]$maxShort) { $err.Add("Short de $dur s; el maximo del proyecto es $maxShort s (manual sec. 5 y sec. 14.3)") }
            if ($formato -eq 'largo' -and $null -ne $dur -and $dur -le 180) { $avi.Add('Dura 3 minutos o menos: si queda vertical o cuadrado, YouTube lo trata como Short') }
            # sec. 4.3 y sec. 12: la miniatura aprobada, o la automatica aprobada de forma expresa
            $mini = [string](Campo $envio 'miniatura')
            if ($mini) {
                $rutaMini = RutaDe $mini
                if (-not (Test-Path -LiteralPath $rutaMini)) { $err.Add("No existe la miniatura: $mini") }
                elseif ($rutaMini -notmatch '\.(jpe?g|png)$') { $err.Add('La miniatura va en JPG o PNG (manual sec. 12.2)') }
                elseif ((Get-Item -LiteralPath $rutaMini).Length -gt 50MB) { $err.Add('La miniatura pasa de 50 MB (manual sec. 12.2)') }
                else {
                    $dm = DimImagen $rutaMini
                    if ($dm) {
                        $rel = $dm.ancho / [double]$dm.alto
                        if ($formato -eq 'largo' -and ([math]::Abs($rel - 16 / 9) -gt 0.02 -or $dm.ancho -lt 640)) { $err.Add("Miniatura de $($dm.ancho)x$($dm.alto): un video largo pide 16:9 y al menos 640 px de ancho (manual sec. 12.2)") }
                        if ($formato -eq 'short' -and ([math]::Abs($rel - 9 / 16) -gt 0.02 -or $dm.alto -lt 640)) { $err.Add("Miniatura de $($dm.ancho)x$($dm.alto): un Short pide 9:16 y al menos 640 px de alto (manual sec. 12.2)") }
                    } else { $avi.Add('No se pudieron medir las dimensiones de la miniatura') }
                }
            } elseif ((Campo $envio 'miniatura_automatica') -ne $true) { $err.Add("Falta 'miniatura' (ruta de la aprobada) o 'miniatura_automatica': true aprobada por el usuario (manual sec. 4.3)") }
            # sec. 13.20 y sec. 13.21: visibilidad final y hora; el video sube privado y se publica o programa despues de revisar
            if ($envio.privacidad -and @('private', 'unlisted', 'public') -notcontains $envio.privacidad) { $err.Add("Privacidad no valida para YouTube: $($envio.privacidad)") }
            try {
                $cuando = FechaProgramada $envio
                if ($cuando -and $cuando -lt [DateTimeOffset]::Now.AddMinutes(60)) { $err.Add("La hora programada ($($envio.programado)) ya paso o falta menos de una hora: el video sube privado y se programa despues de procesarse y de poner la miniatura (manual sec. 17.2)") }
            } catch { $err.Add("Hora programada no valida: $($envio.programado). Usa ISO 8601 con zona, p. ej. 2026-11-22T17:00:00-05:00") }
        }
        'tiktok' {
            if ($texto.Length -gt 2200) { $err.Add("Texto de $($texto.Length) caracteres; TikTok admite 2200") }
            if ($null -ne $dur -and $dur -lt 3) { $err.Add('TikTok pide al menos 3 segundos') }
            if ($envio.privacidad -and @('PUBLIC_TO_EVERYONE', 'MUTUAL_FOLLOW_FRIENDS', 'FOLLOWER_OF_CREATOR', 'SELF_ONLY') -notcontains $envio.privacidad) { $err.Add("Privacidad no valida para TikTok: $($envio.privacidad)") }
        }
        'instagram' {
            if ($texto.Length -gt 2200) { $err.Add("Texto de $($texto.Length) caracteres; Instagram admite 2200") }
            if ($hashtags -gt 30) { $err.Add("$hashtags hashtags; Instagram admite 30") }
            if ($null -ne $dur -and ($dur -lt 3 -or $dur -gt 900)) { $err.Add("Instagram Reels admite de 3 s a 15 min; el clip dura $dur s") }
        }
        'facebook' {
            if ($null -ne $dur -and ($dur -lt 3 -or $dur -gt 90)) { $err.Add("Facebook Reels admite de 3 a 90 s; el clip dura $dur s") }
            if ($envio.privacidad -and @('PUBLISHED', 'DRAFT') -notcontains $envio.privacidad) { $err.Add("Estado no valido para Facebook: $($envio.privacidad)") }
        }
    }
    [pscustomobject]@{ errores = $err; avisos = $avi; duracion = $dur }
}

# --- Panel ---
# Lo que estado y panel cuentan de cada cuenta sin usar la red
function FilaCuenta([string]$p, $cta, $cred) {
    $script:cuentaAct = [string]$cta.alias
    $activaCta = if ($null -eq (Campo $cta 'activa')) { $true } else { [bool]$cta.activa }
    $tope = Campo $cta 'max_por_dia'
    if ($null -eq $tope) { $tope = Campo $config.plataformas.$p 'max_por_dia' }
    [ordered]@{ plataforma = $p; cuenta = [string]$cta.alias; activa = ([bool]$config.plataformas.$p.activa -and $activaCta); linea = (Campo $cta 'linea'); max_por_dia = $tope; credenciales = [bool](Campo $cred (ClaveCred $p)) }
}
function Entero($x) { if ($null -eq $x -or "$x" -eq '') { $null } else { try { [long]$x } catch { $null } } }
# Fecha de referencia de una entrada del estado, para quedarse con las de los ultimos dias
function FechaDe($e) {
    foreach ($n in 'publicado', 'aprobado', 'creado', 'ventana_hasta') {
        $v = Campo $e $n
        if ($v) { try { return [datetime]::Parse([string]$v, $cultura) } catch { } }
    }
    $null
}
# Pagina del panel. Solo ASCII: los acentos van como entidades HTML o escapes \u. Los datos entran en __DATOS__.
$plantillaPanel = @'
<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Panel del Publicador</title>
<style>
:root { --fondo:#f6f5f2; --tarjeta:#ffffff; --texto:#1c1b19; --tenue:#6b6a66; --linea:#e3e1db; --acento:#0f6e56; --acento-suave:#e2f1ec; --alerta:#a4530a; --alerta-suave:#fbefdc; }
@media (prefers-color-scheme: dark) { :root { --fondo:#141413; --tarjeta:#1e1e1c; --texto:#ecebe7; --tenue:#9c9a94; --linea:#33322f; --acento:#5fc9a8; --acento-suave:#17332b; --alerta:#f0b25e; --alerta-suave:#3a2a12; } }
* { box-sizing:border-box; }
body { margin:0; background:var(--fondo); color:var(--texto); font:15px/1.45 system-ui,-apple-system,"Segoe UI",sans-serif; }
main { max-width:1100px; margin:0 auto; padding:28px 16px 56px; }
h1 { font-size:24px; margin:0 0 4px; letter-spacing:-0.01em; }
h2 { font-size:16px; margin:34px 0 10px; }
.sub { color:var(--tenue); margin:0; font-size:13px; }
.cifras { display:grid; grid-template-columns:repeat(auto-fit,minmax(150px,1fr)); gap:10px; margin-top:20px; }
.cifra { background:var(--tarjeta); border:1px solid var(--linea); border-radius:10px; padding:12px 14px; }
.cifra b { display:block; font-size:26px; font-variant-numeric:tabular-nums; letter-spacing:-0.02em; }
.cifra span { color:var(--tenue); font-size:13px; }
.barra { display:flex; gap:12px; align-items:center; flex-wrap:wrap; margin-bottom:10px; }
input[type=search] { flex:1 1 220px; padding:8px 10px; border:1px solid var(--linea); border-radius:8px; background:var(--tarjeta); color:inherit; font:inherit; }
label.op { color:var(--tenue); font-size:13px; display:flex; gap:6px; align-items:center; }
.tabla { background:var(--tarjeta); border:1px solid var(--linea); border-radius:10px; overflow-x:auto; }
table { width:100%; border-collapse:collapse; }
th, td { padding:9px 12px; text-align:left; border-bottom:1px solid var(--linea); vertical-align:top; }
th { font-size:12px; font-weight:600; color:var(--tenue); white-space:nowrap; }
tbody > tr:last-child > td { border-bottom:0; }
td.n, th.n { text-align:right; font-variant-numeric:tabular-nums; white-space:nowrap; }
tr > td:first-child { min-width:210px; }
tr.pieza { cursor:pointer; }
tr.pieza:hover { background:var(--acento-suave); }
tr.pieza td:first-child::before { content:"\25B8"; display:inline-block; width:1.1em; color:var(--tenue); }
tr.pieza.abierta td:first-child::before { content:"\25BE"; }
tr.detalle > td { background:var(--fondo); padding:0; }
tr.detalle th, tr.detalle td { font-size:13px; padding:7px 12px; }
.id { display:block; color:var(--tenue); font-size:12px; font-family:ui-monospace,Consolas,monospace; overflow-wrap:anywhere; }
.marca { display:inline-block; padding:1px 8px; border-radius:99px; font-size:12px; background:var(--linea); white-space:nowrap; }
.marca.ok { background:var(--acento-suave); color:var(--acento); }
.marca.ojo { background:var(--alerta-suave); color:var(--alerta); }
a { color:var(--acento); }
.vacio { padding:18px 14px; color:var(--tenue); }
ul.avisos { margin:0; padding-left:18px; color:var(--tenue); font-size:13px; }
</style>
</head>
<body>
<main>
<h1>Panel del Publicador</h1>
<p class="sub" id="sub"></p>
<div class="cifras" id="cifras"></div>

<h2>Piezas</h2>
<div class="barra">
  <input type="search" id="buscar" placeholder="Buscar por gancho o id" aria-label="Buscar piezas">
  <label class="op"><input type="checkbox" id="todas"> Incluir lo que a&uacute;n no ha salido</label>
</div>
<div class="tabla"><table>
  <thead><tr><th>Pieza</th><th class="n">Versiones</th><th class="n">Publicadas</th><th class="n">En la bandeja</th><th class="n">En cola</th><th>D&oacute;nde</th><th class="n">Vistas</th><th class="n">Me gusta</th></tr></thead>
  <tbody id="piezas"></tbody>
</table></div>

<h2>Cuentas</h2>
<div class="tabla"><table>
  <thead><tr><th>Plataforma</th><th>Cuenta</th><th>L&iacute;nea</th><th>Estado</th><th class="n">Hoy / tope</th><th class="n" id="thDias"></th><th class="n">Vistas</th></tr></thead>
  <tbody id="cuentas"></tbody>
</table></div>

<div id="zonaAvisos"></div>
</main>
<script id="datos" type="application/json">__DATOS__</script>
<script>
(function () {
  var D = JSON.parse(document.getElementById('datos').textContent);
  var filas = D.filas || [], cuentas = D.cuentas || [], avisos = D.avisos || [];
  var RAYA = '\u2014';
  var NOMBRES = { publicado: 'Publicado', en_borradores: 'En la bandeja', procesando: 'Procesando', aprobado: 'Aprobado', pendiente_aprobacion: 'Por aprobar', error: 'Error', rechazado: 'Rechazado', vencido: 'Vencido' };
  var ORDEN = { publicado: 0, en_borradores: 1, procesando: 2, aprobado: 3, pendiente_aprobacion: 4, error: 5, vencido: 6, rechazado: 7 };
  var FUERA = { publicado: 1, en_borradores: 1, procesando: 1 };
  var COLA = { aprobado: 1, pendiente_aprobacion: 1 };
  var PLATAFORMAS = { youtube: 'YouTube', tiktok: 'TikTok', instagram: 'Instagram', facebook: 'Facebook' };

  function h(tag, attrs) {
    var e = document.createElement(tag), k, i, c;
    if (attrs) for (k in attrs) {
      if (k === 'text') e.textContent = attrs[k]; else if (k === 'cls') e.className = attrs[k]; else e.setAttribute(k, attrs[k]);
    }
    for (i = 2; i < arguments.length; i++) { c = arguments[i]; if (c != null) e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); }
    return e;
  }
  function num(x) { return x == null || x === '' ? RAYA : Number(x).toLocaleString('es-CO'); }
  function suma(lista, campo) {
    var t = null;
    lista.forEach(function (f) { if (f[campo] != null && f[campo] !== '') t = (t || 0) + Number(f[campo]); });
    return t;
  }
  function unicos(lista) { var v = {}, r = []; lista.forEach(function (x) { if (!v[x]) { v[x] = 1; r.push(x); } }); return r; }
  function fecha(s) {
    if (!s) return RAYA;
    var d = new Date(s);
    if (isNaN(d)) return s;
    return d.toLocaleDateString('es-CO', { day: 'numeric', month: 'short' }) + ', ' + d.toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit', hour12: false });
  }
  function mismoDia(s, d) { var x = new Date(s); return !isNaN(x) && x.getFullYear() === d.getFullYear() && x.getMonth() === d.getMonth() && x.getDate() === d.getDate(); }
  function plataforma(p) { return PLATAFORMAS[p] || p; }
  function marca(estado) {
    var cls = 'marca' + (estado === 'publicado' ? ' ok' : (estado === 'error' || estado === 'vencido' ? ' ojo' : ''));
    return h('span', { cls: cls, text: NOMBRES[estado] || estado });
  }

  // Una pieza es un momento: el clip original y sus variantes
  var mapa = {}, piezas = [];
  filas.forEach(function (f) {
    var p = mapa[f.pieza];
    if (!p) { p = mapa[f.pieza] = { id: f.pieza, titulo: null, filas: [] }; piezas.push(p); }
    p.filas.push(f);
    if (f.gancho && (f.clip === f.pieza || !p.titulo)) p.titulo = f.gancho;
  });
  piezas.forEach(function (p) {
    var fuera = p.filas.filter(function (f) { return FUERA[f.estado]; });
    p.versiones = unicos(p.filas.map(function (f) { return f.clip; })).length;
    p.publicadas = fuera.filter(function (f) { return f.estado === 'publicado'; }).length;
    p.bandeja = fuera.length - p.publicadas;
    p.cola = p.filas.filter(function (f) { return COLA[f.estado]; }).length;
    p.donde = unicos(fuera.map(function (f) { return plataforma(f.plataforma) + (f.cuenta && f.cuenta !== 'principal' ? ' (' + f.cuenta + ')' : ''); }));
    p.vistas = suma(p.filas, 'vistas');
    p.megusta = suma(p.filas, 'me_gusta');
    p.ultima = fuera.map(function (f) { return f.publicado || ''; }).sort().pop() || '';
    p.texto = ((p.titulo || '') + ' ' + p.id + ' ' + p.filas.map(function (f) { return f.clip; }).join(' ')).toLowerCase();
    p.filas.sort(function (a, b) { return (ORDEN[a.estado] - ORDEN[b.estado]) || a.clip.localeCompare(b.clip) || a.plataforma.localeCompare(b.plataforma); });
  });
  piezas.sort(function (a, b) {
    return ((b.vistas == null ? -1 : b.vistas) - (a.vistas == null ? -1 : a.vistas)) || (b.publicadas - a.publicadas) || (b.bandeja - a.bandeja) || b.ultima.localeCompare(a.ultima) || a.id.localeCompare(b.id);
  });

  function detalle(p) {
    var cuerpo = h('tbody');
    p.filas.forEach(function (f) {
      var version = f.clip === p.id ? 'Original' : 'Variante';
      var celda = h('td', null, version, h('span', { cls: 'id', text: f.clip }));
      if (f.diferencia) celda.appendChild(h('span', { cls: 'id', text: f.diferencia }));
      cuerpo.appendChild(h('tr', null, celda,
        h('td', { text: plataforma(f.plataforma) }), h('td', { text: f.cuenta || 'principal' }), h('td', null, marca(f.estado)),
        h('td', { text: fecha(f.publicado) }), h('td', { cls: 'n', text: num(f.vistas) }), h('td', { cls: 'n', text: num(f.me_gusta) }),
        h('td', { cls: 'n', text: num(f.comentarios) }),
        h('td', null, f.url ? h('a', { href: f.url, target: '_blank', rel: 'noopener', text: 'Abrir' }) : RAYA)));
    });
    var cab = h('thead', null, h('tr', null, h('th', { text: 'Versi\u00f3n' }), h('th', { text: 'Plataforma' }), h('th', { text: 'Cuenta' }), h('th', { text: 'Estado' }),
      h('th', { text: 'Subido' }), h('th', { cls: 'n', text: 'Vistas' }), h('th', { cls: 'n', text: 'Me gusta' }), h('th', { cls: 'n', text: 'Comentarios' }), h('th', { text: 'Enlace' })));
    return h('tr', { cls: 'detalle' }, h('td', { colspan: '8' }, h('table', null, cab, cuerpo)));
  }

  var tabla = document.getElementById('piezas'), buscar = document.getElementById('buscar'), todas = document.getElementById('todas');
  function pintar() {
    var q = buscar.value.trim().toLowerCase(), n = 0;
    tabla.textContent = '';
    piezas.forEach(function (p) {
      if (!todas.checked && !(p.publicadas + p.bandeja)) return;
      if (q && p.texto.indexOf(q) < 0) return;
      n++;
      var fila = h('tr', { cls: 'pieza', tabindex: '0' },
        h('td', null, p.titulo || p.id, h('span', { cls: 'id', text: p.id })),
        h('td', { cls: 'n', text: num(p.versiones) }), h('td', { cls: 'n', text: num(p.publicadas) }), h('td', { cls: 'n', text: num(p.bandeja) }),
        h('td', { cls: 'n', text: num(p.cola) }), h('td', { text: p.donde.join(', ') || RAYA }),
        h('td', { cls: 'n', text: num(p.vistas) }), h('td', { cls: 'n', text: num(p.megusta) }));
      var abierto = null;
      function alternar() {
        if (abierto) { abierto.remove(); abierto = null; fila.classList.remove('abierta'); }
        else { abierto = detalle(p); fila.after(abierto); fila.classList.add('abierta'); }
      }
      fila.addEventListener('click', alternar);
      fila.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); alternar(); } });
      tabla.appendChild(fila);
    });
    if (!n) tabla.appendChild(h('tr', null, h('td', { colspan: '8', cls: 'vacio', text: piezas.length ? 'Nada coincide. Marca la casilla para ver tambi\u00e9n lo que a\u00fan no ha salido.' : 'Todav\u00eda no hay nada en la cola del Publicador.' })));
  }
  buscar.addEventListener('input', pintar);
  todas.addEventListener('change', pintar);
  pintar();

  // Cuentas
  var hoy = new Date(), cuerpoCuentas = document.getElementById('cuentas');
  document.getElementById('thDias').textContent = '\u00daltimos ' + D.dias + ' d\u00edas';
  cuentas.forEach(function (c) {
    var suyas = filas.filter(function (f) { return f.plataforma === c.plataforma && (f.cuenta || 'principal') === c.cuenta && FUERA[f.estado]; });
    var deHoy = suyas.filter(function (f) { return mismoDia(f.publicado, hoy); }).length;
    var estado = !c.activa ? h('span', { cls: 'marca', text: 'Inactiva' }) : (c.credenciales ? h('span', { cls: 'marca ok', text: 'Lista' }) : h('span', { cls: 'marca ojo', text: 'Sin credenciales en esta PC' }));
    cuerpoCuentas.appendChild(h('tr', null, h('td', { text: plataforma(c.plataforma) }), h('td', { text: c.cuenta }), h('td', { text: c.linea || RAYA }), h('td', null, estado),
      h('td', { cls: 'n', text: deHoy + ' / ' + (c.max_por_dia == null ? RAYA : c.max_por_dia) }), h('td', { cls: 'n', text: num(suyas.length) }), h('td', { cls: 'n', text: num(suma(suyas, 'vistas')) })));
  });

  // Cifras de arriba
  var fueraTodas = filas.filter(function (f) { return FUERA[f.estado]; });
  var publicadas = fueraTodas.filter(function (f) { return f.estado === 'publicado'; }).length;
  var cifras = [
    [piezas.filter(function (p) { return p.publicadas + p.bandeja; }).length, 'Piezas que ya salieron'],
    [publicadas, 'Publicaciones'],
    [fueraTodas.length - publicadas, 'En la bandeja o en proceso'],
    [filas.filter(function (f) { return COLA[f.estado]; }).length, 'En cola'],
    [cuentas.filter(function (c) { return c.activa && c.credenciales; }).length, 'Cuentas listas'],
    [suma(filas, 'vistas'), 'Vistas medidas']
  ];
  var zona = document.getElementById('cifras');
  cifras.forEach(function (c) { zona.appendChild(h('div', { cls: 'cifra' }, h('b', { text: num(c[0]) }), h('span', { text: c[1] }))); });

  document.getElementById('sub').textContent = 'Generado el ' + fecha(D.generado) + ' \u00b7 \u00faltimos ' + D.dias + ' d\u00edas \u00b7 ' +
    (D.medido ? 'vistas le\u00eddas el ' + fecha(D.medido) : 'vistas sin leer todav\u00eda') + (D.simulacion ? ' \u00b7 en simulaci\u00f3n' : '');

  if (avisos.length) {
    var lista = h('ul', { cls: 'avisos' });
    avisos.forEach(function (a) { lista.appendChild(h('li', { text: a })); });
    var z = document.getElementById('zonaAvisos');
    z.appendChild(h('h2', { text: 'Avisos' }));
    z.appendChild(lista);
  }
})();
</script>
</body>
</html>
'@

switch ($Accion) {
    'estado' {
        $cred = LeerCred
        # Una fila por cuenta. "cuenta" es el alias de config.json; "nombre", como se llama en la plataforma.
        $lista = foreach ($p in $plataformas) { foreach ($cta in @(CuentasDe $p)) {
            $o = FilaCuenta $p $cta $cred
            $c = Campo $cred (ClaveCred $p)
            $o.token = 'sin_credenciales'; $o.nombre = $null; $o.detalle = ''
            if ($c) {
                try {
                    switch ($p) {
                        'youtube' {
                            # El ID del canal es el que manda (manual sec. 13.1): va en config.json como canal_id
                            $ch = CanalYoutube
                            $o.nombre = $ch.snippet.title
                            $o.canal_id = [string]$ch.id
                            $notas = @()
                            $idCfg = [string](Campo $cta 'canal_id')
                            if (-not $idCfg) { $notas += 'falta canal_id en config.json (copia el de esta fila)' }
                            elseif ($idCfg -ne $o.canal_id) { $notas += "OJO: el canal_id de config.json ($idCfg) no es el de este token" }
                            if (-not (AlcanceCompletoYoutube)) { $notas += 'falta el permiso de gestionar videos: vuelve a autorizar esta cuenta' }
                            # Verificacion por telefono (funciones intermedias): sin ella no hay miniaturas propias ni videos de mas de 15 min.
                            # La API no la da directa; longUploadsStatus = allowed es su senal.
                            $largos = [string](Campo $ch.status 'longUploadsStatus')
                            $o.verificado_telefono = ($largos -eq 'allowed')
                            if ($largos -and $largos -ne 'allowed') { $notas += "canal sin verificar con telefono ($largos): sin miniaturas propias ni videos de mas de 15 min; se verifica en Studio > Configuracion > Canal > Funciones aptas" }
                            $o.detalle = $notas -join '; '
                        }
                        'tiktok' {
                            # Nombre visible de la cuenta conectada (user.info.basic), para saber adonde van los videos
                            $hTk = @{ Authorization = "Bearer $(TokenTiktok)" }
                            $yo = Api Get 'https://open.tiktokapis.com/v2/user/info/?fields=display_name' $null $hTk
                            RevisarTiktok $yo
                            $u = UsuarioTiktok $c
                            $o.nombre = if ($u) { "@$u ($($yo.data.user.display_name))" } else { $yo.data.user.display_name }
                            # Privacidades que TikTok admite hoy en publicacion directa (sin auditoria: solo SELF_ONLY)
                            try {
                                $ci = Api Post 'https://open.tiktokapis.com/v2/post/publish/creator_info/query/' '{}' $hTk
                                RevisarTiktok $ci
                                $o.detalle = "directo admite: $(@($ci.data.privacy_level_options) -join ', ')"
                            } catch { $o.detalle = "directo no disponible: $_" }
                        }
                        'instagram' { $ci = CredInstagram; $o.nombre = (Api Get "$(BaseInstagram)/$($ci.ig_user_id)?fields=username&access_token=$([Uri]::EscapeDataString($ci.access_token))").username }
                        'facebook' { $o.nombre = (Api Get "https://graph.facebook.com/$graph/$($c.page_id)?fields=name&access_token=$([Uri]::EscapeDataString($c.page_token))").name }
                    }
                    $o.token = 'valido'
                } catch { $o.token = 'error'; $o.detalle = "$_" }
            }
            $o
        } }
        Salir ([ordered]@{ fecha = (Ahora); espacio = $(if ($espacio) { $espacio } else { $null }); base = $prefijo; modo = $config.modo; simulacion = [bool]$config.simulacion; plataformas = @($lista) }) $true
    }

    'metricas' {
        # Recorre la raiz y todos los espacios: cada canal se mide en la PC que tiene sus credenciales
        $cred = LeerCred
        $rutas = @(Join-Path $raiz 'legion\03-publicador\config.json')
        $dirEsp = Join-Path $raiz 'espacios'
        if (Test-Path -LiteralPath $dirEsp) {
            $rutas += @(Get-ChildItem -LiteralPath $dirEsp -Directory | ForEach-Object { Join-Path $_.FullName 'legion\03-publicador\config.json' } | Where-Object { Test-Path -LiteralPath $_ })
        }
        $pc = $env:COMPUTERNAME
        $rutaNarr = Join-Path $raiz 'narrador.local.json'
        if (Test-Path -LiteralPath $rutaNarr) { $pcN = [string](Campo (LeerJson $rutaNarr) 'pc'); if ($pcN) { $pc = $pcN } }
        $vistos = @{}
        $canales = @()
        $ajenos = @()
        $aliasTok = $null
        foreach ($ruta in $rutas) {
            $cfg = LeerJson $ruta
            $esp = if (Dentro $ruta $dirEsp) { Split-Path (Split-Path (Split-Path (Split-Path $ruta))) -Leaf } else { 'raiz' }
            foreach ($cta in @(Campo $cfg.plataformas.youtube 'cuentas' | Where-Object { $_ })) {
                $script:cuentaAct = [string]$cta.alias
                if (-not (Campo $cred (ClaveCred 'youtube'))) {
                    if ([string](Campo $cta 'canal_id')) { $ajenos += [pscustomobject]@{ cta = $cta; esp = $esp } }
                    continue
                }
                $f = MedirCanalYoutube $cta $esp $pc
                if ($f.canal_id) { if ($vistos[$f.canal_id]) { continue } ; $vistos[$f.canal_id] = $true }
                if (-not $f.error -or $f.analytics -eq 'error') { if (-not $aliasTok) { $aliasTok = [string]$cta.alias } }
                $canales += $f
            }
        }
        # Canales con canal_id que esta PC no tiene autorizados (p. ej. History Legion, en la PC de Felipe): solo los
        # datos publicos (suscriptores, vistas, videos), leidos con el token de un canal que si esta autorizado aqui.
        # Las horas y los Shorts los mide la PC que tiene el canal; EnviarMetricasMC no pisa una medicion completa reciente.
        $ajenos = @($ajenos | Where-Object { -not $vistos[[string]$_.cta.canal_id] })
        if ($aliasTok -and $ajenos.Count) {
            $script:cuentaAct = $aliasTok
            try {
                $ids = (@($ajenos | ForEach-Object { [string]$_.cta.canal_id } | Select-Object -Unique) -join ',')
                $r = Api Get "https://www.googleapis.com/youtube/v3/channels?part=snippet,statistics&id=$([Uri]::EscapeDataString($ids))" $null @{ Authorization = "Bearer $(TokenYoutube)" }
                foreach ($c in @($r.items)) {
                    if (-not $c -or $vistos[[string]$c.id]) { continue }
                    $vistos[[string]$c.id] = $true
                    $a = @($ajenos | Where-Object { [string]$_.cta.canal_id -eq [string]$c.id })[0]
                    $canales += [ordered]@{ plataforma = 'YouTube'; cuenta = [string]$a.cta.alias; espacio = $a.esp; pc = $pc; responsable = $null
                        canal_id = [string]$c.id; nombre = [string]$c.snippet.title; handle = [string](Campo $c.snippet 'customUrl')
                        suscriptores = Entero $c.statistics.subscriberCount; suscriptores_ocultos = [bool](Campo $c.statistics 'hiddenSubscriberCount')
                        vistas_total = Entero $c.statistics.viewCount; videos = Entero $c.statistics.videoCount
                        fuente = 'publico'; analytics = 'no_aplica'; error = $null; actualizado = (Ahora) }
                }
            } catch { $canales += [ordered]@{ cuenta = 'publicos'; error = "Datos publicos: $_" } }
        }
        $mc = $null
        if (-not $SinEnviar) { $mc = EnviarMetricasMC $canales }
        Salir ([ordered]@{ fecha = (Ahora); pc = $pc; mission_control = $mc; canales = @($canales) }) $true
    }

    'subir' {
        $res = [ordered]@{ ok = $false; plataforma = $Plataforma; cuenta = $null; clip = $null; simulado = [bool]$Simular; estado = $null; id_publicacion = $null; url = $null; privacidad = $null; duracion_seg = $null; avisos = @(); error = $null; fecha = (Ahora) }
        try {
            if (-not $Plataforma -or -not $Datos) { throw 'Uso: subir -Plataforma <p> -Datos <envio.json> [-Simular]' }
            $rutaDatos = [IO.Path]::GetFullPath($(if ([IO.Path]::IsPathRooted($Datos)) { $Datos } else { Join-Path $raiz $Datos }))
            # Cada PC solo sube lo de su espacio: asi no publica por error los envios ni los videos de otra
            if (-not (EsDeAqui $rutaDatos)) { $res.estado = 'invalido'; throw "Ese envio no es de esta PC, que trabaja en $dondeTrabaja. Sus envios estan en $($prefijo)datos/publicador/envios/." }
            $envio = LeerJson $rutaDatos
            $res.clip = $envio.clip
            if ($envio.plataforma -and $envio.plataforma -ne $Plataforma) { throw "El envio es para $($envio.plataforma), no para $Plataforma" }
            # La cuenta la decide el envio; -Cuenta solo sirve para comprobar que se sube adonde se cree
            $alias = AliasDe $envio
            $res.cuenta = $alias
            if ($Cuenta -and $Cuenta -ne $alias) { throw "El envio es para la cuenta $alias, no para $Cuenta" }
            UsarCuenta $Plataforma $alias
            if (Descartado ([string]$envio.clip)) { $res.estado = 'descartado'; throw "El usuario descarto este clip ($($prefijo)datos/publicador/descartados.json). No se sube a ninguna plataforma." }
            # Como en revisar, el archivo puede ser una ruta absoluta (p. ej. los Shorts del Narrador en Descargas)
            $archivo = RutaDe ([string]$envio.archivo)
            if (-not (EsDeAqui ([IO.Path]::GetFullPath($archivo)))) { $res.estado = 'invalido'; throw "El video del envio ($($envio.archivo)) no es de esta PC, que trabaja en $dondeTrabaja. Sus clips estan en $($prefijo)salidas/clipero/clips/." }
            $v = Validar $envio $Plataforma $archivo
            $res.avisos = @($v.avisos)
            $res.duracion_seg = $v.duracion
            if ($v.errores.Count) { $res.estado = 'invalido'; throw ($v.errores -join ' | ') }
            if ($Simular) { $res.ok = $true; $res.estado = 'simulado'; Salir $res $true }

            # Guardas para no publicar nunca dos veces lo mismo
            $rutaRes = $rutaDatos -replace '\.json$', '.resultado.json'
            $marca = $rutaDatos -replace '\.json$', '.enviando'
            if (Test-Path -LiteralPath $rutaRes) {
                $previo = LeerJson $rutaRes
                if ($previo.ok) { $res.estado = 'duplicado'; throw "Este envio ya se subio ($($previo.id_publicacion), $($previo.fecha)). No se repite." }
            }
            if (Test-Path -LiteralPath $marca) { $res.estado = 'interrumpido'; throw "Una subida anterior de este envio se corto a medias. Revisa la plataforma: si no se publico, borra $marca y reintenta." }
            $otra = YaEnOtraCuenta (Split-Path $rutaDatos) $Plataforma $alias ([string]$envio.archivo)
            if ($otra) { $res.estado = 'repetido'; throw "Este mismo video ya se subio a $Plataforma en la cuenta $otra. Cada cuenta lleva una version distinta: usa una variante del Clipero." }
            if (-not $config.plataformas.$Plataforma.activa) { throw "La plataforma $Plataforma no esta activa en config.json" }
            $cfgCta = CfgCuenta $Plataforma $alias
            if ($null -ne (Campo $cfgCta 'activa') -and -not $cfgCta.activa) { throw "La cuenta $alias de $Plataforma no esta activa en config.json" }
            if ($config.simulacion) { throw 'config.json tiene simulacion: true; solo se admite -Simular' }

            # La marca solo sobrevive si el proceso muere a mitad de la subida
            [IO.File]::WriteAllText($marca, (Ahora), $utf8)
            try {
                $r = switch ($Plataforma) {
                    'youtube' { SubirYoutube $envio $archivo }
                    'tiktok' { SubirTiktok $envio $archivo }
                    'instagram' { SubirInstagram $envio $archivo }
                    'facebook' { SubirFacebook $envio $archivo }
                }
            } finally { Remove-Item -LiteralPath $marca -Force }
            foreach ($k in @($r.Keys)) { $res[$k] = $r[$k] }
            $res.ok = $true
            EscribirJson $rutaRes $res
            Salir $res $true
        } catch {
            $res.error = "$_"
            if (-not $res.estado) { $res.estado = 'error' }
            Salir $res $false
        }
    }

    'revisar' {
        # Solo comprueba un envio contra las reglas (en YouTube, el manual). No usa la red ni sube nada.
        # El archivo puede estar fuera del proyecto (ruta absoluta): sirve antes de subir a mano por YouTube Studio.
        $res = [ordered]@{ ok = $false; plataforma = $Plataforma; cuenta = $null; clip = $null; formato = $null; duracion_seg = $null; sha256 = $null; etiquetas = $null; caracteres_etiquetas = $null; errores = @(); avisos = @(); error = $null; fecha = (Ahora) }
        try {
            if (-not $Plataforma -or -not $Datos) { throw 'Uso: revisar -Plataforma <p> -Datos <envio.json>' }
            $envio = LeerJson (RutaDe $Datos)
            $res.clip = $envio.clip
            if ($envio.plataforma -and $envio.plataforma -ne $Plataforma) { throw "El envio es para $($envio.plataforma), no para $Plataforma" }
            $res.cuenta = AliasDe $envio
            $res.formato = Campo $envio 'formato'
            $archivo = RutaDe ([string]$envio.archivo)
            $v = Validar $envio $Plataforma $archivo
            $res.errores = @($v.errores)
            $res.avisos = @($v.avisos)
            $res.duracion_seg = $v.duracion
            $res.etiquetas = @($envio.etiquetas).Count
            if ($Plataforma -eq 'youtube') { $res.caracteres_etiquetas = LargoEtiquetas @($envio.etiquetas | ForEach-Object { [string]$_ }) }
            if ($envio.archivo -and (Test-Path -LiteralPath $archivo)) { $res.sha256 = (Get-FileHash -Algorithm SHA256 -LiteralPath $archivo).Hash.ToLowerInvariant() }
            $res.ok = ($v.errores.Count -eq 0)
            Salir $res $res.ok
        } catch {
            $res.error = "$_"
            Salir $res $false
        }
    }

    'completar' {
        $res = [ordered]@{ ok = $false; plataforma = $Plataforma; cuenta = $null; clip = $null; estado = $null; id_publicacion = $null; url = $null; privacidad = $null; programado = $null; detalle = $null; comprobado = @(); error = $null; fecha = (Ahora) }
        try {
            if ($Plataforma -ne 'youtube' -or -not $Datos) { throw 'Uso: completar -Plataforma youtube -Datos <envio.json>' }
            $rutaDatos = [IO.Path]::GetFullPath((RutaDe $Datos))
            if (-not (EsDeAqui $rutaDatos)) { $res.estado = 'invalido'; throw "Ese envio no es de esta PC, que trabaja en $dondeTrabaja." }
            $envio = LeerJson $rutaDatos
            $res.clip = $envio.clip
            $alias = AliasDe $envio
            $res.cuenta = $alias
            UsarCuenta 'youtube' $alias
            $rutaRes = $rutaDatos -replace '\.json$', '.resultado.json'
            if (-not (Test-Path -LiteralPath $rutaRes)) { $res.estado = 'invalido'; throw 'Ese envio todavia no se ha subido (no hay .resultado.json)' }
            $previo = LeerJson $rutaRes
            $res.id_publicacion = $previo.id_publicacion
            $res.url = $previo.url
            # Reprogramar: si ya estaba programado y el envio trae otra hora, se vuelve a comprobar todo y se cambia la hora
            $horaNueva = FechaProgramada $envio
            $horaVieja = [string](Campo $previo 'programado')
            $reprogramar = ([string]$previo.estado -eq 'programado') -and $horaNueva -and $horaVieja -and ($horaNueva -ne [DateTimeOffset]::Parse($horaVieja, $cultura))
            # Cambiar la miniatura de un video que sigue privado o programado (-NuevaMiniatura): se vuelve a poner y a comprobar
            $cambiaMini = $NuevaMiniatura -and (@('programado', 'privado') -contains [string]$previo.estado)
            if ($cambiaMini) { $previo | Add-Member -NotePropertyName 'miniatura_aplicada' -NotePropertyValue $false -Force }
            if (-not $reprogramar -and -not $cambiaMini -and @('publicado', 'programado', 'privado') -contains [string]$previo.estado) {
                $res.ok = $true; $res.estado = $previo.estado; $res.privacidad = $previo.privacidad; $res.programado = Campo $previo 'programado'; $res.detalle = 'Ya estaba completado'
                Salir $res $true
            }
            if (-not $previo.id_publicacion) { throw 'El resultado no tiene id_publicacion' }
            $r = CompletarYoutube $envio $previo
            foreach ($k in @($r.Keys)) { $res[$k] = $r[$k] }
            # El resultado guardado es el registro de la publicacion (manual sec. 17.3): se actualiza en cada paso
            foreach ($k in 'estado', 'privacidad', 'programado', 'miniatura_aplicada', 'detalle', 'comprobado') {
                if ($r.Contains($k)) { $previo | Add-Member -NotePropertyName $k -NotePropertyValue $r[$k] -Force }
            }
            $previo | Add-Member -NotePropertyName 'completado' -NotePropertyValue (Ahora) -Force
            EscribirJson $rutaRes $previo
            $res.ok = @('procesando', 'privado', 'programado', 'publicado') -contains $res.estado
            Salir $res $res.ok
        } catch {
            $res.error = "$_"
            if (-not $res.estado) { $res.estado = 'error' }
            Salir $res $false
        }
    }

    'videos' {
        $res = [ordered]@{ ok = $false; plataforma = $Plataforma; cuenta = $(if ($Cuenta) { $Cuenta } else { 'principal' }); canal = $null; videos = @(); error = $null; fecha = (Ahora) }
        try {
            if ($Plataforma -ne 'youtube') { throw 'Uso: videos -Plataforma youtube [-Cuenta <alias>] (por ahora solo YouTube)' }
            UsarCuenta $Plataforma $Cuenta
            $h = @{ Authorization = "Bearer $(TokenYoutube)" }
            $canal = @((Api Get 'https://www.googleapis.com/youtube/v3/channels?part=snippet,contentDetails&mine=true' $null $h).items)[0]
            if (-not $canal) { throw 'La cuenta autorizada no tiene canal de YouTube' }
            $res.canal = $canal.snippet.title
            # La lista de subidas del canal; con el token del dueno incluye los privados y los programados
            $lista = [Uri]::EscapeDataString([string]$canal.contentDetails.relatedPlaylists.uploads)
            $ids = New-Object Collections.Generic.List[string]
            $pag = ''
            do {
                $url = "https://www.googleapis.com/youtube/v3/playlistItems?part=contentDetails&maxResults=50&playlistId=$lista"
                if ($pag) { $url += "&pageToken=$pag" }
                $r = Api Get $url $null $h
                foreach ($it in @($r.items)) { $ids.Add([string]$it.contentDetails.videoId) }
                $pag = Campo $r 'nextPageToken'
            } while ($pag -and $ids.Count -lt 500)
            $todos = $ids.ToArray()
            $videos = for ($i = 0; $i -lt $todos.Count; $i += 50) {
                $lote = ($todos[$i..([Math]::Min($i + 49, $todos.Count - 1))]) -join ','
                foreach ($v in @((Api Get "https://www.googleapis.com/youtube/v3/videos?part=snippet,status,statistics&id=$lote" $null $h).items)) {
                    [ordered]@{ id = $v.id; titulo = $v.snippet.title; subido = $v.snippet.publishedAt; privacidad = $v.status.privacyStatus; programado = (Campo $v.status 'publishAt'); estado = $v.status.uploadStatus
                        vistas = (Entero (Campo $v.statistics 'viewCount')); me_gusta = (Entero (Campo $v.statistics 'likeCount')); comentarios = (Entero (Campo $v.statistics 'commentCount')); url = "https://www.youtube.com/shorts/$($v.id)" }
                }
            }
            $res.videos = @($videos)
            $res.ok = $true
            Salir $res $true
        } catch {
            $res.error = "$_"
            Salir $res $false
        }
    }

    'comprobar' {
        $res = [ordered]@{ ok = $false; plataforma = $Plataforma; cuenta = $(if ($Cuenta) { $Cuenta } else { 'principal' }); id_publicacion = $IdPublicacion; estado = $null; url = $null; detalle = $null; error = $null; fecha = (Ahora) }
        try {
            if (-not $Plataforma -or -not $IdPublicacion) { throw 'Uso: comprobar -Plataforma <p> -IdPublicacion <id> [-Cuenta <alias>]' }
            UsarCuenta $Plataforma $Cuenta
            $r = switch ($Plataforma) {
                'youtube' { ComprobarYoutube $IdPublicacion }
                'tiktok' { ComprobarTiktok $IdPublicacion }
                'instagram' { ComprobarInstagram $IdPublicacion }
                'facebook' { ComprobarFacebook $IdPublicacion }
            }
            foreach ($k in @($r.Keys)) { $res[$k] = $r[$k] }
            $res.ok = $true
            Salir $res $true
        } catch {
            $res.error = "$_"
            Salir $res $false
        }
    }

    'panel' {
        $res = [ordered]@{ ok = $false; panel = "$($prefijo)salidas/publicador/panel.html"; piezas = 0; publicaciones = 0; mediciones = 0; vistas = $null; avisos = @(); error = $null; fecha = (Ahora) }
        try {
            $cfgPanel = Campo $config 'panel'
            $dias = if (Campo $cfgPanel 'dias') { [int]$cfgPanel.dias } else { 30 }
            $maxMed = if (Campo $cfgPanel 'max_mediciones') { [int]$cfgPanel.max_mediciones } else { 150 }
            $avisos = New-Object Collections.Generic.List[string]
            $cred = LeerCred

            $rutaEstado = Join-Path $raizDatos 'datos\publicador\estado.json'
            $entradas = if (Test-Path -LiteralPath $rutaEstado) { @((LeerJson $rutaEstado).entradas | Where-Object { $_ }) } else { @() }
            $desde = (Get-Date).AddDays(-$dias)
            $recientes = @($entradas | Where-Object { $f = FechaDe $_; -not $f -or $f -ge $desde })
            # clips.json del Clipero: el gancho de cada clip y de que original es variante
            $clips = @{}
            $rutaClips = Join-Path $raizDatos 'salidas\clipero\clips.json'
            if (Test-Path -LiteralPath $rutaClips) { foreach ($c in @((LeerJson $rutaClips).clips)) { if ($c.id) { $clips[[string]$c.id] = $c } } }
            # Mediciones anteriores: se conservan si hoy no se puede leer alguna
            $rutaMet = Join-Path $raizDatos 'datos\publicador\metricas.json'
            $met = @{}
            $medidoEn = $null
            if (Test-Path -LiteralPath $rutaMet) {
                $previas = LeerJson $rutaMet
                $medidoEn = Campo $previas 'actualizado'
                foreach ($m in @($previas.publicaciones)) { if ($m.clip) { $met["$($m.clip)|$($m.plataforma)"] = $m } }
            }

            if (-not $SinRed) {
                $fallos = @{}
                $avisado = @{}
                $medibles = @($recientes | Where-Object { $_.estado -eq 'publicado' -and $_.id_publicacion } | Sort-Object { [string]$_.publicado } -Descending | Select-Object -First $maxMed)
                foreach ($e in $medibles) {
                    $p = [string]$e.plataforma
                    $alias = AliasDe $e
                    $par = "$p/$alias"
                    if ($plataformas -notcontains $p -or [int]$fallos[$par] -ge 3) { continue }
                    if ($p -eq 'tiktok' -and -not (Campo $config.plataformas.tiktok 'leer_metricas')) {
                        if (-not $avisado['tiktok']) { $avisado['tiktok'] = $true; $avisos.Add('TikTok: no se leen las vistas porque tiktok.leer_metricas esta en false (plataformas.md, seccion 11).') }
                        continue
                    }
                    try {
                        UsarCuenta $p $alias
                        if (-not (Campo $cred (ClaveCred $p))) {
                            $fallos[$par] = 3
                            $avisos.Add("$($par): sin credenciales en esta PC; no se leen sus vistas.")
                            continue
                        }
                        $id = [string]$e.id_publicacion
                        $m = switch ($p) {
                            'youtube' { MetricasYoutube $id }
                            'tiktok' { MetricasTiktok $id }
                            'instagram' { MetricasInstagram $id }
                            'facebook' { MetricasFacebook $id }
                        }
                        $met["$($e.clip)|$p"] = [pscustomobject]([ordered]@{
                            clip = [string]$e.clip; plataforma = $p; cuenta = $alias
                            vistas = (Entero $m.vistas); me_gusta = (Entero $m.me_gusta); comentarios = (Entero $m.comentarios); compartidos = (Entero $m.compartidos)
                            medido = (Ahora); detalle = [string]$m.detalle
                        })
                        if ($m.detalle -and -not $avisado[$par]) { $avisado[$par] = $true; $avisos.Add("$($par): $($m.detalle)") }
                        $fallos[$par] = 0
                        $res.mediciones++
                    } catch {
                        $fallos[$par] = [int]$fallos[$par] + 1
                        $avisos.Add("$($par), $($e.clip): $_")
                        if ($fallos[$par] -ge 3) { $avisos.Add("$($par): tres errores seguidos; no se leen mas vistas de esta cuenta en esta pasada.") }
                    }
                }
                $medidoEn = Ahora
                EscribirJson $rutaMet ([ordered]@{ actualizado = $medidoEn; publicaciones = @($met.Values | Sort-Object { [string]$_.clip }, { [string]$_.plataforma }) })
            }

            $filas = foreach ($e in $recientes) {
                $ci = $clips[[string]$e.clip]
                $pieza = Campo $e 'pieza'
                if (-not $pieza) { $pieza = Campo $ci 'variante_de' }
                if (-not $pieza) { $pieza = $e.clip }
                $gancho = Campo $e 'gancho'
                if (-not $gancho) { $gancho = Campo $ci 'gancho' }
                $m = $met["$($e.clip)|$($e.plataforma)"]
                [ordered]@{
                    pieza = [string]$pieza; clip = [string]$e.clip; gancho = $gancho; diferencia = (Campo $ci 'diferencia')
                    plataforma = [string]$e.plataforma; cuenta = (AliasDe $e); estado = [string]$e.estado
                    publicado = (Campo $e 'publicado'); url = (Campo $e 'url'); privacidad = (Campo $e 'privacidad'); ventana_hasta = (Campo $e 'ventana_hasta')
                    vistas = (Campo $m 'vistas'); me_gusta = (Campo $m 'me_gusta'); comentarios = (Campo $m 'comentarios'); compartidos = (Campo $m 'compartidos'); medido = (Campo $m 'medido')
                }
            }
            $filas = @($filas)
            $ctas = @(foreach ($p in $plataformas) { foreach ($cta in @(CuentasDe $p)) { FilaCuenta $p $cta $cred } })

            $datosPanel = [ordered]@{
                generado = (Ahora); dias = $dias; medido = $medidoEn; modo = $config.modo; simulacion = [bool]$config.simulacion
                cuentas = $ctas; filas = $filas; avisos = @($avisos)
            }
            $dirSalida = Join-Path $raizDatos 'salidas\publicador'
            if (-not (Test-Path -LiteralPath $dirSalida)) { New-Item -ItemType Directory -Force $dirSalida | Out-Null }
            $json = ConvertTo-Json -InputObject $datosPanel -Depth 8 -Compress
            [IO.File]::WriteAllText((Join-Path $dirSalida 'panel.html'), $plantillaPanel.Replace('__DATOS__', $json), $utf8)

            $fuera = @($filas | Where-Object { 'publicado', 'en_borradores', 'procesando' -contains $_.estado })
            $res.piezas = @($fuera | ForEach-Object { $_.pieza } | Sort-Object -Unique).Count
            $res.publicaciones = @($fuera | Where-Object { $_.estado -eq 'publicado' }).Count
            $conVistas = @($filas | Where-Object { $null -ne $_.vistas })
            if ($conVistas.Count) { $res.vistas = ($conVistas | ForEach-Object { [long]$_.vistas } | Measure-Object -Sum).Sum }
            $res.avisos = @($avisos)
            $res.ok = $true
            Salir $res $true
        } catch {
            $res.error = "$_"
            Salir $res $false
        }
    }

    'autorizar' {
        if (-not $Plataforma) { throw 'Uso: autorizar -Plataforma <youtube|tiktok|instagram|facebook> [-Cuenta <alias>]' }
        UsarCuenta $Plataforma $Cuenta
        Write-Host "Autorizar $Plataforma, cuenta $cuentaAct. Los datos se guardan en $rutaCred (fuera del proyecto)."
        if ($cuentaAct -ne 'principal') { Write-Host 'OJO: en el navegador entra con la cuenta que corresponde a este alias, no con la principal.' }
        Write-Host 'Pasos previos en legion/03-publicador/plataformas.md'
        switch ($Plataforma) {
            'youtube' {
                # Sin preguntas (por ejemplo desde Claude): client_id en LEGION_CLIENT_KEY y client_secret en LEGION_CLIENT_SECRET
                if ($ClienteDe) {
                    # La misma app de Google de otra cuenta de esta PC: no hay que volver a pegar el client_id ni el client_secret
                    $nueva = $cuentaAct
                    UsarCuenta 'youtube' $ClienteDe
                    $app = CredDe 'youtube'
                    UsarCuenta 'youtube' $nueva
                    $id = [string]$app.client_id
                    $secreto = [string]$app.client_secret
                } else {
                    $id = Dato 'client_id del cliente OAuth (tipo Aplicacion de escritorio)' 'LEGION_CLIENT_KEY'
                    $secreto = Dato 'client_secret' 'LEGION_CLIENT_SECRET' -Secreto
                }
                if (-not $id -or -not $secreto) { throw 'Falta el client_id o el client_secret (se pego vacio). Vuelve a ejecutar el comando.' }
                $redir = "http://127.0.0.1:$(PuertoLibre $config.puerto_oauth)"
                $verif = Aleatorio 64
                $estadoOauth = Aleatorio 24
                $url = 'https://accounts.google.com/o/oauth2/v2/auth?' + (Formulario ([ordered]@{
                    client_id = $id; redirect_uri = $redir; response_type = 'code'; access_type = 'offline'; prompt = 'select_account consent'
                    # auth/youtube: publicar o programar despues de revisar el video privado (manual sec. 17.2, videos.update)
                    scope = "https://www.googleapis.com/auth/youtube.upload https://www.googleapis.com/auth/youtube.readonly $alcanceYoutube"
                    code_challenge = (Base64Url (Sha256 $verif)); code_challenge_method = 'S256'; state = $estadoOauth
                }))
                $codigo = PedirCodigo $url $redir $estadoOauth
                $t = Api Post 'https://oauth2.googleapis.com/token' (Formulario @{ code = $codigo; client_id = $id; client_secret = $secreto; redirect_uri = $redir; grant_type = 'authorization_code'; code_verifier = $verif }) @{} $tipoForm
                if (-not $t.refresh_token) { throw 'Google no entrego refresh_token. Quita el acceso de la app en tu cuenta de Google y vuelve a autorizar.' }
                # El canal elegido en el navegador tiene que ser el de config.json (manual sec. 13.1); si no, no se guarda nada
                $esperado = [string](Campo (CfgCuenta 'youtube' $cuentaAct) 'canal_id')
                $mio = $null
                try { $mio = @((Api Get 'https://www.googleapis.com/youtube/v3/channels?part=snippet&mine=true' $null @{ Authorization = "Bearer $($t.access_token)" }).items)[0] }
                catch { Write-Host "No se pudo comprobar el canal ahora ($_). Compruebalo con: publicar.ps1 estado" }
                if ($mio) {
                    if ($esperado -and [string]$mio.id -ne $esperado) { throw "Elegiste el canal '$($mio.snippet.title)', que no es el de la cuenta $cuentaAct. No se guardo nada: vuelve a ejecutarlo y, en el navegador, elige el canal correcto." }
                    Write-Host "Canal conectado: $($mio.snippet.title)"
                }
                GuardarPlataforma 'youtube' ([ordered]@{ client_id = $id; client_secret = $secreto; refresh_token = $t.refresh_token; autorizado = (Ahora) })
            }
            'tiktok' {
                $clave = Dato 'client_key de la app de TikTok' 'LEGION_CLIENT_KEY'
                $secreto = Dato 'client_secret' 'LEGION_CLIENT_SECRET' -Secreto
                $usuario = (Dato 'Tu usuario de TikTok, sin @ (solo para armar los enlaces)' 'LEGION_USUARIO').TrimStart('@')
                if (-not $clave -or -not $secreto) { throw 'Falta el client_key o el client_secret (se pego vacio). Vuelve a ejecutar el comando.' }
                $redir = $config.plataformas.tiktok.redirect_uri
                $verif = Aleatorio 64
                $estadoOauth = Aleatorio 24
                # TikTok (Login Kit para escritorio) pide el SHA-256 del verificador en hexadecimal, no en base64url
                # video.list (leer las vistas para el panel) solo se pide si la app lo tiene: tiktok.leer_metricas
                $permisos = 'user.info.basic,video.upload,video.publish'
                if (Campo $config.plataformas.tiktok 'leer_metricas') { $permisos += ',video.list' }
                $url = 'https://www.tiktok.com/v2/auth/authorize/?' + (Formulario ([ordered]@{
                    client_key = $clave; scope = $permisos; response_type = 'code'
                    redirect_uri = $redir; state = $estadoOauth; code_challenge = (Hex (Sha256 $verif)); code_challenge_method = 'S256'
                }))
                $codigo = PedirCodigo $url $redir $estadoOauth
                $t = Api Post 'https://open.tiktokapis.com/v2/oauth/token/' (Formulario @{ client_key = $clave; client_secret = $secreto; code = $codigo; grant_type = 'authorization_code'; redirect_uri = $redir; code_verifier = $verif }) @{} $tipoForm
                if (-not $t.refresh_token) { throw "TikTok no entrego refresh_token: $($t.error) $($t.error_description)" }
                GuardarPlataforma 'tiktok' ([ordered]@{ client_key = $clave; client_secret = $secreto; refresh_token = $t.refresh_token; open_id = $t.open_id; usuario = $usuario; autorizado = (Ahora) })
            }
            'instagram' {
                if ($config.plataformas.instagram.api -eq 'facebook') {
                    $igId = (Read-Host 'ID de la cuenta de Instagram (instagram_business_account)').Trim()
                    $tok = (LeerSecreto 'Token de acceso de larga duracion').Trim()
                } else {
                    $tok = (LeerSecreto 'Token de acceso de Instagram (panel de la app: Generar token)').Trim()
                    $yo = Api Get "https://graph.instagram.com/$graph/me?fields=user_id,username&access_token=$([Uri]::EscapeDataString($tok))"
                    $igId = $yo.user_id
                    Write-Host "Cuenta: @$($yo.username)"
                }
                GuardarPlataforma 'instagram' ([ordered]@{ ig_user_id = $igId; access_token = $tok; renovado = (Ahora); autorizado = (Ahora) })
            }
            'facebook' {
                $pagina = (Read-Host 'ID de la pagina de Facebook').Trim()
                $tok = (LeerSecreto 'Token de acceso de la pagina (larga duracion)').Trim()
                $info = Api Get "https://graph.facebook.com/$graph/$($pagina)?fields=name&access_token=$([Uri]::EscapeDataString($tok))"
                Write-Host "Pagina: $($info.name)"
                GuardarPlataforma 'facebook' ([ordered]@{ page_id = $pagina; page_token = $tok; autorizado = (Ahora) })
            }
        }
        Write-Host "Listo: credenciales de $Plataforma (cuenta $cuentaAct) guardadas. Comprueba con: publicar.ps1 estado"
    }
}
