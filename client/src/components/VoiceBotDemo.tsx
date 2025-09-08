
export default function VoiceBotDemo() {
  return (
    <section className="py-16 md:py-24 px-6 bg-gray-50">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-gray-800 mb-4">
            VoiceBot ausprobieren
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Testen Sie unseren VoiceBot direkt hier
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <div 
            id="voicebot-embed" 
            className="bg-white rounded-xl p-8 shadow-lg border border-gray-100 text-center min-h-[300px] flex items-center justify-center"
            aria-label="VoiceBot Demo"
          >
            <div className="text-gray-500">
              <div className="w-24 h-24 bg-gradient-to-r from-primary to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl">🎤</span>
              </div>
              <p className="mb-4">VoiceBot Demo wird geladen...</p>
              <p className="text-sm text-gray-400">
                {/* TODO: Provider-Snippet hier einfügen (z. B. VAPI/ElevenLabs/Tavus); Tastatursteuerung aktiv halten; Play/Stop mit klaren Buttons und ARIA-Labels */}
                Demo wird in Kürze verfügbar sein
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
