'use client';

import { useEffect } from 'react';
import { HOME_MARKUP } from './homeMarkup';

export default function HomePageContent() {
  useEffect(() => {
    const page = document.querySelector('.home-page');
    if (!page) return undefined;

    const cleanups = [];
    const faqButtons = page.querySelectorAll('.faq-q');
    faqButtons.forEach((button) => {
      const handleClick = () => {
        const item = button.parentElement;
        const answer = item?.querySelector('.faq-a');
        if (!item || !answer) return;

        const isOpen = item.classList.toggle('open');
        answer.style.maxHeight = isOpen ? `${answer.scrollHeight}px` : '0';
        button.setAttribute('aria-expanded', String(isOpen));
      };
      button.setAttribute('aria-expanded', String(button.parentElement?.classList.contains('open')));
      button.addEventListener('click', handleClick);
      cleanups.push(() => button.removeEventListener('click', handleClick));
    });

    const contactForm = page.querySelector('.form');
    const handleFormSubmit = (event) => {
      event.preventDefault();
      window.alert('Prototype only — connect this UI to the existing production form handler.');
    };
    contactForm?.addEventListener('submit', handleFormSubmit);
    if (contactForm) cleanups.push(() => contactForm.removeEventListener('submit', handleFormSubmit));

    const revealItems = page.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('show');
            observer.unobserve(entry.target);
          });
        },
        { threshold: 0.06 },
      );
      revealItems.forEach((element) => observer.observe(element));
      cleanups.push(() => observer.disconnect());
    } else {
      revealItems.forEach((element) => element.classList.add('show'));
    }

    return () => cleanups.forEach((cleanup) => cleanup());
  }, []);

  return <div className="home-page" dangerouslySetInnerHTML={{ __html: HOME_MARKUP }} />;
}
