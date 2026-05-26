import 'dart:convert';
import 'package:flutter/material.dart';
import 'package:http/http.dart' as http;
import '../main.dart';

// URL backend — ganti jika server berjalan di IP lain
const _baseUrl = 'http://127.0.0.1:3001';

class LoginPage extends StatefulWidget {
  final void Function(Map<String, dynamic> user) onLogin;
  const LoginPage({super.key, required this.onLogin});
  @override
  State<LoginPage> createState() => _LoginPageState();
}

class _LoginPageState extends State<LoginPage> {
  bool _isRegister = false;
  bool _loading = false;
  bool _obscure = true;
  String? _error;

  final _emailCtrl = TextEditingController();
  final _passCtrl = TextEditingController();
  final _namaCtrl = TextEditingController();
  final _formKey = GlobalKey<FormState>();

  @override
  void dispose() {
    _emailCtrl.dispose();
    _passCtrl.dispose();
    _namaCtrl.dispose();
    super.dispose();
  }

  Future<void> _submit() async {
    if (!_formKey.currentState!.validate()) return;
    setState(() { _loading = true; _error = null; });

    try {
      final endpoint = _isRegister ? '/api/register' : '/api/login';
      final body = _isRegister
          ? {'nama': _namaCtrl.text.trim(), 'email': _emailCtrl.text.trim(), 'password': _passCtrl.text}
          : {'email': _emailCtrl.text.trim(), 'password': _passCtrl.text};

      final res = await http.post(
        Uri.parse('$_baseUrl$endpoint'),
        headers: {'Content-Type': 'application/json'},
        body: jsonEncode(body),
      );

      final data = jsonDecode(res.body);
      if (res.statusCode == 200 || res.statusCode == 201) {
        widget.onLogin(data['user'] as Map<String, dynamic>);
      } else {
        setState(() => _error = data['error'] ?? 'Terjadi kesalahan.');
      }
    } catch (e) {
      setState(() => _error = 'Tidak dapat terhubung ke server.\nPastikan backend berjalan di port 3001.');
    } finally {
      setState(() => _loading = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: kBg,
      body: SafeArea(child: Center(child: SingleChildScrollView(
        padding: const EdgeInsets.all(28),
        child: Form(key: _formKey, child: Column(mainAxisSize: MainAxisSize.min, crossAxisAlignment: CrossAxisAlignment.start, children: [
          // Logo
          Center(child: Column(children: [
            Container(width: 52, height: 52, decoration: BoxDecoration(color: kAccent, borderRadius: BorderRadius.circular(16)),
              child: const Center(child: Text('N', style: TextStyle(fontSize: 24, fontWeight: FontWeight.bold, color: Colors.white)))),
            const SizedBox(height: 12),
            const Text('Ngunyah di Depok', style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold, color: kAccent, fontStyle: FontStyle.italic)),
            const SizedBox(height: 6),
            Text(_isRegister ? 'Buat akun baru' : 'Masuk ke akun kamu', style: const TextStyle(fontSize: 13, color: kTextSec)),
          ])),
          const SizedBox(height: 32),

          // Nama (hanya register)
          if (_isRegister) ...[
            const Text('Nama Lengkap', style: TextStyle(fontSize: 12, fontWeight: FontWeight.w600, color: kTextSec)),
            const SizedBox(height: 8),
            _field(controller: _namaCtrl, hint: 'Nama kamu', icon: Icons.person_outline,
              validator: (v) => (v == null || v.trim().isEmpty) ? 'Nama wajib diisi' : null),
            const SizedBox(height: 16),
          ],

          // Email
          const Text('Email', style: TextStyle(fontSize: 12, fontWeight: FontWeight.w600, color: kTextSec)),
          const SizedBox(height: 8),
          _field(controller: _emailCtrl, hint: 'email@contoh.com', icon: Icons.email_outlined,
            keyboardType: TextInputType.emailAddress,
            validator: (v) {
              if (v == null || v.trim().isEmpty) return 'Email wajib diisi';
              if (!v.contains('@')) return 'Format email tidak valid';
              return null;
            }),
          const SizedBox(height: 16),

          // Password
          const Text('Password', style: TextStyle(fontSize: 12, fontWeight: FontWeight.w600, color: kTextSec)),
          const SizedBox(height: 8),
          TextFormField(
            controller: _passCtrl,
            obscureText: _obscure,
            style: const TextStyle(fontSize: 13, color: kTextPrimary),
            validator: (v) => (v == null || v.length < 6) ? 'Password minimal 6 karakter' : null,
            decoration: InputDecoration(
              hintText: 'Minimal 6 karakter', hintStyle: const TextStyle(color: kTextSec, fontSize: 13),
              prefixIcon: const Icon(Icons.lock_outline, size: 18, color: kTextSec),
              suffixIcon: GestureDetector(onTap: () => setState(() => _obscure = !_obscure),
                child: Icon(_obscure ? Icons.visibility_off_outlined : Icons.visibility_outlined, size: 18, color: kTextSec)),
              filled: true, fillColor: kCard,
              contentPadding: const EdgeInsets.symmetric(vertical: 14, horizontal: 16),
              border: OutlineInputBorder(borderRadius: BorderRadius.circular(12), borderSide: BorderSide(color: kBorder)),
              enabledBorder: OutlineInputBorder(borderRadius: BorderRadius.circular(12), borderSide: BorderSide(color: kBorder)),
              focusedBorder: OutlineInputBorder(borderRadius: BorderRadius.circular(12), borderSide: BorderSide(color: kAccent)),
              errorBorder: OutlineInputBorder(borderRadius: BorderRadius.circular(12), borderSide: const BorderSide(color: kRed)),
              focusedErrorBorder: OutlineInputBorder(borderRadius: BorderRadius.circular(12), borderSide: const BorderSide(color: kRed)),
            ),
          ),
          const SizedBox(height: 20),

          // Error message
          if (_error != null) Container(
            padding: const EdgeInsets.all(12),
            decoration: BoxDecoration(color: kRed.withValues(alpha: 0.1), borderRadius: BorderRadius.circular(10), border: Border.all(color: kRed.withValues(alpha: 0.4))),
            child: Row(children: [
              const Icon(Icons.error_outline, color: kRed, size: 16),
              const SizedBox(width: 8),
              Expanded(child: Text(_error!, style: const TextStyle(color: kRed, fontSize: 12))),
            ]),
          ),
          if (_error != null) const SizedBox(height: 16),

          // Submit button
          SizedBox(width: double.infinity, child: ElevatedButton(
            onPressed: _loading ? null : _submit,
            style: ElevatedButton.styleFrom(
              backgroundColor: kAccent, foregroundColor: Colors.white,
              disabledBackgroundColor: kCard,
              padding: const EdgeInsets.symmetric(vertical: 16),
              shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
            ),
            child: _loading
                ? const SizedBox(width: 20, height: 20, child: CircularProgressIndicator(strokeWidth: 2, color: Colors.white))
                : Text(_isRegister ? 'Daftar' : 'Masuk', style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 15)),
          )),
          const SizedBox(height: 20),

          // Toggle login/register
          Center(child: GestureDetector(
            onTap: () => setState(() { _isRegister = !_isRegister; _error = null; }),
            child: RichText(text: TextSpan(
              text: _isRegister ? 'Sudah punya akun? ' : 'Belum punya akun? ',
              style: const TextStyle(color: kTextSec, fontSize: 13),
              children: [TextSpan(text: _isRegister ? 'Masuk' : 'Daftar', style: const TextStyle(color: kAccent, fontWeight: FontWeight.bold))],
            )),
          )),
        ])),
      ))),
    );
  }

  Widget _field({
    required TextEditingController controller,
    required String hint,
    required IconData icon,
    String? Function(String?)? validator,
    TextInputType keyboardType = TextInputType.text,
  }) {
    return TextFormField(
      controller: controller,
      keyboardType: keyboardType,
      style: const TextStyle(fontSize: 13, color: kTextPrimary),
      validator: validator,
      decoration: InputDecoration(
        hintText: hint, hintStyle: const TextStyle(color: kTextSec, fontSize: 13),
        prefixIcon: Icon(icon, size: 18, color: kTextSec),
        filled: true, fillColor: kCard,
        contentPadding: const EdgeInsets.symmetric(vertical: 14, horizontal: 16),
        border: OutlineInputBorder(borderRadius: BorderRadius.circular(12), borderSide: BorderSide(color: kBorder)),
        enabledBorder: OutlineInputBorder(borderRadius: BorderRadius.circular(12), borderSide: BorderSide(color: kBorder)),
        focusedBorder: OutlineInputBorder(borderRadius: BorderRadius.circular(12), borderSide: BorderSide(color: kAccent)),
        errorBorder: OutlineInputBorder(borderRadius: BorderRadius.circular(12), borderSide: const BorderSide(color: kRed)),
        focusedErrorBorder: OutlineInputBorder(borderRadius: BorderRadius.circular(12), borderSide: const BorderSide(color: kRed)),
      ),
    );
  }
}
