let items = [
  {
    itemName: "Money",
    image: "image/money.jpg",
    description: "Get cash.",
    importance: 0,
  },
  {
    itemName: "Tour",
    image: "image/flight.jpg",
    description: "Book flight.",
    importance: 0,
  },
  {
    itemName: "Hotel",
    image: "image/hotel.jpg",
    description: "Check booking.",
    importance: 0,
  },
  {
    itemName: "Luggage",
    image: "image/luggage.jpg",
    description: "Pack bag.",
    importance: 0,
  },
  {
    itemName: "Insurance",
    image: "image/insurance.jpg",
    description: "Buy cover.",
    importance: 0,
  },
  {
    itemName: "Weather",
    image: "image/weather.jpg",
    description: "Check weather.",
    importance: 0,
  },
  {
    itemName: "Suitcase",
    image: "image/suitcase.jpg",
    description: "Prepare bag.",
    importance: 0,
  },
  {
    itemName: "Passport",
    image: "image/passport.jpg",
    description: "Check passport.",
    importance: 0,
  },
  {
    itemName: "Phone",
    image: "image/phone.jpg",
    description: "Charge phone.",
    importance: 0,
  },
];

function Items() {
  let result = document.getElementById("result");

  result.innerHTML = "";

  items.forEach((item, index) => {
    let color = "bg-success";
    let text = "low importance";

    if (item.importance >= 2 && item.importance <= 3) {
      color = "bg-warning";
      text = "moderate importance";
    }

    if (item.importance >= 4) {
      color = "bg-danger";
      text = "high importance";
    }

    result.innerHTML += `
    
    <div class="col my-3">
      <div class="card" style="width: 18rem">
        <img src="${item.image}" class="card-img-top" alt="${item.itemName}" />
        <div class="card-body">
          <h5 class="card-title">${item.itemName}</h5>
          <p class="card-text">${item.description}</p>
          <p>
            Priority level:
            <span class="badge ${color}"> ${item.importance} </span>
            ${text}
          </p>

          <a href="#" class="btn btn-primary increaseBtn" data-index="${index}">
            increase
          </a>
    
          <a href="#" class="btn btn-danger decreaseBtn" data-index="${index}">
            decrease
          </a>
        </div>
      </div>
    </div>

`;
  });

  addEvents();
}

function addEvents() {
  let increaseBtns = document.querySelectorAll(".increaseBtn");
  let decreaseBtns = document.querySelectorAll(".decreaseBtn");
  increaseBtns.forEach((btn) => {
    btn.addEventListener("click", function () {
      let index = this.dataset.index;
      if (items[index].importance < 5) {
        items[index].importance++;
        Items();
      }
    });
  });

  decreaseBtns.forEach((btn) => {
    btn.addEventListener("click", function () {
      let index = this.dataset.index;
      if (items[index].importance > 0) {
        items[index].importance--;
        Items();
      }
    });
  });
}

document.getElementById("sortBtn").addEventListener("click", function () {
  items.sort((a, b) => a.importance - b.importance);

  Items();
});

Items();
