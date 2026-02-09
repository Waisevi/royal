# Быстрое сохранение в Git
# Использование: .\git-save.ps1 "сообщение коммита"

param(
    [Parameter(Mandatory=$true)]
    [string]$Message
)

git add .
git commit -m $Message
git push

Write-Host "✅ Изменения сохранены и отправлены!" -ForegroundColor Green
