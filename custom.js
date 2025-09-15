
const showSpan = (arr) => {
    const element = arr.map((el) => ` <span
                            class="bg-[#edf7ff] p-2 border border-[#d7e4ef] rounded-md text-center">${el}</span>`
    )
    return (element.join(' '))


}

//pronounceation
 
function pronounceWord(word) {
      const utterance = new SpeechSynthesisUtterance(word);
      utterance.lang = 'en-EN'; // Japanese
      window.speechSynthesis.speak(utterance);
    }

const manageSpinner = (status) => {
    if (status == true) {
        document.getElementById('spinner').classList.remove('hidden')
        document.getElementById('word-container').classList.add('hidden')
    }
    else {
        document.getElementById('word-container').classList.remove('hidden')
        document.getElementById('spinner').classList.add('hidden')

    }
}

//load Level Leasson


const loadLeasson = () => {

    fetch('https://openapi.programming-hero.com/api/levels/all')
        .then(res => res.json())
        .then(datas => displayLesson(datas.data)
        )
}

//display leasson
const displayLesson = (lesson) => {
    const levelContainer = document.getElementById('level-container')//catch the container
    lesson.forEach(element => {
        const btndiv = document.createElement('div')//create a dream 
        btndiv.innerHTML = `
        
                            <button 
                            id=leasson-btn-${element.level_no} 
                            onclick="loadWord(${element.level_no})" 
                            class="btn btn-outline btn-primary leasson-btn">
                            <i class="fa-solid fa-book-open"></i> Lesson-  ${element.level_no} 
                            </button>
                              
        `
        console.log(element)
        levelContainer.appendChild(btndiv)

    });


}

// removed active


const removeActive = () => {
    const removeBtn = document.querySelectorAll('.leasson-btn')
    removeBtn.forEach((data) => {
        data.classList.remove('active')
    })
}


// load word 
const loadWord = (id) => {
    manageSpinner(true)


    const url = `https://openapi.programming-hero.com/api/level/${id}`

    console.log('url is ok', url)
    fetch(url)
        .then(res => res.json())
        .then(data => {

            removeActive()

            const lessonBtn = document.getElementById(`leasson-btn-${id}`)
            lessonBtn.classList.add('active')

            displayWord(data.data)
        })
}

// display words 


const displayWord = (word) => {
    const card = document.getElementById('word-container')
    card.innerHTML = ''
    if (word.length === 0) {
        card.innerHTML = `<div class="text-center space-y-2 col-span-full">
                  <img src="assets/alert-error.png" alt="" class="mx-auto">
                  
                <h4 class="text-xl font-medium text-gray-600 bangla-font">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</h4>
                <h1 class="text-4xl font-bold">নেক্সট Lesson এ যান</h1>
            </div>
            `
        manageSpinner(false)

        return
    }



    word.forEach((words) => {
        console.log(words)


        const div = document.createElement('div')
        div.innerHTML = ` <div class="bg-white shadow rounded-md text-center py-10 px-8">
                <h2 class="text-3xl font-bold">${words.word ? words.word : 'nothing tofind'}</h2>
                <h2 class="text-2xl font-semibold text-gray-500">Meaning /Pronounciation</h2>
                <h2 class="text-2xl font-bold text-gray-500">${words.meaning ? words.meaning : 'Nothing word find'}/${words.pronunciation ? words.pronunciation : 'nothing find any  pronunciation'}</h2>
                <div class="mt-8 flex justify-between ">
                   <button  onclick="loadwordDetails(${words.id})" class=" "> <i class="fa-solid fa-circle-info"></i></button>
                    <button onclick="pronounceWord('${words.word}')" class=""><i class="fa-solid fa-volume-high"></i></button>
                </div>


                
            </div>`;
        card.append(div)


    })
    manageSpinner(false)


}



const loadwordDetails = async (id) => {

    const url = `https://openapi.programming-hero.com/api/word/${id}`
    console.log(url)
    const res = await fetch(url)
    const details = await res.json()
    displaywordDetails(details.data)


}
//"word": "Eager",
// "meaning": "আগ্রহী",
// "pronunciation": "ইগার",
// "level": 1,
// "sentence": "The kids were eager to open their gifts.",
// "points": 1,
// "partsOfSpeech": "adjective",
// "synonyms": [
// "enthusiastic",
// "excited",
// "keen"
// ],
// "id": 5
// }
// }
const displaywordDetails = (wd) => {
    console.log(wd)
    const wordContainer = document.getElementById('details-container')
    wordContainer.innerHTML = `<div class=" ">
                        <h2 class="text-2xl font-bold">${wd.word} ( <i class="fa-solid fa-microphone-lines"></i> :${wd.pronunciation})</h2>
                        <h2 class="font-bold">Meaning</h2>
                        <p class="">${wd.meaning}</p>

                    </div>
                    <div class="">
                        <h2 class=" font-bold">Example </h2>

                        <p class="text-gray-500">${wd.sentence}</p>

                    </div>
                    <div class="space-x-2 mb-5">
                        <h2 class=" mb-2 font-bold">সমার্থক শব্দ গুলো</h2>

                      <div class =''>${showSpan(wd.synonyms)}</div>
                    </div>`

    const myModal = document.getElementById('my_modal_5')
    myModal.showModal()

}


loadLeasson()  

document.getElementById('search-btn').addEventListener('click',()=>{
    removeActive()
    const input=document.getElementById('search-input')
    input.innerHTML=' '
    
    const inputValue=input.value 
    console.log(inputValue) 
    fetch('https://openapi.programming-hero.com/api/words/all')
    .then( res=>res.json())
    .then(data=>{
    const allWords=data.data;
    const filterWord=allWords.filter((word)=>word.word.toLowerCase().includes(inputValue))
    displayWord(filterWord)
   

})

 
})