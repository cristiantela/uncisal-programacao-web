function showMotivationalQuote() {
  alert("A persistência realiza o impossível");
}

function calculateAge() {
  let year = prompt("Qual ano você nasceu?").trim();

  if (!/^\d{4}$/.test(year)) {
    alert("Informe apenas um número de quatro dígitos");
    return;
  }

  year = Number(year);
  const currentYear = new Date().getFullYear();

  if (year >= currentYear) {
    alert(`Apenas anos anteriores à ${currentYear} são aceitos`);
    return;
  }

  const age = currentYear - year;

  alert(`Você tem ${age} anos`);
}
