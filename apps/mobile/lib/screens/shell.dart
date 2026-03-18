import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import 'package:keel/theme.dart';

class AppShell extends StatelessWidget {
  const AppShell({super.key, required this.navigationShell});
  final StatefulNavigationShell navigationShell;
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: navigationShell,
      bottomNavigationBar: NavigationBar(
        backgroundColor: voidBg,
        selectedIndex: navigationShell.currentIndex,
        onDestinationSelected: navigationShell.goBranch,
        destinations: const [
          NavigationDestination(icon: Icon(Icons.show_chart), label: 'tape'), NavigationDestination(icon: Icon(Icons.edit), label: 'fill'), NavigationDestination(icon: Icon(Icons.person_outline), label: 'you'),
        ],
      ),
    );
  }
}
