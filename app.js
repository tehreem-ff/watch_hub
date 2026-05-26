let shows = JSON.parse(localStorage.getItem("shows")) || [];

function save() {
  localStorage.setItem("shows", JSON.stringify(shows));
}

function addShow() {
  const name = document.getElementById("name").value;
  const url = document.getElementById("url").value;

  if (!name || !url) return;

  shows.push({ name, url });

  save();
  render();

  document.getElementById("name").value = "";
  document.getElementById("url").value = "";
}

function openShow(url) {
  window.open(url, "_blank");
}

function removeShow(index) {
  shows.splice(index, 1);
  save();
  render();
}

function render() {
  const grid = document.getElementById("grid");
  grid.innerHTML = "";

  const query = document.getElementById("search").value?.toLowerCase() || "";

  const filtered = shows.filter((s) => s.name.toLowerCase().includes(query));

  filtered.forEach((s, i) => {
    grid.innerHTML += `
            <div class="card">
                <h3>${s.name}</h3>

                <button onclick="openShow('${s.url}')">
                    Watch
                </button>

                <button onclick="removeShow(${i})">
                    X
                </button>
            </div>
        `;
  });
}

render();
