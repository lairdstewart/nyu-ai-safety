// A <button data-copy="text" hidden> copies its text to the clipboard. It
// stays hidden where the Clipboard API is missing, since it couldn't work.
for (const button of document.querySelectorAll("button[data-copy]")) {
  if (!navigator.clipboard) continue;
  const label = button.textContent;
  button.hidden = false;
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      button.textContent = "Copied!";
      button.classList.add("is-active");
    } catch {
      button.textContent = "Copy failed";
    }
    setTimeout(() => {
      button.textContent = label;
      button.classList.remove("is-active");
    }, 2000);
  });
}
