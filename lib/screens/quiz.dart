import 'package:flutter/material.dart';
import '../data.dart';
import '../main.dart';

class QuizPage extends StatefulWidget {
  const QuizPage({super.key});
  @override
  State<QuizPage> createState() => _QuizPageState();
}

class _QuizPageState extends State<QuizPage> {
  late List<QuizQuestion> _questions;
  int _current = 0;
  int? _selected;
  bool _answered = false;
  int _score = 0;
  bool _done = false;

  @override
  void initState() {
    super.initState();
    _questions = List.from(quizQuestions)..shuffle();
  }

  QuizQuestion get _q => _questions[_current];

  void _select(int i) {
    if (_answered) return;
    setState(() { _selected = i; _answered = true; if (i == _q.correctIndex) _score++; });
  }

  void _next() {
    if (!_answered) return;
    if (_current + 1 >= _questions.length) {
      setState(() => _done = true);
    } else {
      setState(() { _current++; _selected = null; _answered = false; });
    }
  }

  void _retry() => setState(() { _questions.shuffle(); _current = 0; _selected = null; _answered = false; _score = 0; _done = false; });

  @override
  Widget build(BuildContext context) {
    if (_done) return _scoreScreen();
    final progress = (_current + 1) / _questions.length;
    return Scaffold(
      backgroundColor: kBg,
      appBar: AppBar(
        backgroundColor: kBg, iconTheme: const IconThemeData(color: kTextPrimary),
        title: const Text('Kuis Kuliner', style: TextStyle(fontWeight: FontWeight.bold, color: kAccent, fontSize: 17)),
        centerTitle: true,
        actions: [Padding(padding: const EdgeInsets.only(right: 16), child: Row(mainAxisSize: MainAxisSize.min, children: [
          const Text('🔥', style: TextStyle(fontSize: 16)), const SizedBox(width: 4),
          Text('$_score', style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 14, color: kTextPrimary)),
        ]))],
      ),
      body: Column(children: [
        Padding(padding: const EdgeInsets.fromLTRB(20, 4, 20, 0), child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
          Text('Soal ${_current + 1} dari ${_questions.length}', style: const TextStyle(fontSize: 12, color: kTextSec)),
          const SizedBox(height: 8),
          ClipRRect(borderRadius: BorderRadius.circular(4),
            child: LinearProgressIndicator(value: progress, backgroundColor: kCard, color: kAccent, minHeight: 6)),
        ])),
        Expanded(child: SingleChildScrollView(padding: const EdgeInsets.all(20), child: Column(children: [
          // Question card
          Container(
            decoration: BoxDecoration(color: kCard, borderRadius: BorderRadius.circular(16)),
            padding: const EdgeInsets.all(16),
            width: double.infinity,
            child: Text(_q.question, style: const TextStyle(fontSize: 15, fontWeight: FontWeight.bold, height: 1.4, color: kTextPrimary)),
          ),
          const SizedBox(height: 16),
          // Options
          ...List.generate(4, (i) {
            final labels = ['A', 'B', 'C', 'D'];
            final isSelected = _selected == i;
            final isCorrect = i == _q.correctIndex;
            Color bgColor = kCard;
            Color borderColor = kBorder;
            Color textColor = kTextSec;
            if (_answered) {
              if (isCorrect) { bgColor = kGreen.withValues(alpha: 0.2); borderColor = kGreen; textColor = kGreen; }
              else if (isSelected && !isCorrect) { bgColor = kRed.withValues(alpha: 0.2); borderColor = kRed; textColor = kRed; }
            } else if (isSelected) { bgColor = kAccent; borderColor = kAccent; textColor = Colors.white; }
            return Padding(padding: const EdgeInsets.only(bottom: 10), child: GestureDetector(
              onTap: () => _select(i),
              child: Container(
                width: double.infinity, padding: const EdgeInsets.symmetric(horizontal: 18, vertical: 14),
                decoration: BoxDecoration(color: bgColor, borderRadius: BorderRadius.circular(14), border: Border.all(color: borderColor)),
                child: Row(children: [
                  Expanded(child: Text('${labels[i]}. ${_q.options[i]}', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w500, color: textColor))),
                  if (_answered && isCorrect) Icon(Icons.check_circle, size: 18, color: kGreen),
                  if (_answered && isSelected && !isCorrect) Icon(Icons.cancel, size: 18, color: kRed),
                ]),
              ),
            ));
          }),
          // Explanation
          if (_answered) Container(
            width: double.infinity, margin: const EdgeInsets.only(top: 6),
            padding: const EdgeInsets.all(14),
            decoration: BoxDecoration(color: kAccent.withValues(alpha: 0.1), borderRadius: BorderRadius.circular(12), border: Border.all(color: kAccent.withValues(alpha: 0.3))),
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              const Text('💡 Penjelasan:', style: TextStyle(fontSize: 12, fontWeight: FontWeight.bold, color: kAccent)),
              const SizedBox(height: 4),
              Text(_q.explanation, style: const TextStyle(fontSize: 12, color: kTextSec, height: 1.4)),
            ]),
          ),
        ]))),
        Padding(padding: const EdgeInsets.fromLTRB(20, 0, 20, 24), child: SizedBox(width: double.infinity, child: ElevatedButton(
          onPressed: _answered ? _next : null,
          style: ElevatedButton.styleFrom(
            backgroundColor: _answered ? kAccent : kCard, foregroundColor: _answered ? Colors.white : kTextSec,
            disabledBackgroundColor: kCard, disabledForegroundColor: kTextSec,
            padding: const EdgeInsets.symmetric(vertical: 16), shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(50))),
          child: Text(_current + 1 >= _questions.length ? 'Lihat Hasil' : 'Selanjutnya', style: const TextStyle(fontWeight: FontWeight.bold)),
        ))),
      ]),
    );
  }

  Widget _scoreScreen() {
    final pct = (_score / _questions.length * 100).round();
    final emoji = pct >= 80 ? '🎉' : pct >= 50 ? '👏' : '💪';
    final msg = pct >= 80 ? 'Luar biasa! Kamu pakar kuliner Depok!' : pct >= 50 ? 'Bagus! Terus eksplorasi Depok!' : 'Jangan menyerah! Coba lagi!';
    return Scaffold(backgroundColor: kBg, body: Center(child: Padding(padding: const EdgeInsets.all(32),
      child: Column(mainAxisSize: MainAxisSize.min, children: [
        Text(emoji, style: const TextStyle(fontSize: 56)),
        const SizedBox(height: 20),
        Container(width: 100, height: 100,
          decoration: const BoxDecoration(color: kAccent, shape: BoxShape.circle),
          child: Column(mainAxisAlignment: MainAxisAlignment.center, children: [
            Text('$_score', style: const TextStyle(fontSize: 28, fontWeight: FontWeight.bold, color: Colors.white)),
            Text('dari ${_questions.length}', style: const TextStyle(fontSize: 11, color: Colors.white70)),
          ])),
        const SizedBox(height: 20),
        Text('Skor: $pct%', style: const TextStyle(fontSize: 20, fontWeight: FontWeight.bold, color: kTextPrimary)),
        const SizedBox(height: 8),
        Text(msg, style: const TextStyle(fontSize: 13, color: kTextSec), textAlign: TextAlign.center),
        const SizedBox(height: 24),
        ElevatedButton.icon(onPressed: _retry, icon: const Icon(Icons.refresh, size: 18),
          label: const Text('Coba Lagi', style: TextStyle(fontWeight: FontWeight.bold)),
          style: ElevatedButton.styleFrom(backgroundColor: kAccent, foregroundColor: Colors.white,
            padding: const EdgeInsets.symmetric(horizontal: 32, vertical: 14), shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(50)))),
        const SizedBox(height: 12),
        TextButton(onPressed: () => Navigator.pop(context), child: const Text('Kembali', style: TextStyle(color: kTextSec))),
      ]))));
  }
}
