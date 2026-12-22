/**
 * Widget catalog. FEATURED is written by hand: the widgets to learn first, with one
 * line each. The complete list comes from content/widgets.json (npm run sync:widgets).
 */

export type Category = "Core" | "Material" | "Cupertino";

export interface IndexedWidget {
  name: string;
  category: Category;
  /** Path in the Plumix repository. */
  file: string;
  /** Dart file it ports, rooted at flutter/, material_ui/ or cupertino_ui/. */
  dart?: string;
}

export interface WidgetIndex {
  /** Plumix release tag the index was generated from; source links point at it. */
  tag: string;
  widgets: IndexedWidget[];
}

export const CATEGORIES: Category[] = ["Core", "Material", "Cupertino"];

export const FEATURED: Record<Category, { title: string; widgets: Record<string, string> }[]> = {
  Core: [
    {
      title: "Layout",
      widgets: {
        Container: "Box with padding, margin, background, and decoration.",
        Row: "Lays out children horizontally using flex constraints.",
        Column: "Lays out children vertically using flex constraints.",
        Stack: "Positions children on top of one another.",
        Positioned: "Places a child at explicit insets within a Stack.",
        SizedBox: "Fixed-size box used for spacing or sizing children.",
        Padding: "Insets a child by EdgeInsets.",
        Align: "Aligns a child within itself with optional shrink-wrap factors.",
        Center: "Centers a child along both axes.",
        Expanded: "Expands a child of a Row/Column to fill available space.",
        Flexible: "Loosens a child's flex along the main axis.",
        Spacer: "Flex gap helper that fills remaining space in a Row/Column.",
        AspectRatio: "Sizes its child to a specific aspect ratio.",
        FractionallySizedBox: "Sizes its child as a fraction of available space.",
        FittedBox: "Scales and positions its child using BoxFit semantics.",
        UnconstrainedBox: "Passes unconstrained layout to its child along selected axes.",
        LimitedBox: "Applies max-size clamping only on unbounded axes.",
        OverflowBox: "Overrides min/max constraints passed to its child.",
        Offstage: "Lays out its child but hides paint, hit-test, and semantics.",
        Wrap: "Lays out children in runs that wrap to the next line.",
        ConstrainedBox: "Adds constraints to its child.",
        LayoutBuilder: "Builds a subtree from the constraints it is given.",
        SafeArea: "Insets its child away from notches and system bars.",
      },
    },
    {
      title: "Painting and effects",
      widgets: {
        DecoratedBox: "Paints a BoxDecoration before or after its child.",
        Image: "Displays a raster or vector image.",
        Opacity: "Applies an opacity to its child.",
        Transform: "Applies a transformation matrix before painting.",
        ClipRect: "Clips its child to a rectangle.",
        ClipRRect: "Clips its child to a rounded rectangle.",
        CustomPaint: "Calls your painter to draw on a canvas.",
        AnimatedContainer: "Container that animates when its values change.",
        AnimatedBuilder: "Rebuilds its subtree on each animation tick.",
      },
    },
    {
      title: "Text, input and focus",
      widgets: {
        Text: "Renders a styled text run with full typography and overflow support.",
        EditableText: "Low-level editable text field with controller, IME, and clipboard.",
        GestureDetector: "Detects taps, double-taps, long-press, pan, and hover via gesture arena.",
        Focus: "Manages a FocusNode and handles keyboard events.",
        FocusScope: "Groups focus nodes and constrains Tab traversal.",
      },
    },
    {
      title: "Scrolling",
      widgets: {
        SingleChildScrollView: "Scrollable wrapper for a single child.",
        ListView: "Scrollable, viewport-driven list via sliver pipeline.",
        GridView: "Scrollable grid, built lazily like ListView.",
        CustomScrollView: "Combines slivers such as app bars, lists and grids in one scroll.",
        PageView: "Scrolls page by page.",
      },
    },
    {
      title: "Navigation, data and accessibility",
      widgets: {
        Navigator: "Manages a stack of routes with named routing and observers.",
        Hero: "Shared-element transition between routes via flight choreography.",
        HeroMode: "Enables or disables Hero transitions in a subtree.",
        InheritedWidget: "Propagates data down the tree with dependency tracking.",
        Semantics: "Annotates the render tree with accessibility metadata and actions.",
        MediaQuery: "Screen size, padding, text scale and other settings from the host.",
        FutureBuilder: "Builds from the state of an async operation.",
        StreamBuilder: "Builds from the latest value of a stream.",
      },
    },
  ],
  Material: [
    {
      title: "App structure and navigation",
      widgets: {
        Theme: "Propagates ThemeData (M3 tokens, colors, text styles) to descendants.",
        Scaffold: "App shell with body, app bar, drawers, FAB, and bottom nav bar.",
        AppBar: "Top bar with title, leading, actions, toolbar height, and icon themes.",
        SliverAppBar: "App bar that scrolls, floats, pins and stretches inside a CustomScrollView.",
        Drawer: "Side panel with edge-drag open, velocity settle, and DrawerTheme.",
        BottomNavigationBar: "Fixed or shifting bottom tabs with animated label/icon/width transitions.",
        NavigationBar: "Material 3 bottom navigation with indicator pill and label behaviours.",
        NavigationRail: "Side navigation for wide layouts, with extended and compact modes.",
        TabBar: "Primary and secondary tabs driven by a TabController.",
        MaterialApp: "App root with theme, routes and localizations.",
      },
    },
    {
      title: "Buttons and menus",
      widgets: {
        ElevatedButton: "Filled button with elevation, ripple, hover/focus state layers.",
        FilledButton: "High-emphasis filled button; FilledButton.Tonal for secondary emphasis.",
        OutlinedButton: "Bordered, medium-emphasis button with outline token defaults.",
        TextButton: "Flat, low-emphasis button with state-layer overlays.",
        FloatingActionButton: "Circular/extended FAB with variants, tooltip, hero tag, and cursor.",
        SegmentedButton: "Single- or multi-select segmented control from Material 3.",
        ButtonBar: "Aligns action buttons in a row with automatic column overflow and spacing.",
        DropdownButton: "Tap-to-open selection list anchored to a button, with hint, disabled, and dense states.",
        PopupMenuButton: "Anchored popup menu with items, dividers, and checked entries.",
        MenuAnchor: "Anchored menus and cascading submenus with keyboard navigation.",
        IconButton: "Icon-only button in standard, filled and outlined styles.",
      },
    },
    {
      title: "Inputs and selection",
      widgets: {
        TextField: "Text input with InputDecoration: labels, helper and error text, borders, prefixes.",
        Checkbox: "Material checkbox with tristate; Checkbox.Adaptive uses CupertinoCheckbox.",
        Radio: "Material radio button; Radio.Adaptive uses CupertinoRadio on iOS/macOS.",
        Switch: "Material on/off toggle; Switch.Adaptive uses Cupertino path on iOS/macOS.",
        Slider: "Continuous or discrete slider with value indicator; RangeSlider for two thumbs.",
        Chip: "Input, choice, filter and action chips.",
        SearchBar: "Material 3 search bar; SearchAnchor opens the suggestions view.",
        DatePickerDialog: "Calendar and input date pickers, shown via showDatePicker.",
        TimePickerDialog: "Dial and input time pickers, shown via showTimePicker.",
      },
    },
    {
      title: "Content and feedback",
      widgets: {
        Card: "Material surface with elevated/filled/outlined variants, tint, and clipping.",
        ListTile: "One/two/three-line tile with leading, title, subtitle, trailing, and M3 heights.",
        ExpansionTile: "ListTile that expands to reveal children, with animated chevron.",
        DataTable: "Sortable rows and columns with header/data row styling and selection.",
        Stepper: "Vertical or horizontal step-by-step flow with per-step state icons and connectors.",
        Badge: "Small status indicator or count attached to an icon.",
        Tooltip: "Hover-triggered label overlay used by FAB and navigation bar tiles.",
        CarouselView: "Material 3 carousel with uncontained, hero and multi-browse layouts.",
        CircularProgressIndicator: "Determinate or indeterminate circular progress.",
        LinearProgressIndicator: "Determinate or indeterminate linear progress bar.",
        RefreshIndicator: "Pull-to-refresh wrapper with Material arrowhead/spinner animation and adaptive variants.",
      },
    },
    {
      title: "Dialogs and overlays",
      widgets: {
        AlertDialog: "Dialog with title, content and actions, shown via showDialog.",
        AboutDialog: "Application info dialog with an OSS license browser via LicensePage.",
        SnackBar: "Brief message at the bottom of the screen, managed by ScaffoldMessenger.",
        BottomSheet: "Modal and persistent bottom sheets with drag-to-dismiss.",
      },
    },
  ],
  Cupertino: [
    {
      title: "App structure and navigation",
      widgets: {
        CupertinoApp: "App root with Cupertino theme, localizations and iOS-style navigation.",
        CupertinoPageScaffold: "Basic iOS page layout with a navigation bar and content.",
        CupertinoTabScaffold: "Tabbed iOS app layout; each tab keeps its own navigation stack.",
        CupertinoTabBar: "iOS-style bottom tab bar.",
        CupertinoNavigationBar: "iOS-style top navigation bar.",
        CupertinoSliverNavigationBar: "Large-title navigation bar that collapses as content scrolls.",
        CupertinoPageRoute: "iOS page transition with the edge swipe-back gesture.",
        CupertinoSheetRoute: "iOS-style sheet that stacks over the previous page.",
      },
    },
    {
      title: "Controls",
      widgets: {
        CupertinoButton: "iOS-styled tappable button.",
        CupertinoSwitch: "iOS-styled on/off toggle via Switch.Adaptive with Cupertino drag thresholds.",
        CupertinoCheckbox: "iOS-style checkbox with Cupertino geometry, dark-mode gradient fill, and vector check indicator.",
        CupertinoRadio: "iOS-style radio button with Cupertino defaults, brightness-aware colors, and focus/pressed visuals.",
        CupertinoSlider: "iOS-style continuous or discrete slider.",
        CupertinoSegmentedControl: "Classic iOS segmented control.",
        CupertinoSlidingSegmentedControl: "iOS 13+ segmented control with a sliding thumb.",
        CupertinoActivityIndicator: "iOS-styled spinner.",
      },
    },
    {
      title: "Text input and pickers",
      widgets: {
        CupertinoTextField: "iOS-style text field with placeholder, prefix and clear button.",
        CupertinoSearchTextField: "iOS search field with search icon and clear button.",
        CupertinoPicker: "Wheel picker with the iOS magnifier and haptic-style selection.",
        CupertinoDatePicker: "Date, time and date-and-time wheel pickers.",
        CupertinoTimerPicker: "Countdown timer picker in hours, minutes and seconds.",
        CupertinoFormSection: "Grouped form rows in the iOS Settings style.",
      },
    },
    {
      title: "Lists, menus and dialogs",
      widgets: {
        CupertinoListSection: "Base and inset grouped list sections.",
        CupertinoListTile: "iOS-style list row with leading, title, subtitle and trailing.",
        CupertinoExpansionTile: "iOS-style expandable list row.",
        CupertinoContextMenu: "Long-press preview with an action menu, as on iOS.",
        CupertinoMenuAnchor: "Anchored iOS-style pull-down menu.",
        CupertinoActionSheet: "iOS action sheet with grouped actions and a cancel button.",
        CupertinoAlertDialog: "iOS-styled modal alert.",
        CupertinoSliverRefreshControl: "iOS pull-to-refresh inside a CustomScrollView.",
        CupertinoScrollbar: "iOS-style scrollbar that thickens while dragged.",
      },
    },
  ],
};

/** Release tags of the pinned upstreams; bump with the Plumix pins. */
const DART_ROOTS: [prefix: string, url: string][] = [
  ["flutter/", "https://github.com/flutter/flutter/blob/3.47.0/"],
  ["material_ui/", "https://github.com/flutter/packages/blob/material_ui-v1.11.1/packages/material_ui/"],
  ["cupertino_ui/", "https://github.com/flutter/packages/blob/cupertino_ui-v1.1.7/packages/cupertino_ui/"],
];

export const dartUrl = (path: string): string | undefined => {
  const root = DART_ROOTS.find(([prefix]) => path.startsWith(prefix));
  return root && root[1] + path.slice(root[0].length);
};

export const sourceUrl = (tag: string, file: string) => `https://github.com/Plumix-Net/Plumix/blob/${tag}/${file}`;
