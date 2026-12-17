import type { MediaAsset } from '../types/atlas';
import { COMMUNITY_PHOTOS } from './communityPhotos';

export function communityHero(
  id: string,
  community: string,
  location: string
): MediaAsset {
  const photo = COMMUNITY_PHOTOS[id];
  return {
    url: photo.url,
    caption: photo.caption,
    community,
    location,
    credit: photo.credit,
    licence: photo.licence,
    mediaKind: photo.mediaKind,
  };
}
