
import Head from 'next/head'
import { useState } from 'react'

export default function Home() {
  const [code, setCode] = useState('print("Hello, world!")')
  const [output, setOutput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isDebugging, setIsDebugging] = useState(false)

  const handleRunCode = async () => {
    setIsLoading(true)
    setOutput('')
    try {
      const response = await fetch('/api/run-python', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ code }),
      })
      const data = await response.json()
      setOutput(data.output)
    } catch (error) {
      console.error("Error running code:", error)
      setOutput("An error occurred while running the code.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleDebugCode = async () => {
    setIsDebugging(true)
    setOutput('')
    try {
      const response = await fetch('/api/debug-python', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ code }),
      })
      const data = await response.json()
      setOutput(data.output)
    } catch (error) {
      console.error("Error debugging code:", error)
      setOutput("An error occurred while debugging the code.")
    } finally {
      setIsDebugging(false)
    }
  }

  return (
    <div style={styles.container}>
      <Head>
        <title>Python Code Runner</title>
        <meta name="description" content="Run Python code in your browser" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main style={styles.main}>
        <h1 style={styles.title}>Python Code Runner</h1>

        <div style={styles.editorContainer}>
          <textarea
            style={styles.textarea}
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Enter your Python code here"
          />
        </div>

        <div style={styles.buttonContainer}>
          <button style={styles.button} onClick={handleRunCode} disabled={isLoading || isDebugging}>
            {isLoading ? 'Running...' : 'Run Code'}
          </button>
          <button style={styles.debugButton} onClick={handleDebugCode} disabled={isLoading || isDebugging}>
            {isDebugging ? 'Debugging...' : 'Debug'}
          </button>
        </div>

        <div style={styles.outputContainer}>
          <h2 style={styles.outputTitle}>Output:</h2>
          <pre style={styles.output}>{output}</pre>
        </div>
      </main>
    </div>
  )
}

const styles = {
  container: {
    minHeight: '100vh',
    padding: '0 0.5rem',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
    color: '#fff',
  },
  main: {
    padding: '5rem 0',
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    margin: 0,
    lineHeight: 1.15,
    fontSize: '4rem',
    textAlign: 'center',
    marginBottom: '2rem',
  },
  editorContainer: {
    width: '100%',
    maxWidth: '800px',
    marginBottom: '1rem',
  },
  textarea: {
    width: '100%',
    height: '300px',
    fontFamily: 'monospace',
    fontSize: '1rem',
    backgroundColor: '#333',
    color: '#fff',
    border: '1px solid #555',
    borderRadius: '5px',
    padding: '1rem',
  },
  buttonContainer: {
    display: 'flex',
    gap: '1rem',
  },
  button: {
    padding: '0.75rem 1.5rem',
    fontSize: '1.2rem',
    backgroundColor: '#0070f3',
    color: '#fff',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    transition: 'background-color 0.2s ease',
  },
  debugButton: {
    padding: '0.75rem 1.5rem',
    fontSize: '1.2rem',
    backgroundColor: '#f3a007',
    color: '#fff',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    transition: 'background-color 0.2s ease',
  },
  outputContainer: {
    width: '100%',
    maxWidth: '800px',
    marginTop: '2rem',
  },
  outputTitle: {
    fontSize: '1.5rem',
    marginBottom: '0.5rem',
  },
  output: {
    backgroundColor: '#333',
    padding: '1rem',
    borderRadius: '5px',
    whiteSpace: 'pre-wrap',
    wordWrap: 'break-word',
  },
}
