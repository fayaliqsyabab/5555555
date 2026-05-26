import 'package:flutter/material.dart';
import 'data.dart';
import 'screens/home.dart';
import 'screens/category_list.dart';
import 'screens/detail.dart';
import 'screens/quiz.dart';
import 'screens/login.dart';

// === CLEAN DARK PALETTE ===
const kBg = Color(0xFF121212);
const kCard = Color(0xFF1E1E1E);
const kCardLight = Color(0xFF2C2C2C);
const kAccent = Color(0xFFFF6B00); // Solid Orange
const kAccentLight = Color(0xFFFF8A33);
const kAccentDark = Color(0xFFCC5600);
const kTextPrimary = Color(0xFFFFFFFF);
const kTextSec = Color(0xFFA0A0A0);
const kBorder = Color(0xFF333333);
const kGreen = Color(0xFF4CAF50);
const kRed = Color(0xFFF44336);

void main() => runApp(const NgunyahApp());

class NgunyahApp extends StatefulWidget {
  const NgunyahApp({super.key});
  @override
  State<NgunyahApp> createState() => _NgunyahAppState();
}

class _NgunyahAppState extends State<NgunyahApp> {
  Map<String, dynamic>? _user;

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Ngunyah di Depok',
      debugShowCheckedModeBanner: false,
      theme: ThemeData.dark().copyWith(
        scaffoldBackgroundColor: kBg,
        colorScheme: ColorScheme.dark(primary: kAccent, surface: kBg),
        appBarTheme: const AppBarTheme(backgroundColor: kBg, elevation: 0, surfaceTintColor: Colors.transparent),
      ),
      home: _user == null
          ? LoginPage(onLogin: (u) => setState(() => _user = u))
          : MainShell(user: _user!, onLogout: () => setState(() => _user = null)),
    );
  }
}

// === SAVED STATE (shared across app) ===
class SavedState extends ChangeNotifier {
  final Set<int> _ids = {};
  Set<int> get ids => _ids;
  bool isSaved(int id) => _ids.contains(id);
  void toggle(int id) {
    if (_ids.contains(id)) _ids.remove(id); else _ids.add(id);
    notifyListeners();
  }
}

class MainShell extends StatefulWidget {
  final Map<String, dynamic> user;
  final VoidCallback onLogout;
  const MainShell({super.key, required this.user, required this.onLogout});
  @override
  State<MainShell> createState() => _MainShellState();
}

class _MainShellState extends State<MainShell> {
  int _tab = 0;
  final _saved = SavedState();

  void _push(Widget page) => Navigator.of(context).push(MaterialPageRoute(builder: (_) => page));
  void _openCategory(String cat) => _push(CategoryListPage(category: cat, onTapRestaurant: _openDetail, saved: _saved));
  void _openDetail(Restaurant r) => _push(DetailPage(restaurant: r, saved: _saved));
  void _openQuiz() => _push(const QuizPage());

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: ListenableBuilder(
        listenable: _saved,
        builder: (_, __) => IndexedStack(
          index: _tab,
          children: [
            HomePage(onTapCategory: _openCategory, onTapRestaurant: _openDetail, onTapQuiz: _openQuiz, saved: _saved),
            _ExploreTab(onTapCategory: _openCategory, onTapRestaurant: _openDetail, onTapQuiz: _openQuiz, saved: _saved),
            _SavedTab(saved: _saved, onTapRestaurant: _openDetail),
            _ProfileTab(user: widget.user, onLogout: widget.onLogout),
          ],
        ),
      ),
      bottomNavigationBar: Container(
        decoration: const BoxDecoration(color: kCard, border: Border(top: BorderSide(color: kBorder, width: 0.5))),
        child: BottomNavigationBar(
          currentIndex: _tab,
          onTap: (i) => setState(() => _tab = i),
          type: BottomNavigationBarType.fixed,
          backgroundColor: Colors.transparent, elevation: 0,
          selectedItemColor: kAccent, unselectedItemColor: kTextSec,
          selectedFontSize: 11, unselectedFontSize: 11,
          items: const [
            BottomNavigationBarItem(icon: Icon(Icons.home_rounded), label: 'Home'),
            BottomNavigationBarItem(icon: Icon(Icons.explore_outlined), label: 'Explore'),
            BottomNavigationBarItem(icon: Icon(Icons.bookmark_outline), label: 'Saved'),
            BottomNavigationBarItem(icon: Icon(Icons.person_outline), label: 'Profile'),
          ],
        ),
      ),
    );
  }
}

// === STATUS BADGE ===
Widget statusBadge(String status) {
  final open = status == 'BUKA';
  return Container(
    padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
    decoration: BoxDecoration(color: (open ? kGreen : kRed).withValues(alpha: 0.15), borderRadius: BorderRadius.circular(6)),
    child: Text(status, style: TextStyle(fontSize: 10, fontWeight: FontWeight.bold, color: open ? kGreen : kRed)),
  );
}

// === EXPLORE TAB ===
class _ExploreTab extends StatefulWidget {
  final void Function(String) onTapCategory;
  final void Function(Restaurant) onTapRestaurant;
  final VoidCallback onTapQuiz;
  final SavedState saved;
  const _ExploreTab({required this.onTapCategory, required this.onTapRestaurant, required this.onTapQuiz, required this.saved});
  @override
  State<_ExploreTab> createState() => _ExploreTabState();
}

class _ExploreTabState extends State<_ExploreTab> {
  String _search = '';
  String? _filter;

  List<Restaurant> get _filtered {
    var list = restaurants.toList();
    if (_filter != null) list = list.where((r) => r.category == _filter).toList();
    if (_search.isNotEmpty) {
      final q = _search.toLowerCase();
      list = list.where((r) => r.name.toLowerCase().contains(q) || r.category.toLowerCase().contains(q) || r.area.toLowerCase().contains(q)).toList();
    }
    return list;
  }

  @override
  Widget build(BuildContext context) {
    return SafeArea(child: Column(children: [
      Padding(padding: const EdgeInsets.fromLTRB(20, 16, 20, 0), child: Row(children: [
        const Icon(Icons.explore, color: kAccent, size: 22),
        const SizedBox(width: 8),
        const Text('Jelajahi Depok', style: TextStyle(fontSize: 20, fontWeight: FontWeight.bold, color: kTextPrimary)),
      ])),
      // Search
      Padding(padding: const EdgeInsets.fromLTRB(20, 12, 20, 0), child: TextField(
        onChanged: (v) => setState(() => _search = v),
        style: const TextStyle(fontSize: 13, color: kTextPrimary),
        decoration: InputDecoration(
          hintText: 'Cari nama, kategori, atau area...', hintStyle: const TextStyle(color: kTextSec, fontSize: 13),
          prefixIcon: const Icon(Icons.search, size: 18, color: kTextSec),
          filled: true, fillColor: kCard,
          contentPadding: const EdgeInsets.symmetric(vertical: 12),
          border: OutlineInputBorder(borderRadius: BorderRadius.circular(50), borderSide: BorderSide(color: kBorder)),
          enabledBorder: OutlineInputBorder(borderRadius: BorderRadius.circular(50), borderSide: BorderSide(color: kBorder)),
          focusedBorder: OutlineInputBorder(borderRadius: BorderRadius.circular(50), borderSide: BorderSide(color: kAccent)),
        ),
      )),
      // Filter chips
      SizedBox(height: 44, child: ListView(
        scrollDirection: Axis.horizontal,
        padding: const EdgeInsets.fromLTRB(20, 10, 20, 0),
        children: [
          _chip('Semua', _filter == null, () => setState(() => _filter = null)),
          ...categories.map((c) => _chip(c['name']!, _filter == c['name'], () => setState(() => _filter = _filter == c['name'] ? null : c['name']))),
        ],
        
      )),
      const SizedBox(height: 8),
      Expanded(child: ListView.builder(
        padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 4),
        itemCount: _filtered.length,
        itemBuilder: (_, i) {
          final r = _filtered[i];
          return GestureDetector(
            onTap: () => widget.onTapRestaurant(r),
            child: Container(
              margin: const EdgeInsets.only(bottom: 10),
              padding: const EdgeInsets.all(10),
              decoration: BoxDecoration(color: kCard, borderRadius: BorderRadius.circular(14)),
              child: Row(children: [
                ClipRRect(borderRadius: BorderRadius.circular(10),
                  child: Image.network(r.image, width: 60, height: 60, fit: BoxFit.cover, errorBuilder: (_, __, ___) => Container(width: 60, height: 60, color: kCardLight, child: const Icon(Icons.restaurant, color: kTextSec)))),
                const SizedBox(width: 12),
                Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                  Text(r.name, style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 13, color: kTextPrimary), maxLines: 1, overflow: TextOverflow.ellipsis),
                  const SizedBox(height: 3),
                  Text('${r.area} • ${r.distance} km', style: const TextStyle(fontSize: 11, color: kTextSec)),
                  const SizedBox(height: 3),
                  Row(children: [const Icon(Icons.star_rounded, size: 13, color: Colors.amber), const SizedBox(width: 2), Text('${r.rating}', style: const TextStyle(fontSize: 12, fontWeight: FontWeight.w600, color: kTextPrimary))]),
                ])),
                Column(children: [
                  statusBadge(r.status),
                  const SizedBox(height: 6),
                  GestureDetector(
                    onTap: () { widget.saved.toggle(r.id); setState(() {}); },
                    child: Icon(widget.saved.isSaved(r.id) ? Icons.bookmark : Icons.bookmark_outline, size: 20, color: widget.saved.isSaved(r.id) ? kAccent : kTextSec),
                  ),
                ]),
              ]),
            ),
          );
        },
      )),
    ]));
  }

  Widget _chip(String label, bool active, VoidCallback onTap) {
    return GestureDetector(onTap: onTap, child: Container(
      margin: const EdgeInsets.only(right: 8),
      padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 6),
      decoration: BoxDecoration(color: active ? kAccent : kCard, borderRadius: BorderRadius.circular(50), border: Border.all(color: active ? kAccent : kBorder)),
      child: Text(label, style: TextStyle(fontSize: 12, fontWeight: FontWeight.w500, color: active ? Colors.white : kTextSec)),
    ));
  }
}

// === SAVED TAB ===
class _SavedTab extends StatelessWidget {
  final SavedState saved;
  final void Function(Restaurant) onTapRestaurant;
  const _SavedTab({required this.saved, required this.onTapRestaurant});

  @override
  Widget build(BuildContext context) {
    final list = restaurants.where((r) => saved.isSaved(r.id)).toList();
    return SafeArea(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
      const Padding(padding: EdgeInsets.fromLTRB(20, 16, 20, 16), child: Row(children: [
        Icon(Icons.bookmark_rounded, color: kAccent, size: 22),
        SizedBox(width: 8),
        Text('Tersimpan', style: TextStyle(fontSize: 20, fontWeight: FontWeight.bold, color: kTextPrimary)),
      ])),
      if (list.isEmpty) Expanded(child: Center(child: Column(mainAxisSize: MainAxisSize.min, children: [
        Icon(Icons.bookmark_outline, size: 56, color: kTextSec.withValues(alpha: 0.4)),
        const SizedBox(height: 14),
        const Text('Belum Ada Favorit', style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold, color: kTextPrimary)),
        const SizedBox(height: 6),
        const Text('Ketuk ikon bookmark untuk\nmenyimpan restoran favorit', style: TextStyle(fontSize: 13, color: kTextSec), textAlign: TextAlign.center),
      ])))
      else Expanded(child: ListView.builder(
        padding: const EdgeInsets.symmetric(horizontal: 20),
        itemCount: list.length,
        itemBuilder: (_, i) {
          final r = list[i];
          return GestureDetector(
            onTap: () => onTapRestaurant(r),
            child: Container(
              margin: const EdgeInsets.only(bottom: 10),
              padding: const EdgeInsets.all(10),
              decoration: BoxDecoration(color: kCard, borderRadius: BorderRadius.circular(14)),
              child: Row(children: [
                ClipRRect(borderRadius: BorderRadius.circular(10),
                  child: Image.network(r.image, width: 64, height: 64, fit: BoxFit.cover, errorBuilder: (_, __, ___) => Container(width: 64, height: 64, color: kCardLight, child: const Icon(Icons.restaurant, color: kTextSec)))),
                const SizedBox(width: 12),
                Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                  Text(r.name, style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 13, color: kTextPrimary), maxLines: 1, overflow: TextOverflow.ellipsis),
                  const SizedBox(height: 3),
                  Text(r.priceRange, style: const TextStyle(fontSize: 11, color: kAccent)),
                  const SizedBox(height: 3),
                  Row(children: [const Icon(Icons.star_rounded, size: 13, color: Colors.amber), const SizedBox(width: 2), Text('${r.rating}', style: const TextStyle(fontSize: 12, color: kTextPrimary))]),
                ])),
                GestureDetector(
                  onTap: () => saved.toggle(r.id),
                  child: const Icon(Icons.bookmark, size: 22, color: kAccent),
                ),
              ]),
            ),
          );
        },
      )),
    ]));
  }
}

// === PROFILE TAB ===
class _ProfileTab extends StatefulWidget {
  final Map<String, dynamic> user;
  final VoidCallback onLogout;
  const _ProfileTab({required this.user, required this.onLogout});
  @override
  State<_ProfileTab> createState() => _ProfileTabState();
}

class _ProfileTabState extends State<_ProfileTab> {
  bool _notif = true;

  @override
  Widget build(BuildContext context) {
    final nama = widget.user['nama'] ?? 'Pengguna';
    final email = widget.user['email'] ?? '';
    final initial = nama.isNotEmpty ? nama[0].toUpperCase() : 'U';

    return SafeArea(child: ListView(padding: const EdgeInsets.all(20), children: [
      // Avatar
      Center(child: Column(children: [
        const CircleAvatar(
          radius: 36,
          backgroundColor: kAccent,
          backgroundImage: AssetImage('assets/images/inoks.jpeg'),
        ),
        const SizedBox(height: 10),
        Text(nama, style: const TextStyle(fontSize: 18, fontWeight: FontWeight.bold, color: kTextPrimary)),
        Text(email, style: const TextStyle(fontSize: 12, color: kTextSec)),
      ])),
      const SizedBox(height: 24),

      // Stats
      Row(children: [
        _stat('12', 'Dikunjungi'),
        const SizedBox(width: 10),
        _stat('8', 'Ulasan'),
        const SizedBox(width: 10),
        _stat('5', 'Favorit'),
      ]),
      const SizedBox(height: 24),

      // Settings
      const Text('Pengaturan', style: TextStyle(fontSize: 14, fontWeight: FontWeight.bold, color: kTextPrimary)),
      const SizedBox(height: 10),
      _settingTile('Notifikasi', Icons.notifications_outlined, trailing: Switch(value: _notif, onChanged: (v) => setState(() => _notif = v), activeColor: kAccent)),
      _settingTile('Bahasa', Icons.language, subtitle: 'Bahasa Indonesia'),
      _settingTile('Tema', Icons.palette_outlined, subtitle: 'Dark Mode'),
      const SizedBox(height: 20),
      const Text('Tentang', style: TextStyle(fontSize: 14, fontWeight: FontWeight.bold, color: kTextPrimary)),
      const SizedBox(height: 10),
      _settingTile('Versi Aplikasi', Icons.info_outline, subtitle: '1.0.0'),
      _settingTile('Bantuan', Icons.help_outline),
      _settingTile('Kebijakan Privasi', Icons.shield_outlined),
      const SizedBox(height: 24),

      // Logout button
      GestureDetector(
        onTap: () {
          showDialog(context: context, builder: (_) => AlertDialog(
            backgroundColor: kCard,
            title: const Text('Keluar', style: TextStyle(color: kTextPrimary, fontWeight: FontWeight.bold)),
            content: const Text('Yakin ingin keluar dari akun?', style: TextStyle(color: kTextSec)),
            actions: [
              TextButton(onPressed: () => Navigator.pop(context), child: const Text('Batal', style: TextStyle(color: kTextSec))),
              TextButton(onPressed: () { Navigator.pop(context); widget.onLogout(); },
                child: const Text('Keluar', style: TextStyle(color: kRed, fontWeight: FontWeight.bold))),
            ],
          ));
        },
        child: Container(
          width: double.infinity,
          padding: const EdgeInsets.symmetric(vertical: 14),
          decoration: BoxDecoration(color: kRed.withValues(alpha: 0.1), borderRadius: BorderRadius.circular(12), border: Border.all(color: kRed.withValues(alpha: 0.3))),
          child: const Row(mainAxisAlignment: MainAxisAlignment.center, children: [
            Icon(Icons.logout, size: 18, color: kRed),
            SizedBox(width: 8),
            Text('Keluar', style: TextStyle(color: kRed, fontWeight: FontWeight.bold, fontSize: 14)),
          ]),
        ),
      ),
      const SizedBox(height: 16),
      Center(child: Text('Ngunyah di Depok © 2026', style: TextStyle(fontSize: 11, color: kTextSec.withValues(alpha: 0.5)))),
    ]));
  }

  Widget _stat(String val, String label) => Expanded(child: Container(
    padding: const EdgeInsets.symmetric(vertical: 14),
    decoration: BoxDecoration(color: kCard, borderRadius: BorderRadius.circular(14)),
    child: Column(children: [
      Text(val, style: const TextStyle(fontSize: 18, fontWeight: FontWeight.bold, color: kAccent)),
      const SizedBox(height: 2),
      Text(label, style: const TextStyle(fontSize: 10, color: kTextSec)),
    ]),
  ));

  Widget _settingTile(String title, IconData icon, {String? subtitle, Widget? trailing, VoidCallback? onTap}) {
    return GestureDetector(
      onTap: onTap,
      child: Container(
        margin: const EdgeInsets.only(bottom: 6),
        padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 12),
        decoration: BoxDecoration(color: kCard, borderRadius: BorderRadius.circular(12)),
        child: Row(children: [
          Icon(icon, size: 18, color: kTextSec),
          const SizedBox(width: 12),
          Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Text(title, style: const TextStyle(fontSize: 13, color: kTextPrimary)),
            if (subtitle != null) Text(subtitle, style: const TextStyle(fontSize: 11, color: kTextSec)),
          ])),
          if (trailing != null) trailing! else const Icon(Icons.chevron_right, size: 18, color: kTextSec),
        ]),
      ),
    );
  }
}
