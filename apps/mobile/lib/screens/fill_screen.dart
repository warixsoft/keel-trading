import 'package:flutter/material.dart';
import 'package:keel/config.dart';
import 'package:supabase_flutter/supabase_flutter.dart';

class FillScreen extends StatefulWidget {
  const FillScreen({super.key});
  @override
  State<FillScreen> createState() => _FillScreenState();
}
class _FillScreenState extends State<FillScreen> {
  List<Map<String, dynamic>> instruments = [];
  String? instrument;
  String? message;
  @override
  void initState() { super.initState(); load(); }
  Future<void> load() async {
    if (!supabaseConfigured) return;
    final d = await Supabase.instance.client.from('instruments').select();
    setState(() { instruments = List<Map<String, dynamic>>.from(d); instrument = instruments.isNotEmpty ? instruments.first['id'] as String : null; });
  }
  Future<void> submit() async {
    if (instrument == null) return;
    try {
      await Supabase.instance.client.rpc('place_fill', params: {'instrument': instrument, 'side': 'buy', 'qty': 1});
      setState(() => message = 'printed (paper)');
    } catch (e) { setState(() => message = e.toString()); }
  }
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('fill')),
      body: ListView(padding: const EdgeInsets.all(24), children: [
        DropdownButtonFormField<String>(
          value: instrument,
          items: instruments.map((d) => DropdownMenuItem(value: d['id'] as String, child: Text(d['symbol'] as String))).toList(),
          onChanged: (v) => setState(() => instrument = v),
        ),
        const SizedBox(height: 16),
        FilledButton(onPressed: submit, child: const Text('print buy 1')),
        if (message != null) Padding(padding: const EdgeInsets.only(top: 12), child: Text(message!)),
      ]),
    );
  }
}
