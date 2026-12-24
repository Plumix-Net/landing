/** Every published package, in the order /packages lists them. Bump `ports` with each upstream pin. */

export interface PlumixPackage {
  name: string;
  desc: string;
  /** Upstream the package ports and versions itself after. */
  ports?: string;
  /** Only prerelease versions are on NuGet, so the install command needs `--prerelease`. */
  preview?: boolean;
  /** Overrides `dotnet add package <name>`. */
  install?: string;
}

export interface PackageGroup {
  id: string;
  title: string;
  intro: string;
  packages: PlumixPackage[];
}

const FLUTTER = "Flutter 3.47.0";

export const PACKAGE_GROUPS: PackageGroup[] = [
  {
    id: "ui",
    title: "Widgets",
    intro: "Your shared project references these. The core is enough on its own; add a design library if you want one.",
    packages: [
      {
        name: "Plumix",
        desc: "The framework: widgets, elements, render objects, gestures, navigation, scrolling, text and semantics.",
        ports: FLUTTER,
      },
      {
        name: "Plumix.Material",
        desc: "Flutter's Material library with Material 2 and 3 theming, 8,825 icons and 119 locales.",
        ports: "material_ui 1.11.1",
      },
      {
        name: "Plumix.Cupertino",
        desc: "Flutter's iOS-style library: navigation bars, tab scaffolds, pickers, sheets and context menus.",
        ports: "cupertino_ui 1.1.7",
      },
    ],
  },
  {
    id: "hosts",
    title: "Hosts and templates",
    intro: "One per platform project. The template adds the right one to each.",
    packages: [
      {
        name: "Plumix.Templates",
        desc: "Creates a shared widget project with desktop, Android and iOS projects around it.",
        install: "dotnet new install Plumix.Templates",
      },
      { name: "Plumix.Android", desc: "Android 7.0 and later. Renders through Impeller.", ports: FLUTTER },
      { name: "Plumix.iOS", desc: "iOS 15 and later. Renders through Impeller on Metal.", ports: FLUTTER },
      {
        name: "Plumix.Avalonia",
        desc: "Windows, macOS, Linux and the browser. Renders through Avalonia and Skia.",
      },
    ],
  },
  {
    id: "state",
    title: "State and translations",
    intro: "Ports of the pub.dev packages Flutter apps lean on most.",
    packages: [
      {
        name: "Plumix.Provider",
        desc: "Every provider of the original, Consumer, Selector, context.Watch, Read and Select.",
        ports: "provider 6.1.5",
        preview: true,
      },
      {
        name: "Plumix.Bloc",
        desc: "BlocProvider, BlocBuilder, BlocListener and the rest of the widget set.",
        ports: "flutter_bloc 9.1.1",
        preview: true,
      },
      {
        name: "Plumix.Bloc.Core",
        desc: "Cubit and Bloc with no UI dependency, for shared logic, servers and tests.",
        ports: "bloc 9.2.1",
        preview: true,
      },
      {
        name: "Plumix.Slang",
        desc: "Typed translations that rebuild the tree when the locale changes.",
        ports: "slang_flutter 4.19.0",
        preview: true,
      },
    ],
  },
  {
    id: "platform",
    title: "Platform services",
    intro: "They call Android and iOS APIs directly. The purchases package works without Plumix.",
    packages: [
      {
        name: "Plumix.GoogleSignIn",
        desc: "Google ID tokens for your backend and access tokens for Google APIs, on Android and iOS.",
        ports: "google_sign_in 7.2.0",
        preview: true,
      },
      {
        name: "Plumix.SignInWithApple",
        desc: "The native Apple sheet on iOS, Apple's web page on Android, and the button.",
        ports: "sign_in_with_apple 8.2.0",
        preview: true,
      },
      {
        name: "Plumix.InAppPurchase",
        desc: "One API over StoreKit and Play Billing.",
        ports: "in_app_purchase 3.3.1",
        preview: true,
      },
    ],
  },
  {
    id: "fsharp",
    title: "F#",
    intro: "The same widgets from F#.",
    packages: [
      { name: "Plumix.FSharp", desc: "A widget DSL for F#." },
      { name: "Plumix.Elmish", desc: "Runs an Elmish (MVU) program as a Plumix app." },
    ],
  },
];

export const installCommand = (p: PlumixPackage) =>
  p.install ?? `dotnet add package ${p.name}${p.preview ? " --prerelease" : ""}`;
export const nugetUrl = (p: PlumixPackage) => `https://www.nuget.org/packages/${p.name}/`;
