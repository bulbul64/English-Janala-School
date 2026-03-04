import { loadingFunction } from "./machine.JS";
import { modalDataLoader } from "./machine.JS";
import { renderLeveledData } from "./machine.JS";
import { allLevelsBtnRender } from "./machine.JS";

// document.querySelectorAll('form').addEventListener('submit', (e) => {
//     e.preventDefault();
// })

// Fetch all levels and render buttons from the API passed form the machine.JS file
const allLevelsBtn = async () => {
    loadingFunction(true);
  const res = await fetch('https://openapi.programming-hero.com/api/levels/all');
  const data = await res.json();
  const allLevels = data.data;
    allLevelsBtnRender(allLevels);
    loadingFunction(false);
};
allLevelsBtn();


//  Add event listener to the all levels button container to fetch leveled data and render it on the page when a button is clicked
const allLevelsBtnContainer = document.getElementById('all-levels-btn-container');
allLevelsBtnContainer.addEventListener('click', async (e) => {
    const levelNoBtn = e.target.closest('button');
    const buttons = allLevelsBtnContainer.querySelectorAll('button');
    if (levelNoBtn) {
        buttons.forEach(btn => {
            btn.classList.remove('btn-primary');
            btn.classList.add('btn-outline');
        })
        levelNoBtn.classList.remove('btn-outline');
        levelNoBtn.classList.add('btn-primary');
    }
   loadingFunction(true);
    const res = await fetch(`https://openapi.programming-hero.com/api/level/${levelNoBtn.dataset.id}`);
    const data = await res.json();
    const leveledData = data.data;
    renderLeveledData(leveledData);
    loadingFunction(false);
})


const wordsContainer = document.getElementById('words-container');
wordsContainer.addEventListener('click',  async (e) => {
    const detailBtn = e.target.closest('button');
//    loadingFunction(true);
    const res = await fetch(`https://openapi.programming-hero.com/api/word/${detailBtn.dataset.id}`);
    const data = await res.json();
    const modalData = data.data;
    if (detailBtn.dataset.id) {
        modalDataLoader(modalData);
    }
    // loadingFunction(false);
})


const btnSearch = document.getElementById('btn-search');
btnSearch.addEventListener('click', async (e) => {
    e.preventDefault();
    const inputSearch = document.getElementById('input-search');
    const SearchValue = inputSearch.value;

    const res = await fetch('https://openapi.programming-hero.com/api/words/all');
    const data = await res.json();
    const leveledData = data.data;
    const filteredLeveledData = leveledData.filter((word) => word.word.toLowerCase().includes(SearchValue.toLowerCase()));
    renderLeveledData(filteredLeveledData);
});