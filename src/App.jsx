import Header from './components/Header.jsx'
import './App.css'

function App() {
  return (
    <>
      <Header />

      <main className="app-layout">
        {/* Feature 2 puts the add-task form here */}
        <section className="panel form-panel" aria-labelledby="form-heading">
          <h2 id="form-heading">Add a task</h2>
          <p className="placeholder-text">The add-task form will go here.</p>
        </section>

        {/* Feature 3 puts the task cards here */}
        <section className="panel list-panel" aria-labelledby="list-heading">
          <h2 id="list-heading">Your tasks</h2>
          <p className="placeholder-text">Your tasks will appear here.</p>
        </section>
      </main>
    </>
  )
}

export default App
