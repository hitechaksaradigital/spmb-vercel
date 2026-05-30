import { useState, useEffect, useCallback, useRef } from 'react';
import {
  Clock,
  PlayCircle,
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  CheckCircle,
  BookOpen,
  Star,
  Timer,
  Send,
  Trophy,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { examQuestions, EXAM_DURATION } from '@/lib/mockData';

export default function UjianPage() {
  const { ujian, startExam, submitExam, navigate } = useApp();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [timeLeft, setTimeLeft] = useState(EXAM_DURATION);
  const [showConfirm, setShowConfirm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const hasAutoSubmittedRef = useRef(false);

  const isExamActive = ujian?.status_ujian === 'sedang_mengerjakan';
  const isExamDone = ujian?.status_ujian === 'selesai';

  // Timer
  useEffect(() => {
    if (isExamActive && timeLeft > 0 && !isSubmitting) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            if (timerRef.current) clearInterval(timerRef.current);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isExamActive, timeLeft, isSubmitting]);

  // Auto-submit when time runs out
  useEffect(() => {
    if (isExamActive && timeLeft === 0 && !hasAutoSubmittedRef.current && !isSubmitting) {
      hasAutoSubmittedRef.current = true;
      handleSubmitExam();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeLeft, isExamActive, isSubmitting]);

  const calculateScore = useCallback(() => {
    let correct = 0;
    examQuestions.forEach((q) => {
      if (answers[String(q.id)] === q.correctAnswer) {
        correct++;
      }
    });
    return Math.round((correct / examQuestions.length) * 100);
  }, [answers]);

  const handleSubmitExam = useCallback(async () => {
    if (isSubmitting) return;
    
    setIsSubmitting(true);
    if (timerRef.current) clearInterval(timerRef.current);
    
    const score = calculateScore();
    await submitExam(answers, score);
    
    setIsSubmitting(false);
  }, [answers, calculateScore, submitExam, isSubmitting]);

  const handleStartExam = async () => {
    await startExam();
  };

  const handleAnswer = (questionId: number, optionIndex: number) => {
    setAnswers((prev) => ({ ...prev, [String(questionId)]: optionIndex }));
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const answeredCount = Object.keys(answers).length;
  const totalQuestions = examQuestions.length;
  const question = examQuestions[currentQuestion];
  const timeWarning = timeLeft < 300; // 5 minutes warning

  // Exam completed view
  if (isExamDone) {
    const score = ujian?.nilai_ujian || 0;
    const passed = score >= 60;

    return (
      <div className="animate-fadeIn">
        <div className="bg-white rounded-2xl border border-slate-100 p-8 text-center max-w-lg mx-auto">
          <div className={`inline-flex h-24 w-24 items-center justify-center rounded-full mb-6 ${
            passed ? 'bg-emerald-100' : 'bg-amber-100'
          }`}>
            <Trophy className={`h-12 w-12 ${passed ? 'text-emerald-600' : 'text-amber-600'}`} />
          </div>

          <h2 className="text-2xl font-extrabold text-slate-900 mb-2">Ujian Selesai!</h2>
          <p className="text-slate-500 mb-6">Terima kasih telah mengerjakan ujian seleksi.</p>

          <div className={`inline-flex items-center gap-3 px-8 py-4 rounded-2xl mb-6 ${
            passed ? 'bg-emerald-50 border border-emerald-200' : 'bg-amber-50 border border-amber-200'
          }`}>
            <Star className={`h-6 w-6 ${passed ? 'text-emerald-600' : 'text-amber-600'}`} />
            <div className="text-left">
              <p className="text-sm text-slate-500">Nilai Anda</p>
              <p className={`text-3xl font-extrabold ${passed ? 'text-emerald-700' : 'text-amber-700'}`}>
                {score}<span className="text-lg">/100</span>
              </p>
            </div>
          </div>

          <div className="bg-slate-50 rounded-xl p-4 mb-6 text-sm text-slate-600">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <p className="text-slate-400">Soal Dijawab</p>
                <p className="font-bold text-slate-900">{totalQuestions}/{totalQuestions}</p>
              </div>
              <div>
                <p className="text-slate-400">Status</p>
                <p className={`font-bold ${passed ? 'text-emerald-600' : 'text-amber-600'}`}>
                  {passed ? 'LULUS' : 'TIDAK LULUS'}
                </p>
              </div>
            </div>
          </div>

          <button
            onClick={() => navigate('pengumuman')}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-primary-600 to-primary-700 text-white font-semibold px-6 py-3 rounded-xl shadow-lg shadow-primary-200 hover:shadow-xl transition-all active:scale-95"
          >
            Lihat Pengumuman
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    );
  }

  // Pre-exam view
  if (!isExamActive) {
    return (
      <div className="animate-fadeIn">
        <div className="mb-6">
          <h1 className="text-2xl font-extrabold text-slate-900">Ujian Seleksi Online (CBT)</h1>
          <p className="text-sm text-slate-500 mt-1">Tes akademis dan keagamaan untuk seleksi calon santri baru.</p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-100 p-6 sm:p-8 max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <div className="inline-flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-purple-600 shadow-xl shadow-purple-200 mb-4">
              <BookOpen className="h-10 w-10 text-white" />
            </div>
            <h2 className="text-xl font-extrabold text-slate-900">Petunjuk Ujian</h2>
          </div>

          <div className="space-y-4 mb-8">
            {[
              { icon: Clock, text: `Durasi ujian: ${EXAM_DURATION / 60} menit` },
              { icon: BookOpen, text: `Jumlah soal: ${totalQuestions} soal pilihan ganda` },
              { icon: Star, text: 'Materi: Akademis (Matematika, B. Indonesia, IPA) dan Keagamaan' },
              { icon: CheckCircle, text: 'Nilai minimum kelulusan: 60/100' },
              { icon: AlertTriangle, text: 'Ujian akan otomatis dikirim ketika waktu habis' },
              { icon: Timer, text: 'Pastikan koneksi internet stabil selama ujian' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.text} className="flex items-start gap-3 p-3 rounded-xl bg-slate-50">
                  <Icon className="h-5 w-5 text-primary-500 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-slate-700">{item.text}</span>
                </div>
              );
            })}
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-8">
            <div className="flex items-start gap-2">
              <AlertTriangle className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-amber-800">Perhatian!</p>
                <p className="text-xs text-amber-600 mt-1">
                  Setelah memulai ujian, timer akan berjalan dan tidak bisa dihentikan. Pastikan Anda siap sebelum memulai.
                </p>
              </div>
            </div>
          </div>

          <button
            onClick={handleStartExam}
            className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 text-white font-bold py-4 rounded-xl shadow-xl shadow-purple-200 transition-all hover:shadow-2xl active:scale-[0.98] text-lg"
          >
            <PlayCircle className="h-6 w-6" />
            Mulai Ujian
          </button>
        </div>
      </div>
    );
  }

  // Active exam view
  return (
    <div className="animate-fadeIn">
      {/* Confirm Dialog */}
      {showConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setShowConfirm(false)} />
          <div className="relative bg-white rounded-2xl p-6 shadow-2xl max-w-sm w-full animate-fadeIn">
            <div className="text-center">
              <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-amber-100 mb-4">
                <AlertTriangle className="h-7 w-7 text-amber-600" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Kirim Jawaban?</h3>
              <p className="text-sm text-slate-500 mb-2">
                Anda telah menjawab <b>{answeredCount}</b> dari <b>{totalQuestions}</b> soal.
              </p>
              {answeredCount < totalQuestions && (
                <p className="text-xs text-amber-600 mb-4">
                  ⚠️ Masih ada {totalQuestions - answeredCount} soal yang belum dijawab!
                </p>
              )}
              <div className="flex gap-3 mt-4">
                <button
                  onClick={() => setShowConfirm(false)}
                  disabled={isSubmitting}
                  className="flex-1 px-4 py-2.5 border border-slate-200 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-50 transition-all disabled:opacity-50"
                >
                  Kembali
                </button>
                <button
                  onClick={() => {
                    setShowConfirm(false);
                    handleSubmitExam();
                  }}
                  disabled={isSubmitting}
                  className="flex-1 px-4 py-2.5 bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-xl text-sm font-semibold shadow-lg hover:shadow-xl transition-all active:scale-95 disabled:opacity-50"
                >
                  {isSubmitting ? 'Mengirim...' : 'Ya, Kirim'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Timer Bar */}
      <div className={`sticky top-0 lg:top-0 z-20 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 py-3 mb-6 border-b backdrop-blur-xl ${
        timeWarning ? 'bg-red-50/90 border-red-200' : 'bg-white/90 border-slate-100'
      }`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`flex items-center gap-2 px-4 py-2 rounded-xl font-mono text-lg font-bold ${
              timeWarning ? 'bg-red-100 text-red-700 animate-pulse-slow' : 'bg-primary-50 text-primary-700'
            }`}>
              <Timer className="h-5 w-5" />
              {formatTime(timeLeft)}
            </div>
            <span className="text-sm text-slate-500 hidden sm:block">
              Soal {currentQuestion + 1}/{totalQuestions}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-sm text-slate-500">
              {answeredCount}/{totalQuestions} dijawab
            </span>
            <button
              onClick={() => setShowConfirm(true)}
              disabled={isSubmitting}
              className="flex items-center gap-2 bg-gradient-to-r from-primary-600 to-primary-700 text-white text-sm font-semibold px-4 py-2 rounded-xl shadow hover:shadow-lg transition-all active:scale-95 disabled:opacity-50"
            >
              <Send className="h-4 w-4" />
              <span className="hidden sm:inline">Kirim Jawaban</span>
            </button>
          </div>
        </div>

        {/* Progress bar */}
        <div className="h-1 bg-slate-200 rounded-full mt-3 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-primary-500 to-emerald-500 rounded-full transition-all duration-300"
            style={{ width: `${(answeredCount / totalQuestions) * 100}%` }}
          />
        </div>
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        {/* Question */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-2xl border border-slate-100 p-6 sm:p-8">
            {/* Category badge */}
            <div className="flex items-center gap-2 mb-4">
              <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${
                question.category === 'akademis'
                  ? 'bg-blue-50 text-blue-700 border border-blue-200'
                  : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
              }`}>
                {question.category === 'akademis' ? '📚 Akademis' : '🕌 Keagamaan'}
              </span>
              <span className="text-xs text-slate-400">Soal #{question.id}</span>
            </div>

            {/* Question text */}
            <h2 className="text-lg font-bold text-slate-900 mb-6 leading-relaxed">
              {question.question}
            </h2>

            {/* Options */}
            <div className="space-y-3">
              {question.options.map((option, i) => {
                const isSelected = answers[String(question.id)] === i;
                const optionLetter = String.fromCharCode(65 + i); // A, B, C, D

                return (
                  <button
                    key={i}
                    onClick={() => handleAnswer(question.id, i)}
                    className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 text-left transition-all ${
                      isSelected
                        ? 'border-primary-400 bg-primary-50 shadow-sm'
                        : 'border-slate-100 hover:border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <div className={`flex h-10 w-10 items-center justify-center rounded-xl text-sm font-bold flex-shrink-0 ${
                      isSelected
                        ? 'bg-primary-600 text-white'
                        : 'bg-slate-100 text-slate-500'
                    }`}>
                      {optionLetter}
                    </div>
                    <span className={`text-sm ${isSelected ? 'text-primary-900 font-medium' : 'text-slate-700'}`}>
                      {option}
                    </span>
                    {isSelected && (
                      <CheckCircle className="h-5 w-5 text-primary-600 ml-auto flex-shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-slate-100">
              <button
                onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
                disabled={currentQuestion === 0}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-medium text-slate-600 hover:bg-slate-50 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="h-4 w-4" />
                Sebelumnya
              </button>

              <span className="text-sm font-medium text-slate-400">
                {currentQuestion + 1} / {totalQuestions}
              </span>

              <button
                onClick={() => setCurrentQuestion(Math.min(totalQuestions - 1, currentQuestion + 1))}
                disabled={currentQuestion === totalQuestions - 1}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-medium text-slate-600 hover:bg-slate-50 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Selanjutnya
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Question Map */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl border border-slate-100 p-5 sticky top-24">
            <h3 className="font-bold text-slate-900 mb-4 text-sm">Navigasi Soal</h3>
            <div className="grid grid-cols-5 gap-2">
              {examQuestions.map((q, i) => {
                const isAnswered = answers[String(q.id)] !== undefined;
                const isCurrent = i === currentQuestion;
                return (
                  <button
                    key={q.id}
                    onClick={() => setCurrentQuestion(i)}
                    className={`h-10 w-full rounded-lg text-xs font-bold transition-all ${
                      isCurrent
                        ? 'bg-primary-600 text-white shadow-lg shadow-primary-200'
                        : isAnswered
                        ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'
                        : 'bg-slate-100 text-slate-400 hover:bg-slate-200'
                    }`}
                  >
                    {i + 1}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 pt-4 border-t border-slate-100 space-y-2 text-xs">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded bg-primary-600" />
                <span className="text-slate-500">Soal Aktif</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded bg-emerald-100" />
                <span className="text-slate-500">Sudah Dijawab</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded bg-slate-100" />
                <span className="text-slate-500">Belum Dijawab</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
