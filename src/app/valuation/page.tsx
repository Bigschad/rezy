'use client';

import { useState } from 'react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

export default function ValuationPage() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    propertyType: '',
    surface: '',
    rooms: '',
    bedrooms: '',
    address: '',
    city: '',
    zipCode: '',
    condition: '',
    floor: '',
    hasElevator: false,
    hasParking: false,
    hasBalcony: false,
    hasTerrace: false,
    hasGarden: false,
    yearBuilt: '',
  });
  const [estimation, setEstimation] = useState<number | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    });
  };

  const calculateEstimation = () => {
    // Simulation d'estimation basée sur les données
    const basePricePerM2: Record<string, number> = {
      'Paris': 10500,
      'Lyon': 5200,
      'Marseille': 3800,
      'Bordeaux': 4600,
      'default': 3500,
    };

    const cityKey = Object.keys(basePricePerM2).find(city =>
      formData.city.toLowerCase().includes(city.toLowerCase())
    ) || 'default';

    let pricePerM2 = basePricePerM2[cityKey];

    // Ajustements
    if (formData.condition === 'new') pricePerM2 *= 1.15;
    if (formData.condition === 'renovation') pricePerM2 *= 0.85;
    if (formData.hasBalcony) pricePerM2 *= 1.03;
    if (formData.hasTerrace) pricePerM2 *= 1.08;
    if (formData.hasParking) pricePerM2 *= 1.05;
    if (formData.hasGarden) pricePerM2 *= 1.1;
    if (formData.hasElevator) pricePerM2 *= 1.02;

    const surface = parseInt(formData.surface) || 0;
    const estimated = Math.round(surface * pricePerM2);
    setEstimation(estimated);
    setStep(3);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Estimation Immobilière</h1>
          <p className="text-xl text-gray-600">
            Obtenez une estimation gratuite de votre bien en quelques minutes
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            {[1, 2, 3].map((s) => (
              <div
                key={s}
                className={`flex items-center justify-center w-10 h-10 rounded-full font-semibold ${
                  s <= step ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'
                }`}
              >
                {s}
              </div>
            ))}
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${((step - 1) / 2) * 100}%` }}
            />
          </div>
        </div>

        <Card className="p-8">
          {step === 1 && (
            <div>
              <h2 className="text-2xl font-semibold mb-6">Informations générales</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Type de bien *
                  </label>
                  <select
                    name="propertyType"
                    value={formData.propertyType}
                    onChange={handleInputChange}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500"
                    required
                  >
                    <option value="">Sélectionnez</option>
                    <option value="apartment">Appartement</option>
                    <option value="house">Maison</option>
                    <option value="studio">Studio</option>
                    <option value="loft">Loft</option>
                  </select>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Surface (m²) *
                    </label>
                    <input
                      type="number"
                      name="surface"
                      value={formData.surface}
                      onChange={handleInputChange}
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Pièces *
                    </label>
                    <input
                      type="number"
                      name="rooms"
                      value={formData.rooms}
                      onChange={handleInputChange}
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Chambres
                    </label>
                    <input
                      type="number"
                      name="bedrooms"
                      value={formData.bedrooms}
                      onChange={handleInputChange}
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Adresse *
                  </label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500"
                    placeholder="123 rue de la Paix"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Ville *
                    </label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Code postal *
                    </label>
                    <input
                      type="text"
                      name="zipCode"
                      value={formData.zipCode}
                      onChange={handleInputChange}
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="mt-8 flex justify-end">
                <Button onClick={() => setStep(2)}>Continuer</Button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 className="text-2xl font-semibold mb-6">Caractéristiques</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    État général
                  </label>
                  <select
                    name="condition"
                    value={formData.condition}
                    onChange={handleInputChange}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Sélectionnez</option>
                    <option value="new">Neuf / Refait à neuf</option>
                    <option value="good">Bon état</option>
                    <option value="renovation">À rénover</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Étage
                    </label>
                    <input
                      type="number"
                      name="floor"
                      value={formData.floor}
                      onChange={handleInputChange}
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Année de construction
                    </label>
                    <input
                      type="number"
                      name="yearBuilt"
                      value={formData.yearBuilt}
                      onChange={handleInputChange}
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Équipements
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {[
                      { name: 'hasElevator', label: 'Ascenseur' },
                      { name: 'hasParking', label: 'Parking' },
                      { name: 'hasBalcony', label: 'Balcon' },
                      { name: 'hasTerrace', label: 'Terrasse' },
                      { name: 'hasGarden', label: 'Jardin' },
                    ].map((item) => (
                      <label key={item.name} className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="checkbox"
                          name={item.name}
                          checked={formData[item.name as keyof typeof formData] as boolean}
                          onChange={handleInputChange}
                          className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                        />
                        <span className="text-gray-700">{item.label}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 flex justify-between">
                <Button variant="outline" onClick={() => setStep(1)}>Retour</Button>
                <Button onClick={calculateEstimation}>Obtenir l&apos;estimation</Button>
              </div>
            </div>
          )}

          {step === 3 && estimation && (
            <div className="text-center">
              <h2 className="text-2xl font-semibold mb-6">Votre estimation</h2>
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-8 mb-6">
                <p className="text-gray-600 mb-2">Valeur estimée de votre bien</p>
                <p className="text-5xl font-bold text-blue-600 mb-2">
                  {estimation.toLocaleString()} €
                </p>
                <p className="text-sm text-gray-500">
                  Fourchette : {Math.round(estimation * 0.95).toLocaleString()} € - {Math.round(estimation * 1.05).toLocaleString()} €
                </p>
              </div>
              <p className="text-gray-600 mb-6">
                Cette estimation est basée sur les données du marché local et les caractéristiques de votre bien.
                Pour une évaluation précise, contactez nos experts.
              </p>
              <div className="flex gap-4 justify-center">
                <Button variant="outline" onClick={() => { setStep(1); setEstimation(null); }}>
                  Nouvelle estimation
                </Button>
                <Button>Contacter un expert</Button>
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
