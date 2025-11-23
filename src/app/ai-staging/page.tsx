'use client';

import { useState } from 'react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

const stylePresets = [
  { id: 'modern', name: 'Moderne', icon: '🏢' },
  { id: 'scandinavian', name: 'Scandinave', icon: '🌲' },
  { id: 'industrial', name: 'Industriel', icon: '⚙️' },
  { id: 'classic', name: 'Classique', icon: '🏛️' },
  { id: 'minimalist', name: 'Minimaliste', icon: '◻️' },
  { id: 'bohemian', name: 'Bohème', icon: '🌸' },
];

const roomTypes = [
  { id: 'living', name: 'Salon' },
  { id: 'bedroom', name: 'Chambre' },
  { id: 'kitchen', name: 'Cuisine' },
  { id: 'bathroom', name: 'Salle de bain' },
  { id: 'office', name: 'Bureau' },
  { id: 'dining', name: 'Salle à manger' },
];

export default function AIStagingPage() {
  const [step, setStep] = useState<'upload' | 'configure' | 'result'>('upload');
  const [selectedStyle, setSelectedStyle] = useState('modern');
  const [selectedRoom, setSelectedRoom] = useState('living');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = () => {
    setIsGenerating(true);
    // Simulation de génération IA
    setTimeout(() => {
      setIsGenerating(false);
      setStep('result');
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Aménagement Virtuel IA</h1>
          <p className="text-xl text-gray-600">
            Visualisez le potentiel de votre bien avec notre intelligence artificielle
          </p>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center justify-center mb-12">
          {['Upload', 'Configuration', 'Résultat'].map((label, index) => (
            <div key={label} className="flex items-center">
              <div className={`flex items-center justify-center w-10 h-10 rounded-full font-semibold ${
                (step === 'upload' && index === 0) ||
                (step === 'configure' && index <= 1) ||
                (step === 'result' && index <= 2)
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-500'
              }`}>
                {index + 1}
              </div>
              <span className="ml-2 text-sm font-medium text-gray-600">{label}</span>
              {index < 2 && <div className="w-16 h-0.5 mx-4 bg-gray-200" />}
            </div>
          ))}
        </div>

        {step === 'upload' && (
          <Card className="p-8">
            <h2 className="text-2xl font-semibold mb-6 text-center">
              Uploadez une photo de votre pièce vide
            </h2>
            <div className="border-2 border-dashed border-gray-300 rounded-xl p-16 hover:border-blue-500 transition cursor-pointer text-center">
              <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <p className="text-gray-600 mb-2">
                Glissez votre image ici ou <span className="text-blue-600 font-medium">parcourez</span>
              </p>
              <p className="text-sm text-gray-500">
                Formats: JPG, PNG | Taille max: 10MB
              </p>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-4">
              {[
                'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=200',
                'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=200',
                'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=200',
              ].map((img, i) => (
                <div
                  key={i}
                  className="aspect-video bg-cover bg-center rounded-lg cursor-pointer hover:ring-2 hover:ring-blue-500 transition"
                  style={{ backgroundImage: `url(${img})` }}
                  onClick={() => setStep('configure')}
                />
              ))}
            </div>
            <p className="text-center text-sm text-gray-500 mt-2">
              Ou sélectionnez une image exemple
            </p>
          </Card>
        )}

        {step === 'configure' && (
          <Card className="p-8">
            <h2 className="text-2xl font-semibold mb-6">Configurez votre aménagement</h2>

            <div className="mb-8">
              <h3 className="font-medium text-gray-900 mb-4">Type de pièce</h3>
              <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
                {roomTypes.map((room) => (
                  <button
                    key={room.id}
                    onClick={() => setSelectedRoom(room.id)}
                    className={`p-3 rounded-lg border-2 text-sm font-medium transition ${
                      selectedRoom === room.id
                        ? 'border-blue-600 bg-blue-50 text-blue-600'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    {room.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-8">
              <h3 className="font-medium text-gray-900 mb-4">Style d&apos;aménagement</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {stylePresets.map((style) => (
                  <button
                    key={style.id}
                    onClick={() => setSelectedStyle(style.id)}
                    className={`p-4 rounded-xl border-2 text-left transition ${
                      selectedStyle === style.id
                        ? 'border-blue-600 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <span className="text-2xl mb-2 block">{style.icon}</span>
                    <span className="font-medium">{style.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-8">
              <h3 className="font-medium text-gray-900 mb-4">Options avancées</h3>
              <div className="space-y-3">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" className="w-4 h-4 text-blue-600 rounded" defaultChecked />
                  <span className="text-gray-700">Conserver les éléments architecturaux</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" className="w-4 h-4 text-blue-600 rounded" />
                  <span className="text-gray-700">Ajouter des plantes</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" className="w-4 h-4 text-blue-600 rounded" defaultChecked />
                  <span className="text-gray-700">Optimiser l&apos;éclairage</span>
                </label>
              </div>
            </div>

            <div className="flex gap-4">
              <Button variant="outline" onClick={() => setStep('upload')}>
                Retour
              </Button>
              <Button onClick={handleGenerate} className="flex-1">
                {isGenerating ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Génération en cours...
                  </span>
                ) : (
                  'Générer l\'aménagement'
                )}
              </Button>
            </div>
          </Card>
        )}

        {step === 'result' && (
          <div>
            <Card className="p-8 mb-8">
              <h2 className="text-2xl font-semibold mb-6">Votre aménagement virtuel</h2>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <p className="text-sm font-medium text-gray-500 mb-2">Avant</p>
                  <div
                    className="aspect-video bg-cover bg-center rounded-lg"
                    style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600)' }}
                  />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500 mb-2">Après - Style {stylePresets.find(s => s.id === selectedStyle)?.name}</p>
                  <div
                    className="aspect-video bg-cover bg-center rounded-lg relative"
                    style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600)' }}
                  >
                    <div className="absolute top-2 right-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full">
                      IA Généré
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-4 mb-6">
                <h3 className="font-medium mb-2">Éléments ajoutés</h3>
                <div className="flex flex-wrap gap-2">
                  {['Canapé 3 places', 'Table basse', 'Tapis', 'Luminaire', 'Plantes', 'Coussins'].map((item) => (
                    <span key={item} className="bg-white px-3 py-1 rounded-full text-sm border">
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex gap-4">
                <Button variant="outline" onClick={() => setStep('configure')}>
                  Modifier le style
                </Button>
                <Button>
                  Télécharger l&apos;image
                </Button>
                <Button variant="secondary">
                  Partager
                </Button>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="font-semibold mb-4">Intéressé par ce style ?</h3>
              <p className="text-gray-600 mb-4">
                Nos experts peuvent vous accompagner dans la réalisation de cet aménagement.
                Obtenez une liste de produits et un devis personnalisé.
              </p>
              <Button>Demander un devis</Button>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
