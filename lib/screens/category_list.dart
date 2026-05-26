import 'package:flutter/material.dart';
import '../data.dart';
import '../main.dart';

class CategoryListPage extends StatelessWidget {
  final String category;
  final void Function(Restaurant) onTapRestaurant;
  final SavedState saved;
  const CategoryListPage({super.key, required this.category, required this.onTapRestaurant, required this.saved});

  @override
  Widget build(BuildContext context) {
    final list = category.isEmpty ? restaurants : restaurants.where((r) => r.category == category).toList();
    return Scaffold(
      backgroundColor: kBg,
      appBar: AppBar(
        backgroundColor: kBg,
        title: Text(category.isEmpty ? 'Semua Restoran' : category, style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 17, color: kTextPrimary)),
        centerTitle: true,
        iconTheme: const IconThemeData(color: kTextPrimary),
      ),
      body: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
        Padding(padding: const EdgeInsets.fromLTRB(20, 4, 20, 16),
          child: Text('Menampilkan ${list.length} tempat makan terdekat', style: const TextStyle(fontSize: 12, color: kTextSec))),
        Expanded(child: GridView.builder(
          padding: const EdgeInsets.symmetric(horizontal: 16),
          gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(crossAxisCount: 2, mainAxisSpacing: 12, crossAxisSpacing: 12, childAspectRatio: 0.72),
          itemCount: list.length,
          itemBuilder: (_, i) => _GridCard(r: list[i], onTap: () => onTapRestaurant(list[i]), saved: saved),
        )),
      ]),
    );
  }
}

class _GridCard extends StatefulWidget {
  final Restaurant r;
  final VoidCallback onTap;
  final SavedState saved;
  const _GridCard({required this.r, required this.onTap, required this.saved});
  @override
  State<_GridCard> createState() => _GridCardState();
}

class _GridCardState extends State<_GridCard> {
  @override
  Widget build(BuildContext context) {
    final r = widget.r;
    return GestureDetector(
      onTap: widget.onTap,
      child: Container(
        decoration: BoxDecoration(color: kCard, borderRadius: BorderRadius.circular(14)),
        clipBehavior: Clip.antiAlias,
        child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
          Expanded(flex: 3, child: Stack(children: [
            Positioned.fill(child: Image.network(r.image, fit: BoxFit.cover,
              errorBuilder: (_, __, ___) => Container(color: kCardLight, child: const Center(child: Icon(Icons.restaurant, color: kTextSec))))),
            Positioned(top: 8, right: 8, child: GestureDetector(
              onTap: () { widget.saved.toggle(r.id); setState(() {}); },
              child: Container(width: 28, height: 28, decoration: BoxDecoration(color: Colors.black38, borderRadius: BorderRadius.circular(8)),
                child: Icon(widget.saved.isSaved(r.id) ? Icons.bookmark : Icons.bookmark_outline, size: 14, color: widget.saved.isSaved(r.id) ? kAccent : Colors.white70)),
            )),
          ])),
          Expanded(flex: 2, child: Padding(padding: const EdgeInsets.all(10), child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Text(r.name, style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 12, color: kTextPrimary), maxLines: 1, overflow: TextOverflow.ellipsis),
            const SizedBox(height: 3),
            Text(r.priceRange, style: const TextStyle(fontSize: 11, color: kAccent, fontWeight: FontWeight.w500)),
            const Spacer(),
            Row(children: [
              const Icon(Icons.access_time, size: 11, color: kTextSec), const SizedBox(width: 3),
              Text('${(r.distance * 8 + 5).round()} mnt', style: const TextStyle(fontSize: 10, color: kTextSec)),
              const Spacer(),
              const Icon(Icons.star_rounded, size: 12, color: Colors.amber), const SizedBox(width: 2),
              Text('${r.rating}', style: const TextStyle(fontSize: 11, fontWeight: FontWeight.w600, color: kTextPrimary)),
            ]),
          ]))),
        ]),
      ),
    );
  }
}
