'use client';

import { useState, useRef, useCallback } from 'react';
import ChickSVG from '@/components/ChickSVG';

type Subject = '국어' | '영어' | '수학' | '과학' | '역사';
type TabType = 'concepts' | 'similar' | 'blanks';

interface KeyConcept {
  concept: string;
  explanation: string;
}

interface SimilarProblem {
  number: number;
  question: string;
  choices?: string[];
  answer: string;
  explanation: string;
}

interface FillInBlank {
  number: number;
  sentence: string;
  answer: string;
  hint: string;
}

interface AnalysisResult {
  topic: string;
  analysis: string;
  keyConcepts: KeyConcept[];
  unitSummary: string;
  similarProblems: SimilarProblem[];
  fillInBlanks: FillInBlank[];
}

const SUBJECTS: { name: Subject; emoji: string; color: string; activeColor: string }[] = [
  { name: '국어', emoji: '📖', color: 'bg-pink-100 text-pink-700 border-pink-300', activeColor: 'bg-pink-500 text-white border-pink-500' },
  { name: '영어', emoji: '🌍', color: 'bg-emerald-100 text-emerald-700 border-emerald-300', activeColor: 'bg-emerald-500 text-white border-emerald-500' },
  { name: '수학', emoji: '📐', color: 'bg-amber-100 text-amber-700 border-amber-300', activeColor: 'bg-amber-500 text-white border-amber-500' },
  { name: '과학', emoji: '🔬', color: 'bg-violet-100 text-violet-700 border-violet-300', activeColor: 'bg-violet-500 text-white border-violet-500' },
  { name: '역사', emoji: '🏛️', color: 'bg-orange-100 text-orange-700 border-orange-300', activeColor: 'bg-orange-500 text-white border-orange-500' },
];

const PROBLEM_COUNTS = [1, 3, 5, 10, 15, 20];

export default function Home() {
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
  const [problemCount, setProblemCount] = useState<number>(5);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [activeTab, setActiveTab] = useState<TabType>('concepts');
  const [error, setError] = useState<string | null>(null);
  const [shownAnswers, setShownAnswers] = useState<Set<number>>(new Set());
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageSelect = (file: File) => {
    if (!file.type.startsWith('image/')) {
      setError('이미지 파일만 업로드 가능합니다.');
      return;
    }
    setImageFile(file);
    setError(null);
    setResult(null);
    const reader = new FileReader();
    reader.onload = (e) => setImagePreview(e.target?.result as string);
    reader.readAsDataURL(file);
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleImageSelect(file);
  }, []);

  const handleAnalyze = async () => {
    if (!imageFile || !selectedSubject) {
      setError('과목과 이미지를 모두 선택해주세요.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setResult(null);
    setShownAnswers(new Set());

    try {
      const reader = new FileReader();
      const imageBase64 = await new Promise<string>((resolve, reject) => {
        reader.onload = (e) => resolve(e.target?.result as string);
        reader.onerror = reject;
        reader.readAsDataURL(imageFile);
      });

      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageBase64, subject: selectedSubject, problemCount }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || '분석 실패');
      setResult(data);
      setActiveTab('concepts');
    } catch (err) {
      setError(err instanceof Error ? err.message : '오류가 발생했습니다.');
    } finally {
      setIsLoading(false);
    }
  };

  const toggleAnswer = (idx: number) => {
    setShownAnswers(prev => {
      const next = new Set(prev);
      next.has(idx) ? next.delete(idx) : next.add(idx);
      return next;
    });
  };

  return (
    <div className="relative min-h-screen z-10">
      {/* 햇살 배경 장식 */}
      <div className="sun-ray sun-ray-1" />
      <div className="sun-ray sun-ray-2" />
      <div className="sun-ray sun-ray-3" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 py-8">
        {/* 헤더 */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-4 mb-2">
            <div className="chick-float">
              <ChickSVG size={85} />
            </div>
            <div>
              <h1 className="text-3xl font-black text-amber-700 drop-shadow-sm">
                홍다혜의 오답노트
              </h1>
              <p className="text-amber-500 font-semibold text-sm mt-1">
                🐣 문제 사진을 올리면 AI가 유사 문제를 만들어드려요!
              </p>
            </div>
            <div className="chick-float" style={{ animationDelay: '1.2s' }}>
              <ChickSVG size={85} />
            </div>
          </div>
        </div>

        {/* 과목 선택 */}
        <div className="card-pastel p-5 mb-5">
          <h2 className="text-base font-bold text-amber-700 mb-3 flex items-center gap-2">
            <span className="text-xl">📚</span> 과목 선택
          </h2>
          <div className="flex flex-wrap gap-3 justify-center">
            {SUBJECTS.map((s) => (
              <button
                key={s.name}
                onClick={() => setSelectedSubject(s.name)}
                className={`btn-subject px-5 py-2.5 border-2 text-sm font-bold transition-all ${
                  selectedSubject === s.name ? s.activeColor : s.color
                }`}
              >
                {s.emoji} {s.name}
              </button>
            ))}
          </div>
        </div>

        {/* 문제 개수 선택 */}
        <div className="card-pastel p-5 mb-5">
          <h2 className="text-base font-bold text-amber-700 mb-3 flex items-center gap-2">
            <span className="text-xl">🔢</span> 생성할 문제 개수
          </h2>
          <div className="flex flex-wrap gap-2 justify-center">
            {PROBLEM_COUNTS.map((count) => (
              <button
                key={count}
                onClick={() => setProblemCount(count)}
                className={`px-4 py-2 rounded-full text-sm font-bold border-2 transition-all ${
                  problemCount === count
                    ? 'bg-amber-400 text-white border-amber-400 shadow-md scale-105'
                    : 'bg-white text-amber-600 border-amber-200 hover:border-amber-400'
                }`}
              >
                {count}개
              </button>
            ))}
          </div>
        </div>

        {/* 이미지 업로드 */}
        <div className="card-pastel p-5 mb-5">
          <h2 className="text-base font-bold text-amber-700 mb-3 flex items-center gap-2">
            <span className="text-xl">📷</span> 문제 사진 업로드
          </h2>
          <div
            onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all ${
              isDragging
                ? 'border-amber-400 bg-amber-50'
                : 'border-amber-200 hover:border-amber-400 hover:bg-amber-50/50'
            }`}
          >
            {imagePreview ? (
              <div className="flex flex-col items-center gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={imagePreview} alt="업로드된 문제" className="max-h-48 rounded-xl shadow-md object-contain" />
                <p className="text-sm text-amber-600 font-medium">클릭하여 다른 사진으로 변경</p>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-2">
                <span className="text-5xl">🐥</span>
                <p className="text-amber-600 font-bold">문제 사진을 여기에 끌어다 놓거나 클릭하세요</p>
                <p className="text-amber-400 text-sm">JPG, PNG, WEBP 지원</p>
              </div>
            )}
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => { if (e.target.files?.[0]) handleImageSelect(e.target.files[0]); }}
          />
        </div>

        {/* 에러 메시지 */}
        {error && (
          <div className="bg-red-50 border-2 border-red-200 rounded-xl p-4 mb-5 text-red-600 text-sm font-medium flex items-center gap-2">
            <span>⚠️</span> {error}
          </div>
        )}

        {/* 문제 생성하기 버튼 */}
        <button
          onClick={handleAnalyze}
          disabled={isLoading || !imageFile || !selectedSubject}
          className="btn-chick w-full py-4 text-lg mb-8 flex items-center justify-center gap-3"
        >
          {isLoading ? (
            <>
              <span className="inline-block w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              AI가 문제를 생성하고 있어요... 🐣
            </>
          ) : (
            <>
              <span className="text-2xl">🐥</span>
              문제 생성하기
              <span className="text-2xl">🐥</span>
            </>
          )}
        </button>

        {/* 결과 영역 */}
        {result && (
          <div className="card-pastel p-6">
            {/* 주제 배너 */}
            <div className="bg-gradient-to-r from-amber-400 to-yellow-300 rounded-2xl p-4 mb-5 text-white text-center">
              <p className="text-xs font-semibold opacity-80 mb-1">분석된 주제</p>
              <h3 className="text-xl font-black text-amber-900">📌 {result.topic}</h3>
              <p className="text-sm mt-2 text-amber-800 opacity-90">{result.analysis}</p>
            </div>

            {/* 탭 */}
            <div className="flex gap-2 mb-5 bg-amber-50 p-1.5 rounded-2xl">
              {[
                { key: 'concepts' as TabType, label: '📚 개념 분석', desc: `핵심 ${result.keyConcepts?.length || 0}개` },
                { key: 'similar' as TabType, label: '📝 유사 문제', desc: `${result.similarProblems?.length || 0}문제` },
                { key: 'blanks' as TabType, label: '🔳 빈칸 뚫기', desc: `${result.fillInBlanks?.length || 0}문제` },
              ].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-all ${
                    activeTab === tab.key
                      ? 'bg-amber-400 text-white shadow-md'
                      : 'text-amber-600 hover:bg-amber-100'
                  }`}
                >
                  {tab.label}
                  <span className={`block text-xs font-normal ${activeTab === tab.key ? 'text-amber-100' : 'text-amber-400'}`}>
                    {tab.desc}
                  </span>
                </button>
              ))}
            </div>

            {/* 개념 분석 탭 */}
            {activeTab === 'concepts' && (
              <div className="space-y-4">
                <div className="bg-amber-50 rounded-xl p-4">
                  <h4 className="font-bold text-amber-700 mb-2 flex items-center gap-2">
                    <span>📋</span> 단원 핵심 요약
                  </h4>
                  <p className="text-gray-700 text-sm leading-relaxed">{result.unitSummary}</p>
                </div>
                <div>
                  <h4 className="font-bold text-amber-700 mb-3 flex items-center gap-2">
                    <span>🔑</span> 핵심 개념
                  </h4>
                  <div className="space-y-3">
                    {result.keyConcepts?.map((kc, i) => (
                      <div key={i} className="question-card p-4">
                        <p className="font-bold text-amber-700 text-sm mb-1">
                          <span className="bg-amber-100 text-amber-600 rounded-full w-6 h-6 inline-flex items-center justify-center text-xs mr-2 font-black">{i + 1}</span>
                          {kc.concept}
                        </p>
                        <p className="text-gray-600 text-sm pl-8">{kc.explanation}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* 유사 문제 탭 */}
            {activeTab === 'similar' && (
              <div className="space-y-4">
                {result.similarProblems?.map((prob, i) => (
                  <div key={i} className="bg-white rounded-2xl p-4 shadow-sm border border-amber-100">
                    <div className="flex items-start gap-3 mb-3">
                      <span className="bg-amber-400 text-white rounded-full w-7 h-7 flex items-center justify-center text-sm font-black shrink-0">
                        {prob.number}
                      </span>
                      <p className="text-gray-800 font-medium text-sm leading-relaxed">{prob.question}</p>
                    </div>
                    {prob.choices && prob.choices.length > 0 && (
                      <div className="grid grid-cols-1 gap-1.5 mb-3 pl-10">
                        {prob.choices.map((choice, ci) => (
                          <div key={ci} className="text-gray-700 text-sm bg-gray-50 rounded-lg px-3 py-1.5">
                            {choice}
                          </div>
                        ))}
                      </div>
                    )}
                    <div className="pl-10">
                      <button
                        onClick={() => toggleAnswer(i)}
                        className="text-xs bg-amber-100 text-amber-700 rounded-full px-3 py-1 font-semibold hover:bg-amber-200 transition-colors"
                      >
                        {shownAnswers.has(i) ? '정답 숨기기' : '정답 확인하기'} 🐥
                      </button>
                      {shownAnswers.has(i) && (
                        <div className="mt-2 bg-green-50 rounded-xl p-3 border border-green-200">
                          <p className="text-green-700 font-bold text-sm">정답: {prob.answer}</p>
                          <p className="text-green-600 text-xs mt-1">{prob.explanation}</p>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* 빈칸 뚫기 탭 */}
            {activeTab === 'blanks' && (
              <div className="space-y-3">
                <p className="text-amber-500 text-xs font-medium text-center mb-4">
                  💡 정답을 확인하려면 문제 번호를 클릭하세요
                </p>
                {result.fillInBlanks?.map((item, i) => (
                  <div key={i} className="bg-white rounded-2xl p-4 shadow-sm border border-amber-100">
                    <div className="flex items-start gap-3">
                      <button
                        onClick={() => toggleAnswer(i + 100)}
                        className="bg-amber-400 text-white rounded-full w-7 h-7 flex items-center justify-center text-sm font-black shrink-0 hover:bg-amber-500 transition-colors"
                      >
                        {item.number}
                      </button>
                      <div className="flex-1">
                        <p className="text-gray-800 text-sm leading-relaxed mb-2">
                          {item.sentence.replace(/___/g, '  ___  ')}
                        </p>
                        {shownAnswers.has(i + 100) && (
                          <div className="bg-yellow-50 rounded-xl p-3 border border-yellow-200">
                            <p className="text-yellow-700 font-bold text-sm">정답: {item.answer}</p>
                            <p className="text-yellow-600 text-xs mt-1">💡 {item.hint}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* 푸터 */}
        <p className="text-center text-amber-400 text-xs mt-8 font-medium">
          🤖 GPT-4o Vision으로 분석 · 홍다혜의 오답노트 © 2026 🐣
        </p>
      </div>
    </div>
  );
}
