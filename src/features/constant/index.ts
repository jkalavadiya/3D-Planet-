

import lumenaraImg from '../../assets/images/lumenara.png';
import etheronImg from '../../assets/images/etheron.png';
import theronixImg from '../../assets/images/theronix.png';
import orionisImg from '../../assets/images/orionis.png';


import leftRectEtheron from '../../assets/images/etheron-left.png';
import rightRectEtheron from '../../assets/images/etheron-right.png';

import leftRectLumenara from '../../assets/images/LUMENARA-left.png';
import rightRectLumenara from '../../assets/images/LUMENARA-right.png';

import leftRectTheronix from '../../assets/images/THERONIX-left.png';
import rightRectTheronix from '../../assets/images/THERONIX-right.png';

import leftRectOrionis from '../../assets/images/ORIONIS-left.png';
import rightRectOrionis from '../../assets/images/ORIONIS-right.png';


type Planet = {
  name: string;
  galaxy: string;
  diameter: string;
  dayLength: string;
  temperature: string;
  climate: string;
  colorClass: string;
};


export const planets: Record<string, Planet> = {
  lumenara: {
    name: 'LUMENARA',
    galaxy: 'Andromeda-IV',
    diameter: '11,540 km',
    dayLength: '56 Earth hours',
    temperature: '10°C to 30°C',
    climate: 'Tropical',
    colorClass: 'planet-lumenara'
  },
  etheron: {
    name: 'ETHERON',
    galaxy: 'Milky Way-VII',
    diameter: '8,320 km',
    dayLength: '32 Earth hours',
    temperature: '-20°C to 5°C',
    climate: 'Arctic',
    colorClass: 'planet-etheron'
  },
  theronix: {
    name: 'THERONIX',
    galaxy: 'Triangulum-II',
    diameter: '9,870 km',
    dayLength: '41 Earth hours',
    temperature: '5°C to 20°C',
    climate: 'Oceanic',
    colorClass: 'planet-theronix'
  },
  orionis: {
    name: 'ORIONIS',
    galaxy: 'Pegasus Cluster-X',
    diameter: '10,520 km',
    dayLength: '48 Earth hours',
    temperature: '15°C to 40°C',
    climate: 'Desert',
    colorClass: 'planet-orionis'
  }
};


// map keys -> imported images
export const planetImages: Record<string, string> = {
  lumenara: lumenaraImg,
  etheron: etheronImg,
  theronix: theronixImg,
  orionis: orionisImg
};

// map planet -> left/right decoration images
export const leftRectImages: Record<string, string> = {
  lumenara: leftRectLumenara,
  etheron: leftRectEtheron,
  theronix: leftRectTheronix,
  orionis: leftRectOrionis
};

export const rightRectImages: Record<string, string> = {
  lumenara: rightRectLumenara,
  etheron: rightRectEtheron,
  theronix: rightRectTheronix,
  orionis: rightRectOrionis
};