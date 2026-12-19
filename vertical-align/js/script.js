'use strict';

const descriptions = {
  baseline: ["هم‌ترازی با خط پایه", "خط پایه‌ی عنصر با خط پایه‌ی متن والد هم‌تراز می‌شود. این مقدار، مقدار پیش‌فرض vertical-align است."],
  middle: ["تراز میانی نسبت به متن", "وسط عمودی عنصر با نقطه‌ای نزدیک به وسط حروف متن والد هم‌تراز می‌شود. این مقدار الزاماً مرکز هندسی کل خط یا متن نیست."],
  top: ["بالای محدوده‌ی خط", "بالای عنصر با بالاترین بخش محدوده‌ی خط (line box) هم‌تراز می‌شود؛ نه لزوماً با بالای حروف متن."],
  bottom: ["پایین محدوده‌ی خط", "پایین عنصر با پایین‌ترین بخش محدوده‌ی خط هم‌تراز می‌شود."],
  "text-top": ["بالای فونت متن والد", "بالای عنصر با بالای محدوده‌ی فونت متن والد هم‌تراز می‌شود. این مقدار با top یکسان نیست."],
  "text-bottom": ["پایین فونت متن والد", "پایین عنصر با پایین محدوده‌ی فونت متن والد هم‌تراز می‌شود. این مقدار با bottom یکسان نیست."],
  super: ["موقعیت بالانویس", "عنصر را در موقعیتی بالاتر از خط پایه قرار می‌دهد؛ مانند عدد توان در عبارت ریاضی. مقدار جابه‌جایی دقیق را مرورگر و فونت تعیین می‌کنند."],
  sub: ["موقعیت زیرنویس", "عنصر را در موقعیتی پایین‌تر از خط پایه قرار می‌دهد؛ مانند عدد ۲ در فرمول H₂O."]
};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const token = $("#demoToken");
const valueTitle = $("#valueTitle");
const valueDescription = $("#valueDescription");
const cssValue = $("#cssValue");
const valueOptions = $$(".value-option");

function setInlineValue(value) {
  if (!Object.hasOwn(descriptions, value)) return;
  token.style.verticalAlign = value;
  valueTitle.textContent = value;
  valueDescription.textContent = descriptions[value][1];
  cssValue.textContent = `vertical-align: ${value};`;
  valueOptions.forEach((button) => {
    const selected = button.dataset.value === value;
    button.classList.toggle("is-active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
}

valueOptions.forEach((button) => {
  button.addEventListener("click", () => setInlineValue(button.dataset.value));
});
$("#resetInline").addEventListener("click", () => setInlineValue("baseline"));

let unit = "px";
const range = $("#numericRange");
const numericToken = $("#numericToken");
const persianNumber = new Intl.NumberFormat("fa-IR", { maximumFractionDigits: 0 });

function updateNumeric() {
  const value = Number(range.value);
  const css = `${value}${unit}`;
  numericToken.style.verticalAlign = css;
  $("#rangeNumber").textContent = persianNumber.format(value);
  $("#numericOutput").textContent = css;
  $("#numericCss").textContent = `vertical-align: ${css};`;
  $("#numericHint").textContent = unit === "px"
    ? "عدد مثبت، عنصر را بالاتر و عدد منفی، آن را پایین‌تر از خط پایه جابه‌جا می‌کند."
    : "در مقدار درصدی، عدد نسبت به line-height خودِ عنصرِ دارای vertical-align محاسبه می‌شود؛ مقدار مثبت رو به بالا و منفی رو به پایین است.";
}

range.addEventListener("input", updateNumeric);
$$(".tab-btn").forEach((button) => {
  button.addEventListener("click", () => {
    unit = button.dataset.unit;
    $$(".tab-btn").forEach((tab) => {
      const selected = tab === button;
      tab.classList.toggle("is-active", selected);
      tab.setAttribute("aria-pressed", String(selected));
    });
    range.value = "0";
    updateNumeric();
  });
});

async function copyText(text, button) {
  const label = $("span", button);
  const original = label ? label.textContent : button.textContent;
  let copied = false;

  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      copied = true;
    } else {
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.insetInlineStart = "-9999px";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      copied = document.execCommand("copy");
      area.remove();
    }
  } catch (_) {
    copied = false;
  }

  if (label) label.textContent = copied ? "کپی شد" : "کپی نشد";
  else button.textContent = copied ? "کپی شد" : "کپی نشد";
  button.classList.toggle("is-copied", copied);
  window.setTimeout(() => {
    if (label) label.textContent = original;
    else button.textContent = original;
    button.classList.remove("is-copied");
  }, 1500);
}

$("#copyValue").addEventListener("click", (event) => copyText(cssValue.textContent, event.currentTarget));
$("#copyNumeric").addEventListener("click", (event) => copyText($("#numericCss").textContent, event.currentTarget));

const tableDescriptions = {
  top: "در این حالت، محتوای سلول‌ها در بالای فضای عمودی سلول قرار می‌گیرد.",
  middle: "در این حالت، محتوای سلول‌ها در وسط فضای عمودی سلول قرار می‌گیرد.",
  bottom: "در این حالت، محتوای سلول‌ها در پایین فضای عمودی سلول قرار می‌گیرد."
};

$$(".table-align").forEach((button) => {
  button.addEventListener("click", () => {
    const value = button.dataset.table;
    $$(".demo-table td").forEach((cell) => { cell.style.verticalAlign = value; });
    $$(".table-align").forEach((item) => {
      const selected = item === button;
      item.classList.toggle("is-active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    $("#tableCaption").textContent = tableDescriptions[value];
    $("#tableCss").textContent = `td { vertical-align: ${value}; }`;
  });
});

$("#copyTable").addEventListener("click", (event) => copyText($("#tableCss").textContent, event.currentTarget));
updateNumeric();
