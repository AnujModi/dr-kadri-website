import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import Enter from './Enter';
import { sectionPath } from '../data/sections';

export interface NavItem { id: string; title: string; parent?: string; isParent?: boolean }

interface Props {
  heading: string;
  subheading?: string;
  base: string;
  items: readonly NavItem[];
  active: NavItem;
  children: ReactNode;
}

/** Sidebar and content column shared by the treatment and patient pages. */
export default function SectionLayout({ heading, subheading, base, items, active, children }: Props) {
  const openParent = active.parent ?? active.id;
  const link = (item: NavItem, child = false) => {
    const current = item.id === active.id;
    return (
      <Link
        to={sectionPath(base, items, item.id)}
        aria-current={current ? 'page' : undefined}
        className={`flex items-center justify-between w-full text-left ${child ? 'py-2' : 'py-3'} text-sm transition-colors border-l-2 pl-4 ${
          current
            ? `${child ? 'border-amber-700' : 'border-gray-800'} text-gray-800 font-medium`
            : 'border-gray-200 text-gray-600 hover:border-gray-400 hover:text-gray-800'
        }`}
      >
        <span>{item.title}</span>
        {item.isParent && (
          <svg aria-hidden="true" className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={openParent === item.id ? 'M19 9l-7 7-7-7' : 'M9 5l7 7-7 7'} />
          </svg>
        )}
      </Link>
    );
  };

  return (
    <section className="py-12 md:py-24 px-6 sm:px-12 max-w-7xl mx-auto min-h-screen overflow-x-clip">
      <div className="flex flex-col md:flex-row gap-12 md:gap-20">
        <aside className="order-last md:order-first md:w-64 shrink-0">
          <nav aria-label={subheading ? `${heading} ${subheading}` : heading} className="md:sticky md:top-32 md:max-h-[calc(100vh-9rem)] md:overflow-y-auto">
            <p className={`text-[11px] uppercase tracking-[0.3em] text-gray-600 ${subheading ? 'mb-1' : 'mb-8'}`}>{heading}</p>
            {subheading && <p className="text-[11px] uppercase tracking-[0.2em] text-gray-600 mb-8">{subheading}</p>}
            <ul className="space-y-1">
              {items.filter(item => !item.parent).map(item => (
                <li key={item.id}>
                  {link(item)}
                  {item.isParent && openParent === item.id && (
                    <ul className="ml-4">
                      {items.filter(child => child.parent === item.id).map(child => <li key={child.id}>{link(child, true)}</li>)}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </aside>
        <Enter key={active.id} animation="section-slide" className="section-content flex-1 max-w-2xl min-w-0 space-y-8">{children}</Enter>
      </div>
    </section>
  );
}
