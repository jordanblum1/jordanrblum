import jex from '../assets/projects/peek-jex.webp';
import iosApps from '../assets/projects/peek-ios-apps.webp';
import chicks from '../assets/projects/peek-chicks.webp';
import citibike from '../assets/projects/peek-citibike.webp';
import wimdy from '../assets/projects/peek-wimdy.webp';
import roast from '../assets/projects/peek-roast.webp';
import blum from '../assets/projects/peek-blum.webp';
import photos from '../assets/projects/peek-photos.webp';

export const archivePreviews = {
  jex,
  'ios-apps': iosApps,
  chicks,
  citibike,
  wimdy,
  roast,
  blum,
  photos,
};

export type ArchivePeek = keyof typeof archivePreviews;
