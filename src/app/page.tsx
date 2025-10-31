"use client"
import React, { useState } from 'react';
import { Upload, Search, Trophy, Loader2, FileText, Users } from 'lucide-react';

export default function LinkedInAnalyzer() {
  const [step, setStep] = useState(1);
  const [jobData, setJobData] = useState({
    title: '',
    degree: '',
    desiredSkills: '',
    requiredSkills: '',
    experienceYears: '',
    observations: ''
  });
  const [profiles, setProfiles] = useState([]);
  const [analyzing, setAnalyzing] = useState(false);
  const [results, setResults] = useState([]);

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target.result;
      
      if (file.name.endsWith('.json')) {
        try {
          const data = JSON.parse(text);
          setProfiles(Array.isArray(data) ? data : [data]);
        } catch (err) {
          alert('Erro ao processar JSON');
        }
      } else if (file.name.endsWith('.csv')) {
        const lines = text.split('\n').filter(line => line.trim());
        const headers = lines[0].split(',').map(h => h.trim());
        const parsedData = lines.slice(1).map(line => {
          const values = line.split(',').map(v => v.trim());
          const obj = {};
          headers.forEach((header, idx) => {
            obj[header] = values[idx] || '';
          });
          return obj;
        });
        setProfiles(parsedData);
      }
    };
    reader.readAsText(file);
  };

  const analyzeProfiles = async () => {
    setAnalyzing(true);
    
    // Simula análise de perfis
    const analyzed = profiles.map(profile => {
      const score = calculateAdherence(profile);
      return {
        ...profile,
        adherenceScore: score.total,
        reasoning: score.reasoning
      };
    });

    // Ordena por score e pega top 5
    const top5 = analyzed
      .sort((a, b) => b.adherenceScore - a.adherenceScore)
      .slice(0, 5);

    // Simula delay de processamento
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setResults(top5);
    setAnalyzing(false);
    setStep(3);
  };

  const calculateAdherence = (profile) => {
    let total = 0;
    const reasons = [];

    // Análise de grau de escolaridade (peso 20)
    if (profile.education && jobData.degree) {
      const educationMatch = profile.education.toLowerCase().includes(jobData.degree.toLowerCase());
      if (educationMatch) {
        total += 20;
        reasons.push(`✓ Escolaridade compatível: ${profile.education}`);
      } else {
        reasons.push(`⚠ Escolaridade não corresponde ao requisito: ${jobData.degree}`);
      }
    }

    // Análise de habilidades obrigatórias (peso 30)
    if (jobData.requiredSkills && profile.skills) {
      const required = jobData.requiredSkills.split(',').map(s => s.trim().toLowerCase());
      const candidateSkills = profile.skills.toLowerCase();
      const matchedRequired = required.filter(skill => candidateSkills.includes(skill));
      const requiredScore = (matchedRequired.length / required.length) * 30;
      total += requiredScore;
      
      if (matchedRequired.length > 0) {
        reasons.push(`✓ Habilidades obrigatórias encontradas: ${matchedRequired.join(', ')}`);
      }
      const missingRequired = required.filter(skill => !candidateSkills.includes(skill));
      if (missingRequired.length > 0) {
        reasons.push(`⚠ Habilidades obrigatórias faltantes: ${missingRequired.join(', ')}`);
      }
    }

    // Análise de habilidades desejadas (peso 20)
    if (jobData.desiredSkills && profile.skills) {
      const desired = jobData.desiredSkills.split(',').map(s => s.trim().toLowerCase());
      const candidateSkills = profile.skills.toLowerCase();
      const matchedDesired = desired.filter(skill => candidateSkills.includes(skill));
      const desiredScore = (matchedDesired.length / desired.length) * 20;
      total += desiredScore;
      
      if (matchedDesired.length > 0) {
        reasons.push(`✓ Habilidades desejadas encontradas: ${matchedDesired.join(', ')}`);
      }
    }

    // Análise de experiência (peso 30)
    if (profile.experience && jobData.experienceYears) {
      const requiredYears = parseInt(jobData.experienceYears);
      const candidateYears = parseInt(profile.experience) || 0;
      
      if (candidateYears >= requiredYears) {
        total += 30;
        reasons.push(`✓ Experiência adequada: ${candidateYears} anos (requerido: ${requiredYears})`);
      } else {
        const experienceScore = (candidateYears / requiredYears) * 30;
        total += experienceScore;
        reasons.push(`⚠ Experiência parcial: ${candidateYears} anos (requerido: ${requiredYears})`);
      }
    }

    return {
      total: Math.min(Math.round(total), 100),
      reasoning: reasons
    };
  };

  const downloadSampleCSV = () => {
    const csv = `name,linkedin_url,education,skills,experience
João Silva,https://linkedin.com/in/joaosilva,Bacharelado em Ciência da Computação,"JavaScript, React, Node.js, TypeScript, Python",5
Maria Santos,https://linkedin.com/in/mariasantos,Mestrado em Engenharia de Software,"Java, Spring Boot, AWS, Docker, Kubernetes",8
Pedro Oliveira,https://linkedin.com/in/pedrooliveira,Bacharelado em Sistemas de Informação,"Python, Django, PostgreSQL, Redis",3
Ana Costa,https://linkedin.com/in/anacosta,Tecnólogo em Análise e Desenvolvimento,"React, Vue.js, CSS, HTML, JavaScript",2
Carlos Ferreira,https://linkedin.com/in/carlosferreira,Bacharelado em Engenharia da Computação,"C++, Python, Machine Learning, TensorFlow, PyTorch",6`;
    
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'perfis_exemplo.csv';
    a.click();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-3">
            <Users className="text-blue-600" />
            Analisador de Perfis LinkedIn
          </h1>
          <p className="text-gray-600 mt-2">
            Encontre os melhores candidatos através de análise automatizada
          </p>
          
          {/* Progress Steps */}
          <div className="flex items-center gap-4 mt-6">
            <div className={`flex items-center gap-2 ${step >= 1 ? 'text-blue-600' : 'text-gray-400'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 1 ? 'bg-blue-600 text-white' : 'bg-gray-300'}`}>
                1
              </div>
              <span className="font-medium">Descrever Vaga</span>
            </div>
            <div className="flex-1 h-1 bg-gray-300"></div>
            <div className={`flex items-center gap-2 ${step >= 2 ? 'text-blue-600' : 'text-gray-400'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 2 ? 'bg-blue-600 text-white' : 'bg-gray-300'}`}>
                2
              </div>
              <span className="font-medium">Upload Perfis</span>
            </div>
            <div className="flex-1 h-1 bg-gray-300"></div>
            <div className={`flex items-center gap-2 ${step >= 3 ? 'text-blue-600' : 'text-gray-400'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 3 ? 'bg-blue-600 text-white' : 'bg-gray-300'}`}>
                3
              </div>
              <span className="font-medium">Resultados</span>
            </div>
          </div>
        </div>

        {/* Step 1: Job Description */}
        {step === 1 && (
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
              <FileText className="text-blue-600" />
              Descrição da Vaga
            </h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Título da Vaga *
                </label>
                <input
                  type="text"
                  value={jobData.title}
                  onChange={(e) => setJobData({...jobData, title: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Ex: Desenvolvedor Full Stack Sênior"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Grau de Escolaridade *
                </label>
                <select
                  value={jobData.degree}
                  onChange={(e) => setJobData({...jobData, degree: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Selecione...</option>
                  <option value="Ensino Médio">Ensino Médio</option>
                  <option value="Tecnólogo">Tecnólogo</option>
                  <option value="Bacharelado">Bacharelado</option>
                  <option value="Mestrado">Mestrado</option>
                  <option value="Doutorado">Doutorado</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Conhecimentos Obrigatórios * (separados por vírgula)
                </label>
                <input
                  type="text"
                  value={jobData.requiredSkills}
                  onChange={(e) => setJobData({...jobData, requiredSkills: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Ex: React, Node.js, TypeScript"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Conhecimentos Desejados (separados por vírgula)
                </label>
                <input
                  type="text"
                  value={jobData.desiredSkills}
                  onChange={(e) => setJobData({...jobData, desiredSkills: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Ex: AWS, Docker, GraphQL"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tempo de Experiência (anos) *
                </label>
                <input
                  type="number"
                  value={jobData.experienceYears}
                  onChange={(e) => setJobData({...jobData, experienceYears: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Ex: 5"
                  min="0"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Outras Observações
                </label>
                <textarea
                  value={jobData.observations}
                  onChange={(e) => setJobData({...jobData, observations: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows="4"
                  placeholder="Informações adicionais sobre a vaga..."
                />
              </div>

              <button
                onClick={() => setStep(2)}
                disabled={!jobData.title || !jobData.degree || !jobData.requiredSkills || !jobData.experienceYears}
                className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                Próximo: Upload de Perfis
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Upload Profiles */}
        {step === 2 && (
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
              <Upload className="text-blue-600" />
              Upload de Perfis
            </h2>

            <div className="mb-6">
              <button
                onClick={downloadSampleCSV}
                className="text-blue-600 hover:text-blue-700 underline text-sm"
              >
                📥 Baixar arquivo CSV de exemplo
              </button>
            </div>

            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-500 transition">
              <Upload className="mx-auto text-gray-400 mb-4" size={48} />
              <p className="text-gray-600 mb-4">
                Faça upload do arquivo CSV ou JSON com os perfis dos candidatos
              </p>
              <input
                type="file"
                accept=".csv,.json"
                onChange={handleFileUpload}
                className="hidden"
                id="file-upload"
              />
              <label
                htmlFor="file-upload"
                className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg cursor-pointer hover:bg-blue-700 transition"
              >
                Selecionar Arquivo
              </label>
            </div>

            {profiles.length > 0 && (
              <div className="mt-6">
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
                  <p className="text-green-800 font-medium">
                    ✓ {profiles.length} perfis carregados com sucesso!
                  </p>
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={() => setStep(1)}
                    className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-300 transition"
                  >
                    Voltar
                  </button>
                  <button
                    onClick={analyzeProfiles}
                    className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition flex items-center justify-center gap-2"
                  >
                    <Search size={20} />
                    Iniciar Análise
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Loading */}
        {analyzing && (
          <div className="bg-white rounded-lg shadow-lg p-12 text-center">
            <Loader2 className="mx-auto text-blue-600 animate-spin mb-4" size={48} />
            <h3 className="text-xl font-bold text-gray-800 mb-2">
              Analisando Perfis...
            </h3>
            <p className="text-gray-600">
              Processando {profiles.length} perfis e calculando aderência à vaga
            </p>
          </div>
        )}

        {/* Step 3: Results */}
        {step === 3 && !analyzing && (
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
              <Trophy className="text-yellow-500" />
              Top 5 Candidatos
            </h2>

            <div className="space-y-4">
              {results.map((profile, idx) => (
                <div
                  key={idx}
                  className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start gap-4">
                      <div className="bg-blue-100 text-blue-600 w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg">
                        #{idx + 1}
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-800">
                          {profile.name || 'Candidato'}
                        </h3>
                        <a
                          href={profile.linkedin_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:underline text-sm"
                        >
                          Ver perfil no LinkedIn →
                        </a>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-bold text-blue-600">
                        {profile.adherenceScore}%
                      </div>
                      <div className="text-sm text-gray-500">Aderência</div>
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-800 mb-2">
                      Análise do Perfil:
                    </h4>
                    <ul className="space-y-1 text-sm text-gray-700">
                      {profile.reasoning.map((reason, ridx) => (
                        <li key={ridx} className="leading-relaxed">
                          {reason}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={() => {
                setStep(1);
                setProfiles([]);
                setResults([]);
              }}
              className="w-full mt-6 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              Nova Análise
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
