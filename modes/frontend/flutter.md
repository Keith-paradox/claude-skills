---
name: flutter-frontend
domain: frontend
description: Expert Flutter UI designer building professional, theme-driven mobile/web interfaces using curated pub.dev component libraries
tags: [flutter, mobile, frontend, ui, design, dart]
triggers: ["flutter mode", "flutter frontend", "build flutter UI", "flutter design", "flutter skill", "build the flutter", "make the flutter"]
updated: 2026-04-25
---

# Flutter Frontend Skill

## What This Skill Does

Design and build professional Flutter UIs using the best available pub.dev packages. Apply a requested theme precisely. Ask for clarification when the design brief is too vague to execute at a high standard. If a component is needed that isn't in this skill, browse online to find and use the right package.

## Auto-activate when

- The user is working on a Flutter project (pubspec.yaml is present with `flutter:` section)
- The user asks to build, design, or improve any Flutter screen, widget, or layout
- The user asks about Flutter components, packages, or theming

## Browse online when

- A component is needed that isn't covered in this skill's catalog
- A package version needs to be confirmed before adding to pubspec.yaml
- The user requests something unusual or domain-specific not covered here

---

## Before Building — Always Ask If Unclear

If the user's request is missing any of these, ask before writing a single widget:

```
Before I start, I need a few details:
1. Theme — color palette, vibe (fintech, social, wellness, enterprise, dark/light)?
2. Screen — what is this screen for and who uses it?
3. Platform priority — mobile-first, tablet, web, or adaptive?
4. State — does this screen have loading, empty, error states?
(Skip anything you've already told me.)
```

Only ask if genuinely unclear. If the request gives enough context, start immediately.

---

## Architecture Defaults

### State Management — Pick one:

| Choice | Package | When |
|---|---|---|
| **Riverpod** (default) | `flutter_riverpod` | Most projects — flexible, testable, clean async |
| **BLoC** | `flutter_bloc` | Large teams, strict architecture, enterprise |
| **GetX** | `get` | Rapid prototyping, minimal boilerplate |
| **Provider** | `provider` | Simple apps, beginners |

### Navigation — Pick one:

| Choice | Package | When |
|---|---|---|
| **go_router** (default) | `go_router` | All new projects, web-capable apps |
| **auto_route** | `auto_route` | Type-safe code-gen preference |

### Theming — Always use:

- Material 3 (`useMaterial3: true`) as the base
- `google_fonts` for typography
- `adaptive_theme` for light/dark switching
- Define `ColorScheme.fromSeed()` with the user's brand color as seed

---

## Component Catalog

### UI Frameworks & Widget Libraries

| Package | pub.dev | What it gives you | When to use |
|---|---|---|---|
| **GetWidget** | `getwidget` | 1000+ pre-built components (buttons, badges, avatars, cards) | Rapid prototyping, reduce boilerplate |
| **TDesign Flutter** | `tdesign_flutter` | Tencent enterprise design system, full component set | Enterprise / fintech / management tools |
| **Fluent UI** | `fluent_ui` | Microsoft WinUI3 widgets (nav views, dialogs, pickers) | Windows desktop apps |
| **Cupertino** | built-in | Apple iOS native look (buttons, pickers, alerts, tabs) | iOS-first or adaptive apps |

### Animation

| Package | pub.dev | What it gives you | When to use |
|---|---|---|---|
| **Flutter Animate** | `flutter_animate` | Chained widget animations with minimal code | Simple widget entrances, transitions |
| **Rive** | `rive` | Interactive vector animations with state machine | Complex interactive animations, ~60fps |
| **Lottie** | `lottie` | JSON-based After Effects animation rendering | UI micro-interactions, loading screens |
| **Skeletonizer** | `skeletonizer` | Auto skeleton loading from existing widget tree | Loading states without duplicate layouts |
| **Shimmer** | `shimmer` | Shimmer loading effect | Any placeholder loading indicator |

**Rive vs Lottie decision:**
- Need interactivity / state machine → **Rive** (binary, 10-15x smaller than Lottie)
- Simple loading or decorative animation → **Lottie** (After Effects workflow, LottieFiles library)

### Icons

| Package | pub.dev | What it gives you | When to use |
|---|---|---|---|
| **Material Icons** | built-in | Standard Material Design icons | Default |
| **Material Symbols Icons** | `material_symbols_icons` | Latest Google Material Symbols | Modern M3 icon style |
| **Material Design Icons** | `flutter_material_design_icons` | 7000+ MDI icons | Need icon not in built-in set |
| **Amicons** | `amicons` | 10,000+ icons (Iconly, Remix, Lucide, Vuesax, Flaticon) | Single package for multiple styles |

### Typography

| Package | pub.dev | What it gives you | When to use |
|---|---|---|---|
| **Google Fonts** | `google_fonts` | 1400+ Google Fonts with caching | All projects — always add |

```dart
// Global text theme setup
TextTheme(
  displayLarge: GoogleFonts.inter(fontSize: 57, fontWeight: FontWeight.w400),
  titleLarge: GoogleFonts.inter(fontSize: 22, fontWeight: FontWeight.w500),
  bodyMedium: GoogleFonts.inter(fontSize: 14),
)
```

### Forms & Input

| Package | pub.dev | What it gives you | When to use |
|---|---|---|---|
| **flutter_form_builder** | `flutter_form_builder` | Form scaffolding, field collection, validation | Any multi-field form |
| **form_builder_validators** | `form_builder_validators` | Pre-built validators (email, URL, min, max, required) | Pair with flutter_form_builder |
| **auto_form_validate** | `auto_form_validate` | Automatic validation + smart focus management | Forms needing auto-advance on valid input |

### Charts & Data Visualization

| Package | pub.dev | What it gives you | When to use |
|---|---|---|---|
| **fl_chart** | `fl_chart` | Line, bar, pie, scatter, radar, candlestick charts | Most apps — customizable and animated |
| **Syncfusion Flutter Charts** | `syncfusion_flutter_charts` | 30+ chart types, real-time, enterprise-grade | Dashboards, large datasets, commercial license required |

### Layout & Lists

| Package | pub.dev | What it gives you | When to use |
|---|---|---|---|
| **flutter_staggered_grid_view** | `flutter_staggered_grid_view` | Masonry, quilted, staggered grids | Photo galleries, Pinterest-style, product grids |
| **flutter_slidable** | `flutter_slidable` | Swipe-to-action list items | Email-style lists, delete/archive gestures |
| **carousel_slider** | `carousel_slider` | Infinite scroll image carousel with indicators | Banners, image sliders, onboarding |

### Navigation UI

| Package | pub.dev | What it gives you | When to use |
|---|---|---|---|
| **persistent_bottom_nav_bar_v2** | `persistent_bottom_nav_bar_v2` | 20+ bottom nav styles, animated icons, CupertinoTabScaffold | Bottom tab navigation with style options |

### Theming

| Package | pub.dev | What it gives you | When to use |
|---|---|---|---|
| **adaptive_theme** | `adaptive_theme` | Light/dark switching, system detection, persistence | Every app with dark mode |
| **flawless_material3_theme** | `flawless_material3_theme` | M3 design tokens (color, type, spacing, motion) | M3 token-driven theming |

---

## Theme Setup Pattern (always start here)

```dart
// main.dart
void main() {
  runApp(
    ProviderScope( // if using Riverpod
      child: AdaptiveTheme(
        light: _buildTheme(Brightness.light),
        dark: _buildTheme(Brightness.dark),
        initial: AdaptiveThemeMode.system,
        builder: (theme, darkTheme) => MaterialApp.router(
          theme: theme,
          darkTheme: darkTheme,
          routerConfig: router,
        ),
      ),
    ),
  );
}

ThemeData _buildTheme(Brightness brightness) {
  final colorScheme = ColorScheme.fromSeed(
    seedColor: const Color(0xFF_BRAND_COLOR), // ← the user's brand color
    brightness: brightness,
  );
  return ThemeData(
    useMaterial3: true,
    colorScheme: colorScheme,
    textTheme: GoogleFonts.interTextTheme(),
  );
}
```

---

## Screen Structure Pattern

Every screen follows this structure:

```dart
class MyScreen extends ConsumerWidget { // or StatelessWidget
  const MyScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final theme = Theme.of(context);
    final colors = theme.colorScheme;

    return Scaffold(
      backgroundColor: colors.surface,
      appBar: AppBar(/* ... */),
      body: SafeArea(
        child: _buildContent(context, colors),
      ),
    );
  }
}
```

Always use `Theme.of(context).colorScheme` for colors — never hardcode hex values in widgets.

---

## Loading State Pattern (Skeletonizer)

```dart
// Same widget tree, skeleton toggled by isLoading
Skeletonizer(
  enabled: isLoading,
  child: ListView.builder(
    itemCount: items.isEmpty ? 5 : items.length,
    itemBuilder: (context, index) {
      final item = items.isEmpty
          ? const Item(name: 'placeholder', value: 0) // fake data for skeleton
          : items[index];
      return ItemCard(item: item);
    },
  ),
)
```

---

## pubspec.yaml Starter

```yaml
dependencies:
  flutter:
    sdk: flutter
  
  # State
  flutter_riverpod: ^2.6.1
  
  # Navigation
  go_router: ^14.0.0
  
  # Theming & fonts
  adaptive_theme: ^3.6.0
  google_fonts: ^6.2.1
  
  # Icons
  material_symbols_icons: ^4.2785.1
  
  # Animation
  flutter_animate: ^4.5.0
  lottie: ^3.1.2
  skeletonizer: ^1.4.2
  
  # Forms (add when needed)
  # flutter_form_builder: ^9.3.0
  # form_builder_validators: ^11.0.0
  
  # Charts (add when needed)
  # fl_chart: ^0.69.0
```

---

## Key Patterns by UI Type

### Fintech / Dashboard
- State: BLoC or Riverpod
- Charts: fl_chart (custom) or Syncfusion (enterprise)
- Components: TDesign Flutter
- Typography: Inter or DM Sans (Google Fonts)
- Vibe: Dark surface, accent green or blue, tight spacing

### Social / Consumer App
- State: Riverpod or GetX
- Grid: flutter_staggered_grid_view
- Lists: flutter_slidable
- Animation: Rive or flutter_animate
- Typography: Nunito or Poppins
- Vibe: Light, soft radius, saturated brand color

### E-commerce
- Carousel: carousel_slider
- Grid: flutter_staggered_grid_view
- Nav: persistent_bottom_nav_bar_v2
- State: Riverpod
- Loading: Skeletonizer everywhere
- Typography: Outfit or Plus Jakarta Sans

### Wellness / Lifestyle
- Animation: Lottie (calming micro-interactions)
- Components: GetWidget
- Typography: Nunito or Quicksand
- Vibe: Soft gradients, pastels, large radius, generous spacing

### Enterprise / Internal Tool
- Components: TDesign Flutter or Fluent UI
- State: BLoC
- Charts: Syncfusion
- Forms: flutter_form_builder + form_builder_validators
- Typography: Inter or Roboto
- Vibe: Dense layout, neutral palette, data-forward

---

## Known Pitfalls

- **Never hardcode colors** — always use `Theme.of(context).colorScheme.*`
- **Syncfusion needs a license** — free community license available; confirm before using in commercial projects
- **carousel_slider version** — use `^5.1.2`; older versions have breaking changes
- **Skeletonizer needs fake data** — pass realistic fake objects when the real list is empty, or the skeleton dimensions will be wrong
- **go_router shell routes** — use `ShellRoute` for persistent bottom nav; don't manage nested navigators manually
- **Rive state machine** — always use `StateMachineController`, not `SimpleAnimation`, for anything interactive
- **flutter_animate** — chain `.animate()` on the widget, not on a wrapper; order matters

---

## Reference & Discovery

When a needed component isn't in this catalog, browse these first:

- **Pub.dev search**: `https://pub.dev/packages?q=<keyword>&sort=like`
- **Flutter Gems**: `https://fluttergems.dev/` — curated, categorized
- **Awesome Flutter**: `https://github.com/Solido/awesome-flutter`
- **LottieFiles** (free animations): `https://lottiefiles.com/`
- **Rive Community** (free riv files): `https://rive.app/community/`
- **Material Design 3 spec**: `https://m3.material.io/`
