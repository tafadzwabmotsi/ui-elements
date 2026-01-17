$hooks = Get-ChildItem "src\lib\hooks" -Include *.tsx,*.ts -Recurse
foreach ($file in $hooks) {
    $content = Get-Content $file.FullName -Raw
    $newContent = $content -replace '@/lib/utils', '../utils' `
                           -replace '@/components/ui/', '../components/'
    if ($content -ne $newContent) {
        Set-Content -Path $file.FullName -Value $newContent
        Write-Host "Updated hook: $($file.Name)"
    }
}

$compFiles = Get-ChildItem "src\lib\components" -Filter *.tsx
$exports = foreach ($f in $compFiles) { "export * from './components/$($f.BaseName)'" }

$hookFiles = Get-ChildItem "src\lib\hooks" -Include *.tsx,*.ts -Recurse
$hExports = foreach ($h in $hookFiles) { "export * from './hooks/$($h.BaseName)'" }

$allExports = @($exports; $hExports; "export * from './utils'")
$allExports | Set-Content "src\lib\index.ts"
Write-Host "Generated src/lib/index.ts"
