import { createContext } from 'react';

/**
 * How much the drawings inside are scaled up or down on the way to the screen,
 * so the browser can draw each part of a sheet at the size it shows.
 */
export const Zoom = createContext(1);
