import React, { useEffect } from 'react';
import type { ArtefactDetail } from '../types/atlas';

export type InfoDocKey =
  | 'about'
  | 'methodology'
  | 'sources'
  | 'credits'
  | 'accessibility';

export type ActiveModalPayload =
  | { kind: 'artefact'; artefact: ArtefactDetail }
  | { kind: 'doc'; docKey: InfoDocKey }
  | null;

interface EditorialModalProps {
  modal: ActiveModalPayload;
  onClose: () => void;
}

const DOC_CONTENT: Record<
  InfoDocKey,
  { eyebrow: string; title: string; paragraphs: string[]; bullets?: string[] }
> = {
  about: {
    eyebrow: 'Overview',
    title: 'About UNHEARD',
    paragraphs: [
      'UNHEARD is an educational global atlas exploring the histories, governance systems, and living knowledge of Indigenous Peoples across every inhabited continent.',
    ],
  },
  methodology: {
    eyebrow: 'Standards',
    title: 'Methodology & Representation',
    paragraphs: [
      'Every community represents a distinct nation. UNHEARD prioritizes community self-names, separates oral history from colonial archives, and credits original documentary sources.',
    ],
    bullets: [
      'Self-identification alongside widely known regional terms.',
      'Verified documentary photographs attributed to Wikimedia Commons archives.',
      'Only publicly authorized educational descriptions included.',
    ],
  },
  sources: {
    eyebrow: 'Archives',
    title: 'Sources & References',
    paragraphs: [
      'Narratives draw on UNESCO heritage dossiers, ILO & UNPFII statistics, Natural Earth 110m vector boundaries, Wikimedia Commons archives, and Indigenous-led organizations.',
    ],
    bullets: [
      'Council of the Haida Nation, Sámediggi, Inuit Tapiriit Kanatami, AIATSIS, Te Ara.',
      'Monographs by K.S. Singh, S.C. Roy, Charles F. Walker, José Bengoa, Veli-Pekka Lehtola.',
    ],
  },
  credits: {
    eyebrow: 'Attribution',
    title: 'Visual & Map Credits',
    paragraphs: [
      '3D Earth and territorial layers are rendered from Natural Earth 110m vector data via world-atlas and TopoJSON. Community photography is sourced from public-domain and Creative Commons collections.',
    ],
  },
  accessibility: {
    eyebrow: 'Design',
    title: 'Accessibility',
    paragraphs: [
      'Keyboard-operable controls across navigation links, map filters, and timeline selectors, with a 2D orthographic fallback when WebGL is unavailable.',
    ],
  },
};

export const EditorialModal: React.FC<EditorialModalProps> = ({ modal, onClose }) => {
  useEffect(() => {
    if (!modal) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [modal, onClose]);

  if (!modal) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="editorial-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#222222]/80 p-4 sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative max-h-[86vh] w-full max-w-[660px] overflow-y-auto rounded-lg border-2 border-[#222222] bg-[#FFFEEC] p-6 text-[#222222] shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="float-right rounded-md bg-[#222222] px-2.5 py-1 text-xs font-bold text-[#FFFEEC] hover:bg-[#CAC426] hover:text-[#222222]"
        >
          ✕
        </button>

        {modal.kind === 'artefact' && (
          <div>
            <span className="inline-block rounded bg-[#CAC426] px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#222222]">
              {modal.artefact.category}
            </span>
            <h2
              id="editorial-modal-title"
              className="mt-2 text-2xl font-extrabold text-[#222222] sm:text-3xl"
            >
              {modal.artefact.title}
            </h2>
            <p className="mt-1 text-xs font-medium text-[#222222]/70">
              Origin: {modal.artefact.communityOrigin}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#222222]/90">
              {modal.artefact.description}
            </p>
          </div>
        )}

        {modal.kind === 'doc' && (
          <div>
            <span className="inline-block rounded bg-[#CAC426] px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#222222]">
              {DOC_CONTENT[modal.docKey].eyebrow}
            </span>
            <h2
              id="editorial-modal-title"
              className="mt-2 text-2xl font-extrabold text-[#222222]"
            >
              {DOC_CONTENT[modal.docKey].title}
            </h2>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#222222]/90">
              {DOC_CONTENT[modal.docKey].paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
              {DOC_CONTENT[modal.docKey].bullets && (
                <ul className="list-disc space-y-1.5 pl-5 text-xs text-[#222222]/85">
                  {DOC_CONTENT[modal.docKey].bullets!.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
