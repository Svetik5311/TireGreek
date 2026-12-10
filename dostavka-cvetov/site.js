const form = document.querySelector("#bouquet");
const product = document.querySelector("#product");
const budget = document.querySelector("#budget");
const occasion = document.querySelector("#occasion");
const date = document.querySelector("#date");
const time = document.querySelector("#time");
const estimate = document.querySelector("#estimate");
const message = document.querySelector("#message");
const payload = document.querySelector("#wa-text");
const currency = new Intl.NumberFormat("ru-RU", { style: "currency", currency: "RUB", maximumFractionDigits: 0 });

function refreshDraft() {
  const price = Number(product.selectedOptions[0].dataset.price);
  const parts = ["Здравствуйте! Хочу подобрать букет с доставкой в Набережных Челнах."];
  if (product.value) parts.push("Букет: " + product.value + ".");
  if (occasion.value) parts.push("Повод: " + occasion.value + ".");
  if (budget.validity.valid && budget.valueAsNumber > 0) parts.push("Бюджет: " + currency.format(budget.valueAsNumber) + ".");
  if (date.value) parts.push("Желаемая дата: " + date.value.split("-").reverse().join(".") + ".");
  if (time.value) parts.push("Желаемое время: " + time.value + ".");
  parts.push("Подскажите, пожалуйста, наличие, актуальную цену и условия доставки.");
  estimate.textContent = price > 0 ? currency.format(price) : "По согласованию";
  message.textContent = parts.join(" ");
  payload.value = message.textContent;
}
form.addEventListener("input", refreshDraft);
form.addEventListener("submit", refreshDraft);
refreshDraft();
