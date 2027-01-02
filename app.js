const links = document.querySelectorAll("#links a");
const ask = document.querySelector("#ask");
const message = document.querySelector("#blocked");

// The button first shows the note about popups.
document.querySelector("#open").onclick = () => ask.showModal();

// "Continue" opens every link. This must happen directly in the click, or the browser blocks it.
document.querySelector("#go").onclick = () => {
  let blocked = 0;
  for (const link of links) {
    const tab = window.open(link.href, "_blank");
    if (tab) tab.opener = null; // the new tab can't control this page
    else blocked++;
  }
  message.textContent = blocked
    ? `${blocked} of ${links.length} tabs were blocked. Allow popups for this site and try again, or use the links below.`
    : "";
};
