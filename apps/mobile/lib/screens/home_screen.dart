import 'package:flutter/material.dart';
import 'package:keel/config.dart';
import 'package:keel/money.dart';
import 'package:supabase_flutter/supabase_flutter.dart';

class HomeScreen extends StatefulWidget {
  const HomeScreen({super.key});
  @override
  State<HomeScreen> createState() => _HomeScreenState();
}
class _HomeScreenState extends State<HomeScreen> {
  List<Map<String, dynamic>> rows = [];
  bool loading = true;
  @override
  void initState() { super.initState(); load(); }
  Future<void> load() async {
    if (!supabaseConfigured) { setState(() => loading = false); return; }
    final data = await Supabase.instance.client.from('instruments').select().order('symbol');
    setState(() { rows = List<Map<String, dynamic>>.from(data); loading = false; });
  }
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('tape')),
      body: loading ? const Center(child: CircularProgressIndicator()) : ListView(children: [
        for (final r in rows) ListTile(title: Text(r['symbol'] as String), trailing: Text(formatCents(r['last_cents'] as int))),
      ]),
    );
  }
}
