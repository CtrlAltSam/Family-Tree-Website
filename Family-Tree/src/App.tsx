import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

import type { Person } from './components/Person';
import { PersonCard } from './components/Person';

const samplePeople: Person[] = [
  // Grandparent generation
  { id: 1, name: 'Alice Johnson', dateOfBirth: new Date('1945-03-12'), spouseIds: [2], childIds: [3, 4] },
  { id: 2, name: 'Bob Johnson',   dateOfBirth: new Date('1943-07-04'), spouseIds: [1], childIds: [3, 4] },
  // Parent generation
  { id: 3, name: 'Carol Johnson', dateOfBirth: new Date('1970-11-22'), parentIds: [1, 2], spouseIds: [6], childIds: [7] },
  { id: 4, name: 'David Johnson', dateOfBirth: new Date('1968-05-30'), parentIds: [1, 2], spouseIds: [5], childIds: [8, 9] },
  { id: 5, name: 'Sarah Johnson', dateOfBirth: new Date('1972-08-14'), spouseIds: [4], childIds: [8, 9] },
  { id: 6, name: 'Mark Smith',    dateOfBirth: new Date('1969-02-27'), spouseIds: [3], childIds: [7] },
  // Child generation
  { id: 7, name: 'Emma Smith',    dateOfBirth: new Date('1995-01-15'), parentIds: [3, 6] },
  { id: 8, name: 'Liam Johnson',  dateOfBirth: new Date('1998-06-03'), parentIds: [4, 5] },
  { id: 9, name: 'Olivia Johnson',dateOfBirth: new Date('2001-09-19'), parentIds: [4, 5] },
];

function App() {
  const [count, setCount] = useState(0)

  const [people] = useState<Person[]>(samplePeople);

  return (
    <>
      <section id="center">
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'center' }}>
          {people.map((p) => (
            <PersonCard key={p.id} {...p} allPeople={people} />
          ))}
        </div>

        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>Get started</h1>
          <p>
            Edit <code>src/App.tsx</code> and save to test <code>HMR</code>
          </p>
        </div>
        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>Documentation</h2>
          <p>Your questions, answered</p>
          <ul>
            <li>
              <a href="https://vite.dev/" target="_blank">
                <img className="logo" src={viteLogo} alt="" />
                Explore Vite
              </a>
            </li>
            <li>
              <a href="https://react.dev/" target="_blank">
                <img className="button-icon" src={reactLogo} alt="" />
                Learn more
              </a>
            </li>
          </ul>
        </div>
        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Connect with us</h2>
          <p>Join the Vite community</p>
          <ul>
            <li>
              <a href="https://github.com/vitejs/vite" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                GitHub
              </a>
            </li>
            <li>
              <a href="https://chat.vite.dev/" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#discord-icon"></use>
                </svg>
                Discord
              </a>
            </li>
            <li>
              <a href="https://x.com/vite_js" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#x-icon"></use>
                </svg>
                X.com
              </a>
            </li>
            <li>
              <a href="https://bsky.app/profile/vite.dev" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#bluesky-icon"></use>
                </svg>
                Bluesky
              </a>
            </li>
          </ul>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App
