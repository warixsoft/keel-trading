# Keel

Paper book. Last prints. No routing. If you need a broker, this is not it.

![Landing](docs/landing.png)

The tape:

![Tape](docs/tape.png)

Phone:

![Phone](docs/mobile.png)

## Run

```
cp .env.example apps/web/.env.local
cd apps/web && npm install && npm run dev
```

```
cd apps/mobile
flutter pub get
flutter run --dart-define=SUPABASE_URL=... --dart-define=SUPABASE_ANON_KEY=...
```

- `jon@keel.test` / `keel-jon`
- `risk@keel.test` / `keel-risk`
