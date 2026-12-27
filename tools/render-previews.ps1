# Genera un PNG de la primera pagina de cada PDF con el renderizador incluido en Windows.
# Uso: powershell -File tools/render-previews.ps1 -Pdf <carpeta pdf> -Out <carpeta de salida>
# Despues: node tools/make-previews.mjs <carpeta de salida>
param([Parameter(Mandatory=$true)][string]$Pdf, [Parameter(Mandatory=$true)][string]$Out)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Runtime.WindowsRuntime
[void][Windows.Data.Pdf.PdfDocument, Windows.Data.Pdf, ContentType=WindowsRuntime]
[void][Windows.Storage.StorageFile, Windows.Storage, ContentType=WindowsRuntime]
[void][Windows.Storage.Streams.InMemoryRandomAccessStream, Windows.Storage.Streams, ContentType=WindowsRuntime]
$ms = [System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object { $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 }
$asT = ($ms | Where-Object { $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1' })[0]
$asA = @($ms | Where-Object { $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncAction' })[0]
function Wait-Op($op, $t) { $k = $asT.MakeGenericMethod($t).Invoke($null, @($op)); $k.Wait(); $k.Result }
New-Item -ItemType Directory -Force $Out | Out-Null
$Out = (Resolve-Path $Out).Path
$files = Get-ChildItem (Resolve-Path $Pdf).Path -Recurse -Filter *.pdf
foreach ($f in $files) {
  $sf = Wait-Op ([Windows.Storage.StorageFile]::GetFileFromPathAsync($f.FullName)) ([Windows.Storage.StorageFile])
  $doc = Wait-Op ([Windows.Data.Pdf.PdfDocument]::LoadFromFileAsync($sf)) ([Windows.Data.Pdf.PdfDocument])
  $p = $doc.GetPage(0)
  $st = New-Object Windows.Storage.Streams.InMemoryRandomAccessStream
  $o = New-Object Windows.Data.Pdf.PdfPageRenderOptions
  $o.DestinationWidth = 1280
  $k = $asA.Invoke($null, @($p.RenderToStreamAsync($st, $o))); $k.Wait()
  $s = [System.IO.WindowsRuntimeStreamExtensions]::AsStreamForRead($st.GetInputStreamAt(0))
  $id = ($f.BaseName -split '-')[0..1] -join '-'
  $w = [IO.File]::Create((Join-Path $Out "$id.png")); $s.CopyTo($w); $w.Close()
  $p.Dispose()
}
"$($files.Count) vistas generadas"
