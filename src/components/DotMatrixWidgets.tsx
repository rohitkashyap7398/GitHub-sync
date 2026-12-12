import React from 'react';

const GLYPHS: Record<string, string[]> = {
  '0': ['01110', '10001', '10011', '10101', '11001', '10001', '01110'],
  '1': ['00100', '01100', '00100', '00100', '00100', '00100', '01110'],
  '2': ['01110', '10001', '00001', '00110', '01000', '10000', '11111'],
  '3': ['11110', '00001', '00001', '01110', '00001', '00001', '11110'],
  '4': ['00010', '00110', '01010', '10010', '11111', '00010', '00010'],
  '5': ['11111', '10000', '11110', '00001', '00001', '10001', '01110'],
  '6': ['01110', '10000', '10000', '11110', '10001', '10001', '01110'],
  '7': ['11111', '00001', '00010', '00100', '01000', '01000', '01000'],
  '8': ['01110', '10001', '10001', '01110', '10001', '10001', '01110'],
  '9': ['01110', '10001', '10001', '01111', '00001', '00001', '01110'],
  '%': ['11001', '11010', '00100', '00100', '01000', '10011', '00011'],
  ':': ['00', '11', '11', '00', '11', '11', '00'],
  '.': ['0', '0', '0', '0', '0', '0', '1'],
};

interface DotMatrixTextProps {
  value: string;
  dotSize?: number;
  gap?: number;
  litColor?: string;
  dimColor?: string;
  className?: string;
}

export const DotMatrixText: React.FC<DotMatrixTextProps> = ({
  value,
  dotSize = 4,
  gap = 2,
  litColor = '#f4f4f5',
  dimColor = 'rgba(255,255,255,0.08)',
  className = '',
}) => {
  const chars = value.split('');

  return (
    <div
      className={`inline-flex items-center ${className}`}
      style={{ gap: `${gap * 2.5}px` }}
      aria-label={value}
    >
      {chars.map((char, charIdx) => {
        const pattern = GLYPHS[char] ?? GLYPHS['0'];
        const cols = pattern[0].length;
        return (
          <div
            key={`${char}-${charIdx}`}
            className="grid"
            style={{
              gridTemplateColumns: `repeat(${cols}, ${dotSize}px)`,
              gap: `${gap}px`,
            }}
          >
            {pattern.map((row, rIdx) =>
              row.split('').map((cell, cIdx) => (
                <span
                  key={`${rIdx}-${cIdx}`}
                  style={{
                    width: `${dotSize}px`,
                    height: `${dotSize}px`,
                    backgroundColor: cell === '1' ? litColor : dimColor,
                    boxShadow:
                      cell === '1' ? '0 0 6px rgba(255,255,255,0.28)' : 'none',
                  }}
                  className="block rounded-full transition-colors duration-300"
                />
              ))
            )}
          </div>
        );
      })}
    </div>
  );
};
