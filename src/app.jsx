import React, { useState } from 'react';
import './App.css';

export default function CardDrawGame() {
  const [page, setPage] = useState(1);
  const [inputs, setInputs] = useState(Array(3).fill(''));
  const [checked, setChecked] = useState(Array(3).fill(false));
  const [questions, setQuestions] = useState([]);
  const [cardPairings, setCardPairings] = useState({});
  const [drawnCards, setDrawnCards] = useState(new Set());
  const [lastDrawnQuestion, setLastDrawnQuestion] = useState('');
  const [showResult, setShowResult] = useState(false);

  const handleInputChange = (index, value) => {
    const newInputs = [...inputs];
    newInputs[index] = value;
    setInputs(newInputs);
  };

  const handleAddInput = () => {
    setInputs([...inputs, '']);
    setChecked([...checked, false]);
  };

  const handleSave = () => {
    const filledQuestions = inputs
      .map((q, i) => ({ text: q, index: i }))
      .filter((q, i) => q.text.trim() !== '' && checked[i]);
    
    if (filledQuestions.length === 0) {
      alert('請至少勾選一個題目');
      return;
    }

    const selectedQuestions = filledQuestions.map(q => q.text);
    setQuestions(selectedQuestions);
    
    const shuffled = [...selectedQuestions].sort(() => Math.random() - 0.5);
    const pairings = {};
    selectedQuestions.forEach((_, i) => {
      pairings[i + 1] = shuffled[i];
    });
    setCardPairings(pairings);
    setDrawnCards(new Set());
    setShowResult(false);
    setPage(2);
  };

  const handleRandomDraw = () => {
    const availableCards = Array.from({ length: questions.length }, (_, i) => i + 1)
      .filter(num => !drawnCards.has(num));

    if (availableCards.length === 0) {
      alert('已抽完所有題目！');
      return;
    }

    const randomIndex = Math.floor(Math.random() * availableCards.length);
    const selectedCard = availableCards[randomIndex];

    setLastDrawnQuestion(cardPairings[selectedCard]);
    setDrawnCards(new Set(drawnCards).add(selectedCard));
    setShowResult(true);
  };

  const resetForNewSelection = () => {
    setPage(1);
    setChecked(Array(inputs.length).fill(false));
  };

  const resetToHomepage = () => {
    setPage(1);
    setInputs(Array(3).fill(''));
    setChecked(Array(3).fill(false));
    setQuestions([]);
    setCardPairings({});
    setDrawnCards(new Set());
    setLastDrawnQuestion('');
    setShowResult(false);
  };

  // 第一頁：輸入題目頁
  if (page === 1) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 p-4">
        <div className="max-w-md mx-auto">
          <h1 className="text-4xl font-bold text-center text-orange-600 mb-8 mt-8">
            輸入題目
          </h1>

          <div className="bg-white rounded-2xl shadow-lg p-6 space-y-4 max-h-96 overflow-y-auto">
            {inputs.map((value, index) => (
              <div key={index} className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={checked[index]}
                  onChange={(e) => {
                    const newChecked = [...checked];
                    newChecked[index] = e.target.checked;
                    setChecked(newChecked);
                  }}
                  className="w-5 h-5 cursor-pointer accent-orange-400"
                />
                <input
                  type="text"
                  value={value}
                  onChange={(e) => handleInputChange(index, e.target.value)}
                  placeholder={`題目 ${index + 1}`}
                  className="flex-1 px-4 py-3 border-2 border-orange-200 rounded-lg focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-200 text-gray-700 placeholder-gray-400"
                />
              </div>
            ))}
          </div>

          <button
            onClick={handleAddInput}
            className="w-full mt-4 py-3 bg-white border-2 border-orange-300 text-orange-600 font-bold rounded-xl hover:bg-orange-50 transition-all duration-200"
          >
            + 新增題目
          </button>

          <button
            onClick={handleSave}
            className="w-full mt-4 py-4 bg-gradient-to-r from-orange-400 to-amber-400 text-white text-lg font-bold rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200"
          >
            儲存
          </button>
        </div>
      </div>
    );
  }

  // 第二頁：抽題頁
  if (page === 2) {
    const availableCount = questions.length - drawnCards.size;

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-4">
        <div className="max-w-md mx-auto">
          <h1 className="text-4xl font-bold text-center text-purple-600 mb-8 mt-8">
            隨機抽題
          </h1>

          <div className="bg-white bg-opacity-50 rounded-2xl p-6 mb-8">
            <p className="text-center text-gray-600 text-lg">
              剩餘題目: <span className="font-bold text-purple-600">{availableCount}</span> / {questions.length}
            </p>
          </div>

          <button
            onClick={handleRandomDraw}
            disabled={availableCount === 0}
            className={`w-full py-4 text-lg font-bold rounded-xl shadow-lg transition-all duration-200 ${
              availableCount === 0
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-gradient-to-r from-blue-400 to-purple-400 text-white hover:shadow-xl hover:scale-105 active:scale-95'
            }`}
          >
            抽題
          </button>

          {showResult && (
            <div className="mt-12 flex justify-center">
              <div className="bg-gradient-to-br from-yellow-300 to-orange-300 rounded-2xl shadow-xl p-8 w-full">
                <p className="text-center text-gray-800 text-2xl font-bold break-words">
                  {lastDrawnQuestion}
                </p>
              </div>
            </div>
          )}

          <button
            onClick={() => {
              setDrawnCards(new Set());
              setShowResult(false);
              setLastDrawnQuestion('');
            }}
            className="w-full mt-8 py-3 bg-white border-2 border-purple-300 text-purple-600 font-bold rounded-xl hover:bg-purple-50 transition-all duration-200"
          >
            再次抽題
          </button>

          <button
            onClick={resetForNewSelection}
            className="w-full mt-2 text-center text-purple-500 hover:text-purple-700 underline text-sm font-medium transition-colors"
          >
            重新選題目
          </button>
        </div>
      </div>
    );
  }

  // 第三頁：結果頁（保留備用）
  if (page === 3) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 p-4">
        <div className="max-w-md mx-auto">
          <h1 className="text-4xl font-bold text-center text-green-600 mb-8 mt-8">
            抽中題目
          </h1>

          <div className="flex items-center justify-center mb-8">
            <div className="bg-gradient-to-br from-yellow-300 to-orange-300 rounded-2xl shadow-xl p-8 w-full aspect-square flex items-center justify-center">
              <p className="text-center text-gray-800 text-2xl font-bold break-words">
                {lastDrawnQuestion}
              </p>
            </div>
          </div>

          <button
            onClick={() => setPage(2)}
            className="w-full py-4 bg-gradient-to-r from-green-400 to-emerald-400 text-white text-lg font-bold rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200 mb-4"
          >
            再次抽卡
          </button>

          <button
            onClick={resetToHomepage}
            className="w-full py-3 bg-white border-2 border-gray-300 text-gray-600 font-bold rounded-xl hover:bg-gray-50 transition-all duration-200"
          >
            返回首頁
          </button>
        </div>
      </div>
    );
  }
}