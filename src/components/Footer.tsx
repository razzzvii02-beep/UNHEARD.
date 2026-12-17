import React from 'react';
import type { AtlasView } from '../types/atlas';
import type { InfoDocKey } from './EditorialModal';

interface FooterProps {
  onNavigate: (view: AtlasView) => void;
  onOpenDoc: (key: InfoDocKey) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenDoc }) => {
  return (
    <footer className="border-t border-[#222222] bg-[#222222] px-6 py-10 text-[#FFFEEC]/85">
      <div className="mx-auto flex max-w-[1320px] flex-col justify-between gap-6 sm:flex-row sm:items-center">
        <div>
          <div className="text-lg font-extrabold tracking-[-0.03em] text-[#CAC426]">
            UNHEARD
          </div>
          <p className="mt-0.5 text-xs text-[#FFFEEC]/75">
            The histories that the world overlooked.
          </p>
        </div>

        <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium">
          <button type="button" onClick={() => onNavigate('globe')} className="hover:text-[#CAC426]">
            Globe
          </button>
          <button type="button" onClick={() => onNavigate('continents')} className="hover:text-[#CAC426]">
            Continents
          </button>
          <button type="button" onClick={() => onNavigate('timeline')} className="hover:text-[#CAC426]">
            Timeline
          </button>
          <button type="button" onClick={() => onNavigate('themes')} className="hover:text-[#CAC426]">
            Themes
          </button>
          <button type="button" onClick={() => onOpenDoc('methodology')} className="hover:text-[#CAC426]">
            Methodology
          </button>
          <button type="button" onClick={() => onOpenDoc('sources')} className="hover:text-[#CAC426]">
            Sources
          </button>
        </div>
      </div>
    </footer>
  );
};
