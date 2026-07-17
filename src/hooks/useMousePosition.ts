import { useState, useEffect } from 'react';

export interface MousePosition {
  x: number; // Raw clientX
  y: number; // Raw clientY
  nX: number; // Normalized x (-1 to 1)
  nY: number; // Normalized y (-1 to 1)
}

export const useMousePosition = (): MousePosition => {
  const [mousePosition, setMousePosition] = useState<MousePosition>({
    x: 0,
    y: 0,
    nX: 0,
    nY: 0,
  });

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      const { clientX, clientY } = event;
      const { innerWidth, innerHeight } = window;
      
      // Normalize to range [-1, 1]
      const nX = (clientX / innerWidth) * 2 - 1;
      const nY = -(clientY / innerHeight) * 2 + 1; // Invert Y for WebGL convention

      setMousePosition({
        x: clientX,
        y: clientY,
        nX,
        nY,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return mousePosition;
};
