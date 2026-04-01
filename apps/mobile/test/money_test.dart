import 'package:flutter_test/flutter_test.dart';
import 'package:keel/money.dart';
void main() {
  test('parse', () { expect(parseDollarsToCents('12.50'), 1250); });
}
