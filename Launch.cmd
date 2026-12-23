@echo off
cd /d "%~dp0"
powershell.exe -NoProfile -Command "if (-not $env:OPENAI_API_KEY) { $key=Read-Host 'Optional OpenAI API key for live chat (Enter for offline)' -AsSecureString; if ($key.Length) { $env:OPENAI_API_KEY=[Net.NetworkCredential]::new('', $key).Password } }; node server.cjs"
pause
