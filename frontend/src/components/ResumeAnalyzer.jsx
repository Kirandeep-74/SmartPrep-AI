
import { useState } from 'react'
import { Upload, FileText, CheckCircle, AlertCircle, Sparkles } from 'lucide-react'
import * as pdfjsLib from 'pdfjs-dist'

pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url
).toString()

function ResumeAnalyzer() {
  const [file, setFile] = useState(null)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  const requiredSkills = [
    'Python', 'Java', 'JavaScript', 'React',
    'HTML', 'CSS', 'SQL', 'MySQL',
    'Machine Learning', 'Data Analysis',
    'Flask', 'Django', 'Git', 'Problem Solving',
    'Communication'
  ]

  const handleFile = (e) => {
    const selectedFile = e.target.files[0]

    if (!selectedFile) return

    if (selectedFile.type !== 'application/pdf') {
      setError('Please upload a PDF file only.')
      setFile(null)
      return
    }

    setFile(selectedFile)
    setResult(null)
    setError('')
  }

  const analyzeResume = async () => {
    if (!file) {
      setError('Please upload your resume first.')
      return
    }

    setLoading(true)
    setError('')
    setResult(null)

    try {
      const buffer = await file.arrayBuffer()
      const pdf = await pdfjsLib.getDocument({
        data: new Uint8Array(buffer)
      }).promise

      let resumeText = ''

      for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
        const page = await pdf.getPage(pageNum)
        const content = await page.getTextContent()

        resumeText += content.items
          .map(item => item.str)
          .join(' ') + ' '
      }

      if (!resumeText.trim()) {
        throw new Error('No readable text found. Please upload a text-based PDF.')
      }

      const foundSkills = requiredSkills.filter(skill =>
        resumeText.toLowerCase().includes(skill.toLowerCase())
      )

      const missingSkills = requiredSkills.filter(skill =>
        !foundSkills.includes(skill)
      )

      const score = Math.round(
        (foundSkills.length / requiredSkills.length) * 100
      )

      setResult({
        totalPages: pdf.numPages,
        foundSkills,
        missingSkills,
        score,
        wordCount: resumeText.trim().split(/\s+/).length
      })

    } catch (err) {
      setError(err.message || 'Unable to analyze resume.')
    }

    setLoading(false)
  }

  return (
    <div className="resume-page">

      <div className="resume-heading">
        <h1>Resume Analyzer</h1>
        <p>Upload your resume and discover your skills and improvement areas.</p>
      </div>

      <div className="resume-upload-card">

        <div className="resume-upload-icon">
          <Upload size={32} />
        </div>

        <h2>Upload Your Resume</h2>
        <p>Choose your resume in PDF format</p>

        <label className="resume-upload-btn">
          <Upload size={18} />
          Choose PDF File
          <input
            type="file"
            accept=".pdf,application/pdf"
            onChange={handleFile}
            hidden
          />
        </label>

        {file && (
          <div className="resume-file">
            <FileText size={20} />
            <span>{file.name}</span>
            <CheckCircle size={18} />
          </div>
        )}

        {error && (
          <p className="resume-error">
            <AlertCircle size={18} /> {error}
          </p>
        )}

        <button
          className="analyze-resume-btn"
          onClick={analyzeResume}
          disabled={!file || loading}
        >
          {loading ? 'Analyzing...' : 'Analyze My Resume'}
          {!loading && <Sparkles size={18} />}
        </button>

      </div>

      {result && (
        <div className="resume-results">

          <h2>Analysis Results</h2>

          <div className="resume-score-card">
            <span>Resume Skill Match Score</span>
            <h1>{result.score}%</h1>
            <p>Based on {requiredSkills.length} predefined skills</p>
          </div>

          <div className="resume-stats">
            <div>
              <h2>{result.foundSkills.length}</h2>
              <p>Skills Found</p>
            </div>

            <div>
              <h2>{result.missingSkills.length}</h2>
              <p>Skills to Explore</p>
            </div>

            <div>
              <h2>{result.totalPages}</h2>
              <p>PDF Pages</p>
            </div>

            <div>
              <h2>{result.wordCount}</h2>
              <p>Words Extracted</p>
            </div>
          </div>

          <div className="resume-skills-card">
            <h3><CheckCircle size={20} /> Skills Found</h3>

            <div className="skill-tags">
              {result.foundSkills.length > 0
                ? result.foundSkills.map(skill => (
                    <span key={skill}>{skill}</span>
                  ))
                : <p>No matching skills found.</p>
              }
            </div>
          </div>

          <div className="resume-skills-card">
            <h3><AlertCircle size={20} /> Skills to Explore</h3>

            <div className="skill-tags missing-tags">
              {result.missingSkills.map(skill => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </div>

          <p className="resume-disclaimer">
            Note: This is a basic rule-based analysis. Missing skills are
            suggestions, not proof that your resume is weak. Review the
            results and add only skills you genuinely know.
          </p>

        </div>
      )}

    </div>
  )
}

export default ResumeAnalyzer
