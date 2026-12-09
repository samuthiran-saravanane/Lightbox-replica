const images = [
    {
        src:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWp0Iy9G1Y7Y6hxfPeAIOW8gEGByzyjUvzKSpzb1gpfpkUSG72gw_Vb7Yd&s=10",
        title: "Cat in a jet",
        tag: "AI",
    },
];

document.querySelector(".filter-container").innerHTML = `
    <article class="cards">
        <img src="${images[0].src}" alt="Cat">
        <h2>Hello world</h2>
        <h2>${images[0].title}</h2>
        <span class="nature">AI</span>
    </article>
`;
console.log(images);