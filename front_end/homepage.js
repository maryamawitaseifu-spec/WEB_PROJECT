const cards = document.querySelectorAll(".card");
const formList = document.getElementById("searchForm");

formList.addEventListener("submit", function(event){
    event.preventDefault();
    console.log("clicked");
    const type = document.getElementById("type").value;
    const max_price = document.getElementById("max_price").value;
    const location = document.getElementById("location").value;

    cards.forEach(function(card){
        const typeMatches = type === ""  card.dataset.type === type;
        const priceMatches = max_price === ""  Number(card.dataset.price) <= Number(max_price);
        const locationMatches = card.dataset.location.includes(location.toLowerCase().trim());

        if (typeMatches && priceMatches && locationMatches) {
            card.style.display = "";
        } else {
            card.style.display = "none";
        }
    });
    })

const sortSelect = document.getElementById("sort");
const cardHolder = document.querySelector(".cards");

sortSelect.addEventListener("change", function(){
    const sorted = Array.from(cards);

    sorted.sort(function(a, b){
        if (sortSelect.value === "new") {
            return b.dataset.date.localeCompare(a.dataset.date);
        }
        return a.dataset.date.localeCompare(b.dataset.date);
    });

    sorted.forEach(function(card){
        cardHolder.appendChild(card);
    });
});
