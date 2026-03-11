import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
const voidBg = Color(0xFF0B0D10);
const lime = Color(0xFFB6FF3B);
const ash = Color(0xFF9AA3B2);
ThemeData keelTheme() {
  final base = ThemeData(useMaterial3: true, brightness: Brightness.dark, scaffoldBackgroundColor: voidBg,
    colorScheme: const ColorScheme.dark(primary: lime, surface: voidBg, onPrimary: voidBg, onSurface: lime));
  return base.copyWith(textTheme: GoogleFonts.ibmPlexMonoTextTheme(base.textTheme),
    appBarTheme: const AppBarTheme(backgroundColor: voidBg, foregroundColor: lime, elevation: 0));
}
