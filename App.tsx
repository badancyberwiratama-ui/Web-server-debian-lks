
import React, { useState, useEffect } from 'react';
import { Terminal as TerminalIcon, ShieldCheck, ArrowRight, RotateCcw, Play, CheckCircle2, XCircle } from 'lucide-react';
import { GAME_LEVELS, getIcon } from './constants';
import { GameState } from './types';
import Terminal from './components/Terminal';

const App: React.FC = () => {
  const [currentLevelIdx, setCurrentLevelIdx] = useState(0);
  const [gameState, setGameState] = useState<GameState>(GameState.START);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [bonusAnswer, setBonusAnswer] = useState("");
  const [showBonus, setShowBonus] = useState(false);

  const level = GAME_LEVELS[currentLevelIdx];

  const handleStart = () => {
    setGameState(GameState.PLAYING);
    setCurrentLevelIdx(0);
    setSelectedOption(null);
  };

  const handleOptionSelect = (idx: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(idx);
    if (idx === level.correctAnswer) {
      setGameState(GameState.SUCCESS);
    } else {
      setGameState(GameState.ERROR);
    }
  };

  const handleNext = () => {
    if (currentLevelIdx === GAME_LEVELS.length - 1) {
      if (level.bonus && !showBonus) {
        setShowBonus(true);
        setGameState(GameState.PLAYING);
        setSelectedOption(null);
      } else {
        setGameState(GameState.COMPLETED);
      }
    } else {
      setCurrentLevelIdx(prev => prev + 1);
      setGameState(GameState.PLAYING);
      setSelectedOption(null);
      setShowBonus(false);
    }
  };

  const handleRetry = () => {
    setGameState(GameState.PLAYING);
    setSelectedOption(null);
  };

  const handleBonusSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (bonusAnswer.toLowerCase().trim() === level.bonus?.answer.toLowerCase()) {
      setGameState(GameState.COMPLETED);
    } else {
      // Small penalty or just warning for bonus
      alert("Jawaban salah! Petunjuk: 'ssl'");
    }
  };

  // Render Screens
  if (gameState === GameState.START) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-[#0a0a0a]">
        <div className="text-center">
          <div className="inline-block p-4 rounded-full bg-green-500/10 mb-6 border border-green-500/20">
            <TerminalIcon className="w-16 h-16 text-green-400" />
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4 tracking-tighter">
            WEB SERVER <span className="text-green-500">QUEST</span>
          </h1>
          <p className="text-xl text-gray-400 mb-8 max-w-lg mx-auto">
            Apache & Domain Adventure: Buktikan kemampuanmu sebagai SysAdmin dan bangun infrastruktur web dari nol!
          </p>
          <button 
            onClick={handleStart}
            className="group flex items-center space-x-3 bg-green-600 hover:bg-green-500 text-white px-8 py-4 rounded-full font-bold text-xl transition-all hover:scale-105 neon-blue-glow"
          >
            <span>MULAI MISI</span>
            <Play className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    );
  }

  if (gameState === GameState.COMPLETED) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-[#0a0a0a]">
        <div className="w-full max-w-2xl text-center">
          <div className="inline-block p-4 rounded-full bg-blue-500/10 mb-6 border border-blue-500/20 animate-bounce">
            <ShieldCheck className="w-20 h-20 text-blue-400" />
          </div>
          <h1 className="text-5xl font-black text-white mb-2 italic">MISSION COMPLETE!</h1>
          <div className="bg-green-900/20 border border-green-500/30 p-6 rounded-xl mb-8">
            <ul className="text-left space-y-3 text-lg text-green-100 font-mono">
              <li className="flex items-center space-x-2"><CheckCircle2 className="text-green-500 w-5 h-5"/> <span>Web server berhasil dibuat</span></li>
              <li className="flex items-center space-x-2"><CheckCircle2 className="text-green-500 w-5 h-5"/> <span>Domain aktif & terhubung</span></li>
              <li className="flex items-center space-x-2"><CheckCircle2 className="text-green-500 w-5 h-5"/> <span>HTTPS berjalan lancar (Port 443)</span></li>
              <li className="flex items-center space-x-2"><CheckCircle2 className="text-green-500 w-5 h-5"/> <span>Siap untuk ujian & praktik LKS!</span></li>
            </ul>
          </div>
          <p className="text-2xl text-white mb-10 font-bold">
            "Kamu sekarang adalah <span className="text-green-400">Web Server Administrator!</span>"
          </p>
          <button 
            onClick={handleStart}
            className="flex items-center mx-auto space-x-2 bg-white text-black px-8 py-3 rounded-full font-bold hover:bg-gray-200 transition-all"
          >
            <RotateCcw className="w-5 h-5" />
            <span>MAIN LAGI</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 md:p-8 flex flex-col items-center justify-center">
      {/* Progress Bar */}
      <div className="w-full max-w-3xl mb-8">
        <div className="flex justify-between text-xs text-gray-500 font-mono mb-2 uppercase tracking-widest">
          <span>Progress Misi</span>
          <span>{Math.round(((currentLevelIdx + 1) / GAME_LEVELS.length) * 100)}%</span>
        </div>
        <div className="h-2 w-full bg-gray-800 rounded-full overflow-hidden">
          <div 
            className="h-full bg-green-500 transition-all duration-500 ease-out"
            style={{ width: `${((currentLevelIdx + 1) / GAME_LEVELS.length) * 100}%` }}
          />
        </div>
      </div>

      <Terminal title={`root@debian-server: level-${level.id}`}>
        <div className="space-y-6">
          {/* Level Header */}
          <div className="flex items-start space-x-4 border-b border-gray-800 pb-4">
            <div className="p-3 bg-gray-900 rounded-lg border border-gray-700">
              {getIcon(level.icon)}
            </div>
            <div>
              <div className="text-green-500 text-xs font-bold uppercase tracking-widest mb-1">{level.mission}</div>
              <h2 className="text-2xl font-bold text-white leading-tight">{level.title}</h2>
            </div>
          </div>

          {/* Story & Prompt */}
          <div className="space-y-4">
            <p className="text-gray-400 leading-relaxed italic border-l-2 border-green-500/50 pl-4 py-1">
              {level.story}
            </p>
            
            {!showBonus ? (
              <>
                <div className="text-white text-lg font-bold">
                  <span className="text-green-500 mr-2">$</span>
                  {level.question}
                </div>

                {/* Options */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {level.options.map((option, idx) => {
                    let btnClass = "text-left p-4 rounded-lg border font-mono transition-all ";
                    if (selectedOption === idx) {
                      btnClass += idx === level.correctAnswer 
                        ? "bg-green-500/20 border-green-500 text-green-100" 
                        : "bg-red-500/20 border-red-500 text-red-100";
                    } else {
                      btnClass += "bg-gray-900/50 border-gray-700 text-gray-300 hover:border-gray-500 hover:bg-gray-800";
                    }
                    
                    return (
                      <button 
                        key={idx}
                        onClick={() => handleOptionSelect(idx)}
                        disabled={selectedOption !== null}
                        className={btnClass}
                      >
                        <span className="text-gray-500 mr-3">
                          {String.fromCharCode(65 + idx)}.
                        </span>
                        {option}
                      </button>
                    );
                  })}
                </div>
              </>
            ) : (
              <div className="space-y-4">
                <div className="text-blue-400 text-lg font-bold flex items-center">
                  <span className="mr-2">BONUS QUEST:</span>
                  {level.bonus?.question}
                </div>
                <form onSubmit={handleBonusSubmit} className="flex gap-2">
                  <input 
                    type="text" 
                    value={bonusAnswer}
                    onChange={(e) => setBonusAnswer(e.target.value)}
                    placeholder="Ketik jawaban di sini..."
                    className="flex-1 bg-black border border-blue-500/50 p-3 rounded font-mono text-white outline-none focus:border-blue-500"
                    autoFocus
                  />
                  <button 
                    type="submit"
                    className="bg-blue-600 px-6 rounded font-bold text-white hover:bg-blue-500 transition-colors"
                  >
                    SUBMIT
                  </button>
                </form>
              </div>
            )}
          </div>

          {/* Feedback Section */}
          {gameState === GameState.SUCCESS && (
            <div className="mt-4 p-4 bg-green-500/10 border border-green-500/30 rounded-lg animate-in fade-in slide-in-from-bottom-2">
              <div className="flex items-center space-x-2 text-green-400 font-bold mb-2">
                <CheckCircle2 className="w-5 h-5" />
                <span>SUCCESS: 200 OK</span>
              </div>
              <p className="text-green-100 mb-4">{level.correctFeedback}</p>
              <button 
                onClick={handleNext}
                className="flex items-center space-x-2 bg-green-600 text-white px-6 py-2 rounded font-bold hover:bg-green-500 transition-all"
              >
                <span>MISI BERIKUTNYA</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {gameState === GameState.ERROR && (
            <div className="mt-4 p-4 bg-red-500/10 border border-red-500/30 rounded-lg animate-in fade-in slide-in-from-bottom-2">
              <div className="flex items-center space-x-2 text-red-400 font-bold mb-2">
                <XCircle className="w-5 h-5" />
                <span>ERROR 404: Command Not Found</span>
              </div>
              <p className="text-red-100 mb-4">{level.wrongFeedback}</p>
              <button 
                onClick={handleRetry}
                className="flex items-center space-x-2 bg-red-600 text-white px-6 py-2 rounded font-bold hover:bg-red-500 transition-all"
              >
                <RotateCcw className="w-4 h-4" />
                <span>COBA LAGI</span>
              </button>
            </div>
          )}
        </div>
      </Terminal>

      <div className="mt-8 text-gray-600 text-[10px] font-mono uppercase tracking-[0.2em]">
        Debian GNU/Linux 12 - SysAdmin Certification Mode Active
      </div>
    </div>
  );
};

export default App;
