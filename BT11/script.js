animals = [
    { ten: "Trâu", anh: "img/buffalo/buffalo_8.jpg", mota: "trâu bị cắm sừng", thuvien: ["img/buffalo/buffalo_1.jpg", "img/buffalo/buffalo_2.jpg", "img/buffalo/buffalo_3.jpg",
        "img/buffalo/buffalo_4.jpg", "img/buffalo/buffalo_5.jpg", "img/buffalo/buffalo_6.jpg", "img/buffalo/buffalo_7.jpg"
    ] },
    { ten: "Bò", anh: "img/cow/cow_8.jpg", mota: "bò biết bay", thuvien: ["img/cow/cow_1.jpg", "img/cow/cow_2.jpg", "img/cow/cow_3.jpg",
        "img/cow/cow_4.jpg", "img/cow/cow_5.jpg", "img/cow/cow_6.jpg", "img/cow/cow_7.jpg"
    ] },
    { ten: "Cá", anh: "img/fish/fish_8.jpg", mota: "cá biết bơi", thuvien: ["img/fish/fish_1.jpg", "img/fish/fish_2.jpg", "img/fish/fish_3.jpg",
        "img/fish/fish_4.jpg", "img/fish/fish_5.jpg", "img/fish/fish_6.jpg", "img/fish/fish_7.jpg"
    ] },
    { ten: "Rắn", anh: "img/snake/snake_8.jpg", mota: "rắn biết bò", thuvien: ["img/snake/snake_1.jpg", "img/snake/snake_2.jpg", "img/snake/snake_3.jpg",
        "img/snake/snake_4.jpg", "img/snake/snake_5.jpg", "img/snake/snake_6.jpg", "img/snake/snake_7.jpg"
    ] },
    { ten: "Hổ", anh: "img/tiger/tiger_7.jpg", mota: "mèo có vằn", thuvien: ["img/tiger/tiger_1.jpg", "img/tiger/tiger_2.jpg", "img/tiger/tiger_3.jpg",
        "img/tiger/tiger_4.jpg", "img/tiger/tiger_5.jpg", "img/tiger/tiger_6.jpg", "img/tiger/tiger_8.jpg"
    ] }
];

const animalListDiv = document.getElementById('animalList');

if (animalListDiv) {
    animals.forEach(animal => {
        const card = document.createElement('div');
        card.className = 'animal-card';
        card.innerHTML = `
            <img src="${animal.anh}" alt="${animal.ten}">
            <h3>${animal.ten}</h3>
        `;
        card.addEventListener("click",() =>{
            localStorage.setItem('selectedAnimal', JSON.stringify(animal));
            window.location.href = 'detail.html';
        });
        animalListDiv.appendChild(card);
    });
}