import type { ReactNode } from 'react';
import EditorialByline from '../ui/EditorialByline';

export default function SectionLayout({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <EditorialByline />
    </>
  );
}
