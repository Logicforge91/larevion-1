import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { getNavigationHref, headerMenuGroups, headerNavigationItems } from '../../config/navigation';
import BrandLogo from '../shared/BrandLogo';

export default function Header({ activeSection, scrolled, onOpenCommandPalette }) {
  const [open, setOpen] = useState(false);
  const [expandedGroup, setExpandedGroup] = useState(null);
  const menuRef = useRef(null);
  const navRef = useRef(null);
  const toggleRef = useRef(null);

  useLayoutEffect(() => {
    if (!open || !window.matchMedia?.('(max-width: 1099px)').matches) return undefined;

    navRef.current?.querySelector('#navLinks a, #navLinks button')?.focus({ preventScroll: true });
    return undefined;
  }, [open]);

  useEffect(() => {
    const mobileQuery = window.matchMedia?.('(max-width: 1099px)');
    if (!mobileQuery) return undefined;

    const syncScrollLock = () => {
      document.body.classList.toggle('nav-open', open && mobileQuery.matches);
    };
    syncScrollLock();
    mobileQuery.addEventListener?.('change', syncScrollLock);

    return () => {
      document.body.classList.remove('nav-open');
      mobileQuery.removeEventListener?.('change', syncScrollLock);
    };
  }, [open]);

  useEffect(() => {
    const closeOnOutsidePointer = (event) => {
      if (!menuRef.current?.contains(event.target)) {
        setOpen(false);
        setExpandedGroup(null);
      }
    };
    const closeOnEscape = (event) => {
      if (event.key !== 'Escape' || document.querySelector('dialog[open]')) return;
      if (expandedGroup) {
        setExpandedGroup(null);
        menuRef.current?.querySelector(`[aria-controls="${expandedGroup}-menu"]`)?.focus();
        return;
      }
      if (open) {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };

    document.addEventListener('pointerdown', closeOnOutsidePointer);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('pointerdown', closeOnOutsidePointer);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [expandedGroup, open]);

  const closeMenu = () => {
    setOpen(false);
    setExpandedGroup(null);
  };

  const toggleGroup = (groupId) => setExpandedGroup((current) => (current === groupId ? null : groupId));

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}${open ? ' is-nav-open' : ''}`}>
      <div className="site-container nav-shell">
        <a href="/" className="logo" aria-label="Go to home">
          <BrandLogo />
        </a>

        <div className="header-actions" ref={menuRef}>
          <button
            className="nav-command nav-command--mobile"
            type="button"
            aria-label="Open command palette"
            onClick={() => {
              closeMenu();
              onOpenCommandPalette();
            }}
          >
            <i className="bi bi-search" aria-hidden="true" />
            <span className="visually-hidden">Search</span>
          </button>
          <button
            ref={toggleRef}
            id="navToggle"
            type="button"
            aria-controls="navLinks"
            aria-expanded={open}
            aria-label={open ? 'Close navigation' : 'Open navigation'}
            onClick={() => {
              const nextOpen = !open;
              setOpen(nextOpen);
              if (nextOpen) {
                window.setTimeout(() => {
                  navRef.current?.querySelector('#navLinks a, #navLinks button')?.focus({ preventScroll: true });
                }, 80);
              }
            }}
          >
            <i className={`bi ${open ? 'bi-x-lg' : 'bi-list'}`} aria-hidden="true" />
            <span className="nav-toggle-label">Menu</span>
          </button>

          <nav ref={navRef} id="siteNav" aria-label="Main navigation">
            <ul id="navLinks" className={open ? 'show' : ''}>
              {headerNavigationItems.map((item) => {
                const { id, label } = item;
                const active = activeSection === id;
                return (
                  <li className="nav-section-link" key={id}>
                    <a
                      href={getNavigationHref(id)}
                      className={active ? 'active' : ''}
                      aria-current={active ? 'location' : undefined}
                      onClick={closeMenu}
                    >
                      {label}
                    </a>
                  </li>
                );
              })}
              {headerMenuGroups.map((group) => {
                const active = group.items.some((item) => item.id === activeSection);
                const expanded = expandedGroup === group.id;
                return (
                  <li className={`nav-menu-group${expanded ? ' is-open' : ''}`} key={group.id}>
                    <button
                      type="button"
                      className={`nav-menu-trigger${active ? ' active' : ''}`}
                      aria-controls={`${group.id}-menu`}
                      aria-expanded={expanded}
                      aria-haspopup="true"
                      onClick={() => toggleGroup(group.id)}
                    >
                      {group.label}
                      <i className={`bi ${expanded ? 'bi-chevron-up' : 'bi-chevron-down'}`} aria-hidden="true" />
                    </button>
                    {expanded && (
                      <div className="nav-menu-panel" id={`${group.id}-menu`} role="menu" aria-label={`${group.label} pages`}>
                        <span className="nav-menu-panel__heading">{group.label} / Explore</span>
                        <div className="nav-menu-panel__links">
                          {group.items.map((item) => {
                            const itemActive = activeSection === item.id;
                            return (
                              <a
                                href={getNavigationHref(item.id)}
                                className={itemActive ? 'active' : ''}
                                aria-current={itemActive ? 'location' : undefined}
                                key={item.id}
                                role="menuitem"
                                onClick={closeMenu}
                              >
                                <span>{item.label}</span>
                                <i className="bi bi-arrow-up-right" aria-hidden="true" />
                              </a>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </li>
                );
              })}
              <li className="nav-section-link nav-section-link--quote">
                <a
                  href={getNavigationHref('contact')}
                  className={`nav-cta nav-quote${activeSection === 'contact' ? ' active' : ''}`}
                  aria-current={activeSection === 'contact' ? 'location' : undefined}
                  onClick={closeMenu}
                >
                  Request a Quote <i className="bi bi-arrow-up-right" aria-hidden="true" />
                </a>
              </li>
              <li>
                <button
                  className="nav-command"
                  type="button"
                  aria-label="Open command palette"
                  onClick={() => {
                    closeMenu();
                    onOpenCommandPalette();
                  }}
                >
                  <i className="bi bi-search" aria-hidden="true" />
                  Search
                </button>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}
