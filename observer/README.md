🧩 Problema: Sistema de Monitoramento de Canil Inteligente

Você está desenvolvendo um sistema orientado a objetos para um canil automatizado que monitora o comportamento de animais em tempo real.

No ambiente existem:

3 cachorros:
Thor
Max
Rex
Outros animais no ambiente:
1 gato (Mingau)
1 papagaio (Loro)
⚙️ Regras do sistema

O sistema deve reagir a eventos que acontecem com os cachorros.

🐶 Comportamentos possíveis dos cachorros:
Latir
Correr
Dormir
🔁 Reações dos outros animais

As ações de um cachorro podem impactar outros animais:

Quando Thor late, o gato Mingau se esconde
Quando Max corre, o papagaio Loro começa a gritar
Quando Rex late, os outros dois cachorros (Thor e Max) ficam alertas

🧠 Requisitos
Os animais não podem ter acoplamento direto entre si
O sistema deve permitir adicionar novos animais ou novos comportamentos sem alterar as classes existentes
As reações devem acontecer automaticamente quando uma ação ocorre
Um mesmo evento pode afetar múltiplos animais
🎯 Objetivo

Modele esse sistema usando orientação a objetos de forma que:

As ações dos cachorros sejam propagadas para os demais interessados
Os outros animais reajam conforme as regras definidas
O sistema seja extensível para novos comportamentos e novos animais