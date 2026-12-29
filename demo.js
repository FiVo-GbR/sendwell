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

// Auf kleinen Displays gleiten beim Scrollen weitere Mails über den Korbrand.
{
  const pile = document.querySelector(".pile");
  const messages = pile.querySelectorAll(".preview-message");
  const motion = matchMedia("(max-width: 860px) and (prefers-reduced-motion: no-preference)");
  let frame = 0;

  function updateReveal() {
    frame = 0;
    const start = Math.max(0, pile.getBoundingClientRect().top + scrollY - innerHeight * 0.78);
    const progress = Math.min(1, Math.max(0, (scrollY - start) / 280));
    pile.style.setProperty("--reveal", progress);
  }

  function scheduleReveal() {
    if (!frame) frame = requestAnimationFrame(updateReveal);
  }

  function measure() {
    const title = pile.querySelector(".inbox-title");
    const first = title.offsetHeight + messages[0].offsetHeight + 2;
    pile.style.setProperty("--first-mail-height", first + "px");
    pile.style.setProperty("--extra-mail-height", (messages[1].offsetHeight + messages[2].offsetHeight) + "px");
    updateReveal();
  }

  const observer = new ResizeObserver(measure);
  function configure() {
    pile.toggleAttribute("data-reveal", motion.matches);
    if (motion.matches) {
      measure();
      for (const row of messages) observer.observe(row);
      window.addEventListener("scroll", scheduleReveal, { passive: true });
    } else {
      observer.disconnect();
      window.removeEventListener("scroll", scheduleReveal);
      cancelAnimationFrame(frame);
      frame = 0;
    }
  }
  configure();
  motion.addEventListener("change", configure);
}

// Links auf eine Frage klappen sie auch auf.
(() => {
  const open = () => {
    const target = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
    if (target && target.matches("details")) { target.open = true; target.scrollIntoView(); }
  };
  addEventListener("hashchange", open);
  document.querySelectorAll('.caption a[href^="#"]').forEach((link) => link.addEventListener("click", () => setTimeout(open)));
  open();
})();
