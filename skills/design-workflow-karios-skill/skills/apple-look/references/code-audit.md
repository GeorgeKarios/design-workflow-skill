# Code audit

> Hand-written companion to `SKILL.md`. Load it when the artifact is source code or a repository
> rather than screenshots, and for any app that takes Apple Pay.

Screenshots show what a reviewer saw. Code shows what every build will show, including screens
nobody captured. This file lists what to search for, why each match matters, and what replaces
it. Every rule cites the guideline page it comes from; open that page before you flag anything.

## How to run it

1. **Find the surfaces App Review will see.** That includes web pages the app opens. A checkout,
   sign-in, or account page shown in `SFSafariViewController`, `ASWebAuthenticationSession`,
   `WKWebView`, Flutter's `url_launcher` or `webview_flutter`, or React Native's
   `react-native-webview` or `expo-web-browser` is part of the app under review, even when it
   lives in another repository. Ask for that repository if you don't have it.
2. **Search, then read.** The patterns below are starting points for `grep` or `rg`. A match is
   a lead, not a finding: open the file and confirm what it renders.
3. **Report in the `SKILL.md` format**, citing the guideline as usual and adding `path:line` for
   each finding. Mark anything you inferred without running the app as unverified.

## Apple Pay and payment marks

App Store Review Guideline 4.9 requires apps that use Apple Pay to use its branding and interface
elements as described in the Apple Pay Marketing Guidelines and the Human Interface Guidelines. A
hand-drawn button or mark is a common rejection, and a convincing recreation is still a
recreation. Load [Apple Pay](https://developer.apple.com/design/human-interface-guidelines/apple-pay) for every check below. Findings here are **Critical**,
because they block release.

### What to search for

| Pattern | Why it matters |
| --- | --- |
| The Apple logo glyph `U+F8FF` (`\uF8FF`, `&#xF8FF;`, or the raw character), an SVG path traced from the Apple logo, or an Apple logo image from any symbol set, next to the word "Pay" | [Apple Pay › Referring to Apple Pay](https://developer.apple.com/design/human-interface-guidelines/apple-pay): the logo never stands in for the company's name in text. Beside "Pay" inside a black pill, it is a rebuilt Apple Pay button |
| Icon-library glyphs: `fa-apple-pay`, `fa-cc-apple-pay`, `faApplePay`, `faCcApplePay`, `siApplepay`, `apple-pay` in icon-name props | [Apple Pay › Apple Pay mark](https://developer.apple.com/design/human-interface-guidelines/apple-pay): only the artwork Apple supplies is allowed, and a third-party redraw isn't Apple's artwork |
| An image asset named like `apple_pay`, `applepay`, or `apple-pay` (`.png`, `.svg`, `.pdf`, `.webp`) | Compare it with the files in Apple's download from the Apple Pay Marketing Guidelines page. Anything recolored, cropped, re-exported, or redrawn fails [Apple Pay › Apple Pay mark](https://developer.apple.com/design/human-interface-guidelines/apple-pay) |
| CSS or style props applied to that mark: `width` without `height` only, `border-radius`, `aspect-ratio`, `object-fit: cover`, `filter`, `box-shadow`, `transform`, animations, a removed border | [Apple Pay › Apple Pay mark](https://developer.apple.com/design/human-interface-guidelines/apple-pay): height is the only thing you may change, so no shadows, glows, flips, rotation, or animation |
| A styled button or tappable view whose label is "Apple Pay", "Pay", or the Apple glyph, built from `<button>`, `<div>`, `TouchableOpacity`, `Pressable`, `ElevatedButton`, `GestureDetector`, `InkWell`, `Button` with a custom label, or `UIButton` | [Apple Pay › Using Apple Pay buttons](https://developer.apple.com/design/human-interface-guidelines/apple-pay): use the system button and don't draw a lookalike. A custom button may start Apple Pay only if it doesn't show "Apple Pay" or the logo ([Apple Pay › Offering Apple Pay](https://developer.apple.com/design/human-interface-guidelines/apple-pay)) |
| A text-only "Apple Pay" option in a list where cards or other wallets show logos | [Apple Pay › Referring to Apple Pay](https://developer.apple.com/design/human-interface-guidelines/apple-pay): plain text is fine only if every payment option in the list is plain text. Otherwise use Apple's mark |
| "ApplePay", "Apple pay", "APPLE PAY", or a translated or transliterated name, such as "أبل باي" or "آبل باي" in Arabic copy | [Apple Pay › Referring to Apple Pay](https://developer.apple.com/design/human-interface-guidelines/apple-pay): write two words with a capital A and P, and keep the name in English in every language |
| Code that hides the Apple Pay button or greys it out because an option such as size or color hasn't been chosen yet | [Apple Pay › Offering Apple Pay](https://developer.apple.com/design/human-interface-guidelines/apple-pay): keep the button visible and active, and explain the problem after the tap. Hiding it on devices that can't pay is correct |
| An Apple Pay button smaller than other payment buttons or below the fold, or below 100 by 30 pt (140 by 30 pt for typed buttons such as Buy) | [Apple Pay › Button size and position](https://developer.apple.com/design/human-interface-guidelines/apple-pay) |

### What replaces it

| Stack | Apple Pay button | Notes |
| --- | --- | --- |
| SwiftUI | `PayWithApplePayButton` | Set the label and style through its initializer and `payWithApplePayButtonStyle` |
| UIKit, AppKit | `PKPaymentButton(paymentButtonType:paymentButtonStyle:)` | Only `cornerRadius` and size are yours to change |
| Web | `<apple-pay-button>` from Apple's `https://applepay.cdn-apple.com/jsapi/1.latest/apple-pay-sdk.js`, or `-webkit-appearance: -apple-pay-button` with `-apple-pay-button-type` and `-apple-pay-button-style` | Size the element only through `--apple-pay-button-width`, `--apple-pay-button-height`, `--apple-pay-button-border-radius`, `--apple-pay-button-padding`, and `--apple-pay-button-box-sizing`. Put nothing inside it and add no background |
| Flutter | `ApplePayButton` from the `pay` package, or your payment SDK's native Apple Pay button | It renders the native PassKit button through a `UiKitView` platform view |
| React Native | Your payment SDK's native button, for example `PlatformPayButton` from `@stripe/stripe-react-native` | It wraps the platform's own wallet button. Avoid wrappers that draw the button in JavaScript |

For the mark, ship Apple's file unchanged, set only its height, keep that height at least that of
the other payment marks, and leave clear space of a tenth of its height ([Apple Pay › Apple Pay
mark](https://developer.apple.com/design/human-interface-guidelines/apple-pay)). In a repository that normalizes line endings, mark the SVG as binary
(`*.svg binary` in `.gitattributes`) so the file stays byte-for-byte identical to Apple's.

**Guard it with a test.** A test that fails on the Apple glyph, on icon-library Apple Pay glyphs,
on styling applied to the mark, and when the official button element disappears keeps a redrawn
button from returning. Suggest one when the project has a test suite.

## Liquid Glass in code

Load Apple's [Materials](https://developer.apple.com/design/human-interface-guidelines/materials) page, then use this table as the checklist for what the code
renders:

| Pattern | Finding |
| --- | --- |
| SwiftUI `glassEffect(...)`, UIKit `UIGlassEffect` in a `UIVisualEffectView`, or AppKit `NSGlassEffectView` on list rows, cells, cards, or backgrounds | Glass in the content layer. Keep it on controls and navigation |
| More than a few custom glass surfaces on one screen, or glass views nested inside each other without a `GlassEffectContainer` (SwiftUI) or `UIGlassContainerEffect` (UIKit) | Too much glass, or glass sampling glass. Use few surfaces and group neighbours in one container |
| `.clear` glass over text, lists, or plain backgrounds | Wrong variant. Clear glass suits photos and video; use the regular one where people read |
| Tinted glass, `.buttonStyle(.glassProminent)`, or `UIButton.Configuration.prominentGlass()` on more than one or two actions per view | Too much color. Tint only the main action |
| A solid or semi-opaque background painted under a toolbar or tab bar, such as `toolbarBackground(_:for:)` with an opaque color, an opaque `UIBarAppearance` background, or a full-width colored view behind the bar | Replaces the system material and its scroll edge effect. Remove the background |
| A hand-built tab bar or toolbar (an `HStack` pinned to the bottom, a custom `UIView` bar) where `TabView`, `UITabBarController`, `.toolbar`, or `UIToolbar` would do | Misses the system material, its adaptations, and the iPhone Duo side placement below |
| `UIDesignRequiresCompatibility` set to `YES` in `Info.plist` | The app runs in a compatibility mode that shows the previous design. Apple's documentation says to use the key temporarily and that the system ignores it when you build for iOS, iPadOS, Mac Catalyst, or macOS 27 or later. Flag it as High when the project builds with those SDKs, because the redesign it was postponing is already live |
| No branch on `accessibilityReduceTransparency` (SwiftUI) or `UIAccessibility.isReduceTransparencyEnabled` (UIKit) around custom glass or blur | Missing accessibility state. Give a solid or frosted fallback, and check Increase Contrast too |
| Flutter `BackdropFilter`, React Native `BlurView`, or CSS `backdrop-filter` imitating glass | Apply the same rules. Check text contrast over the busiest content behind it, and add an opaque fallback for reduced transparency |

Standard system bars, sheets, and controls adopt the material on their own. Prefer removing a
custom imitation over tuning it.

## iPhone Duo readiness in code

Load [Designing For Iphone Duo](https://developer.apple.com/design/human-interface-guidelines/designing-for-iphone-duo). An app built from standard components, with a layout that
resizes, adapts to the device's poses mostly by itself. The audit looks for code that breaks
either half of that: custom parts, or layouts that can't resize.

| Pattern | Finding |
| --- | --- |
| Fixed widths or sizes: `.frame(width: 390)`, constants like `screenWidth = 393`, `UIScreen.main.bounds` (the screen, not the window; Apple's documentation discourages `UIScreen.main`), `MediaQuery.of(context).size` used to pick a device type, `Dimensions.get('screen')` | [Designing For Iphone Duo › Best practices](https://developer.apple.com/design/human-interface-guidelines/designing-for-iphone-duo): a layout shouldn't depend on one width or one display. Use size classes (`horizontalSizeClass`, `traitCollection`), layout margins, and safe area insets, or the window size (`LayoutBuilder`, `MediaQuery.sizeOf`, `useWindowDimensions`) |
| Layout chosen by device model or idiom, such as `userInterfaceIdiom == .phone` deciding single versus split layout | The outer and inner displays are the same iPhone at different sizes. Branch on size class instead ([Designing For Iphone Duo › Device poses](https://developer.apple.com/design/human-interface-guidelines/designing-for-iphone-duo)) |
| Custom bars drawn by Flutter, React Native, or a webview: `BottomNavigationBar`, `CupertinoTabBar`, a bottom-tab navigator, a fixed-position footer | System bars move to the side on iPhone Duo; custom ones stay where the code puts them. Flag as High and check whether the framework version adapts them ([Designing For Iphone Duo › Vertical controls](https://developer.apple.com/design/human-interface-guidelines/designing-for-iphone-duo)) |
| Code that moves bars off the system placement, such as manual side placement or re-pinning to the bottom | [Designing For Iphone Duo › Vertical controls](https://developer.apple.com/design/human-interface-guidelines/designing-for-iphone-duo): leave bars where the system puts them unless there is a strong reason |
| Manual spacers between toolbar items (`Spacer()`, `.fixedSpace`, fixed `SizedBox` widths) | Use `ToolbarItemGroup` or `UIBarButtonItemGroup` ([Designing For Iphone Duo › Vertical controls](https://developer.apple.com/design/human-interface-guidelines/designing-for-iphone-duo)) |
| Toolbar items with a symbol and no title: `Image(systemName:)` alone, or `UIBarButtonItem(image:)` without a title | Give both, for example with `Label` ([Designing For Iphone Duo › Vertical controls](https://developer.apple.com/design/human-interface-guidelines/designing-for-iphone-duo)) |
| An app-owned overflow menu behind an ellipsis | Move the actions into `ToolbarOverflowMenu` or `additionalOverflowItems`, and keep the ellipsis for overflow ([Designing For Iphone Duo › Vertical controls](https://developer.apple.com/design/human-interface-guidelines/designing-for-iphone-duo)) |
| Several toolbar items and no `ToolbarItemVisibilityPriority` or `UIBarButtonItemVisibilityPriority` | Frequent actions may overflow first. Low unless the screen is task-oriented |
| Custom overlays, floating buttons, or grids with an odd column count on the inner display, and no `ReservedRegion` or `UIView.ReservedRegion` handling | Content can sit under the fold or the camera. [Designing For Iphone Duo › Reserved regions](https://developer.apple.com/design/human-interface-guidelines/designing-for-iphone-duo) |
| Two panes in an `HStack`, `VStack`, or `ZStack` that a size change should rearrange | Consider `ArrangementView` or `UIArrangementViewController`, with navigation outside it ([Designing For Iphone Duo › Arrangement views](https://developer.apple.com/design/human-interface-guidelines/designing-for-iphone-duo)) |
| A game that locks orientation and letterboxes | [Designing For Iphone Duo › Best practices](https://developer.apple.com/design/human-interface-guidelines/designing-for-iphone-duo): a game should stay playable in every pose |

Recommend checking the result in Xcode's Device Hub across the outer display, the inner display,
a partial fold, and Split View. Code review can't confirm those states on its own.
