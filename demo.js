// Beispiel-Posteingang auf der Startseite: Postfach wählen und Mails öffnen.
{
  const demo = document.getElementById("demo");
  const boxes = demo.querySelectorAll(".boxes button");
  const mails = demo.querySelectorAll(".mail");
  const articles = demo.querySelectorAll("article");
  const bundles = demo.querySelectorAll(".bundle");
  const label = document.getElementById("demo-box");
  const list = demo.querySelector(".list");

  const open = (id) => {
    for (const mail of mails) mail.setAttribute("aria-pressed", mail.dataset.mail === id);
    for (const article of articles) article.hidden = article.dataset.mail !== id;
  };

  for (const box of boxes) box.addEventListener("click", () => {
    const chosen = box.dataset.box;
    for (const other of boxes) other.setAttribute("aria-pressed", other === box);
    for (const mail of mails) mail.hidden = chosen !== "" && mail.dataset.box !== chosen;
    for (const bundle of bundles) bundle.hidden = chosen !== "";
    label.textContent = box.childNodes[1].textContent;
    demo.classList.remove("reading");
    open([...mails].find((mail) => !mail.hidden).dataset.mail);
  });

  for (const mail of mails) mail.addEventListener("click", () => {
    open(mail.dataset.mail);
    demo.classList.add("reading");
    // Auf dem Handy ersetzt die Mail die Liste.
    if (getComputedStyle(list).display === "none") demo.querySelector(".back").focus({ preventScroll: true });
  });

  demo.querySelector(".back").addEventListener("click", () => {
    demo.classList.remove("reading");
    demo.querySelector('.mail[aria-pressed="true"]').focus({ preventScroll: true });
  });

  // Das Menü auf dem Handy nach der Auswahl schließen.
  const menu = document.querySelector(".menu");
  menu.addEventListener("click", (event) => { if (event.target.closest("a")) menu.open = false; });
}
