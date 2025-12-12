
import { spawn } from 'child_process'
import { v4 as uuidv4 } from 'uuid'
import fs from 'fs'
import path from 'path'

export default function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' })
  }

  const { code } = req.body

  if (!code) {
    return res.status(400).json({ error: 'Code is required' })
  }

  const tempFilePath = path.join('/tmp', `${uuidv4()}.py`)

  fs.writeFile(tempFilePath, code, (err) => {
    if (err) {
      console.error('Error writing temp file:', err)
      return res.status(500).json({ error: 'Error writing temporary file.' })
    }

    const python = spawn('python', ['-m', 'trace', '--trace', tempFilePath])

    let output = ''
    python.stdout.on('data', (data) => {
      output += data.toString()
    })

    let error = ''
    python.stderr.on('data', (data) => {
      error += data.toString()
    })

    python.on('close', (code) => {
      fs.unlink(tempFilePath, (unlinkErr) => {
        if (unlinkErr) {
          console.error('Error deleting temp file:', unlinkErr)
        }
      })

      if (code === 0) {
        res.status(200).json({ output })
      } else {
        res.status(200).json({ output: error })
      }
    })
  })
}
