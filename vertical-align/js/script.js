const descriptions = {
  baseline: [
    "هم‌ترازی با خط پایه",
    "خط پایه‌ی عنصر با خط پایه‌ی متن والد هم‌تراز می‌شود. این مقدار، مقدار پیش‌فرض vertical-align است.",
  ],
  middle: [
    "تراز میانی نسبت به متن",
    "وسط عمودی عنصر با نقطه‌ای نزدیک به وسط حروف متن والد هم‌تراز می‌شود. این مقدار الزاماً مرکز هندسی کل خط یا متن نیست.",
  ],
  top: [
    "بالای محدوده‌ی خط",
    "بالای عنصر با بالاترین بخش محدوده‌ی خط (line box) هم‌تراز می‌شود؛ نه لزوماً با بالای حروف متن.",
  ],
  bottom: [
    "پایین محدوده‌ی خط",
    "پایین عنصر با پایین‌ترین بخش محدوده‌ی خط هم‌تراز می‌شود.",
  ],
  "text-top": [
    "بالای فونت متن والد",
    "بالای عنصر با بالای محدوده‌ی فونت متن والد هم‌تراز می‌شود. این مقدار با top یکسان نیست.",
  ],
  "text-bottom": [
    "پایین فونت متن والد",
    "پایین عنصر با پایین محدوده‌ی فونت متن والد هم‌تراز می‌شود. این مقدار با bottom یکسان نیست.",
  ],
  super: [
    "موقعیت بالانویس",
    "عنصر را در موقعیتی بالاتر از خط پایه قرار می‌دهد؛ مانند عدد توان در عبارت ریاضی. مقدار جابه‌جایی دقیق را مرورگر و فونت تعیین می‌کنند.",
  ],
  sub: [
    "موقعیت زیرنویس",
    "عنصر را در موقعیتی پایین‌تر از خط پایه قرار می‌دهد؛ مانند عدد ۲ در فرمول H₂O.",
  ],
};
const token = document.getElementById("demoToken");
const valueTitle = document.getElementById("valueTitle");
const valueDescription = document.getElementById("valueDescription");
const cssValue = document.getElementById("cssValue");
const options = [...document.querySelectorAll(".value-option")];

function setInlineValue(value) {
  token.style.verticalAlign = value;
  valueTitle.textContent = value;
  valueDescription.textContent = descriptions[value][1];
  cssValue.textContent = `vertical-align: ${value};`;
  options.forEach((btn) =>
    btn.classList.toggle("active", btn.dataset.value === value),
  );
}
options.forEach((btn) =>
  btn.addEventListener("click", () => setInlineValue(btn.dataset.value)),
);
document
  .getElementById("resetInline")
  .addEventListener("click", () => setInlineValue("baseline"));

let unit = "px";
const range = document.getElementById("numericRange");
const numericToken = document.getElementById("numericToken");
function updateNumeric() {
  const value = Number(range.value);
  const css = `${value}${unit}`;
  numericToken.style.verticalAlign = css;
  document.getElementById("rangeNumber").textContent = value;
  document.getElementById("numericOutput").textContent = css;
  document.getElementById("numericCss").textContent = `vertical-align: ${css};`;
  document.getElementById("numericHint").textContent =
    unit === "px"
      ? "عدد مثبت، عنصر را بالاتر و عدد منفی، آن را پایین‌تر از خط پایه جابه‌جا می‌کند."
      : "در مقدار درصدی، عدد نسبت به line-height خودِ عنصرِ دارای vertical-align محاسبه می‌شود؛ مقدار مثبت رو به بالا و منفی رو به پایین است.";
}
range.addEventListener("input", updateNumeric);
document.querySelectorAll(".tab-btn").forEach((btn) =>
  btn.addEventListener("click", () => {
    unit = btn.dataset.unit;
    document
      .querySelectorAll(".tab-btn")
      .forEach((b) => b.classList.toggle("active", b === btn));
    range.min = -30;
    range.max = 30;
    range.value = 0;
    updateNumeric();
  }),
);
function copyText(text, button) {
  const original = button.textContent;
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard
      .writeText(text)
      .then(() => {
        button.textContent = "کپی شد ✓";
        setTimeout(() => (button.textContent = original), 1300);
      })
      .catch(() => fallbackCopy(text, button, original));
  } else fallbackCopy(text, button, original);
}
function fallbackCopy(text, button, original) {
  const area = document.createElement("textarea");
  area.value = text;
  area.style.position = "fixed";
  area.style.opacity = "0";
  document.body.appendChild(area);
  area.select();
  try {
    document.execCommand("copy");
    button.textContent = "کپی شد ✓";
  } catch (_) {
    button.textContent = "کپی نشد";
  }
  area.remove();
  setTimeout(() => (button.textContent = original), 1300);
}
document
  .getElementById("copyValue")
  .addEventListener("click", (e) =>
    copyText(cssValue.textContent, e.currentTarget),
  );
document
  .getElementById("copyNumeric")
  .addEventListener("click", (e) =>
    copyText(
      document.getElementById("numericCss").textContent,
      e.currentTarget,
    ),
  );

const tableDescriptions = {
  top: "در این حالت، محتوای سلول‌ها در بالای فضای عمودی سلول قرار می‌گیرد.",
  middle: "در این حالت، محتوای سلول‌ها در وسط فضای عمودی سلول قرار می‌گیرد.",
  bottom: "در این حالت، محتوای سلول‌ها در پایین فضای عمودی سلول قرار می‌گیرد.",
};
document.querySelectorAll(".table-align").forEach((btn) =>
  btn.addEventListener("click", () => {
    const value = btn.dataset.table;
    document
      .querySelectorAll(".demo-table td")
      .forEach((cell) => (cell.style.verticalAlign = value));
    document
      .querySelectorAll(".table-align")
      .forEach((b) => b.classList.toggle("active", b === btn));
    document.getElementById("tableCaption").textContent =
      tableDescriptions[value];
    document.getElementById("tableCss").textContent =
      `td { vertical-align: ${value}; }`;
  }),
);
document
  .getElementById("copyTable")
  .addEventListener("click", (e) =>
    copyText(document.getElementById("tableCss").textContent, e.currentTarget),
  );

updateNumeric();
