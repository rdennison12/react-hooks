
import { useState } from "react";
import Projects from "./Projects";
import SocialProfiles from "./SocialProfiles";

function App() {
    const [showMore, setShowMore] = useState(false);

    return (
        <main className="App">
            <header className="App-header">
                <h1>Hello!</h1>
                <p>My name is Rick. I'm learning to create React applications.</p>
                <p>I'm currently learning React and building a portfolio website.</p>
                <p>We'll be creating the following apps:</p>
                <ul>
                    <li>Project 1: Music Master</li>
                    <li>Project 2: Evens or Odds</li>
                </ul>
            </header>
            <section className="App-intro" aria-labelledby="intro-heading">
                <h3 id="intro-heading">My Biography</h3>
                <p>I live in New Jersey, and try to code every day.</p>
                {showMore && (
                    <>
                        <p>I like programming in Python, PHP, and JavaScript.</p>
                        <p>Besides coding, I enjoy fishing and camping.</p>
                    </>
                )}
                <button
                    type="button"
                    aria-expanded={showMore}
                    onClick={() => setShowMore((previousShowMore) => !previousShowMore)}
                >
                    {showMore ? "Show less" : "Show more"}
                </button>
            </section>
            <hr/>
            <Projects />
            <hr/>
            <SocialProfiles />
        </main>
    );
}

export default App;