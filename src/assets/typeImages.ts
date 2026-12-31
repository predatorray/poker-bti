import { TypeCode } from '../bti/types';

import MCGI from './types/MCGI.webp';
import MCGT from './types/MCGT.webp';
import MCVI from './types/MCVI.webp';
import MCVT from './types/MCVT.webp';
import MSGI from './types/MSGI.webp';
import MSGT from './types/MSGT.webp';
import MSVI from './types/MSVI.webp';
import MSVT from './types/MSVT.webp';
import NCGI from './types/NCGI.webp';
import NCGT from './types/NCGT.webp';
import NCVI from './types/NCVI.webp';
import NCVT from './types/NCVT.webp';
import NSGI from './types/NSGI.webp';
import NSGT from './types/NSGT.webp';
import NSVI from './types/NSVI.webp';
import NSVT from './types/NSVT.webp';

import MCGI_THUMB from './types/thumbs/MCGI-thumb.webp';
import MCGT_THUMB from './types/thumbs/MCGT-thumb.webp';
import MCVI_THUMB from './types/thumbs/MCVI-thumb.webp';
import MCVT_THUMB from './types/thumbs/MCVT-thumb.webp';
import MSGI_THUMB from './types/thumbs/MSGI-thumb.webp';
import MSGT_THUMB from './types/thumbs/MSGT-thumb.webp';
import MSVI_THUMB from './types/thumbs/MSVI-thumb.webp';
import MSVT_THUMB from './types/thumbs/MSVT-thumb.webp';
import NCGI_THUMB from './types/thumbs/NCGI-thumb.webp';
import NCGT_THUMB from './types/thumbs/NCGT-thumb.webp';
import NCVI_THUMB from './types/thumbs/NCVI-thumb.webp';
import NCVT_THUMB from './types/thumbs/NCVT-thumb.webp';
import NSGI_THUMB from './types/thumbs/NSGI-thumb.webp';
import NSGT_THUMB from './types/thumbs/NSGT-thumb.webp';
import NSVI_THUMB from './types/thumbs/NSVI-thumb.webp';
import NSVT_THUMB from './types/thumbs/NSVT-thumb.webp';

export const TYPE_IMAGE_WIDTH = 832;
export const TYPE_IMAGE_HEIGHT = 1248;

export const TYPE_IMAGES: Partial<Record<TypeCode, string>> = {
  MCGI,
  MCGT,
  MCVI,
  MCVT,
  MSGI,
  MSGT,
  MSVI,
  MSVT,
  NCGI,
  NCGT,
  NCVI,
  NCVT,
  NSGI,
  NSGT,
  NSVI,
  NSVT,
};

/** 420x560 crops for grids; the full-size artwork is several times heavier. */
export const TYPE_THUMBNAIL_WIDTH = 420;
export const TYPE_THUMBNAIL_HEIGHT = 560;

export const TYPE_THUMBNAILS: Record<TypeCode, string> = {
  MCGI: MCGI_THUMB,
  MCGT: MCGT_THUMB,
  MCVI: MCVI_THUMB,
  MCVT: MCVT_THUMB,
  MSGI: MSGI_THUMB,
  MSGT: MSGT_THUMB,
  MSVI: MSVI_THUMB,
  MSVT: MSVT_THUMB,
  NCGI: NCGI_THUMB,
  NCGT: NCGT_THUMB,
  NCVI: NCVI_THUMB,
  NCVT: NCVT_THUMB,
  NSGI: NSGI_THUMB,
  NSGT: NSGT_THUMB,
  NSVI: NSVI_THUMB,
  NSVT: NSVT_THUMB,
};
