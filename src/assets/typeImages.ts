import { TypeCode } from '../bti/types';

// Drawn by scripts/art (see its README). Full cards are 832×1216, thumbs 416×608.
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
import MCGI_thumb from './types/thumbs/MCGI.webp';
import MCGT_thumb from './types/thumbs/MCGT.webp';
import MCVI_thumb from './types/thumbs/MCVI.webp';
import MCVT_thumb from './types/thumbs/MCVT.webp';
import MSGI_thumb from './types/thumbs/MSGI.webp';
import MSGT_thumb from './types/thumbs/MSGT.webp';
import MSVI_thumb from './types/thumbs/MSVI.webp';
import MSVT_thumb from './types/thumbs/MSVT.webp';
import NCGI_thumb from './types/thumbs/NCGI.webp';
import NCGT_thumb from './types/thumbs/NCGT.webp';
import NCVI_thumb from './types/thumbs/NCVI.webp';
import NCVT_thumb from './types/thumbs/NCVT.webp';
import NSGI_thumb from './types/thumbs/NSGI.webp';
import NSGT_thumb from './types/thumbs/NSGT.webp';
import NSVI_thumb from './types/thumbs/NSVI.webp';
import NSVT_thumb from './types/thumbs/NSVT.webp';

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

export const TYPE_THUMBS: Partial<Record<TypeCode, string>> = {
  MCGI: MCGI_thumb,
  MCGT: MCGT_thumb,
  MCVI: MCVI_thumb,
  MCVT: MCVT_thumb,
  MSGI: MSGI_thumb,
  MSGT: MSGT_thumb,
  MSVI: MSVI_thumb,
  MSVT: MSVT_thumb,
  NCGI: NCGI_thumb,
  NCGT: NCGT_thumb,
  NCVI: NCVI_thumb,
  NCVT: NCVT_thumb,
  NSGI: NSGI_thumb,
  NSGT: NSGT_thumb,
  NSVI: NSVI_thumb,
  NSVT: NSVT_thumb,
};
