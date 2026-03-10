import { Component, signal } from '@angular/core';

interface PageItem {
  tag: string;
  text?: string;
  delay: number;
}

interface PageData {
  left: PageItem[];
  right: PageItem[];
}

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  currentPageIndex = signal(0);
  animationKey = signal(Date.now()); // Used to force re-rendering of typewriter animations

  pages: PageData[] = [
    { // Page 0: Home page
      left: [
        { tag: 'h1', text: 'Hello!', delay: 0 },
        { tag: 'p', text: 'I am Shravani.', delay: 1 },
        { tag: 'br', delay: 2 },
        { tag: 'p', text: 'Welcome to my Portfolio.', delay: 2 },
        { tag: 'p', text: 'I love building creative', delay: 3 },
        { tag: 'p', text: 'and interactive web apps.', delay: 4 }
      ],
      right: [
        { tag: 'h2', text: 'Overview', delay: 5 },
        { tag: 'br', delay: 6 },
        { tag: 'p', text: '> Software Developer', delay: 6 },
        { tag: 'p', text: '> Book Reader and ', delay: 7 },
        { tag: 'p', text: '> Vivid traveller', delay: 8 },
        { tag: 'br', delay: 9 },
        { tag: 'h2', text: 'Contact', delay: 9 },
        { tag: 'p-last', text: 'shravanigr20@gmail.com', delay: 10 }
      ]
    },
    { // Page 1: Experience page
      left: [
        { tag: 'h2', text: 'Experience', delay: 0 },
        { tag: 'br', delay: 1 },
        { tag: 'h3', text: 'Accenture Solutions', delay: 1 },
        { tag: 'p-small', text: 'SE Analyst (Nov 24 - Present)', delay: 2 },
        { tag: 'br', delay: 3 },
        { tag: 'bullet', text: 'Logistics Returns Tech project', delay: 3 },
        { tag: 'bullet', text: 'Enhanced UI features', delay: 4 },
        { tag: 'bullet', text: 'Integrated RESTful APIs', delay: 5 },
        { tag: 'bullet', text: '90% unit test coverage', delay: 6 },
        { tag: 'bullet', text: 'Mentored new team members', delay: 7 },
      ],
      right: [
        { tag: 'h3', text: 'Prodapt Solutions', delay: 8 },
        { tag: 'p-small', text: 'Assoc. SE (Aug 22 - Oct 24)', delay: 9 },
        { tag: 'br', delay: 10 },
        { tag: 'bullet', text: 'Mosaic One App (Micro-FE)', delay: 10 },
        { tag: 'bullet', text: 'Custom reusable components', delay: 11 },
        { tag: 'bullet', text: 'Cypress & Unit Tests', delay: 12 },
        { tag: 'br', delay: 13 },
        { tag: 'h3', text: 'Prodapt Intern', delay: 13 },
        { tag: 'p-last', text: 'Angular (Apr - Jul 22)', delay: 14 }
      ]
    }
  ];

  nextPage() {
    if (this.currentPageIndex() < this.pages.length - 1) {
      this.currentPageIndex.update(i => i + 1);
      this.animationKey.set(Date.now());
    }
  }

  prevPage() {
    if (this.currentPageIndex() > 0) {
      this.currentPageIndex.update(i => i - 1);
      this.animationKey.set(Date.now());
    }
  }
}
