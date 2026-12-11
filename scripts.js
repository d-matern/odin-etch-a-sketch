let gridCells = 16;
const gridSize = 960;
const customGridBtn = document.querySelector("#customGrid");
const container = document.querySelector("#container");

customGridBtn.addEventListener("click", () => {
  let answer = +prompt(
    "Введите количество квадраторв на каждой стороне для новой сетки. Максимум 100.",
    gridCells,
  ).trim();
  if (!Number.isFinite(answer) || !Number.isInteger(answer) || answer > 100)
    return;

  container.textContent = "";
  gridCells = answer;
  generateGrid();
});

container.style.width = `${gridSize}px`;
container.style.height = `${gridSize}px`;

function generateGrid() {
  const itemSize = getSizeItem();

  for (let i = 1; i <= gridCells * gridCells; i++) {
    const div = document.createElement("div");
    div.style.width = `${itemSize}px`;
    div.style.height = `${itemSize}px`;
    div.classList.add("item");
    div.addEventListener("mouseenter", ({ target }) => {
      if (target.style.backgroundColor === "") {
        target.style.backgroundColor = getBackgroundColorItem();
      } else if (target.style.backgroundColor.includes("rgba")) {
        const arr = target.style.backgroundColor
          .replace("rgba(", "")
          .replace(")", "")
          .split(",")
          .map((item, index) => {
            if (index === 3) {
              let alpha = +item + 0.1;
              if (alpha > 1) alpha = 1.0;
              item = alpha.toString();
            }
            return item;
          });
        let rgba = `rgba(${arr.join(",")})`;
        console.log(rgba);

        target.style.backgroundColor = rgba;
      }
    });

    container.append(div);
  }
}

function getSizeItem() {
  return gridSize / gridCells;
}

function getBackgroundColorItem() {
  const r = Math.round(Math.random() * 255);
  const g = Math.round(Math.random() * 255);
  const b = Math.round(Math.random() * 255);
  const a = Math.random();
  return `rgba(${r},${g},${b},${a})`;
}

// start
generateGrid();
