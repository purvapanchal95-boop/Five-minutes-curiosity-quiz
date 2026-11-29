import React from 'react';
import { SvgXml } from 'react-native-svg';
import { ART } from './artData';

// 3D-style illustration by name (see assets/3d/*.svg). Replace artData.js or swap in PNGs later.
export default function Art({ name, size = 100 }) {
  return <SvgXml xml={ART[name] || ART.sparkle} width={size} height={size} />;
}
