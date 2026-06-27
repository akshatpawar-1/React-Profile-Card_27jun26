import Header from "./Header";
import Skills from "./Skills";
import Contact from "./Contact";

function ProfileCard() {
    return (
        <div style={{ width: "100%", maxWidth: "860px", display: "flex", flexDirection: "column", alignItems: "center", gap: "20px" }}>
            <div className="profile-card">
                <Header
                    name="Akshat Pawar"
                    role="Aspiring Full Stack Developer"
                />
                <Skills />
                <Contact />
            </div>
            <div className="concepts">
                <div className="concept-card">
                    <h4>Components</h4>
                    <p>Reusable building blocks of UI.</p>
                </div>
                <div className="concept-card">
                    <h4>Props</h4>
                    <p>Pass data from parent to child.</p>
                </div>
                <div className="concept-card">
                    <h4>JSX &lt;&gt;...&lt;/&gt;</h4>
                    <p>Write HTML inside JavaScript.</p>
                </div>
                <div className="concept-card">
                    <h4>Separation of Concerns</h4>
                    <p>Each component has a single responsibility.</p>
                </div>
                <div className="concept-card">
                    <h4>Single Page Application</h4>
                    <p>Updates content without refreshing the whole page.</p>
                </div>
                <div className="concept-card">
                    <h4>import / export</h4>
                    <p>Used to share components between files.</p>
                </div>
                <div className="concept-card" style={{ gridColumn: "2 / 3" }}>
                    <h4>Component Hierarchy</h4>
                    <pre>{`App (Root Component)
└── ProfileCard (Parent Component)
    ├── Header (UI part)
    ├── Skills (UI part)
    └── Contact (UI part)`}</pre>
                </div>
            </div>
        </div>
    );
}

export default ProfileCard;