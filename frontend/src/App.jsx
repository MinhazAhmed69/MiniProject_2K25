import { useState } from 'react'
import { Camera, Languages, Download, Upload, Play } from 'lucide-react'

function App() {
  const [inputMethod, setInputMethod] = useState('camera')
  const [outputLanguage, setOutputLanguage] = useState('kannada')
  const [isProcessing, setIsProcessing] = useState(false)
  const [translatedText, setTranslatedText] = useState('')

  const handleTranslate = () => {
    setIsProcessing(true)
    
    // Simulate API call to your ML backend
    setTimeout(() => {
      setIsProcessing(false)
      // Sample translation - this would come from your backend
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
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 md:p-8">
      <header className="max-w-6xl mx-auto mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-center text-indigo-800">
          Sign Language Translator
        </h1>
        <p className="text-center text-indigo-600 mt-2">
          Translating Indian/American Sign Language to Regional Languages
        </p>
      </header>

      <main className="max-w-6xl mx-auto bg-white rounded-xl shadow-lg p-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
              <Upload className="w-5 h-5" />
              Input
            </h2>
            
            <div className="flex gap-4 mb-4">
              <button 
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                  inputMethod === 'camera' 
                    ? 'bg-indigo-600 text-white shadow-md' 
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
                onClick={() => setInputMethod('camera')}
              >
                <Camera className="w-4 h-4" />
                Camera
              </button>
              <button 
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                  inputMethod === 'upload' 
                    ? 'bg-indigo-600 text-white shadow-md' 
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
                onClick={() => setInputMethod('upload')}
              >
                <Upload className="w-4 h-4" />
                Upload Video
              </button>
            </div>

            {inputMethod === 'camera' ? (
              <div className="aspect-video bg-gray-200 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-300">
                <div className="text-center p-4">
                  <Camera className="w-12 h-12 mx-auto text-gray-400 mb-3" />
                  <p className="text-gray-500 mb-2">Camera feed will appear here</p>
                  <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm">
                    Start Camera
                  </button>
                </div>
              </div>
            ) : (
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center bg-gray-50">
                <Upload className="w-12 h-12 mx-auto text-gray-400 mb-3" />
                <p className="text-gray-500 mb-4">Drag & drop or click to upload sign language video</p>
                <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors">
                  Browse Files
                </button>
              </div>
            )}

            <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
              <h3 className="font-semibold text-blue-800 mb-2">Tips for best results:</h3>
              <ul className="text-blue-600 text-sm list-disc list-inside space-y-1">
                <li>Ensure good lighting on your hands</li>
                <li>Keep your hands visible and well-framed</li>
                <li>Sign clearly and at a moderate pace</li>
              </ul>
            </div>
          </div>

          {/* Output Section */}
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
              <Languages className="w-5 h-5" />
              Output
            </h2>
            
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Translate to:
              </label>
              <select 
                value={outputLanguage}
                onChange={(e) => setOutputLanguage(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              >
                <option value="kannada">Kannada</option>
                <option value="hindi">Hindi</option>
                <option value="tamil">Tamil</option>
                <option value="telugu">Telugu</option>
                <option value="marathi">Marathi</option>
                <option value="bengali">Bengali</option>
              </select>
            </div>

            <div className="bg-gray-100 rounded-lg p-4 min-h-[200px] flex flex-col">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Translation:
              </label>
              <div className="flex-1 bg-white rounded-lg border border-gray-300 p-4 flex items-center justify-center">
                {isProcessing ? (
                  <div className="text-center">
                    <div className="animate-pulse text-gray-500 mb-2">Processing translation...</div>
                    <div className="inline-block animate-spin rounded-full h-6 w-6 border-b-2 border-indigo-600"></div>
                  </div>
                ) : (
                  <div className="text-center w-full">
                    {translatedText ? (
                      <div>
                        <p className="text-2xl font-semibold text-gray-800 mb-2">{translatedText}</p>
                        <p className="text-sm text-gray-500">Translated to {outputLanguage}</p>
                      </div>
                    ) : (
                      <p className="text-gray-500">Translation will appear here</p>
                    )}
                  </div>
                )}
              </div>
            </div>

            <div className="flex gap-4">
              <button 
                onClick={handleTranslate}
                disabled={isProcessing}
                className="flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex-1 justify-center"
              >
                <Play className="w-4 h-4" />
                {isProcessing ? 'Processing...' : 'Translate'}
              </button>
              
              <button 
                disabled={!translatedText}
                className="flex items-center gap-2 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Download className="w-4 h-4" />
                Download
              </button>
            </div>

            {translatedText && (
              <div className="bg-green-50 p-3 rounded-lg border border-green-200">
                <p className="text-green-700 text-sm">✓ Translation successful! You can now download the result.</p>
              </div>
            )}
          </div>
        </div>
      </main>

      <footer className="max-w-6xl mx-auto mt-8 text-center text-gray-600">
        <p>Sign Language to Regional Language Translation Project • Built with React + Vite + Tailwind CSS</p>
      </footer>
    </div>
  )
}

export default App