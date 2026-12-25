"use client";

import { useEffect } from "react";

type DiagnosisEvent = {
  event: "fatheros_diagnosis_view" | "fatheros_diagnosis_outbound";
  diagnosis_entry: string;
};

// Only queue the local event. The existing GTM container controls any forwarding.
function record(event: DiagnosisEvent["event"], entry: string) {
  const host = window as Window & { dataLayer?: DiagnosisEvent[] };
  (host.dataLayer ??= []).push({ event, diagnosis_entry: entry });
}

export default function DiagnosisEvents() {
  useEffect(() => {
    const notice = document.getElementById("diagnosis-line");
    const outbound = document.querySelector<HTMLAnchorElement>(".diagnosis-button");
    if (!notice || !outbound) return;

    let entry = location.hash === "#diagnosis" ? "direct" : "scroll";
    const seen = new Set<string>();
    const headerHeight = document.querySelector("header")?.offsetHeight ?? 0;
    let noticeVisible = false;
    const links = document.querySelectorAll<HTMLAnchorElement>("[data-diagnosis-entry]");

    // Count a view only once for each entry point during this page load.
    function recordView() {
      if (!noticeVisible || seen.has(entry)) return;
      seen.add(entry);
      record("fatheros_diagnosis_view", entry);
    }

    function rememberEntry(this: HTMLAnchorElement, click: MouseEvent) {
      if (click.defaultPrevented || click.metaKey || click.ctrlKey || click.shiftKey || click.altKey) return;
      entry = this.dataset.diagnosisEntry ?? "scroll";
      recordView();
    }

    function recordClick() {
      record("fatheros_diagnosis_outbound", entry);
    }

    const observer = new IntersectionObserver(([visible]) => {
      noticeVisible = visible.intersectionRatio >= 0.5;
      recordView();
    }, { threshold: 0.5, rootMargin: `-${headerHeight}px 0px 0px` });

    links.forEach((link) => link.addEventListener("click", rememberEntry));
    outbound.addEventListener("click", recordClick);
    observer.observe(notice);
    return () => {
      observer.disconnect();
      links.forEach((link) => link.removeEventListener("click", rememberEntry));
      outbound.removeEventListener("click", recordClick);
    };
  }, []);

  return null;
}
