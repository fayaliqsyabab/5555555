import 'package:flutter/material.dart';
import '../data.dart';
import '../main.dart';

class HomePage extends StatefulWidget {
  final void Function(String) onTapCategory;
  final void Function(Restaurant) onTapRestaurant;
  final VoidCallback onTapQuiz;
  final SavedState saved;
  const HomePage({super.key, required this.onTapCategory, required this.onTapRestaurant, required this.onTapQuiz, required this.saved});
  @override
  State<HomePage> createState() => _HomePageState();
}

class _HomePageState extends State<HomePage> {
  String _search = '';

  List<Restaurant> get _results {
    if (_search.isEmpty) return restaurants;
    final q = _search.toLowerCase();
    return restaurants.where((r) => r.name.toLowerCase().contains(q) || r.category.toLowerCase().contains(q) || r.area.toLowerCase().contains(q) || r.menu.any((m) => m.toLowerCase().contains(q))).toList();
  }

  @override
  Widget build(BuildContext context) {
    final isSearching = _search.isNotEmpty;
    return SafeArea(child: ListView(padding: EdgeInsets.zero, children: [
      // Top bar
      Padding(padding: const EdgeInsets.fromLTRB(20, 16, 20, 0), child: Row(children: [
        Container(width: 34, height: 34, decoration: BoxDecoration(color: kAccent, borderRadius: BorderRadius.circular(17)),
          child: const Center(child: Text('N', style: TextStyle(fontWeight: FontWeight.bold, fontSize: 13, color: Colors.white)))),
        const SizedBox(width: 10),
        const Text('Ngunyah di Depok', style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold, color: kAccent, fontStyle: FontStyle.italic)),
      ])),

      // Search
      Padding(padding: const EdgeInsets.fromLTRB(20, 14, 20, 0), child: TextField(
        onChanged: (v) => setState(() => _search = v),
        style: const TextStyle(fontSize: 13, color: kTextPrimary),
        decoration: InputDecoration(
          hintText: 'Cari kuliner atau tempat makan...', hintStyle: const TextStyle(color: kTextSec, fontSize: 13),
          prefixIcon: const Icon(Icons.search, size: 18, color: kTextSec),
          suffixIcon: _search.isNotEmpty ? GestureDetector(onTap: () => setState(() => _search = ''), child: const Icon(Icons.close, size: 16, color: kTextSec)) : null,
          filled: true, fillColor: kCard,
          contentPadding: const EdgeInsets.symmetric(vertical: 12),
          border: OutlineInputBorder(borderRadius: BorderRadius.circular(50), borderSide: BorderSide(color: kBorder)),
          enabledBorder: OutlineInputBorder(borderRadius: BorderRadius.circular(50), borderSide: BorderSide(color: kBorder)),
          focusedBorder: OutlineInputBorder(borderRadius: BorderRadius.circular(50), borderSide: BorderSide(color: kAccent)),
        ),
      )),

      if (!isSearching)
        // Kuis Kuliner banner
        Padding(padding: const EdgeInsets.fromLTRB(20, 22, 20, 0), child: GestureDetector(
          onTap: widget.onTapQuiz,
          child: Container(
            padding: const EdgeInsets.all(16),
            decoration: BoxDecoration(
              color: kCard,
              borderRadius: BorderRadius.circular(14), border: Border.all(color: kBorder),
            ),
            child: const Row(children: [
              Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                Text('Kuis Kuliner Depok', style: TextStyle(fontWeight: FontWeight.bold, fontSize: 14, color: kTextPrimary)),
                SizedBox(height: 4),
                Text('Ayo cari tau pengetahuan mu soal kuliner depok', style: TextStyle(fontSize: 12, color: kTextSec)),
              ])),
              Icon(Icons.chevron_right, color: kTextSec, size: 20),
            ]),
          ),
        )),

      if (isSearching) ...[
        // Search results
        Padding(padding: const EdgeInsets.fromLTRB(20, 16, 20, 8),
          child: Text('${_results.length} hasil ditemukan', style: const TextStyle(fontSize: 12, color: kTextSec))),
        ..._results.map((r) => _RestaurantTile(r: r, onTap: () => widget.onTapRestaurant(r), saved: widget.saved, onToggle: () => setState(() {}))),
        if (_results.isEmpty) const Padding(padding: EdgeInsets.all(40),
          child: Center(child: Text('Tidak ada hasil', style: TextStyle(color: kTextSec)))),
      ] else ...[
        // Kategori
        const Padding(padding: EdgeInsets.fromLTRB(20, 22, 20, 10), child: Text('Kategori', style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold, color: kTextPrimary))),
        SizedBox(height: 90, child: ListView.separated(
          scrollDirection: Axis.horizontal, padding: const EdgeInsets.symmetric(horizontal: 20),
          itemCount: categories.length, separatorBuilder: (_, __) => const SizedBox(width: 10),
          itemBuilder: (_, i) {
            final cat = categories[i];
            return GestureDetector(
              onTap: () => widget.onTapCategory(cat['name']!),
              child: Container(width: 82, decoration: BoxDecoration(color: kCard, borderRadius: BorderRadius.circular(14), border: Border.all(color: kBorder)),
                child: Column(mainAxisAlignment: MainAxisAlignment.center, children: [
                  Text(cat['icon']!, style: const TextStyle(fontSize: 26)),
                  const SizedBox(height: 5),
                  Text(cat['name']!, style: const TextStyle(fontSize: 11, fontWeight: FontWeight.w600, color: kTextPrimary)),
                ])),
            );
          },
        )),

        // Menu Andalan
        const Padding(padding: EdgeInsets.fromLTRB(20, 22, 20, 10), child: Text('Menu Andalan', style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold, color: kTextPrimary))),
        Padding(padding: const EdgeInsets.symmetric(horizontal: 20), child: Wrap(spacing: 8, runSpacing: 8,
          children: menuChips.map((c) => Container(
            padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 8),
            decoration: BoxDecoration(color: kCard, borderRadius: BorderRadius.circular(50), border: Border.all(color: kBorder)),
            child: Text(c, style: const TextStyle(fontSize: 12, color: kTextSec)),
          )).toList(),
        )),


        // Rekomendasi
        Padding(padding: const EdgeInsets.fromLTRB(20, 22, 20, 10), child: Row(children: [
          const Text('Rekomendasi Terdekat', style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold, color: kTextPrimary)),
          const Spacer(),
          GestureDetector(onTap: () => widget.onTapCategory(''),
            child: const Text('Lihat Semua', style: TextStyle(fontSize: 12, color: kAccent, fontWeight: FontWeight.w500))),
        ])),
        ...restaurants.take(6).map((r) => _RestaurantTile(r: r, onTap: () => widget.onTapRestaurant(r), saved: widget.saved, onToggle: () => setState(() {}))),
        const SizedBox(height: 16),
      ],
    ]));
  }
}

class _RestaurantTile extends StatelessWidget {
  final Restaurant r;
  final VoidCallback onTap;
  final SavedState saved;
  final VoidCallback onToggle;
  const _RestaurantTile({required this.r, required this.onTap, required this.saved, required this.onToggle});

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: onTap,
      child: Container(
        margin: const EdgeInsets.symmetric(horizontal: 20, vertical: 5),
        padding: const EdgeInsets.all(10),
        decoration: BoxDecoration(color: kCard, borderRadius: BorderRadius.circular(14)),
        child: Row(children: [
          ClipRRect(borderRadius: BorderRadius.circular(10),
            child: Image.network(r.image, width: 76, height: 66, fit: BoxFit.cover,
              errorBuilder: (_, __, ___) => Container(width: 76, height: 66, color: kCardLight, child: const Icon(Icons.restaurant, color: kTextSec)))),
          const SizedBox(width: 12),
          Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Row(children: [
              Expanded(child: Text(r.name, style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 13, color: kTextPrimary), maxLines: 1, overflow: TextOverflow.ellipsis)),
              const SizedBox(width: 6),
              statusBadge(r.status),
            ]),
            const SizedBox(height: 4),
            Row(children: [
              const Icon(Icons.location_on_outlined, size: 12, color: kTextSec),
              const SizedBox(width: 3),
              Text('${r.distance} km', style: const TextStyle(fontSize: 11, color: kTextSec)),
              const SizedBox(width: 6),
              Text('•', style: TextStyle(color: kTextSec, fontSize: 11)),
              const SizedBox(width: 6),
              Text(r.priceMax >= 50000 ? '\$\$\$' : r.priceMax >= 25000 ? '\$\$' : '\$', style: const TextStyle(fontSize: 11, color: kTextSec)),
            ]),
            const SizedBox(height: 4),
            Row(children: [
              const Icon(Icons.star_rounded, size: 14, color: Colors.amber),
              const SizedBox(width: 3),
              Text('${r.rating}', style: const TextStyle(fontSize: 12, fontWeight: FontWeight.w600, color: kTextPrimary)),
              const SizedBox(width: 4),
              Text('(${r.reviews}+ ulasan)', style: const TextStyle(fontSize: 11, color: kTextSec)),
              const Spacer(),
              GestureDetector(
                onTap: () { saved.toggle(r.id); onToggle(); },
                child: Icon(saved.isSaved(r.id) ? Icons.bookmark : Icons.bookmark_outline, size: 18, color: saved.isSaved(r.id) ? kAccent : kTextSec),
              ),
            ]),
          ])),
        ]),
      ),
    );
  }
}
