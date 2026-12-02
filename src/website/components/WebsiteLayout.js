import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import WebsiteHeader from './WebsiteHeader';
import WebsiteFooter from './WebsiteFooter';
import '../site.css';

/**
 * Shared layout shell for the public DexCentral website pages.
 * Handles document metadata, smooth hash scrolling, and reveal-on-scroll animations.
 */
export default function WebsiteLayout({
  title,
  description,
  lightHeader = false,
  children,
}) {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (title) {
      document.title = title;
    }
    if (description) {
      let meta = document.querySelector('meta[name="description"]');
      if (!meta) {
        meta = document.createElement('meta');
        meta.name = 'description';
        document.head.appendChild(meta);
      }
      meta.content = description;
    }
  }, [title, description]);

  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;
    const prevBehavior = html.style.scrollBehavior;
    const prevPadding = html.style.scrollPaddingTop;
    html.classList.add('dc-site-active');
    body.classList.add('dc-site-active');
    html.style.scrollBehavior = 'smooth';
    html.style.scrollPaddingTop = '80px';

    return () => {
      html.classList.remove('dc-site-active');
      body.classList.remove('dc-site-active');
      html.style.scrollBehavior = prevBehavior;
      html.style.scrollPaddingTop = prevPadding;
    };
  }, []);

  useEffect(() => {
    if (hash) {
      const id = hash.slice(1);
      const timer = setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 60);
      return () => clearTimeout(timer);
    }
    window.scrollTo(0, 0);
    return undefined;
  }, [pathname, hash]);

  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.dc-site .rise'));
    if (els.length === 0) return undefined;

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('in');
              io.unobserve(entry.target);
            }
          });
        },
        { rootMargin: '0px 0px -8% 0px' }
      );
      els.forEach((el) => io.observe(el));
      return () => io.disconnect();
    }

    els.forEach((el) => el.classList.add('in'));
    return undefined;
  }, [pathname]);

  return (
    <div className="dc-site">
      <a className="skip" href="#dc-main">
        Skip to content
      </a>
      <WebsiteHeader light={lightHeader} />
      <main id="dc-main">{children}</main>
      <WebsiteFooter />
    </div>
  );
}
