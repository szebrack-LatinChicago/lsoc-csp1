
import { spawn } from 'child_process'

export default function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' })
  }

  const { code } = req.body

  if (!code) {
    return res.status(400).json({ error: 'Code is required' })
  }

  const python = spawn('python', ['-c', code])

  let output = ''
  python.stdout.on('data', (data) => {
    output += data.toString()
  })

  let error = ''
  python.stderr.on('data', (data) => {
    error += data.toString()
  })

  python.on('close', (code) => {
    if (code === 0) {
      res.status(200).json({ output })
    } else {
      res.status(200).json({ output: error })
    }
  })
}
