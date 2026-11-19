import type { ReactNode } from 'react';

export const Arrow = () => <span aria-hidden="true">↗</span>;
export const Eyebrow = ({ children }: { children: ReactNode }) => <p className="eyebrow">{children}</p>;
