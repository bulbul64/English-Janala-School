// Fetch all levels and render buttons from the API and export the function to render buttons in the main.js file
export const allLevelsBtnRender = (allLevels) => {
  const allLevelsBtnContainer = document.getElementById('all-levels-btn-container');
  let allLevelsBtnHTML = '';

  allLevels.forEach((level) => {
    allLevelsBtnHTML += `
           <button data-id=${level.level_no} type="button" data-id=${level.level_no} class=" btn btn-outline hover:bg-[#422AD5] hover:text-white"><i class="fa-solid fa-book-open"></i>Lesson-${level.level_no}</button>
         
            `;
  });
  allLevelsBtnContainer.innerHTML = allLevelsBtnHTML;
};

// renderLeveledData function to render the leveled data displayed on the page 
export const renderLeveledData = (leveledData) => {
//   console.log(leveledData);
  const wordsContainer = document.getElementById('words-container');
  if (leveledData.length === 0) {
    wordsContainer.innerHTML = `
        <div id="no-lesson" class="col-span-full border border-gray-200 rounded-xl p-12 text-center">
          <p class="text-gray-500">No vocabulary data available for this lesson.</p>
        </div>
        `;
    return;
  }
  let leveledDataHTML = '';
  leveledData.forEach((word) => {
    leveledDataHTML += `
         <!-- Parent Container -->

  <!-- Card 1 -->
  <div class="hover-3d cursor-pointer block">
    <div class="card w-80 bg-white text-black border border-gray-200 rounded-xl shadow-sm">
      <div class="card-body p-6 flex flex-col justify-between">

        <!-- Word + Pronunciation -->
        <div class="mb-4">
          <h3 class="text-2xl font-bold">${word.word ? word.word : 'N/A'}</h3>
          <p class="text-gray-600 mt-1 italic">${word.word ? word.word : 'N/A'}</p>
        </div>

        <!-- Meaning -->
        <div class="mb-4">
          <p class="text-gray-800">${word.meaning ? word.meaning : 'N/A'}</p>
        </div>

        <!-- Icon Buttons -->
        <div class="flex justify-between mt-auto gap-2">
          <!-- Detail Button -->
          <button type="button" data-id=${word.id} class="flex-1 py-2 bg-black cursor-pointer text-white rounded-md hover:opacity-90 transition flex items-center justify-center gap-2">
            <i class="fa-solid fa-circle-info"></i>
            Detail
          </button>

          <!-- Audio Button -->
          <button type="button" class="flex-1 py-2 cursor-pointer border border-black rounded-md hover:bg-gray-100 transition flex items-center justify-center gap-2">
           <i class="fa-solid fa-volume-high"></i>
            ভলিয়ম
          </button>
        </div>

      </div>
    </div>
  </div>


        `;
  });
  wordsContainer.innerHTML = leveledDataHTML;
};

// loadingFunction to show and hide the loading spinner 
export const loadingFunction = (show) => {
  const loadingContainer = document.getElementById('loading-container');
  if (show) {
    loadingContainer.classList.remove('hidden');
  } else {
    loadingContainer.classList.add('hidden');
  }
};


// <!-- Open the modal using ID.showModal() method -->

export const modalDataLoader = (data) => {
     console.log(data)
     const my_modal = document.getElementById('my_modal_5'); 
    my_modal.innerHTML = `
      <div class="modal-box w-96">

    <!-- Word Header -->
    <h3 class="text-2xl font-bold mb-2">${data.word ? data.word : 'N/A'}</h3>
    <p class="text-gray-600 italic mb-4">${data.pronunciation ? data.pronunciation : 'N/A'}</p>

    <!-- Meaning -->
    <div class="mb-4">
      <span class="font-semibold">Meaning:</span>
      <p class="text-gray-800">${data.meaning ? data.meaning : 'N/A'}</p>
    </div>

    <!-- Part of Speech -->
    <div class="mb-4">
      <span class="font-semibold">Part of Speech:</span>
      <p class="text-gray-800">${data.partsOfSpeech ? data.partsOfSpeech : 'N/A'}</p>
    </div>

    <!-- Sentence -->
    <div class="mb-4">
      <span class="font-semibold">Sentence:</span>
      <p class="text-gray-800">${data.sentence ? data.sentence : 'N/A'}</p>
    </div>

    <!-- Synonyms -->
    <div class="mb-4">
      <span class="font-semibold">Synonyms:</span>
      <p class="text-gray-800">${data.synonyms ? data.synonyms : 'N/A'}</p>
    </div>

    <!-- Modal Action -->
    <div class="modal-action">
      <form method="dialog">
        <button class="btn bg-black text-white hover:opacity-90 transition">Close</button>
      </form>
    </div>
  </div>
    `;
    my_modal.showModal();
 }