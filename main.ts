input.onButtonPressed(Button.A, function () {
    nummer += 1
})
input.onButtonPressed(Button.B, function () {
    nummer += -1
})
let nummer = 0
basic.showNumber(0)
basic.forever(function () {
    basic.showNumber(nummer)
})
basic.forever(function () {
    if (input.buttonIsPressed(Button.A)) {
        nummer += 1
    }
    if (input.buttonIsPressed(Button.B)) {
        nummer += -1
    }
})
