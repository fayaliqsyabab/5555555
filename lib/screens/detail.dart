import 'package:flutter/material.dart';
import '../data.dart';
import '../main.dart';

import 'package:url_launcher/url_launcher.dart';

class DetailPage extends StatefulWidget {
  final Restaurant restaurant;
  final SavedState saved;
  const DetailPage({super.key, required this.restaurant, required this.saved});
  @override
  State<DetailPage> createState() => _DetailPageState();
}

class _DetailPageState extends State<DetailPage> {
  Future<void> _openMaps() async {
    final query = Uri.encodeComponent('${widget.restaurant.name} Depok');
    final url = Uri.parse('https://www.google.com/maps/search/?api=1&query=$query');
    if (!await launchUrl(url)) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          const SnackBar(content: Text('Gagal membuka Google Maps')),
        );
      }
    }
  }

  @override
  Widget build(BuildContext context) {
    final r = widget.restaurant;
    final isSaved = widget.saved.isSaved(r.id);
    return Scaffold(
      backgroundColor: kBg,
      body: Stack(children: [
        SingleChildScrollView(child: Column(children: [
          SizedBox(height: 280, width: double.infinity,
            child: Image.network(r.image, fit: BoxFit.cover,
              errorBuilder: (_, __, ___) => Container(color: kCardLight, child: const Center(child: Icon(Icons.restaurant, size: 48, color: kTextSec))))),
          Transform.translate(offset: const Offset(0, -24), child: Container(
            width: double.infinity,
            decoration: const BoxDecoration(color: kBg, borderRadius: BorderRadius.vertical(top: Radius.circular(24))),
            padding: const EdgeInsets.fromLTRB(20, 24, 20, 100),
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              Row(children: [
                Expanded(child: Text(r.name, style: const TextStyle(fontSize: 20, fontWeight: FontWeight.bold, color: kTextPrimary))),
                Container(padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 5),
                  decoration: BoxDecoration(color: kAccent.withValues(alpha: 0.15), borderRadius: BorderRadius.circular(10)),
                  child: Row(mainAxisSize: MainAxisSize.min, children: [
                    const Icon(Icons.star_rounded, size: 15, color: kAccent), const SizedBox(width: 3),
                    Text('${r.rating}', style: const TextStyle(color: kAccent, fontWeight: FontWeight.bold, fontSize: 13)),
                  ])),
              ]),
              const SizedBox(height: 14),
              Wrap(spacing: 8, runSpacing: 8, children: [
                _chip(Icons.access_time, '${r.status == "BUKA" ? "Buka" : "Tutup"} (${r.hours})'),
                _chip(Icons.payments_outlined, r.priceRange),
                _chip(Icons.location_on_outlined, '${r.distance} km • ${r.area}'),
              ]),
              const SizedBox(height: 18),
              Text(r.description, style: const TextStyle(fontSize: 13, color: kTextSec, height: 1.5)),
              const SizedBox(height: 18),
              const Divider(color: kBorder, height: 1),
              const SizedBox(height: 18),
              const Text('Menu Unggulan', style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold, color: kTextPrimary)),
              const SizedBox(height: 14),
              ...r.menu.map((m) => Padding(
                padding: const EdgeInsets.only(bottom: 10),
                child: Row(children: [
                  const Icon(Icons.restaurant_menu, size: 16, color: kAccent),
                  const SizedBox(width: 12),
                  Expanded(child: Text(m, style: const TextStyle(fontSize: 14, color: kTextPrimary))),
                ]),
              )),
            ]),
          )),
        ])),
        SafeArea(child: Padding(padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8), child: Row(children: [
          _circleBtn(Icons.arrow_back, () => Navigator.pop(context)),
          const Spacer(),
          _circleBtn(isSaved ? Icons.bookmark : Icons.bookmark_outline, () { widget.saved.toggle(r.id); setState(() {}); }),
        ]))),
        Positioned(left: 20, right: 20, bottom: 24, child: ElevatedButton.icon(
          onPressed: _openMaps,
          icon: const Icon(Icons.navigation_rounded, size: 18),
          label: const Text('Lihat di Maps', style: TextStyle(fontWeight: FontWeight.bold)),
          style: ElevatedButton.styleFrom(backgroundColor: kAccent, foregroundColor: Colors.white,
            padding: const EdgeInsets.symmetric(vertical: 16), shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(50)), elevation: 8),
        )),
      ]),
    );
  }

  Widget _chip(IconData icon, String text) => Container(
    padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
    decoration: BoxDecoration(color: kCard, borderRadius: BorderRadius.circular(50), border: Border.all(color: kBorder)),
    child: Row(mainAxisSize: MainAxisSize.min, children: [Icon(icon, size: 13, color: kAccent), const SizedBox(width: 6), Text(text, style: const TextStyle(fontSize: 11, color: kTextSec))]),
  );

  Widget _circleBtn(IconData icon, VoidCallback onTap) => GestureDetector(onTap: onTap,
    child: Container(width: 38, height: 38, decoration: const BoxDecoration(color: Colors.black38, shape: BoxShape.circle),
      child: Icon(icon, size: 20, color: Colors.white)));
}
