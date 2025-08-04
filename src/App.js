import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import { Calendar, Heart, Brain, Music, BookOpen, Coffee, Moon, Sun, Plus, TrendingUp, Smile, Frown, Meh } from 'lucide-react';

const EmotionalJournal = () => {
  const [entries, setEntries] = useState([]);
  const [currentView, setCurrentView] = useState('add');
  const [selectedMood, setSelectedMood] = useState(5);
  const [note, setNote] = useState('');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  // Charger les données depuis le localStorage simulé
  useEffect(() => {
    const savedEntries = [
      { date: '2025-08-01', mood: 7, note: 'Belle journée ensoleillée, travail productif' },
      { date: '2025-08-02', mood: 4, note: 'Journée difficile au bureau, stress élevé' },
      { date: '2025-08-03', mood: 8, note: 'Weekend relaxant avec des amis' },
      { date: '2025-08-04', mood: 6, note: 'Journée normale, quelques hauts et bas' }
    ];
    setEntries(savedEntries);
  }, []);

  const moods = [
    { value: 1, label: 'Terrible', color: '#dc2626', emoji: '😢' },
    { value: 2, label: 'Très mal', color: '#ea580c', emoji: '😞' },
    { value: 3, label: 'Mal', color: '#f59e0b', emoji: '😔' },
    { value: 4, label: 'Pas bien', color: '#eab308', emoji: '😕' },
    { value: 5, label: 'Neutre', color: '#84cc16', emoji: '😐' },
    { value: 6, label: 'Correct', color: '#22c55e', emoji: '🙂' },
    { value: 7, label: 'Bien', color: '#10b981', emoji: '😊' },
    { value: 8, label: 'Très bien', color: '#06b6d4', emoji: '😄' },
    { value: 9, label: 'Excellent', color: '#3b82f6', emoji: '😁' },
    { value: 10, label: 'Parfait', color: '#8b5cf6', emoji: '🤩' }
  ];

  const addEntry = () => {
    if (selectedDate && selectedMood) {
      const newEntry = {
        date: selectedDate,
        mood: selectedMood,
        note: note
      };
      
      const updatedEntries = entries.filter(entry => entry.date !== selectedDate);
      setEntries([...updatedEntries, newEntry].sort((a, b) => new Date(a.date) - new Date(b.date)));
      setNote('');
      setCurrentView('dashboard');
    }
  };

  const getMoodColor = (mood) => {
    return moods.find(m => m.value === mood)?.color || '#84cc16';
  };

  const getMoodEmoji = (mood) => {
    return moods.find(m => m.value === mood)?.emoji || '😐';
  };

  const getAverageMood = () => {
    if (entries.length === 0) return 0;
    return (entries.reduce((sum, entry) => sum + entry.mood, 0) / entries.length).toFixed(1);
  };

  const getMoodTrend = () => {
    if (entries.length < 2) return 'stable';
    const recent = entries.slice(-3).reduce((sum, entry) => sum + entry.mood, 0) / Math.min(3, entries.length);
    const earlier = entries.slice(0, -3).reduce((sum, entry) => sum + entry.mood, 0) / Math.max(1, entries.length - 3);
    
    if (recent > earlier + 0.5) return 'up';
    if (recent < earlier - 0.5) return 'down';
    return 'stable';
  };

  const getSuggestions = () => {
    const avgMood = parseFloat(getAverageMood());
    const trend = getMoodTrend();
    
    if (avgMood >= 7) {
      return {
        type: 'celebration',
        title: '🎉 Continue sur cette lancée !',
        suggestions: [
          { icon: <Music className="w-5 h-5" />, text: 'Playlist énergique', action: 'Écouter de la musique upbeat' },
          { icon: <Heart className="w-5 h-5" />, text: 'Partager ta joie', action: 'Appeler un proche pour partager' },
          { icon: <BookOpen className="w-5 h-5" />, text: 'Journal de gratitude', action: 'Noter 3 choses positives' }
        ]
      };
    } else if (avgMood <= 4) {
      return {
        type: 'support',
        title: '🌱 Prends soin de toi',
        suggestions: [
          { icon: <Brain className="w-5 h-5" />, text: 'Méditation guidée', action: '10 min de méditation' },
          { icon: <Coffee className="w-5 h-5" />, text: 'Pause détente', action: 'Prendre une tisane chaude' },
          { icon: <Moon className="w-5 h-5" />, text: 'Sommeil réparateur', action: 'Se coucher plus tôt ce soir' }
        ]
      };
    } else {
      return {
        type: 'balance',
        title: '⚖️ Équilibre et sérénité',
        suggestions: [
          { icon: <Sun className="w-5 h-5" />, text: 'Sortir dehors', action: '15 min de marche au soleil' },
          { icon: <BookOpen className="w-5 h-5" />, text: 'Lecture inspirante', action: 'Lire quelques pages' },
          { icon: <Heart className="w-5 h-5" />, text: 'Auto-compassion', action: 'Pratiquer la bienveillance envers soi' }
        ]
      };
    }
  };

  const chartData = entries.map(entry => ({
    date: new Date(entry.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' }),
    mood: entry.mood,
    fullDate: entry.date
  }));

  const moodDistribution = moods.map(mood => ({
    name: mood.label,
    value: entries.filter(entry => entry.mood === mood.value).length,
    color: mood.color
  })).filter(item => item.value > 0);

  const suggestions = getSuggestions();
  const trend = getMoodTrend();

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-indigo-50">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
            Journal Émotionnel
          </h1>
          <p className="text-gray-600">Suivez votre bien-être au quotidien</p>
        </div>

        {/* Navigation */}
        <div className="flex justify-center mb-8">
          <div className="bg-white rounded-full p-1 shadow-lg">
            <button
              onClick={() => setCurrentView('add')}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                currentView === 'add'
                  ? 'bg-purple-500 text-white shadow-md'
                  : 'text-gray-600 hover:bg-purple-50'
              }`}
            >
              <Plus className="w-5 h-5 inline mr-2" />
              Ajouter
            </button>
            <button
              onClick={() => setCurrentView('dashboard')}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                currentView === 'dashboard'
                  ? 'bg-purple-500 text-white shadow-md'
                  : 'text-gray-600 hover:bg-purple-50'
              }`}
            >
              <TrendingUp className="w-5 h-5 inline mr-2" />
              Tableau de bord
            </button>
          </div>
        </div>

        {currentView === 'add' && (
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-3xl shadow-xl p-8">
              <h2 className="text-2xl font-bold text-center mb-8 text-gray-800">Comment vous sentez-vous aujourd'hui ?</h2>
              
              {/* Date Selector */}
              <div className="mb-8">
                <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Mood Selector */}
              <div className="mb-8">
                <label className="block text-sm font-medium text-gray-700 mb-4">Humeur (1-10)</label>
                <div className="grid grid-cols-5 gap-3 mb-4">
                  {moods.map((mood) => (
                    <button
                      key={mood.value}
                      onClick={() => setSelectedMood(mood.value)}
                      className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                        selectedMood === mood.value
                          ? 'border-purple-500 bg-purple-50 scale-105'
                          : 'border-gray-200 hover:border-purple-300'
                      }`}
                    >
                      <div className="text-2xl mb-1">{mood.emoji}</div>
                      <div className="text-xs font-medium text-gray-600">{mood.value}</div>
                    </button>
                  ))}
                </div>
                <div className="text-center">
                  <span className="text-lg font-medium" style={{ color: getMoodColor(selectedMood) }}>
                    {moods.find(m => m.value === selectedMood)?.label} {getMoodEmoji(selectedMood)}
                  </span>
                </div>
              </div>

              {/* Note */}
              <div className="mb-8">
                <label className="block text-sm font-medium text-gray-700 mb-2">Note (optionnelle)</label>
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Que s'est-il passé aujourd'hui ? Comment vous êtes-vous senti ?"
                  className="w-full p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
                  rows="4"
                />
              </div>

              <button
                onClick={addEntry}
                className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-4 rounded-xl font-medium hover:from-purple-600 hover:to-pink-600 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Enregistrer l'entrée
              </button>
            </div>
          </div>
        )}

        {currentView === 'dashboard' && (
          <div className="space-y-8">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Humeur moyenne</p>
                    <p className="text-3xl font-bold text-purple-600">{getAverageMood()}/10</p>
                  </div>
                  <div className="text-3xl">{getMoodEmoji(Math.round(parseFloat(getAverageMood())))}</div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Tendance</p>
                    <p className="text-lg font-semibold text-gray-800">
                      {trend === 'up' && '📈 En hausse'}
                      {trend === 'down' && '📉 En baisse'}
                      {trend === 'stable' && '➡️ Stable'}
                    </p>
                  </div>
                  <TrendingUp className={`w-8 h-8 ${
                    trend === 'up' ? 'text-green-500' : 
                    trend === 'down' ? 'text-red-500' : 'text-gray-500'
                  }`} />
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Entrées totales</p>
                    <p className="text-3xl font-bold text-purple-600">{entries.length}</p>
                  </div>
                  <Calendar className="w-8 h-8 text-purple-500" />
                </div>
              </div>
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Line Chart */}
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <h3 className="text-xl font-bold mb-4 text-gray-800">Évolution de l'humeur</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="date" stroke="#666" />
                    <YAxis domain={[1, 10]} stroke="#666" />
                    <Tooltip
                      labelFormatter={(label) => `Date: ${label}`}
                      formatter={(value) => [`${value}/10`, 'Humeur']}
                    />
                    <Line
                      type="monotone"
                      dataKey="mood"
                      stroke="#8b5cf6"
                      strokeWidth={3}
                      dot={{ fill: '#8b5cf6', strokeWidth: 2, r: 6 }}
                      activeDot={{ r: 8, fill: '#7c3aed' }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              {/* Pie Chart */}
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <h3 className="text-xl font-bold mb-4 text-gray-800">Distribution des humeurs</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={moodDistribution}
                      cx="50%"
                      cy="50%"
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                      label={({ name, value }) => `${name}: ${value}`}
                    >
                      {moodDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Suggestions */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold mb-6 text-gray-800">{suggestions.title}</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {suggestions.suggestions.map((suggestion, index) => (
                  <div key={index} className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 hover:shadow-md transition-shadow duration-300">
                    <div className="flex items-center mb-3">
                      <div className="text-purple-600 mr-3">{suggestion.icon}</div>
                      <h4 className="font-semibold text-gray-800">{suggestion.text}</h4>
                    </div>
                    <p className="text-gray-600 text-sm">{suggestion.action}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Entries */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold mb-6 text-gray-800">Entrées récentes</h3>
              <div className="space-y-4">
                {entries.slice(-5).reverse().map((entry, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                    <div className="flex items-center space-x-4">
                      <div className="text-2xl">{getMoodEmoji(entry.mood)}</div>
                      <div>
                        <p className="font-medium text-gray-800">
                          {new Date(entry.date).toLocaleDateString('fr-FR', { 
                            weekday: 'long', 
                            year: 'numeric', 
                            month: 'long', 
                            day: 'numeric' 
                          })}
                        </p>
                        {entry.note && <p className="text-gray-600 text-sm mt-1">{entry.note}</p>}
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-lg font-bold" style={{ color: getMoodColor(entry.mood) }}>
                        {entry.mood}/10
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default EmotionalJournal;