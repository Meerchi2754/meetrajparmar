"use client";

import PixelDialog from "@/components/ui/PixelDialog";
import { DISCOVERIES, type DiscoveryId } from "@/lib/discoveries";
import { CONTACT_EMAIL } from "@/lib/siteConfig";

type Close = { onClose: () => void };

export const EducationDialog = ({ onClose }: Close) => (
  <PixelDialog title="Education" onClose={onClose}>
    <p className="education-years">2022 - 2026</p>
    <p className="education-degree">B.Tech in Information Technology</p>
    <p>Devang Patel Institute of Advance Technology and Research</p>
    <p>Charusat University</p>
  </PixelDialog>
);

export const FoundDialog = ({
  found,
  onClose,
}: Close & { found: readonly DiscoveryId[] }) => {
  const all = found.length === DISCOVERIES.length;
  return (
    <PixelDialog
      title={`Found ${found.length} of ${DISCOVERIES.length}`}
      onClose={onClose}
      className="found-dialog"
    >
      {all && (
        <div className="found-reward">
          <p>You found everything. You&apos;re curious, and so am I. We should work together.</p>
          <a href={`mailto:${CONTACT_EMAIL}`} className="pixel-btn">
            Email me
          </a>
        </div>
      )}
      <ul className="found-list">
        {DISCOVERIES.map(({ id, name, hint }) => (
          <li key={id} className={found.includes(id) ? "found" : undefined}>
            {found.includes(id) ? name : hint}
            {found.includes(id) && <span className="visually-hidden"> (found)</span>}
          </li>
        ))}
      </ul>
    </PixelDialog>
  );
};
