import { useState } from 'react'
import { Camera, Download, Upload, Play } from 'lucide-react'
import "./App.css"

function App() {
  const [inputMethod, setInputMethod] = useState('camera')
  const [outputLanguage, setOutputLanguage] = useState('kannada')
  const [isProcessing, setIsProcessing] = useState(false)
  const [translatedText, setTranslatedText] = useState('')

  const handleTranslate = () => {
    setIsProcessing(true)
    setTimeout(() => {
      setIsProcessing(false)
      const translations = {
        kannada: 'ನಮಸ್ಕಾರ (Hello)',
        hindi: 'नमस्ते (Hello)',
        tamil: 'வணக்கம் (Hello)',
        telugu: 'నమస్కారం (Hello)'
      }
      setTranslatedText(translations[outputLanguage])
    }, 2000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-blue-50 to-purple-100 p-6">
      {/* Header */}
      <header className="bg-white shadow-md mb-8">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-600 font-fancy">
            Sign Language Translator
          </h1>
          <button className="md:hidden p-2 text-purple-700 hover:text-pink-500 focus:outline-none">
            ☰
          </button>
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#input" className="relative text-purple-700 font-medium hover:text-pink-500 transition group">
              Input
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-gradient-to-r from-pink-500 to-purple-500 transition-all group-hover:w-full"></span>
            </a>
            <a href="#output" className="relative text-purple-700 font-medium hover:text-pink-500 transition group">
              Output
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-gradient-to-r from-pink-500 to-purple-500 transition-all group-hover:w-full"></span>
            </a>
            <a href="#about" className="relative text-purple-700 font-medium hover:text-pink-500 transition group">
              About
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-gradient-to-r from-pink-500 to-purple-500 transition-all group-hover:w-full"></span>
            </a>
          </nav>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-3xl mx-auto bg-gradient-to-br from-white via-indigo-50 to-purple-50 border border-indigo-100 rounded-2xl shadow-xl p-8 space-y-10 transition-transform hover:scale-[1.01]">
        
        {/* Input Section */}
        <section id="input" className="space-y-5">
          <div className="flex gap-4">
            <button 
              className={`flex-1 flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold transition ${
                inputMethod === 'camera' 
                  ? 'bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-600 text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200 font-semibold'
              }`}
              onClick={() => setInputMethod('camera')}
            >
              <Camera className="w-5 h-5" />
              Camera
            </button>
            <button 
              className={`flex-1 flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold transition ${
                inputMethod === 'upload' 
                  ? 'bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-600 text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200 font-semibold'
              }`}
              onClick={() => setInputMethod('upload')}
            >
              <Upload className="w-5 h-5" />
              Upload Video
            </button>
          </div>

          {inputMethod === 'camera' ? (
            <div className="aspect-video bg-gradient-to-tr from-gray-100 to-gray-200 rounded-xl flex items-center justify-center border-2 border-dashed border-gray-300 hover:border-pink-400 transition">
              <Camera className="w-12 h-12 text-gray-400" />
            </div>
          ) : (
            <div className="aspect-video bg-gradient-to-tr from-gray-100 to-gray-200 rounded-xl flex items-center justify-center border-2 border-dashed border-gray-300 hover:border-pink-400 transition">
              <Upload className="w-12 h-12 text-gray-400" />
            </div>
          )}
        </section>

        {/* Output Section */}
        <section id="output" className="space-y-5">
          <select 
            value={outputLanguage}
            onChange={(e) => setOutputLanguage(e.target.value)}
            className="w-full p-3 border border-purple-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-purple-700 font-medium"
          >
            <option value="kannada">Kannada</option>
            <option value="hindi">Hindi</option>
            <option value="tamil">Tamil</option>
            <option value="telugu">Telugu</option>
            <option value="marathi">Marathi</option>
            <option value="bengali">Bengali</option>
          </select>

          <div className="bg-gradient-to-tr from-indigo-50 to-purple-50 rounded-xl p-6 min-h-[150px] flex items-center justify-center border border-purple-200">
            {isProcessing ? (
              <div className="text-center space-y-2">
                <div className="animate-pulse text-gray-500 text-sm">Processing translation...</div>
                <div className="inline-block animate-spin rounded-full h-7 w-7 border-b-2 border-indigo-600"></div>
              </div>
            ) : (
              <div className="text-center w-full text-gray-700">
                {translatedText ? (
                  <p className="text-2xl font-bold text-purple-700">{translatedText}</p>
                ) : (
                  <p className="text-gray-400">Translation will appear here</p>
                )}
              </div>
            )}
          </div>

          {/* Buttons */}
          <div className="space-y-4">
            <button 
              onClick={handleTranslate}
              disabled={isProcessing}
              className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-medium text-white bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-600 hover:opacity-90 shadow-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Play className="w-5 h-5" />
              {isProcessing ? 'Processing...' : 'Translate'}
            </button>
            
            <button 
              disabled={!translatedText}
              className="w-full flex items-center justify-center gap-2 px-6 py-3 border border-purple-300 text-gray-700 rounded-xl hover:bg-purple-50 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Download className="w-5 h-5" />
              Download
            </button>
          </div>
        </section>
      </main>

      {/* About Section */}
      <section id="about" className="max-w-3xl mx-auto mt-12 bg-white rounded-2xl shadow-md p-6 text-center space-y-3">
        <h2 className="text-2xl font-bold text-purple-700">About This Project</h2>
        <p className="text-gray-600">This project translates Indian/American Sign Language into multiple regional languages using AI-powered translation.</p>
      </section>

      {/* Footer */}
      <footer className="max-w-3xl mx-auto mt-8 text-center text-gray-500 text-sm">
        <p className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-600 font-semibold">✨Magic ✨</p>
      </footer>
    </div>
  )
}

export default App