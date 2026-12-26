import React from 'react';
import { SvgXml } from 'react-native-svg';
import { ART } from './artData';

// 3D-style illustration by name.
export default function Art({ name, size = 100 }) {
  return <SvgXml xml={ART[name] || ART.sparkle} width={size} height={size} />;
}
