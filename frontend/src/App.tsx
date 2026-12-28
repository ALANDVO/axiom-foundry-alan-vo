import { useState } from "react";
import { useKeycloakAuth } from "./keycloak/useKeycloakAuth";
import { SkillList } from "./components/SkillList";
import { Skill } from "./api/client";
import "./App.css";

function App() {
  const { isAuthenticated, username, login, logout } = useKeycloakAuth();
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null);

  const authButtons = isAuthenticated ? (
    <div className="auth-actions">
      <span className="auth-welcome">Welcome, {username}</span>
      <button onClick={logout} className="btn-logout">
        Logout
      </button>
    </div>
  ) : (
    <div className="auth-actions">
      <button onClick={login} className="btn-login">
        Login
      </button>
    </div>
  );

  return (
    <div className="app">
      <header className="app-header">
        <h1>Axiom Foundry</h1>
        <p className="subtitle">Agent Harness Performance Optimization</p>
        {authButtons}
      </header>
      <main className="app-main">
        <section className="skill-registry">
          <h2>Skill Registry</h2>
          <SkillList onSelect={setSelectedSkill} />
        </section>
        {selectedSkill && (
          <aside className="skill-detail">
            <h3>{selectedSkill.name}</h3>
            <p>{selectedSkill.description}</p>
            <dl>
              <dt>Category</dt>
              <dd>{selectedSkill.category}</dd>
              <dt>Platform</dt>
              <dd>{selectedSkill.platform}</dd>
              {selectedSkill.capability && (
                <>
                  <dt>Capability</dt>
                  <dd>{selectedSkill.capability}</dd>
                </>
              )}
              <dt>Version</dt>
              <dd>{selectedSkill.version}</dd>
              {selectedSkill.author && (
                <>
                  <dt>Author</dt>
                  <dd>{selectedSkill.author}</dd>
                </>
              )}
              <dt>Tags</dt>
              <dd>{selectedSkill.tags.join(", ") || "—"}</dd>
            </dl>
            <button onClick={() => setSelectedSkill(null)}>Close</button>
          </aside>
        )}
      </main>
    </div>
  );
}

export default App;
