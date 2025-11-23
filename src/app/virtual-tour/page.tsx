'use client';

import { useState } from 'react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

const mockTours = [
  {
    id: '1',
    title: 'Appartement Haussmannien - Paris 8ème',
    thumbnail: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400',
    rooms: 5,
    surface: 120,
    price: 890000,
  },
  {
    id: '2',
    title: 'Loft Moderne - Le Marais',
    thumbnail: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=400',
    rooms: 3,
    surface: 85,
    price: 650000,
  },
  {
    id: '3',
    title: 'Maison Contemporaine - Neuilly',
    thumbnail: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400',
    rooms: 7,
    surface: 200,
    price: 1850000,
  },
];

export default function VirtualTourPage() {
  const [selectedTour, setSelectedTour] = useState<string | null>(null);
  const [rotation, setRotation] = useState(0);

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Visite Virtuelle 360°</h1>
          <p className="text-xl text-gray-600">
            Explorez nos biens en immersion totale depuis chez vous
          </p>
        </div>

        {!selectedTour ? (
          <>
            {/* Tour Selection */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              {mockTours.map((tour) => (
                <Card key={tour.id} hover className="overflow-hidden cursor-pointer" >
                  <div
                    className="h-48 bg-cover bg-center relative"
                    style={{ backgroundImage: `url(${tour.thumbnail})` }}
                  >
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                      <Button onClick={() => setSelectedTour(tour.id)}>
                        Lancer la visite
                      </Button>
                    </div>
                    <div className="absolute top-4 right-4 bg-white rounded-full p-2">
                      <svg className="w-6 h-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{tour.title}</h3>
                    <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                      <span>{tour.surface} m²</span>
                      <span>{tour.rooms} pièces</span>
                    </div>
                    <p className="text-xl font-bold text-blue-600">
                      {tour.price.toLocaleString()} €
                    </p>
                  </div>
                </Card>
              ))}
            </div>

            {/* Upload Section */}
            <Card className="p-8 text-center">
              <h2 className="text-2xl font-semibold mb-4">Créez votre visite virtuelle</h2>
              <p className="text-gray-600 mb-6">
                Uploadez vos photos 360° et créez une visite immersive pour votre bien
              </p>
              <div className="border-2 border-dashed border-gray-300 rounded-xl p-12 hover:border-blue-500 transition cursor-pointer">
                <svg className="w-12 h-12 text-gray-400 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
                <p className="text-gray-600">
                  Glissez vos images 360° ici ou <span className="text-blue-600 font-medium">parcourez</span>
                </p>
                <p className="text-sm text-gray-500 mt-2">
                  Formats supportés: JPG, PNG (équirectangulaire)
                </p>
              </div>
            </Card>
          </>
        ) : (
          /* Virtual Tour Viewer */
          <div>
            <Button variant="outline" onClick={() => setSelectedTour(null)} className="mb-6">
              ← Retour à la liste
            </Button>

            <Card className="overflow-hidden">
              <div className="relative bg-gray-900 h-[600px] flex items-center justify-center">
                {/* Simulated 360 View */}
                <div
                  className="w-full h-full bg-cover bg-center transition-transform duration-300"
                  style={{
                    backgroundImage: `url(${mockTours.find(t => t.id === selectedTour)?.thumbnail})`,
                    transform: `rotateY(${rotation}deg)`,
                  }}
                >
                  <div className="absolute inset-0 bg-black/20" />
                </div>

                {/* Controls */}
                <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-4">
                  <button
                    onClick={() => setRotation(r => r - 30)}
                    className="bg-white/90 hover:bg-white p-3 rounded-full shadow-lg"
                  >
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <button
                    onClick={() => setRotation(0)}
                    className="bg-white/90 hover:bg-white p-3 rounded-full shadow-lg"
                  >
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                  </button>
                  <button
                    onClick={() => setRotation(r => r + 30)}
                    className="bg-white/90 hover:bg-white p-3 rounded-full shadow-lg"
                  >
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>

                {/* Hotspots */}
                <div className="absolute top-1/3 left-1/4">
                  <div className="w-8 h-8 bg-blue-600 rounded-full animate-pulse flex items-center justify-center cursor-pointer">
                    <span className="text-white text-xs font-bold">1</span>
                  </div>
                </div>
                <div className="absolute top-1/2 right-1/3">
                  <div className="w-8 h-8 bg-blue-600 rounded-full animate-pulse flex items-center justify-center cursor-pointer">
                    <span className="text-white text-xs font-bold">2</span>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-white">
                <h3 className="text-xl font-semibold mb-2">
                  {mockTours.find(t => t.id === selectedTour)?.title}
                </h3>
                <p className="text-gray-600">
                  Utilisez les contrôles pour naviguer dans la pièce. Cliquez sur les points d&apos;intérêt pour plus d&apos;informations.
                </p>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
