#!/bin/bash
# Быстрое сохранение в Git
# Использование: ./git-save.sh "сообщение коммита"

if [ -z "$1" ]; then
    echo "❌ Укажите сообщение коммита!"
    echo "Использование: ./git-save.sh \"сообщение коммита\""
    exit 1
fi

git add .
git commit -m "$1"
git push

echo "✅ Изменения сохранены и отправлены!"
