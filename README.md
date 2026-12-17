# Vinhetas de aula · Preparatório TEME

Site para criar as vinhetas de vídeo das aulas do Preparatório TEME (Emergency Talks, vermelho) e do Preparatório TEP (Ped Talks, azul #0074F2).

**Acesse:** https://gtalksmkt.github.io/vinhetas-aulas-teme/

## Como usar
1. Abra o site no **Google Chrome** ou no **Microsoft Edge**, no computador.
2. Escolha **Abertura**.
3. Digite o nome da aula e o nome do professor e confira a prévia.
4. Clique em **Exportar MP4**. O vídeo (1920×1080, 30 fps, 7,5 s, sem áudio) é baixado para a pasta Downloads.

O vídeo é gerado no próprio navegador: nada é enviado para servidores.

## Vinhetas
- **Abertura** (`abertura.html`): marca Grupo Talks → card TEME com o nome da aula e do professor.
- **Encerramento** (`encerramento.html`): título "Capítulos", de 1 a 3 livros com os capítulos (um por linha) e capa opcional, retângulos no estilo do portal balançando ao fundo e logo Grupo Talks embaixo. Duração de 8, 10, 12 ou 15 s. As capas ficam só no navegador de quem usa e não são enviadas para lugar nenhum.

O código comum (logo em vetor, animações e exportação MP4) fica em `assets/motor.js`.

Também dá para abrir a abertura já preenchida pelo link: `abertura.html?titulo=Nome%20da%20aula&prof=Dra.%20Fulana`.

## Versão TEP (Ped Talks)
Mesma música e mesma animação, em azul (a logo Grupo Talks continua vermelha; o azul entra no card da aula) `#0074F2`, com o nome **TEP** no lugar de TEME e, no fim da abertura, "UM CURSO" + logo da Ped Talks (`assets/pedtalks.png`). No menu, use a seção "Preparatório TEP", ou abra direto:
- `abertura.html?curso=tep`
- `encerramento.html?curso=tep` (e `encerramento.html?modo=logo&curso=tep` para só a logo)
