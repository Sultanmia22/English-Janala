const createElements = (arr)=>{
  const htmlElements = arr.map((el) => `<span class="btn">${el}</span>`)
  return htmlElements.join(" ")
}

const manageSpiner = (status) =>{
  if(status == true){
    document.getElementById("spinner").classList.remove('hidden')
    document.getElementById("word_container").classList.add('hidden')
  }else{
    document.getElementById("word_container").classList.remove('hidden')
    document.getElementById("spinner").classList.add('hidden')
  }
}

const loadLession = () => {
  fetch("https://openapi.programming-hero.com/api/levels/all")
    .then((res) => res.json())
    .then((data) => displyLession(data.data));
};


const removeActive = ()=>{
  const lessonButtons = document.querySelectorAll('.lesson_btn')
  lessonButtons.forEach((btn) => btn.classList.remove('active'))
}

const loadLevelWord = (id) =>{
    manageSpiner(true)
    const url = `https://openapi.programming-hero.com/api/level/${id}`
    fetch(url)
    .then((res) => res.json())
    .then((data) => {
      removeActive()
      const clickBtn = document.getElementById(`lesson_btn_${id}`)
      // console.log(clickBtn)
      clickBtn.classList.add('active')
      displayLevelWord(data.data)
    })
}


const loadwordDetails = async (id) =>{
  const url = `https://openapi.programming-hero.com/api/word/${id} `
  const res = await fetch(url);
  const details = await res.json()
  displayWordDetails(details.data)
}


const displayWordDetails = (word) =>{
  console.log(word)
  const detailsBox = document.getElementById('details_container')
  detailsBox.innerHTML = `
    <div>
      <h2 class="text-2xl font-bold"> ${word.word} (<i class="fa-solid fa-microphone-lines"></i>:${word.pronunciation})</h2>
    </div>

     <div>
      <h2 class="text-xl font-bold">Meaning</h2>
      <p>${word.meaning}</p>
    </div>

    <div>
      <h2 class="text-xl font-bold">Example</h2>
      <p> ${word.sentence} </p>
    </div>

       <div>
        <h2 class="font-bold"> Synonym </h2>
        <div class=""> ${createElements(word.synonyms)} </div>
      </div>
  `
  document.getElementById('word_modal').showModal()
}

const displayLevelWord = (words) =>{
    const wordContainer = document.getElementById('word_container');
    wordContainer.innerHTML = ''

    if(words.length == 0){
        wordContainer.innerHTML = `
         <div class="text-center col-span-full space-y-6">
        <img class="mx-auto" src="./assets/alert-error.png" alt="">
        <p class="text-xl text-gray-400">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
        <h2 class="text-3xl font-bold font_bangla">নেক্সট Lesson এ যান</h2>
      </div>
        `
        manageSpiner(false)
        return;
    }

/*     {
    "id": 84,
    "level": 1,
    "word": "Fish",
    "meaning": "মাছ",
    "pronunciation": "ফিশ"
} */

    words.forEach((word) => {
      console.log(word)
        const card = document.createElement('div');
        card.innerHTML = `
          <div class="bg-white rounded-xl shadow-md text-center py-10 px-5 space-y-5">
            <h2 class="font-bold text-2xl"> ${word.word ? word.word : "শব্দ পাওয়া যাইনি"} </h2>
            <p class="font-semibold">Meaning / Pronounciation</p>
            <div  class="text-2xl font-medium font_bangla"> ${word.meaning ? word.meaning : "অর্থ পাওয়া যাইনি"} / ${word.pronunciation ? word.pronunciation : "pronunciation পাওয়া যাইনি"} </div>
            <div class="flex justify-between items-center">
                <button onclick="loadwordDetails(${word.id})" class="btn bg-[#edf7ff]"><i class="fa-solid fa-circle-info"></i></button>
                <button class="btn bg-[#edf7ff]"><i class="fa-solid fa-volume-high"></i></button>
            </div>
        </div>
        `
 
        wordContainer.append(card)
    })
    manageSpiner(false)
}

const displyLession = (lessions) => {
  // 1. get the container & empty
  const levelContainer = document.getElementById("lavel_container");
  levelContainer.innerHTML = "";
  //2 . get into every lession // 3. creat Element // 4. append into container
  for(let lession of lessions){
    const btnDiv = document.createElement("div");
    btnDiv.innerHTML = `
                <button id="lesson_btn_${lession.level_no}" onclick="loadLevelWord(${lession.level_no})" class="btn btn-outline btn-primary lesson_btn"
                  ><i class="fa-solid fa-book-open"></i>Lesson- ${lession.level_no} </button
                >
        `;

        levelContainer.append(btnDiv)
  }
};

loadLession();

document.getElementById("btn_search").addEventListener('click',()=>{
  const input = document.getElementById("input_search");
  const inputValue = input.value.trim().toLowerCase()
  console.log(inputValue)
  fetch("https://openapi.programming-hero.com/api/words/all")
  .then((res) => res.json())
  .then((data) => {
    const allData = data.data
    console.log(allData)
    const filterWords = allData.filter((word) => word.word.toLowerCase().includes(inputValue))
    console.log(filterWords)
    displayLevelWord(filterWords)
  })
})