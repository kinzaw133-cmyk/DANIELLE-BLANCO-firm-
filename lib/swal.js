import Swal from "sweetalert2";

function escapeHtml(str) {
  return String(str ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function getSwalPalette(theme) {
  if (theme === "dark") {
    return {
      background: "#0d1728",
      color: "#f1f5f9",
      confirmButtonColor: "#d4af57",
      cancelButtonColor: "#1e293b",
    };
  }
  return {
    background: "#ffffff",
    color: "#0f1c2e",
    confirmButtonColor: "#103d2e",
    cancelButtonColor: "#526173",
  };
}

export function showInquirySuccess({ theme, clientName, partnerName }) {
  const p = getSwalPalette(theme);
  const safeName = escapeHtml(clientName);
  const safePartner = escapeHtml(partnerName);

  return Swal.fire({
    icon: "success",
    title: "Case Review Request Logged",
    html: `<p style="margin:0 0 8px;opacity:0.88;">Thank you${safeName ? `, <strong>${safeName}</strong>` : ""}. Your confidential intake summary has been prepared for <strong>${safePartner}</strong>.</p><p style="margin:0;font-size:0.85em;opacity:0.7;">Demo preview only — no external network request was sent.</p>`,
    confirmButtonText: "Done",
    background: p.background,
    color: p.color,
    confirmButtonColor: p.confirmButtonColor,
    customClass: { popup: "swal-chambers-popup" },
  });
}

export function showDivisionPopup({ theme, division }) {
  const p = getSwalPalette(theme);
  const tagsHtml = (division.tags || [])
    .map(
      (t) =>
        `<span style="display:inline-block;padding:4px 10px;border-radius:6px;background:rgba(201,162,75,0.16);font-size:12px;font-weight:600;margin:3px;">${escapeHtml(t)}</span>`
    )
    .join("");

  return Swal.fire({
    title: division.title,
    html: `<p style="margin:0 0 12px;font-size:14px;line-height:1.6;opacity:0.9;">${escapeHtml(division.text)}</p><div style="margin-top:8px;">${tagsHtml}</div>`,
    showCancelButton: true,
    confirmButtonText: "Schedule Consultation",
    cancelButtonText: "Close",
    background: p.background,
    color: p.color,
    confirmButtonColor: p.confirmButtonColor,
    cancelButtonColor: p.cancelButtonColor,
    customClass: { popup: "swal-chambers-popup" },
  });
}

export function showClearChatConfirm(theme) {
  const p = getSwalPalette(theme);
  return Swal.fire({
    icon: "warning",
    title: "Clear Counsel Chat?",
    text: "This will reset your current conversation with the Direct Counsel assistant.",
    showCancelButton: true,
    confirmButtonText: "Yes, Clear Chat",
    cancelButtonText: "Keep Messages",
    background: p.background,
    color: p.color,
    confirmButtonColor: p.confirmButtonColor,
    cancelButtonColor: p.cancelButtonColor,
    customClass: { popup: "swal-chambers-popup" },
  });
}

export function showThemeToast({ theme, themeName }) {
  const p = getSwalPalette(theme);
  return Swal.fire({
    toast: true,
    position: "bottom-start",
    icon: "success",
    title: `Theme: ${themeName}`,
    showConfirmButton: false,
    timer: 1700,
    timerProgressBar: true,
    background: p.background,
    color: p.color,
    iconColor: "#c9a24b",
  });
}
