import { Link } from "react-router-dom";
import { Seo } from "@/components/Seo";
import { CodeBlock } from "@/components/site/CodeBlock";
import { DocsLayout, H2 } from "@/components/site/DocsLayout";

const androidCode = `public sealed class MainActivity : PlumixActivity
{
    protected override Widget CreateApp() => new MyApp();
}`;

const iosCode = `[Register("SceneDelegate")]
public sealed class SceneDelegate : PlumixSceneDelegate
{
    protected override PlumixViewController CreateViewController() => new MainViewController();
}

public sealed class MainViewController : PlumixViewController
{
    protected override Widget CreateApp() => new MyApp();
}`;

const desktopCode = `public sealed class App : PlumixApplication
{
    protected override Widget CreateRootWidget() => new MyApp();
}`;

const DocsPlatforms = () => (
  <DocsLayout
    path="/docs/platforms"
    title="Platforms"
    intro="The widgets live in one shared project. Each platform adds a small project that creates the root widget."
  >
    <Seo path="/docs/platforms" />

    <H2 id="requirements">What each platform needs</H2>
    <div className="table-scroll" tabIndex={0}>
      <table>
        <thead>
          <tr>
            <th scope="col">Platform</th>
            <th scope="col">Package</th>
            <th scope="col">Rendering</th>
            <th scope="col">To build it</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Android 7.0+</td>
            <td>Plumix.Android</td>
            <td>Impeller</td>
            <td>
              <code>android</code> workload, JDK 17 or newer
            </td>
          </tr>
          <tr>
            <td>iOS 15+</td>
            <td>Plumix.iOS</td>
            <td>Impeller on Metal</td>
            <td>
              A Mac with Xcode, <code>ios</code> workload
            </td>
          </tr>
          <tr>
            <td>Windows, macOS, Linux</td>
            <td>Plumix.Avalonia</td>
            <td>Avalonia and Skia</td>
            <td>.NET 11 SDK</td>
          </tr>
          <tr>
            <td>Browser</td>
            <td>Plumix.Avalonia</td>
            <td>Avalonia, WebAssembly</td>
            <td>Not in the template yet</td>
          </tr>
        </tbody>
      </table>
    </div>

    <H2 id="android">Android</H2>
    <p>
      The Android project is one activity. The host passes touch, the keyboard, autofill, accessibility, predictive back
      and state restoration to the framework.
    </p>
    <CodeBlock code={androidCode} language="csharp" filename="MainActivity.cs" />
    <p>Run it on a connected device or emulator:</p>
    <CodeBlock code="dotnet build HelloPlumix.Android -t:Run" language="bash" />
    <p>
      Use <code>-t:Run</code> rather than installing the APK yourself. A Debug build relies on fast deployment, so its
      APK does not contain your assemblies.
    </p>

    <H2 id="ios">iOS</H2>
    <p>
      iOS needs a scene delegate and a view controller. Set <code>RestorationIdentifier</code> on the controller to turn
      on state restoration.
    </p>
    <CodeBlock code={iosCode} language="csharp" filename="AppDelegate.cs" />
    <CodeBlock code="dotnet build HelloPlumix.iOS -t:Run -r iossimulator-arm64" language="bash" />

    <H2 id="desktop">Desktop</H2>
    <p>
      Desktop runs in an Avalonia window. It is the fastest place to work on a layout, because hot reload keeps your
      state between edits.
    </p>
    <CodeBlock code={desktopCode} language="csharp" filename="Program.cs" />
    <CodeBlock code="dotnet watch --project HelloPlumix.Desktop" language="bash" />

    <H2 id="browser">Browser</H2>
    <p>
      The browser uses Avalonia's WebAssembly host. The template does not create this project yet; copy{" "}
      <a
        href="https://github.com/Plumix-Net/Plumix/tree/main/src/Sample/Plumix.Browser"
        target="_blank"
        rel="noreferrer"
      >
        the browser sample
      </a>{" "}
      and point it at your shared project.
    </p>

    <H2 id="aot">Native AOT on phones</H2>
    <p>
      Plumix's packages are trim-safe and AOT-compatible. Add one property to the Android and iOS projects:
    </p>
    <CodeBlock
      code={`<PropertyGroup>\n  <PublishAot>true</PublishAot>\n</PropertyGroup>`}
      language="xml"
      filename="HelloPlumix.Android.csproj"
    />
    <p>
      NetBench's APK went from 29.2 MB to 16.2 MB this way, and its IPA from 35.4 MB to 20.7 MB. Your own code and
      dependencies must not rely on reflection that the trimmer cannot see.
    </p>
    <p>
      The <Link to="/blog/android-ios-app-in-csharp-without-maui">Android and iOS tutorial</Link> goes through the
      generated projects file by file.
    </p>
  </DocsLayout>
);

export default DocsPlatforms;
