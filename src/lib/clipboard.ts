// Copying text. The Clipboard API is missing or blocked in some places guests open the link (older phones, in-app
// browsers such as WhatsApp's or Instagram's, a plain http address), so the older copy command is the fallback.

/** Copies `text`; resolves true when it worked. Never throws. */
export async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return copyWithCommand(text);
  }
}

function copyWithCommand(text: string) {
  const focused = document.activeElement as HTMLElement | null;
  const area = document.createElement("textarea");
  try {
    area.value = text;
    area.setAttribute("readonly", "");
    // 16px so iOS does not zoom in; out of sight and out of the layout
    area.style.cssText =
      "position:fixed;top:0;left:0;opacity:0;font-size:16px;pointer-events:none";
    document.body.appendChild(area);
    area.select();
    area.setSelectionRange(0, text.length);
    return document.execCommand("copy");
  } catch {
    return false;
  } finally {
    area.remove();
    focused?.focus?.({ preventScroll: true });
  }
}
