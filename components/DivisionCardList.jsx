"use client";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import PracticeIcon from "@/components/PracticeIcon";
import Reveal from "@/components/Reveal";
import { useAppStore } from "@/store/useAppStore";
import { showDivisionPopup } from "@/lib/swal";

export default function DivisionCardList({ areas, actionLabel = "EXPLORE PRACTICE" }) {
  const router = useRouter();
  const theme = useAppStore((s) => s.theme);

  const handleOpen = async (division) => {
    const res = await showDivisionPopup({ theme, division });
    if (res.isConfirmed) {
      router.push("/contact");
    }
  };

  return (
    <div className="divisions-grid">
      {areas.map((a, idx) => (
        <Reveal
          as="article"
          className={`division-card ${a.featured ? "is-featured" : ""}`}
          key={a.n}
          delay={(idx % 3) * 80}
        >
          <div className="division-top">
            <span className="division-icon">
              <PracticeIcon name={a.icon} />
            </span>
            <span className="division-num">Division {a.n}</span>
          </div>
          <h3>{a.title}</h3>
          <p>{a.text}</p>
          <div className="division-tags">
            {a.tags.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
          <div className="division-foot">
            <button
              type="button"
              className="explore-link explore-btn"
              onClick={() => handleOpen(a)}
            >
              <span>{actionLabel}</span>
              <ArrowRight size={15} strokeWidth={2.2} aria-hidden="true" />
            </button>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
