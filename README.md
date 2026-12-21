# SlotChain

Учебное DApp для бронирования аудитории 301. Пять фиксированных слотов одного условного учебного дня записываются в локальный блокчейн Hardhat. Пользователь может занять свободный слот и отменить собственную бронь.

## Версии

Проект собран из официального шаблона Scaffold-ETH 2, сгенерированного `create-eth@2.0.19` с вариантом Hardhat. Файлы шаблона входят в комплект. Проверенное окружение использует Node.js 24.16.0, Yarn 4.13.0, Hardhat 2.28.6, hardhat-deploy 1.0.4, Solidity 0.8.30 и Next.js 16.2.12. Файл `yarn.lock` фиксирует версии зависимостей.

## Запуск в Windows PowerShell

Все команды выполняются из корня проекта. Установите Node.js версии из `.node-version` и выполните установку зависимостей.

```powershell
node .yarn/releases/yarn-4.13.0.cjs install --immutable
```

Откройте три отдельных окна PowerShell. В первом запустите локальную сеть и оставьте её работать.

```powershell
$env:NODE_OPTIONS = '--no-experimental-strip-types'
node .yarn/releases/yarn-4.13.0.cjs chain --hostname 127.0.0.1 --port 8545
```

Во втором разверните контракт после запуска сети. Эта команда генерирует адрес и ABI для фронтенда в `packages/nextjs/contracts/deployedContracts.ts`.

```powershell
$env:NODE_OPTIONS = '--no-experimental-strip-types'
node .yarn/releases/yarn-4.13.0.cjs deploy --network localhost --tags SlotChain
```

В третьем запустите интерфейс.

```powershell
node .yarn/releases/yarn-4.13.0.cjs start --hostname 127.0.0.1 --port 3000
```

[Расписание](http://127.0.0.1:3000/) доступно для чтения без кошелька. [Страница бронирования](http://127.0.0.1:3000/booking) отправляет операции через подключённый MetaMask. Первый запуск может скачать компилятор Solidity. После перезапуска временной сети снова запустите развёртывание.

## Проверка с MetaMask

В MetaMask используйте отдельный тестовый аккаунт. Добавьте сеть Hardhat Local с RPC `http://127.0.0.1:8545`, Chain ID `31337` и символом `ETH`. Подключите кошелёк на странице бронирования. Для комиссий используйте локальные тестовые ETH. Их можно получить через Faucet в интерфейсе шаблона или зачислить на публичный адрес аккаунта командой ниже.

```powershell
$walletAddress = '<публичный адрес тестового аккаунта>'
$body = @{
  jsonrpc = '2.0'
  id = 1
  method = 'hardhat_setBalance'
  params = @($walletAddress, '0xDE0B6B3A7640000')
} | ConvertTo-Json -Compress
Invoke-RestMethod -Uri 'http://127.0.0.1:8545' -Method Post -ContentType 'application/json' -Body $body
```

Выберите свободный слот и подпишите бронь. Интерфейс должен показать «Моя бронь». Затем отмените бронь и подтвердите транзакцию в MetaMask. После подтверждения слот должен снова стать свободным. Первоначальный локальный баланс сбрасывается вместе с сетью. Локальные тестовые ключи и средства предназначены для сети на вашем компьютере.

## Тесты и сборка

```powershell
$env:NODE_OPTIONS = '--no-experimental-strip-types'
node .yarn/releases/yarn-4.13.0.cjs workspace '@se-2/hardhat' exec hardhat test --network hardhat test/SlotChain.ts
node .yarn/releases/yarn-4.13.0.cjs next:build
```

В тестах проверяются запись брони, событие `SlotBooked`, отмена владельцем, повторное бронирование и отказы при нарушении правил. Перед сборкой фронтенда выполните локальное развёртывание.
