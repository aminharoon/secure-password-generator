const inputBox = document.querySelector("#input")
const button = document.querySelector("button")
const symbol = document.querySelector(".symbol")
const char = document.querySelector(".numbers")
const range = document.querySelector(".inputRange")
const rangeLen = document.querySelector("#rangeLength")
const copy = document.querySelector(".copy")
    ;
let length = 8
let isChar = false
let isNum = false
copy.addEventListener('click', (e) => {
    let textValue = inputBox.value
    inputBox.select()


})

symbol.addEventListener("change", () => {
    console.log(symbol.checked);
    if (symbol.checked) {
        isChar = true
    }
    else {
        isChar = false
    }
    randomPasswordGenerator()
});
char.addEventListener("change", () => {

    if (char.checked) {
        isNum = true
    }
    else {
        isNum = false
    }
    randomPasswordGenerator()
});

range.addEventListener("input", () => {
    let val = range.value
    length = range.value - 1
    rangeLen.innerHTML = range.value
    randomPasswordGenerator()

});





const randomPasswordGenerator = () => {
    let str = ""

    let CapLtr = "QWERTUIOPLKJHGFDSAAZXCVBNM"
    let smallLtr = "qwertyuioplakjshdgfmznxbcv"

    let char = "~`!@#$%^&*()_-+=*/-+."
    let Numbers = 1234567890;
    let password = smallLtr + CapLtr
    if (isChar) {
        password += char
    }
    if (isNum) {
        password += Numbers
    }


    for (let i = 0; i <= length; i++) {
        str += password.charAt(Math.floor(Math.random() * password.length))
    }
    inputBox.value = str

}
button.addEventListener('click', () => {
    randomPasswordGenerator()
})