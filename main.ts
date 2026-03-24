let cabeca: game.LedSprite = null
let comida: game.LedSprite = null
let corpo: game.LedSprite[] = []
let direcaoX = 0
let direcaoY = 0
let rastro: game.LedSprite = null
input.onButtonPressed(Button.AB, function () {
    // Inicialização
    game.setScore(0)
    cabeca = game.createSprite(2, 2)
    comida = game.createSprite(randint(0, 4), randint(0, 4))
    comida.set(LedSpriteProperty.Brightness, 100)
    corpo = []
    // Direção inicial (parado até inclinar)
    direcaoX = 0
    direcaoY = 0
    while (true) {
        basic.pause(400)
        // 1. Ler o acelerômetro para definir a direção
        if (input.acceleration(Dimension.X) > 200) {
            direcaoX = 1
            direcaoY = 0
        } else if (input.acceleration(Dimension.X) < -200) {
            direcaoX = -1
            direcaoY = 0
        } else if (input.acceleration(Dimension.Y) > 200) {
            direcaoX = 0
            direcaoY = 1
        } else if (input.acceleration(Dimension.Y) < -200) {
            direcaoX = 0
            direcaoY = -1
        }
        // 2. Lógica do Corpo (Adicionar a posição atual da cabeça ao rastro)
        corpo.insertAt(0, game.createSprite(cabeca.get(LedSpriteProperty.X), cabeca.get(LedSpriteProperty.Y)))
        // 3. Mover a Cabeça
        cabeca.change(LedSpriteProperty.X, direcaoX)
        cabeca.change(LedSpriteProperty.Y, direcaoY)
        // 4. Verificar Colisão com as Bordas (Game Over)
        // No micro:bit, se o sprite sai de 0-4, ele "trava" na borda,
        // então checamos se a posição pretendida é válida.
        if (cabeca.get(LedSpriteProperty.X) < 0 || cabeca.get(LedSpriteProperty.X) > 4 || cabeca.get(LedSpriteProperty.Y) < 0 || cabeca.get(LedSpriteProperty.Y) > 4) {
            game.gameOver()
        }
        // 5. Verificar se comeu a comida
        // Não removemos o último pedaço do corpo, então ela "cresce"
        if (cabeca.isTouching(comida)) {
            game.addScore(1)
            music.play(music.tonePlayable(880, 100), music.PlaybackMode.UntilDone)
            comida.set(LedSpriteProperty.X, randint(0, 4))
            comida.set(LedSpriteProperty.Y, randint(0, 4))
        } else {
            // Se não comeu, remove o último pedaço do rastro para manter o tamanho
            rastro = corpo.pop()
            rastro.delete()
        }
        // 6. Verificar colisão com o próprio corpo
        for (let pedaco of corpo) {
            if (cabeca.get(LedSpriteProperty.X) == pedaco.get(LedSpriteProperty.X) && cabeca.get(LedSpriteProperty.Y) == pedaco.get(LedSpriteProperty.Y)) {
                game.gameOver()
            }
        }
    }
})
