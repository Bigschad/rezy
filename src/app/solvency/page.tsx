'use client';

import { useState } from 'react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

export default function SolvencyPage() {
  const [formData, setFormData] = useState({
    monthlyIncome: '',
    employmentType: '',
    employmentDuration: '',
    monthlyCharges: '',
    hasGuarantor: false,
    guarantorIncome: '',
    rentAmount: '',
  });
  const [result, setResult] = useState<{
    score: number;
    status: 'approved' | 'conditional' | 'rejected';
    maxRent: number;
    message: string;
  } | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    });
  };

  const calculateSolvency = () => {
    const income = parseFloat(formData.monthlyIncome) || 0;
    const charges = parseFloat(formData.monthlyCharges) || 0;
    const guarantorIncome = formData.hasGuarantor ? (parseFloat(formData.guarantorIncome) || 0) : 0;
    const rentAmount = parseFloat(formData.rentAmount) || 0;

    // Calcul du score de solvabilité
    let score = 0;
    const totalIncome = income + (guarantorIncome * 0.5);
    const maxRent = Math.round((totalIncome - charges) * 0.33);
    const ratio = rentAmount / totalIncome;

    // Score basé sur le ratio loyer/revenus
    if (ratio <= 0.25) score += 40;
    else if (ratio <= 0.33) score += 30;
    else if (ratio <= 0.40) score += 15;
    else score += 0;

    // Score basé sur le type d'emploi
    const employmentScores: Record<string, number> = {
      'cdi': 30,
      'cdd': 15,
      'freelance': 20,
      'retired': 25,
      'student': 10,
    };
    score += employmentScores[formData.employmentType] || 0;

    // Score basé sur l'ancienneté
    const duration = parseInt(formData.employmentDuration) || 0;
    if (duration >= 24) score += 20;
    else if (duration >= 12) score += 15;
    else if (duration >= 6) score += 10;
    else score += 5;

    // Bonus garant
    if (formData.hasGuarantor && guarantorIncome > rentAmount * 3) score += 10;

    // Détermination du statut
    let status: 'approved' | 'conditional' | 'rejected';
    let message: string;

    if (score >= 70) {
      status = 'approved';
      message = 'Excellent profil ! Votre dossier présente toutes les garanties nécessaires.';
    } else if (score >= 50) {
      status = 'conditional';
      message = 'Profil acceptable avec conditions. Un garant solide pourrait renforcer votre dossier.';
    } else {
      status = 'rejected';
      message = 'Profil à risque. Nous vous conseillons de rechercher un bien avec un loyer inférieur.';
    }

    setResult({ score, status, maxRent, message });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Étude de Solvabilité</h1>
          <p className="text-xl text-gray-600">
            Évaluez votre capacité à louer un bien immobilier
          </p>
        </div>

        <Card className="p-8">
          {!result ? (
            <div>
              <h2 className="text-2xl font-semibold mb-6">Vos informations financières</h2>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Revenus mensuels nets (€) *
                    </label>
                    <input
                      type="number"
                      name="monthlyIncome"
                      value={formData.monthlyIncome}
                      onChange={handleInputChange}
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500"
                      placeholder="2500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Charges mensuelles (€)
                    </label>
                    <input
                      type="number"
                      name="monthlyCharges"
                      value={formData.monthlyCharges}
                      onChange={handleInputChange}
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500"
                      placeholder="500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Situation professionnelle *
                    </label>
                    <select
                      name="employmentType"
                      value={formData.employmentType}
                      onChange={handleInputChange}
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500"
                      required
                    >
                      <option value="">Sélectionnez</option>
                      <option value="cdi">CDI</option>
                      <option value="cdd">CDD</option>
                      <option value="freelance">Indépendant</option>
                      <option value="retired">Retraité</option>
                      <option value="student">Étudiant</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Ancienneté (mois)
                    </label>
                    <input
                      type="number"
                      name="employmentDuration"
                      value={formData.employmentDuration}
                      onChange={handleInputChange}
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500"
                      placeholder="24"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Loyer souhaité (€/mois) *
                  </label>
                  <input
                    type="number"
                    name="rentAmount"
                    value={formData.rentAmount}
                    onChange={handleInputChange}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500"
                    placeholder="800"
                    required
                  />
                </div>

                <div className="border-t pt-4">
                  <label className="flex items-center space-x-2 cursor-pointer mb-4">
                    <input
                      type="checkbox"
                      name="hasGuarantor"
                      checked={formData.hasGuarantor}
                      onChange={handleInputChange}
                      className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                    />
                    <span className="text-gray-700">J&apos;ai un garant</span>
                  </label>

                  {formData.hasGuarantor && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Revenus du garant (€/mois)
                      </label>
                      <input
                        type="number"
                        name="guarantorIncome"
                        value={formData.guarantorIncome}
                        onChange={handleInputChange}
                        className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500"
                        placeholder="3500"
                      />
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-8">
                <Button onClick={calculateSolvency} className="w-full" size="lg">
                  Analyser ma solvabilité
                </Button>
              </div>
            </div>
          ) : (
            <div className="text-center">
              <h2 className="text-2xl font-semibold mb-6">Résultat de l&apos;analyse</h2>

              {/* Score Circle */}
              <div className="relative w-40 h-40 mx-auto mb-6">
                <svg className="w-full h-full transform -rotate-90">
                  <circle
                    cx="80"
                    cy="80"
                    r="70"
                    stroke="#e5e7eb"
                    strokeWidth="10"
                    fill="none"
                  />
                  <circle
                    cx="80"
                    cy="80"
                    r="70"
                    stroke={
                      result.status === 'approved' ? '#22c55e' :
                      result.status === 'conditional' ? '#f59e0b' : '#ef4444'
                    }
                    strokeWidth="10"
                    fill="none"
                    strokeLinecap="round"
                    strokeDasharray={`${(result.score / 100) * 440} 440`}
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-3xl font-bold">{result.score}</span>
                </div>
              </div>

              <div className={`inline-block px-4 py-2 rounded-full mb-4 ${
                result.status === 'approved' ? 'bg-green-100 text-green-800' :
                result.status === 'conditional' ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'
              }`}>
                {result.status === 'approved' ? 'Dossier solide' :
                 result.status === 'conditional' ? 'Dossier acceptable' : 'Dossier insuffisant'}
              </div>

              <p className="text-gray-600 mb-6">{result.message}</p>

              <div className="bg-blue-50 rounded-lg p-4 mb-6">
                <p className="text-sm text-gray-600">Loyer maximum recommandé</p>
                <p className="text-2xl font-bold text-blue-600">{result.maxRent} €/mois</p>
              </div>

              <Button variant="outline" onClick={() => setResult(null)}>
                Nouvelle analyse
              </Button>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
