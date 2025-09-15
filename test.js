const showSpan = (arr) => {
    const element = arr.map((el) => `<span class='btn'>${el}</span>`
    )
    console.log(element.join(' '))


}



const dept = ['hello', 'interesting', 'ommite']
showSpan(dept)