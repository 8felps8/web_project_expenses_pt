let budgetValue = 0;
let totalExpensesValue = 0;
let balanceColor = "green";

const expenseEntries = [
  ["groceries", 33],
  ["restaurants", 50],
  ["transport", 12],
  ["home", 70],
  ["subscriptions", 14],
  ["groceries", 28],
  ["subscriptions", 12],
];

for (const expense of expenseEntries) {
  totalExpensesValue += expense[1];
  console.log("despesas totais: " + totalExpensesValue);
}

function calculateAverageExpense() {
  if (expenseEntries.length === 0) {
    return 0;
  }
  console.log(totalExpensesValue / expenseEntries.length);
  return totalExpensesValue / expenseEntries.length;
}

function calculateBalance() {
  return budgetValue - totalExpensesValue;
}

function updateBalanceColor() {
  if (calculateBalance() < 0) {
    balanceColor = "red";
  } else if (calculateBalance() < budgetValue * 0.25) {
    balanceColor = "orange";
  } else {
    balanceColor = "green";
  }
}

function calculateCategoryExpenses(category) {
  let soma = 0;
  for (const entries of expenseEntries) {
    if (entries[0] === category) {
      soma += entries[1];
    }
  }
  return soma;
}

function calculateLargestCategory() {
  const categories = [
    "groceries",
    "restaurants",
    "transport",
    "home",
    "subscriptions",
  ];

  const categoriesTotals = [];

  for (const category of categories) {
    const total = calculateCategoryExpenses(category);
    categoriesTotals.push([category, total]);
  }

  let largestCategory = categoriesTotals[0][0];
  let largestTotal = categoriesTotals[0][1];

  for (const categoryTotal of categoriesTotals) {
    if (categoryTotal[1] > largestTotal) {
      largestTotal = categoryTotal[1];
      largestCategory = categoryTotal[0];
    }
  }

  return largestCategory;
}
