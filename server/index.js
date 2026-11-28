
require('dotenv').config()

const express = require('express')
const multer = require('multer')
const cors = require('cors')

const app = express()
const upload = multer({ storage: multer.memoryStorage() })
const requireSarvamKey = (req, res, next) => {
  if (!process.env.SARVAM_API_KEY) {
    return res.status(503).json({
      error: 'Sarvam API key not set. Voice service is unavailable in demo mode.',
    })
  }

  next()
}

app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:3000'],
}))

app.post('/api/transcribe', requireSarvamKey, upload.single('audio'), async (req, res) => {
  console.log('Audio upload request received')
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'Audio file missing.' })
    }

    const formData = new FormData()

    formData.append(
      'file',
      new Blob([req.file.buffer], {
        type: req.file.mimetype || 'audio/webm',
      }),
      req.file.originalname || 'recording.webm'
    )

    formData.append('model', 'saaras:v4')
    formData.append('mode', 'codemix')

    const response = await fetch(
      'https://api.sarvam.ai/speech-to-text',
      {
        method: 'POST',
        headers: {
          'api-subscription-key': process.env.SARVAM_API_KEY,
        },
        body: formData,
      }
    )

    const responseText = await response.text()

    console.log('Sarvam API Status:', response.status)
    console.log('Sarvam API Response:', responseText)

    const data = JSON.parse(responseText)

    if (!response.ok) {
      return res.status(response.status).json(data)
    }

    res.json({
      transcript: data.transcript,
      language_code: data.language_code,
    })
  } catch (error) {
    console.error('Transcription error:', error.message)
    res.status(500).json({ error: 'Audio transcription failed.' })
  }
})

app.use(express.json())

app.post('/api/translate', requireSarvamKey, async (req, res) => {
  try {
    const { text, targetLanguage } = req.body || {}

    const supportedLanguages = [
      'hi-IN', 'en-IN', 'bn-IN', 'ta-IN', 'te-IN',
      'mr-IN', 'gu-IN', 'kn-IN', 'ml-IN', 'pa-IN', 'ur-IN',
    ]

    if (
      !text ||
      typeof text !== 'string' ||
      !supportedLanguages.includes(targetLanguage)
    ) {
      return res.status(400).json({
        error: 'Invalid translation request.',
      })
    }

    const isUrdu = targetLanguage === 'ur-IN'

    if (text.length > (isUrdu ? 2000 : 1000)) {
      return res.status(400).json({
        error: 'Text is too long to translate.',
      })
    }

    const payload = isUrdu
      ? {
        input: text,
        source_language_code: 'hi-IN',
        target_language_code: targetLanguage,
        model: 'sarvam-translate:v1',
        numerals_format: 'international',
      }
      : {
        input: text,
        source_language_code: 'auto',
        target_language_code: targetLanguage,
        model: 'mayura:v1',
        mode: 'modern-colloquial',
        ...(targetLanguage === 'en-IN'
          ? {}
          : { output_script: 'spoken-form-in-native' }),
        numerals_format: 'international',
      }

    const response = await fetch(
      'https://api.sarvam.ai/translate',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'api-subscription-key': process.env.SARVAM_API_KEY,
        },
        body: JSON.stringify(payload),
      }
    )

    const data = await response.json()

    if (!response.ok) {
      console.error('Sarvam translation error:', data)
      return res.status(response.status).json({
        error: 'Translation service failed.',
      })
    }

    return res.json({
      translatedText: data.translated_text,
    })
  } catch (error) {
    console.error('Translation error:', error.message)
    return res.status(500).json({
      error: 'Translation failed.',
    })
  }
})

app.post('/api/transliterate', requireSarvamKey, async (req, res) => {
  try {
    const { text, targetLanguage } = req.body || {}

    const supportedLanguages = [
      'hi-IN', 'bn-IN', 'ta-IN', 'te-IN',
      'mr-IN', 'gu-IN', 'kn-IN', 'ml-IN', 'pa-IN',
    ]

    if (
      !text ||
      typeof text !== 'string' ||
      !supportedLanguages.includes(targetLanguage)
    ) {
      return res.status(400).json({
        error: 'Invalid transliteration request.',
      })
    }

    if (text.length > 1000) {
      return res.status(400).json({
        error: 'Text is too long.',
      })
    }

    const response = await fetch(
      'https://api.sarvam.ai/transliterate',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'api-subscription-key': process.env.SARVAM_API_KEY,
        },
        body: JSON.stringify({
          input: text,
          source_language_code: 'en-IN',
          target_language_code: targetLanguage,
          numerals_format: 'international',
        }),
      }
    )

    const data = await response.json()

    if (!response.ok) {
      console.error('Sarvam transliteration error:', data)
      return res.status(response.status).json({
        error: 'Transliteration service failed.',
      })
    }

    return res.json({
      transliteratedText: data.transliterated_text,
    })
  } catch (error) {
    console.error('Transliteration error:', error.message)
    return res.status(500).json({
      error: 'Transliteration failed.',
    })
  }
})

app.post('/api/tts', requireSarvamKey, async (req, res) => {
  try {
    const { text, languageCode } = req.body || {}

    const supportedLanguages = [
      'hi-IN', 'en-IN', 'bn-IN', 'ta-IN', 'te-IN',
      'mr-IN', 'gu-IN', 'kn-IN', 'ml-IN', 'pa-IN',
    ]

    if (
      !text ||
      typeof text !== 'string' ||
      text.length > 2500 ||
      !supportedLanguages.includes(languageCode)
    ) {
      return res.status(400).json({
        error: 'Invalid speech request.',
      })
    }

    const response = await fetch(
      'https://api.sarvam.ai/text-to-speech',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'api-subscription-key': process.env.SARVAM_API_KEY,
        },
        body: JSON.stringify({
          text,
          language_code: languageCode,
          model: 'bulbul:v3',
          speaker: 'priya',
          output_audio_codec: 'mp3',
        }),
      }
    )

    const data = await response.json()

    if (!response.ok) {
      console.error('Sarvam TTS error:', data)
      return res.status(response.status).json({
        error: 'Speech generation failed.',
      })
    }

    return res.json({
      audio: data.audios?.[0],
    })
  } catch (error) {
    console.error('TTS error:', error.message)
    return res.status(500).json({
      error: 'Speech generation failed.',
    })
  }
})

app.listen(5000, '0.0.0.0', () => {
  console.log('Dukaan Voice server running on port 5000')
})
