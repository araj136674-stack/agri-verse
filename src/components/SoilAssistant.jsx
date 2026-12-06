import { useState, useRef } from 'react';
import { t } from '../i18n';
import { callGeminiVision, fileToBase64 } from '../utils/api';

const PROMPT = `Analyze this field/farm photo for agricultural insights. Provide:
1. Soil type estimation (visual cues: color, texture, moisture)
2. Soil health indicators visible (drainage, organic matter signs, erosion)
3. Current crop/vegetation visible
4. Suitable crops for CURRENT SEASON in India (considering month/region)
5. Basic recommendations: irrigation, fertilizer, soil amendments
6. Any visible issues (waterlogging, salinity, compaction)

Format clearly in Hindi AND English. Be practical for Indian farmers.`;

export default function SoilAssistant({ lang }) {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const fileInputRef = useRef(null);

  const handleImageSelect = (file) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError(t(lang, 'error') + ': Invalid file type');
      return;
    }
    setImage(file);
    setPreview(URL.createObjectURL(file));
    setResult('');
    setError('');
  };

  const handleFileChange = (e) => handleImageSelect(e.target.files[0]);

  const handleCameraCapture = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      const video = document.createElement('video');
      video.srcObject = stream;
      await video.play();

      const canvas = document.createElement('canvas');
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      canvas.getContext('2d').drawImage(video, 0, 0);
      stream.getTracks().forEach(t => t.stop());

      const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/jpeg', 0.8));
      handleImageSelect(new File([blob], 'field.jpg', { type: 'image/jpeg' }));
    } catch (err) {
      setError(t(lang, 'error') + ': Camera access denied');
    }
  };

  const analyze = async () => {
    if (!image) {
      setError(t(lang, 'selectImage'));
      return;
    }
    setLoading(true);
    setError('');
    try {
      const base64 = await fileToBase64(image);
      const text = await callGeminiVision(PROMPT, base64, image.type);
      setResult(text);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setImage(null);
    setPreview(null);
    setResult('');
    setError('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="space-y-4">
      <div className="p-5 rounded-xl" style={{ background: 'var(--color-paper)', border: '1px solid var(--color-rule)' }}>
        <h2 className="text-xl font-bold mb-2 flex items-center gap-2" style={{ fontFamily: 'var(--font-display)', color: 'var(--color-ink)' }}>
          <span className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold" style={{ background: 'var(--color-warning)', color: 'var(--color-ink)' }}>Fs</span>
          {t(lang, 'soilAssistant')}
        </h2>
        <p className="text-sm mb-4" style={{ color: 'var(--color-ink-2)' }}>{t(lang, 'soilDesc')}</p>

        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => fileInputRef.current?.click()}
              disabled={loading}
              className="px-4 py-3 rounded-lg font-medium flex items-center justify-center gap-2 transition-all duration-200 hover:scale-[1.02] disabled:opacity-50"
              style={{ 
                background: 'var(--color-paper-2)', 
                border: '1px solid var(--color-rule)',
                color: 'var(--color-ink)'
              }}
            >
              <span className="text-xs font-bold">UP</span> {t(lang, 'uploadPhoto')}
            </button>
            <button
              onClick={handleCameraCapture}
              disabled={loading}
              className="px-4 py-3 rounded-lg font-medium flex items-center justify-center gap-2 transition-all duration-200 hover:scale-[1.02] disabled:opacity-50"
              style={{ 
                background: 'var(--color-paper-2)', 
                border: '1px solid var(--color-rule)',
                color: 'var(--color-ink)'
              }}
            >
              <span className="text-xs font-bold">CAM</span> {t(lang, 'takePhoto')}
            </button>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />

          {preview && (
            <div className="relative">
              <img
                src={preview}
                alt="Field preview"
                className="w-full max-h-64 object-cover rounded-lg"
                style={{ border: '1px solid var(--color-rule)' }}
              />
              <button
                onClick={reset}
                className="absolute top-2 right-2 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-colors"
                style={{ background: 'var(--color-error)', color: 'var(--color-accent-ink)' }}
              >
                X
              </button>
            </div>
          )}

          <button
            onClick={analyze}
            disabled={loading || !image}
            className="w-full py-3 rounded-lg font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            style={{ 
              background: 'var(--color-warning)', 
              color: 'var(--color-ink)',
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
            }}
          >
            {loading ? (
              <>
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>
                {t(lang, 'analyzing')}
              </>
            ) : (
              <span>{t(lang, 'analyzing')}</span>
            )}
          </button>

          {error && (
            <div className="p-3 rounded-lg text-sm flex items-center justify-between" style={{ background: 'var(--color-error)', color: 'var(--color-accent-ink)' }}>
              <span>! {error}</span>
              <button onClick={reset} className="underline">{t(lang, 'tryAgain')}</button>
            </div>
          )}
        </div>
      </div>

      {result && (
        <div className="p-5 rounded-xl" style={{ background: 'var(--color-paper)', border: '1px solid var(--color-rule)' }}>
          <h3 className="text-lg font-bold mb-3 flex items-center gap-2" style={{ fontFamily: 'var(--font-display)', color: 'var(--color-ink)' }}>
            <span className="w-6 h-6 rounded flex items-center justify-center text-xs font-bold" style={{ background: 'var(--color-warning)', color: 'var(--color-ink)' }}>R</span>
            {t(lang, 'result')}
          </h3>
          <div className="prose-amber max-w-none text-sm whitespace-pre-wrap leading-relaxed" style={{ color: 'var(--color-ink)' }}>
            {result}
          </div>
        </div>
      )}
    </div>
  );
}