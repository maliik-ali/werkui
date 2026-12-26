import type { ComponentType } from "react";
import ShimmerButtonDemo from "@/registry/werkui/examples/shimmer-button-demo";
import AnnouncementBannerDemo from "@/registry/werkui/examples/announcement-banner-demo";
import MarqueeDemo from "@/registry/werkui/examples/marquee-demo";
import GradientTextDemo from "@/registry/werkui/examples/gradient-text-demo";
import BentoGridDemo from "@/registry/werkui/examples/bento-grid-demo";
import HeroSectionDemo from "@/registry/werkui/examples/hero-section-demo";
import MetricCardDemo from "@/registry/werkui/examples/metric-card-demo";
import NavbarDemo from "@/registry/werkui/examples/navbar-demo";
import PricingCardsDemo from "@/registry/werkui/examples/pricing-cards-demo";
import DataTableDemo from "@/registry/werkui/examples/data-table-demo";
import GaugeChartCardDemo from "@/registry/werkui/examples/gauge-chart-card-demo";
import ProgressListDemo from "@/registry/werkui/examples/progress-list-demo";
import SparklineCardDemo from "@/registry/werkui/examples/sparkline-card-demo";
import AreaChartCardDemo from "@/registry/werkui/examples/area-chart-card-demo";
import AvatarDemo from "@/registry/werkui/examples/avatar-demo";
import BarChartCardDemo from "@/registry/werkui/examples/bar-chart-card-demo";
import PageHeaderDemo from "@/registry/werkui/examples/page-header-demo";
import SelectDemo from "@/registry/werkui/examples/select-demo";
import SidebarDemo from "@/registry/werkui/examples/sidebar-demo";
import StatCardDemo from "@/registry/werkui/examples/stat-card-demo";
import NumberTickerDemo from "@/registry/werkui/examples/number-ticker-demo";
import TestimonialsMarqueeDemo from "@/registry/werkui/examples/testimonials-marquee-demo";
import SectionHeaderDemo from "@/registry/werkui/examples/section-header-demo";
import WordRotateDemo from "@/registry/werkui/examples/word-rotate-demo";
import TiltedShowcaseDemo from "@/registry/werkui/examples/tilted-showcase-demo";
import StatsGridDemo from "@/registry/werkui/examples/stats-grid-demo";
import FeatureCardsDemo from "@/registry/werkui/examples/feature-cards-demo";
import LogoCloudDemo from "@/registry/werkui/examples/logo-cloud-demo";
import FaqAccordionDemo from "@/registry/werkui/examples/faq-accordion-demo";
import CtaSectionDemo from "@/registry/werkui/examples/cta-section-demo";
import GradientPanelDemo from "@/registry/werkui/examples/gradient-panel-demo";
import GridFrameDemo from "@/registry/werkui/examples/grid-frame-demo";
import FoundationGridDemo from "@/registry/werkui/examples/foundation-grid-demo";
import CardBridgeDemo from "@/registry/werkui/examples/card-bridge-demo";
import ConnectedCardsDemo from "@/registry/werkui/examples/connected-cards-demo";
import SpotlightCarouselDemo from "@/registry/werkui/examples/spotlight-carousel-demo";
import SelectionTextDemo from "@/registry/werkui/examples/selection-text-demo";
import TemplateGalleryDemo from "@/registry/werkui/examples/template-gallery-demo";
import FeatureTabsDemo from "@/registry/werkui/examples/feature-tabs-demo";
import FeatureStepsDemo from "@/registry/werkui/examples/feature-steps-demo";
import ComparisonTableDemo from "@/registry/werkui/examples/comparison-table-demo";
import TokenSwatchesDemo from "@/registry/werkui/examples/token-swatches-demo";
import FooterDemo from "@/registry/werkui/examples/footer-demo";
import PromptInputDemo from "@/registry/werkui/examples/prompt-input-demo";
import ModelSelectorDemo from "@/registry/werkui/examples/model-selector-demo";
import PromptSuggestionsDemo from "@/registry/werkui/examples/prompt-suggestions-demo";
import AiPromptHeroDemo from "@/registry/werkui/examples/ai-prompt-hero-demo";
import BrandLogosDemo from "@/registry/werkui/examples/brand-logos-demo";
import OpenInAiDemo from "@/registry/werkui/examples/open-in-ai-demo";
import PreviewFrameDemo from "@/registry/werkui/examples/preview-frame-demo";
import InsightCardDemo from "@/registry/werkui/examples/insight-card-demo";

export type PropDoc = { name: string; type: string; default?: string; description: string };

export type RegistryComponent = {
  slug: string;
  title: string;
  description: string;
  category: "Buttons" | "Text" | "Layout" | "Sections" | "Dashboard" | "AI";
  /** Path of the component source, relative to the project root. */
  file: string;
  Demo: ComponentType;
  props: PropDoc[];
  /** npm packages the component needs (informational on the docs page). */
  dependencies?: string[];
  /** Slugs of other WerkUI components it builds on. */
  uses?: string[];
  /** Shown with a "New" badge in navigation. Keep it on the latest release only. */
  isNew?: boolean;
};

/** Order of the groups in the docs. A category that is not listed goes last. */
const categoryOrder: string[] = ["AI", "Sections", "Dashboard", "Text", "Buttons", "Layout"];

const f = (slug: string) => `src/registry/werkui/${slug}.tsx`;

export const components: RegistryComponent[] = [
  {
    slug: "bar-chart-card",
    title: "Bar Chart Card",
    description: "A dashboard card with a diverging bar chart, a legend and axis labels. Built with plain CSS, so it needs no chart library.",
    category: "Dashboard",
    file: f("bar-chart-card"),
    Demo: BarChartCardDemo,
    props: [
      { name: "title", type: "ReactNode", description: "Card heading." },
      { name: "action", type: "ReactNode", description: "Slot on the right of the heading, for example a period select." },
      { name: "data", type: "{ label: string; above: number; below: number }[]", description: "One entry per bar. below is a positive number drawn under the zero line." },
      { name: "aboveLabel", type: "string", description: "Legend and tooltip name of the series above zero." },
      { name: "belowLabel", type: "string", description: "Legend and tooltip name of the series below zero." },
      { name: "step", type: "number", default: "100", description: "Distance between grid lines and Y-axis labels." },
      { name: "formatTick", type: "(value: number) => string", description: "Format Y-axis labels. Defaults to a signed number." },
    ],
  },
  {
    slug: "stat-card",
    title: "Stat Card",
    description: "A dashboard metric with a label, a large value, a caption and an optional progress ring. Group several in one card.",
    category: "Dashboard",
    file: f("stat-card"),
    Demo: StatCardDemo,
    props: [
      { name: "label", type: "string", description: "Short name of the metric." },
      { name: "value", type: "ReactNode", description: "The headline number." },
      { name: "caption", type: "ReactNode", description: "Small line under the value, for example the period." },
      { name: "progress", type: "number", description: "0 to 100. Shows a progress ring on the right when set." },
      { name: "StatCardGroup", type: "component", description: "Card surface for several StatCards: stacked with dividers on phones, equal columns from the sm breakpoint up." },
    ],
  },
  {
    slug: "sidebar",
    title: "Sidebar",
    description: "App navigation for dashboards. Sticky beside the content on desktop, an off-canvas drawer on phones and tablets, with collapsible groups, an active state, search and a user card.",
    category: "Dashboard",
    file: f("sidebar"),
    Demo: SidebarDemo,
    dependencies: ["lucide-react"],
    props: [
      { name: "SidebarProvider", type: "component", description: "Holds the drawer's open state so a SidebarTrigger can open it. Prop: defaultOpen." },
      { name: "Sidebar", type: "component", description: "The panel. Sticky from lg up, a drawer below lg (Escape or the backdrop closes it)." },
      { name: "SidebarTrigger", type: "component", description: "Menu button that opens the drawer. Hidden from lg up." },
      { name: "SidebarHeader / SidebarSearch / SidebarContent / SidebarFooter", type: "component", description: "Logo area, search field, scrollable nav and bottom area." },
      { name: "SidebarItem", type: "component", description: "A link. Props: icon, active (accent background, left bar, aria-current), trailing." },
      { name: "SidebarGroup", type: "component", description: "Collapsible group on a native details element. Props: label, icon, active, defaultOpen." },
      { name: "SidebarUser", type: "component", description: "Signed-in user card. Props: name, description, avatar (initials when missing)." },
      { name: "SidebarSeparator", type: "component", description: "Thin divider between sections." },
    ],
  },
  {
    slug: "page-header",
    title: "Page Header",
    description: "The title row at the top of a dashboard page: title, description, an optional leading element and actions. Stacks on phones, one row from sm up.",
    category: "Dashboard",
    file: f("page-header"),
    Demo: PageHeaderDemo,
    props: [
      { name: "title", type: "ReactNode", description: "Page title." },
      { name: "titleAs", type: '"h1" | "h2"', default: '"h1"', description: "Heading level of the title. Use h1 once per page." },
      { name: "description", type: "ReactNode", description: "One line under the title." },
      { name: "leading", type: "ReactNode", description: "Element before the title, e.g. a SidebarTrigger." },
      { name: "actions", type: "ReactNode", description: "Buttons or filters on the right; they wrap under the title on phones." },
    ],
  },
  {
    slug: "select",
    title: "Select",
    description: "A styled native select for filters and periods. Keyboard, screen readers and phone pickers work as the browser provides. Optional leading icon, two sizes.",
    category: "Dashboard",
    file: f("select"),
    Demo: SelectDemo,
    dependencies: ["lucide-react"],
    props: [
      { name: "size", type: '"sm" | "md"', default: '"md"', description: "Height of the control: 32px or 36px." },
      { name: "icon", type: "ReactNode", description: "Icon shown before the value." },
      { name: "children", type: "<option> elements", description: "The choices. Give the select an aria-label or a label." },
    ],
  },
  {
    slug: "avatar",
    title: "Avatar",
    description: "A round user picture, or initials on the primary colour when there is no image. Three sizes, a status dot, and AvatarGroup for overlapping stacks with a +N chip.",
    category: "Dashboard",
    file: f("avatar"),
    Demo: AvatarDemo,
    props: [
      { name: "name", type: "string", description: "Full name: alt text and initials." },
      { name: "src", type: "string", description: "Image URL. Initials are shown when missing." },
      { name: "size", type: '"sm" | "md" | "lg"', default: '"md"', description: "24, 32 or 40px." },
      { name: "status", type: '"online" | "away" | "offline"', description: "Dot at the bottom right (success, warning or muted token)." },
      { name: "AvatarGroup", type: "component", description: "Overlapping avatars. Props: max (default 4), size of the +N chip." },
    ],
  },
  {
    slug: "metric-card",
    title: "Metric Card",
    description: "A KPI card: label with an icon, a large value and a change badge that turns success or destructive with the sign. MetricCardGrid lays them out in as many columns as fit.",
    category: "Dashboard",
    file: f("metric-card"),
    Demo: MetricCardDemo,
    dependencies: ["lucide-react"],
    props: [
      { name: "label", type: "string", description: "Name of the metric." },
      { name: "value", type: "ReactNode", description: "The headline number." },
      { name: "icon", type: "ReactNode", description: "Icon before the label." },
      { name: "delta", type: "number", description: "Change in percent. Positive: success badge, negative: destructive badge." },
      { name: "description", type: "ReactNode", description: "Small line under the value." },
      { name: "action", type: "ReactNode", description: "Element at the top right, e.g. a menu button. Hidden in the compact variant and when the card is narrower than 13rem." },
      { name: "variant", type: "\"default\" | \"compact\"", default: "\"default\"", description: "compact stacks the badge under the value and hides the action. The default variant stacks the badge by itself when the card is narrower than 13rem." },
      { name: "MetricCardGrid", type: "component", description: "Two columns on phones, as many 14rem columns as fit from sm up." },
    ],
  },
  {
    slug: "area-chart-card",
    title: "Area Chart Card",
    description: "A smooth area chart for one or two series in a card, with a headline value, a badge slot, a legend and an action slot. Pure SVG, no chart library; colours from chart-1 and chart-2.",
    category: "Dashboard",
    file: f("area-chart-card"),
    Demo: AreaChartCardDemo,
    props: [
      { name: "title", type: "ReactNode", description: "Card title." },
      { name: "value", type: "ReactNode", description: "Headline number under the title." },
      { name: "badge", type: "ReactNode", description: "Element next to the value, e.g. a change badge." },
      { name: "action", type: "ReactNode", description: "Top right slot, e.g. a Select." },
      { name: "labels", type: "string[]", description: "X-axis labels. Every second label hides on phones." },
      { name: "series", type: "{ name: string; values: number[] }[]", description: "One or two series: the first is filled (chart-1), the second a dashed line (chart-2)." },
      { name: "ticks", type: "number", default: "5", description: "Grid lines above zero." },
      { name: "formatTick", type: "(value: number) => string", description: "Formats Y-axis labels and tooltips." },
    ],
  },
  {
    slug: "sparkline-card",
    title: "Sparkline Card",
    description: "A small card with a value, a badge slot and a compact line or bar chart, with a footer line and an action. Pure SVG.",
    category: "Dashboard",
    file: f("sparkline-card"),
    Demo: SparklineCardDemo,
    props: [
      { name: "title", type: "ReactNode", description: "Card title." },
      { name: "value", type: "ReactNode", description: "Headline number." },
      { name: "badge", type: "ReactNode", description: "Element next to the value." },
      { name: "data", type: "number[]", description: "The series, oldest first." },
      { name: "variant", type: '"line" | "bar"', default: '"line"', description: "Line in chart-1, or bars alternating chart-1 and chart-2." },
      { name: "footer", type: "ReactNode", description: "Small line at the bottom." },
      { name: "action", type: "ReactNode", description: "Bottom right slot, e.g. a link." },
    ],
  },
  {
    slug: "gauge-chart-card",
    title: "Gauge Chart Card",
    description: "A half-circle gauge split into up to five parts of a whole (chart-1 to chart-5), with the total in the middle and a legend with values.",
    category: "Dashboard",
    file: f("gauge-chart-card"),
    Demo: GaugeChartCardDemo,
    props: [
      { name: "segments", type: "{ label: string; value: number }[]", description: "Up to five parts of the whole." },
      { name: "title", type: "ReactNode", description: "Card title." },
      { name: "action", type: "ReactNode", description: "Top right slot." },
      { name: "value", type: "ReactNode", description: "Number in the middle. Defaults to the total." },
      { name: "caption", type: "ReactNode", description: "Line under the number." },
      { name: "formatValue", type: "(value: number) => string", description: "Formats the total and legend values." },
    ],
  },
  {
    slug: "progress-list",
    title: "Progress List",
    description: "Labelled progress bars for shares, such as users by country or team progress. Each bar is an accessible progressbar.",
    category: "Dashboard",
    file: f("progress-list"),
    Demo: ProgressListDemo,
    props: [
      { name: "items", type: "{ label: ReactNode; value: number; display?: ReactNode }[]", description: "Rows: label, 0 to 100, optional text on the right." },
      { name: "color", type: '"primary" | "chart-1" … "chart-5"', default: '"primary"', description: "Bar colour token." },
    ],
  },
  {
    slug: "data-table",
    title: "Data Table",
    description: "A table in a card with a title, an action slot, optional row selection and columns that hide below a breakpoint. Scrolls inside its card, never the page. StatusBadge for row states.",
    category: "Dashboard",
    file: f("data-table"),
    Demo: DataTableDemo,
    props: [
      { name: "columns", type: "DataTableColumn<T>[]", description: "key, header, cell(row), align, hideBelow (sm | md | lg), className." },
      { name: "rows", type: "T[]", description: "The data." },
      { name: "getRowId", type: "(row: T) => string", description: "Stable id of a row." },
      { name: "selectable", type: "boolean", description: "Adds checkboxes and a select-all checkbox." },
      { name: "onSelectionChange", type: "(ids: string[]) => void", description: "Called with the selected ids." },
      { name: "title / action / footer", type: "ReactNode", description: "Card title, top right slot, area under the table." },
      { name: "caption", type: "string", description: "Accessible name. Defaults to the title." },
      { name: "empty", type: "ReactNode", default: '"No results."', description: "Shown when there are no rows." },
      { name: "StatusBadge", type: "component", description: 'tone: "success" | "warning" | "destructive" | "neutral".' },
    ],
  },
  {
    slug: "navbar",
    title: "Navbar",
    description: "A sticky navigation bar with dropdown menus, a blurred background on scroll and an accessible mobile menu.",
    category: "Sections",
    file: f("navbar"),
    Demo: NavbarDemo,
    dependencies: ["lucide-react"],
    props: [
      { name: "logo", type: "ReactNode", description: "Logo or brand, usually a link to the home page." },
      { name: "links", type: "{ label: string; href?: string; items?: NavbarItem[] }[]", description: "Navigation links. A link with items opens a menu. Each item has a label, href, description and icon." },
      { name: "actions", type: "ReactNode", description: "Buttons shown on the right." },
      { name: "tools", type: "ReactNode", description: "Small controls that stay visible on phones next to the menu button, for example search." },
      { name: "linkAs", type: "ElementType", default: '"a"', description: "Element used for the links, for example Link from next/link. From a server component, pass a client component." },
    ],
  },
  {
    slug: "pricing-cards",
    title: "Pricing Cards",
    description: "Pricing plans with one-time prices or a monthly and yearly toggle, and a highlighted featured plan.",
    category: "Sections",
    file: f("pricing-cards"),
    Demo: PricingCardsDemo,
    dependencies: ["lucide-react"],
    props: [
      { name: "plans", type: "PricingPlan[]", description: "Plans with name, price, features, cta and optional priceNote, featured and badge. A single price hides the billing toggle." },
      { name: "currency", type: "string", default: '"$"', description: "Currency symbol for numeric prices." },
      { name: "defaultBilling", type: '"monthly" | "yearly"', default: '"monthly"', description: "Initially selected billing period." },
      { name: "yearlyLabel", type: "string", description: 'Small label beside the yearly option, e.g. "Save 20%".' },
    ],
  },
  {
    slug: "testimonials-marquee",
    title: "Testimonials Marquee",
    description: "Rows of testimonial cards that scroll in opposite directions and pause on hover.",
    category: "Sections",
    file: f("testimonials-marquee"),
    Demo: TestimonialsMarqueeDemo,
    uses: ["marquee"],
    props: [
      { name: "testimonials", type: "Testimonial[]", description: "Items with name, quote and optional handle and avatar." },
      { name: "rows", type: "number", default: "2", description: "Number of scrolling rows. Rows alternate direction." },
      { name: "duration", type: "string", default: '"40s"', description: "Time for one loop." },
    ],
  },
  {
    slug: "hero-section",
    title: "Hero Section",
    description: "A staggered-reveal hero with announcement, headline, copy, actions and optional media.",
    category: "Sections",
    file: f("hero-section"),
    Demo: HeroSectionDemo,
    dependencies: ["motion"],
    props: [
      { name: "announcement", type: "ReactNode", description: "Pill above the title, e.g. an AnnouncementBanner." },
      { name: "title", type: "ReactNode", description: "The headline." },
      { name: "description", type: "ReactNode", description: "Supporting copy." },
      { name: "actions", type: "ReactNode", description: "Buttons or links under the copy." },
      { name: "media", type: "ReactNode", description: "Product screenshot or demo. Below the text when centered, on the right when split." },
      { name: "layout", type: '"centered" | "split"', default: '"centered"', description: "split puts the text on the left and the media on the right from the lg breakpoint." },
      { name: "tone", type: '"default" | "inverted"', default: '"default"', description: "inverted sets light text for heroes on a brand-coloured surface." },
    ],
  },
  {
    slug: "bento-grid",
    title: "Bento Grid",
    description: "A responsive bento layout of feature cards with hover reveal and a background slot.",
    category: "Sections",
    file: f("bento-grid"),
    Demo: BentoGridDemo,
    dependencies: ["lucide-react"],
    props: [
      { name: "name", type: "string", description: "Card title." },
      { name: "description", type: "string", description: "Card copy." },
      { name: "icon", type: "ReactNode", description: "Icon shown above the title." },
      { name: "href", type: "string", description: "Link target for the call to action." },
      { name: "cta", type: "string", default: '"Learn more"', description: "Call-to-action label." },
      { name: "background", type: "ReactNode", description: "Decorative element behind the text." },
    ],
  },
  {
    slug: "marquee",
    title: "Marquee",
    description: "An infinite, CSS-only scrolling track for logos, testimonials or badges.",
    category: "Layout",
    file: f("marquee"),
    Demo: MarqueeDemo,
    props: [
      { name: "reverse", type: "boolean", default: "false", description: "Run in the opposite direction." },
      { name: "pauseOnHover", type: "boolean", default: "false", description: "Pause while hovered." },
      { name: "vertical", type: "boolean", default: "false", description: "Scroll vertically." },
      { name: "repeat", type: "number", default: "4", description: "How many times the content repeats." },
    ],
  },
  {
    slug: "shimmer-button",
    title: "Shimmer Button",
    description: "A primary call-to-action button with a looping light sweep.",
    category: "Buttons",
    file: f("shimmer-button"),
    Demo: ShimmerButtonDemo,
    props: [
      { name: "shimmerColor", type: "string", default: '"#ffffff"', description: "Colour of the light sweep." },
      { name: "background", type: "string", default: '"var(--foreground)"', description: "Any CSS background for the button face." },
      { name: "shimmerDuration", type: "string", default: '"2.5s"', description: "Duration of one sweep." },
    ],
  },
  {
    slug: "announcement-banner",
    title: "Announcement Banner",
    description: "A pill-shaped link with a badge, used above hero headlines.",
    category: "Buttons",
    file: f("announcement-banner"),
    Demo: AnnouncementBannerDemo,
    dependencies: ["lucide-react"],
    props: [
      { name: "badge", type: "string", default: '"New"', description: "Highlighted label." },
      { name: "href", type: "string", default: '"#"', description: "Link target." },
    ],
  },
  {
    slug: "gradient-text",
    title: "Gradient Text",
    description: "Inline text with a slowly moving gradient. Uses your chart colour tokens.",
    category: "Text",
    file: f("gradient-text"),
    Demo: GradientTextDemo,
    props: [{ name: "className", type: "string", description: "Extra classes, e.g. to change the font size." }],
  },
  {
    slug: "number-ticker",
    title: "Number Ticker",
    description: "Counts a number up when it scrolls into view. Formats with Intl (currency, compact, percent), keeps digits steady with tabular figures and shows the final value at once for reduced motion.",
    category: "Text",
    file: f("number-ticker"),
    Demo: NumberTickerDemo,
    dependencies: ["motion"],
    props: [
      { name: "value", type: "number", description: "The number to count up to." },
      { name: "from", type: "number", default: "0", description: "The number to start from." },
      { name: "duration", type: "number", default: "1", description: "Length of the count in seconds." },
      { name: "delay", type: "number", default: "0", description: "Seconds to wait after the number scrolls into view. Use it to stagger several tickers." },
      { name: "format", type: "Intl.NumberFormatOptions", description: "Number format, e.g. { notation: \"compact\" } for 482.6K, { style: \"percent\" } or { style: \"currency\", currency: \"USD\" }." },
      { name: "locale", type: "string", default: "\"en-US\"", description: "Locale for formatting. Fixed by default so server and client render the same text." },
      { name: "prefix", type: "ReactNode", description: "Shown before the number." },
      { name: "suffix", type: "ReactNode", description: "Shown after the number, e.g. \"+\"." },
    ],
  },
  {
    slug: "tilted-showcase",
    title: "Tilted Showcase",
    description: "A wall of screens in columns on a tilted 3D plane. Columns drift in opposite directions and fade at the edges. Made for hero media.",
    category: "Sections",
    file: f("tilted-showcase"),
    Demo: TiltedShowcaseDemo,
    uses: ["marquee"],
    props: [
      { name: "items", type: "ReactNode[]", description: "Screens or cards to show, dealt into columns in order." },
      { name: "columns", type: "number", default: "3", description: "Number of columns." },
      { name: "duration", type: "number", default: "60", description: "Seconds for one loop of the first column. Each next column is 8s slower." },
    ],
  },
  {
    slug: "stats-grid",
    title: "Stats Grid",
    description: "Large brand-coloured numbers that count up on scroll, each with a title and a line of text.",
    category: "Sections",
    file: f("stats-grid"),
    Demo: StatsGridDemo,
    uses: ["number-ticker"],
    props: [
      { name: "items", type: "{ value: number; prefix?: string; suffix?: string; format?: Intl.NumberFormatOptions; title: ReactNode; description?: ReactNode }[]", description: "One entry per stat. The grid wraps to fit, one column on phones." },
    ],
  },
  {
    slug: "feature-cards",
    title: "Feature Cards",
    description: "A responsive grid of bordered cards with optional media, an icon, a title, text and a link row.",
    category: "Sections",
    file: f("feature-cards"),
    Demo: FeatureCardsDemo,
    dependencies: ["lucide-react"],
    props: [
      { name: "items", type: "FeatureCardItem[]", description: "Cards with title, description and optional href, linkLabel, icon, media and badge. With href the whole card is one link." },
      { name: "minCardWidth", type: "number", default: "17", description: "Minimum card width in rem before the grid wraps." },
    ],
  },
  {
    slug: "logo-cloud",
    title: "Logo Cloud",
    description: "A centered, wrapping row of muted logos under a short line of text.",
    category: "Sections",
    file: f("logo-cloud"),
    Demo: LogoCloudDemo,
    props: [
      { name: "title", type: "ReactNode", description: "Line above the logos." },
      { name: "logos", type: "ReactNode[]", description: "SVGs, images or wordmarks. Give each an accessible name." },
    ],
  },
  {
    slug: "faq-accordion",
    title: "FAQ Accordion",
    description: "Questions and answers on native details and summary. Works without JavaScript and with the keyboard.",
    category: "Sections",
    file: f("faq-accordion"),
    Demo: FaqAccordionDemo,
    dependencies: ["lucide-react"],
    props: [
      { name: "items", type: "{ question: ReactNode; answer: ReactNode }[]", description: "The questions and answers." },
      { name: "exclusive", type: "boolean", default: "true", description: "Only one answer open at a time." },
      { name: "defaultOpen", type: "number", description: "Index of the item open on first render." },
    ],
  },
  {
    slug: "cta-section",
    title: "CTA Section",
    description: "A closing call to action with a headline, text and buttons, plain or in a tinted panel.",
    category: "Sections",
    file: f("cta-section"),
    Demo: CtaSectionDemo,
    uses: ["gradient-panel"],
    props: [
      { name: "title", type: "ReactNode", description: "The headline." },
      { name: "description", type: "ReactNode", description: "Supporting line." },
      { name: "actions", type: "ReactNode", description: "Buttons or links." },
      { name: "variant", type: '"plain" | "card" | "gradient"', default: '"plain"', description: "card puts it in a tinted, rounded panel, gradient on a brand gradient." },
      { name: "align", type: '"center" | "left"', default: '"center"', description: "left puts the actions next to the text on large screens." },
    ],
  },
  {
    slug: "section-header",
    title: "Section Header",
    description: "Eyebrow, title and supporting text that open a page section, with an optional icon tile.",
    category: "Text",
    file: f("section-header"),
    Demo: SectionHeaderDemo,
    props: [
      { name: "eyebrow", type: "ReactNode", description: "Small brand-coloured label above the title." },
      { name: "icon", type: "ReactNode", description: "Icon in a raised tile above the eyebrow." },
      { name: "title", type: "ReactNode", description: "The heading." },
      { name: "description", type: "ReactNode", description: "Supporting text." },
      { name: "align", type: '"center" | "left"', default: '"center"', description: "Text alignment." },
      { name: "as", type: '"h1" | "h2" | "h3"', default: '"h2"', description: "Heading element." },
    ],
  },
  {
    slug: "word-rotate",
    title: "Word Rotate",
    description: "Cycles through words in place with a short slide. Reserves the width of the longest word so lines do not jump.",
    category: "Text",
    file: f("word-rotate"),
    Demo: WordRotateDemo,
    dependencies: ["motion"],
    props: [
      { name: "words", type: "string[]", description: "Words or short phrases shown in turn." },
      { name: "interval", type: "number", default: "2.5", description: "Seconds each word stays on screen." },
    ],
  },
  {
    slug: "gradient-panel",
    title: "Gradient Panel",
    description: "A rounded surface with a soft mesh gradient mixed from your theme colours. Five tones, light and dark.",
    category: "Layout",
    file: f("gradient-panel"),
    Demo: GradientPanelDemo,
    isNew: true,
    props: [
      { name: "tone", type: "\"brand\" | \"sky\" | \"dusk\" | \"sunset\" | \"mint\"", default: "\"brand\"", description: "Colour mix. brand is dark enough for white text, the others are backdrops for product UI." },
    ],
  },
  {
    slug: "grid-frame",
    title: "Grid Frame",
    description: "Page sections between vertical guide lines, separated by hatched bands with corner handles.",
    category: "Layout",
    file: f("grid-frame"),
    Demo: GridFrameDemo,
    isNew: true,
    props: [
      { name: "className", type: "string", description: "GridFrame wraps a section. Set the padding here." },
      { name: "GridFrameDivider", type: "component", description: "The hatched band. Place it between two GridFrame sections." },
    ],
  },
  {
    slug: "foundation-grid",
    title: "Foundation Grid",
    description: "A bento of specimen cards for the foundations of a design system: colour, type, shape, icons and light and dark.",
    category: "Sections",
    file: f("foundation-grid"),
    Demo: FoundationGridDemo,
    isNew: true,
    props: [
      { name: "FoundationCard title", type: "ReactNode", description: "Name of the foundation. The specimen goes in as children." },
      { name: "FoundationCard description", type: "ReactNode", description: "One line under the title." },
      { name: "FoundationCard size", type: "\"default\" | \"wide\" | \"stretch\"", default: "\"default\"", description: "One third or two thirds of a full row. stretch is one third that fills the row on medium widths." },
      { name: "TypeSpecimen sample", type: "string", default: "\"Aa\"", description: "Large sample text." },
      { name: "TypeSpecimen styles", type: "{ name, className }[]", description: "Text styles listed under the sample." },
      { name: "IconSpecimen children", type: "ReactNode", description: "The icons to lay out." },
    ],
  },
  {
    slug: "card-bridge",
    title: "Card Bridge",
    description: "A narrow neck that joins two cards across the gap between them, so they read as one shape.",
    category: "Layout",
    file: f("card-bridge"),
    Demo: CardBridgeDemo,
    isNew: true,
    props: [
      { name: "orientation", type: "\"horizontal\" | \"vertical\"", default: "\"horizontal\"", description: "Joins cards side by side or in a stack." },
    ],
  },
  {
    slug: "connected-cards",
    title: "Connected Cards",
    description: "The steps of a process as joined cards. The open card widens and shows its points and a visual.",
    category: "Sections",
    file: f("connected-cards"),
    Demo: ConnectedCardsDemo,
    uses: ["card-bridge", "gradient-panel"],
    isNew: true,
    props: [
      { name: "items", type: "ConnectedCard[]", description: "title, description and optional points, media and tone." },
      { name: "defaultOpen", type: "number", default: "0", description: "Index of the card that starts open." },
    ],
  },
  {
    slug: "spotlight-carousel",
    title: "Spotlight Carousel",
    description: "One large open card with slim, joined neighbours on both sides. Moves on by itself and stops when someone picks a card.",
    category: "Sections",
    file: f("spotlight-carousel"),
    Demo: SpotlightCarouselDemo,
    dependencies: ["motion"],
    uses: ["card-bridge"],
    isNew: true,
    props: [
      { name: "items", type: "SpotlightItem[]", description: "title, description, media and optional tags and action. Five or more work best." },
      { name: "label", type: "string", description: "Name of the carousel for screen readers." },
      { name: "interval", type: "number", default: "7", description: "Seconds each card stays open. 0 turns off the automatic change." },
    ],
  },
  {
    slug: "selection-text",
    title: "Selection Text",
    description: "A word selected by a design-tool cursor. The box with corner handles is dragged across it once.",
    category: "Text",
    file: f("selection-text"),
    Demo: SelectionTextDemo,
    dependencies: ["motion"],
    isNew: true,
    props: [
      { name: "cursorLabel", type: "string", description: "Name on the cursor flag." },
      { name: "delay", type: "number", default: "0.5", description: "Seconds before the selection starts to draw." },
    ],
  },
  {
    slug: "template-gallery",
    title: "Template Gallery",
    description: "Template cards on a lined grid with search, a category filter and screenshots that scroll on hover.",
    category: "Sections",
    file: f("template-gallery"),
    Demo: TemplateGalleryDemo,
    uses: ["gradient-panel"],
    isNew: true,
    props: [
      { name: "items", type: "TemplateItem[]", description: "title, category, href, preview and optional label, meta and tone." },
      { name: "filters", type: "boolean", default: "true", description: "Show the search field and the category filter." },
      { name: "titleAs", type: "\"h2\" | \"h3\"", default: "\"h3\"", description: "Heading element of the card titles." },
    ],
  },
  {
    slug: "feature-tabs",
    title: "Feature Tabs",
    description: "A pill tab bar over one large card with text on the left and product UI on a gradient on the right.",
    category: "Sections",
    file: f("feature-tabs"),
    Demo: FeatureTabsDemo,
    uses: ["gradient-panel"],
    isNew: true,
    props: [
      { name: "tabs", type: "FeatureTab[]", description: "label, title, media and optional icon, description, points, action and tone." },
      { name: "label", type: "string", default: "\"Features\"", description: "Accessible name of the tab list." },
    ],
  },
  {
    slug: "feature-steps",
    title: "Feature Steps",
    description: "A feature list next to one large visual. Rows open on their own with a progress line and stop when someone picks one.",
    category: "Sections",
    file: f("feature-steps"),
    Demo: FeatureStepsDemo,
    dependencies: ["motion"],
    uses: ["gradient-panel"],
    isNew: true,
    props: [
      { name: "items", type: "FeatureStep[]", description: "title, description, media and optional icon and tone." },
      { name: "interval", type: "number", default: "6", description: "Seconds each row stays open. 0 turns off the automatic change." },
      { name: "reverse", type: "boolean", default: "false", description: "Media on the left on large screens." },
    ],
  },
  {
    slug: "comparison-table",
    title: "Comparison Table",
    description: "Your product next to the alternative in three solid columns. Stacks on phones.",
    category: "Sections",
    file: f("comparison-table"),
    Demo: ComparisonTableDemo,
    isNew: true,
    props: [
      { name: "rows", type: "{ feature, other, ours }[]", description: "One entry per compared feature." },
      { name: "otherLabel", type: "ReactNode", description: "Column heading of the alternative." },
      { name: "oursLabel", type: "ReactNode", description: "Column heading of your product." },
      { name: "featureLabel", type: "ReactNode", default: "\"Feature\"", description: "Heading of the first column." },
      { name: "caption", type: "string", description: "Accessible name of the table." },
    ],
  },
  {
    slug: "token-swatches",
    title: "Token Swatches",
    description: "Theme colours read live from CSS variables, for style guides and docs.",
    category: "Layout",
    file: f("token-swatches"),
    Demo: TokenSwatchesDemo,
    isNew: true,
    props: [
      { name: "swatches", type: "{ name: string; token: string }[]", description: "Label and CSS variable of each colour." },
    ],
  },
  {
    slug: "footer",
    title: "Footer",
    description: "A site footer with a brand block, link columns, a bottom line and an optional oversized wordmark.",
    category: "Sections",
    file: f("footer"),
    Demo: FooterDemo,
    isNew: true,
    props: [
      { name: "logo", type: "ReactNode", description: "Logo or brand." },
      { name: "description", type: "ReactNode", description: "Line under the logo." },
      { name: "columns", type: "{ title, links }[]", description: "Link columns." },
      { name: "actions", type: "ReactNode", description: "Icon links or buttons." },
      { name: "bottom", type: "ReactNode", description: "Copyright and legal links." },
      { name: "wordmark", type: "string", description: "Brand name set very large at the bottom edge." },
    ],
  },
  {
    slug: "ai-prompt-hero",
    title: "AI Prompt Hero",
    description: "A hero for AI products. Visitors pick a prompt, watch it run, and see what your product makes from it.",
    category: "AI",
    file: f("ai-prompt-hero"),
    Demo: AiPromptHeroDemo,
    dependencies: ["motion"],
    uses: ["prompt-input", "prompt-suggestions"],
    isNew: true,
    props: [
      { name: "title", type: "ReactNode", description: "Main headline, rendered as an h1." },
      { name: "description", type: "ReactNode", description: "Text under the headline." },
      { name: "announcement", type: "ReactNode", description: "Small pill above the headline, for example an Announcement Banner." },
      { name: "examples", type: "{ label, prompt, icon?, title?, result? }[]", default: "[]", description: "Suggestions under the prompt. Choosing one runs its prompt and shows its result. The first is shown at the start. Leave out result for a hero without the panel." },
      { name: "onSubmit", type: "(prompt: string) => void", description: "Called when a visitor sends their own prompt, for example to open sign up with it." },
      { name: "placeholder", type: "string | string[]", default: "\"Ask anything\u2026\"", description: "Placeholder of the empty prompt. Several take turns." },
      { name: "model", type: "ReactNode", description: "Slot in the prompt box, usually a Model Selector." },
      { name: "readyLabel", type: "string", default: "\"Answer ready\"", description: "Badge on a finished result." },
      { name: "workingLabel", type: "string", default: "\"Working on it\u2026\"", description: "Badge while an example runs." },
      { name: "delay", type: "number", default: "1200", description: "How long an example runs before its result appears, in milliseconds." },
    ],
  },
  {
    slug: "insight-card",
    title: "Insight Card",
    description: "One finding in a brand-coloured card, with an optional link and a progress bar made of steps.",
    category: "Dashboard",
    file: f("insight-card"),
    Demo: InsightCardDemo,
    dependencies: ["lucide-react"],
    isNew: true,
    props: [
      { name: "children", type: "ReactNode", description: "The finding, in a sentence or two." },
      { name: "label", type: "string", default: "\"Insight\"", description: "Text of the pill at the top." },
      { name: "icon", type: "ReactNode", default: "<Star />", description: "Icon in the pill." },
      { name: "href", type: "string", description: "Shows a round arrow link at the top right." },
      { name: "linkLabel", type: "string", default: "\"Open insight\"", description: "Accessible name of the arrow link." },
      { name: "progress", type: "{ label: string; value: number; max: number }", description: "Progress at the bottom, one bar per step." },
    ],
  },
  {
    slug: "prompt-input",
    title: "Prompt Input",
    description: "The composer of an AI chat. It grows with the text, takes files, voice and a Think mode, and lights up its border while the answer streams.",
    category: "AI",
    file: f("prompt-input"),
    Demo: PromptInputDemo,
    dependencies: ["lucide-react", "motion"],
    isNew: true,
    props: [
      { name: "value / defaultValue", type: "string", description: "Text, controlled or uncontrolled." },
      { name: "onValueChange", type: "(value: string) => void", description: "Called on every change, and with an empty string after a prompt is sent." },
      { name: "onSubmit", type: "(value: string) => void", description: "Called with the trimmed text on Enter or the send button. Shift + Enter adds a line." },
      { name: "generating", type: "boolean", default: "false", description: "The answer is streaming: the border lights up and send becomes stop." },
      { name: "onStop", type: "() => void", description: "Called by the stop button." },
      { name: "placeholder", type: "string | string[]", default: '"Ask anything…"', description: "Pass several and they take turns while the field is empty." },
      { name: "label", type: "string", default: '"Prompt"', description: "Accessible name of the text field." },
      { name: "onAttach", type: "(files: File[]) => void", description: "Shows the attach button. Called with the picked files." },
      { name: "accept", type: "string", description: "File types the attach button accepts." },
      { name: "thinking", type: "boolean", default: "false", description: "Whether Think mode is on." },
      { name: "onThinkingChange", type: "(thinking: boolean) => void", description: "Shows the Think toggle. Called with the new state." },
      { name: "listening", type: "boolean", default: "false", description: "Whether the microphone is on. The icon becomes a waveform." },
      { name: "onListeningChange", type: "(listening: boolean) => void", description: "Shows the voice button. Called with the new state; recording is up to you." },
      { name: "model", type: "ReactNode", description: "Slot before the voice button, usually a Model Selector." },
      { name: "maxHeight", type: "number", default: "240", description: "Tallest the text field grows before it scrolls, in pixels." },
      { name: "inputRef", type: "Ref<HTMLTextAreaElement>", description: "Ref to the textarea, for example to focus it after a suggestion." },
    ],
  },
  {
    slug: "model-selector",
    title: "Model Selector",
    description: "A compact button that shows the current AI model and opens a menu with names, short descriptions and badges. Works from the keyboard.",
    category: "AI",
    file: f("model-selector"),
    Demo: ModelSelectorDemo,
    dependencies: ["@base-ui/react", "lucide-react", "motion"],
    isNew: true,
    props: [
      { name: "models", type: "{ id, name, description?, badge?, disabled? }[]", description: "The models to choose from." },
      { name: "value / defaultValue", type: "string", description: "Id of the selected model, controlled or uncontrolled. Defaults to the first model." },
      { name: "onValueChange", type: "(id: string) => void", description: "Called with the id of the chosen model." },
      { name: "label", type: "string", default: '"Model"', description: "Heading of the menu." },
      { name: "onMore", type: "() => void", description: "Shows a last row that opens your full list of models." },
      { name: "moreLabel", type: "string", default: '"More models"', description: "Text of the last row." },
      { name: "side", type: '"top" | "bottom"', default: '"bottom"', description: "Side the menu opens on. It flips when there is no room." },
      { name: "align", type: '"start" | "center" | "end"', default: '"end"', description: "Edge of the button the menu lines up with." },
    ],
  },
  {
    slug: "prompt-suggestions",
    title: "Prompt Suggestions",
    description: "Prompt starters that arrive one after another under an AI composer, as wrapping pills or full-width rows.",
    category: "AI",
    file: f("prompt-suggestions"),
    Demo: PromptSuggestionsDemo,
    dependencies: ["motion"],
    isNew: true,
    props: [
      { name: "suggestions", type: "{ label, prompt?, icon? }[]", description: "The starters. prompt is the text to send; it defaults to the label." },
      { name: "onSelect", type: "(prompt: string, suggestion) => void", description: "Called with the prompt of the chosen suggestion." },
      { name: "variant", type: '"chip" | "row"', default: '"chip"', description: "Pills that wrap, or full-width rows." },
    ],
  },
  {
    slug: "open-in-ai",
    title: "Open in AI",
    description: "A split button that opens a ready prompt in Claude, Codex, Antigravity or Grok Bot, with a menu and a copy action.",
    category: "AI",
    file: f("open-in-ai"),
    Demo: OpenInAiDemo,
    uses: ["brand-logos"],
    dependencies: ["@base-ui/react", "lucide-react"],
    isNew: true,
    props: [
      { name: "prompt", type: "string", description: "Text the visitor starts the chat with." },
      { name: "tools", type: "{ name, href, icon? }[]", default: "Claude, Codex, Antigravity, Grok Bot", description: "The first is the main button, all of them are in the menu. {prompt} in href is replaced by the encoded prompt." },
      { name: "label", type: "string", default: '"Open with"', description: "Text before the name of the tool." },
      { name: "copyLabel", type: "string", default: '"Copy prompt"', description: "Text of the row that copies the prompt." },
      { name: "onCopied", type: "() => void", description: "Called after the prompt was copied." },
    ],
  },
  {
    slug: "brand-logos",
    title: "Brand Logos",
    description: "Logos of Claude, Codex, Antigravity, Grok and Figma in their own colours, for buttons and lists that link to them.",
    category: "AI",
    file: f("brand-logos"),
    Demo: BrandLogosDemo,
    isNew: true,
    props: [
      { name: "ClaudeLogo / CodexLogo / AntigravityLogo / GrokLogo / FigmaLogo", type: "component", description: "An svg that is as large as the text around it. Set another size with a class such as size-8." },
    ],
  },
  {
    slug: "preview-frame",
    title: "Preview Frame",
    description: "Shows a page of your site at desktop, tablet and phone width, with colour schemes, light or dark, replay and full screen.",
    category: "Layout",
    file: f("preview-frame"),
    Demo: PreviewFrameDemo,
    dependencies: ["@base-ui/react", "lucide-react"],
    isNew: true,
    props: [
      { name: "src", type: "string", description: "Address of the page to show. It must be on your own site. Put data-preview on the element that sets the height." },
      { name: "title", type: "string", description: "Name of the page for screen readers." },
      { name: "devices", type: "{ name, width?, maxHeight?, icon }[]", default: "Desktop, Tablet, Phone", description: "Screen sizes to choose from. Wide pages are scaled down to fit." },
      { name: "schemes", type: "{ id, name, color, palette? }[]", default: "[]", description: "Colour schemes in the menu. palette is the strip next to the name. The id is set as data-scheme on the html element of the page." },
      { name: "scheme", type: "string", description: "Id of the selected scheme when controlled." },
      { name: "onSchemeChange", type: "(id: string) => void", description: "Called with the id of the chosen scheme." },
      { name: "dark", type: "boolean", default: "false", description: "Whether the page is dark. The toolbar can change it." },
      { name: "minHeight", type: "number", default: "352", description: "Shortest the page gets, in pixels." },
    ],
  },
];

export const getComponent = (slug: string) => components.find((c) => c.slug === slug);

/** The components grouped by category, sorted by title inside each group. */
export const componentGroups = [...new Set(components.map((c) => c.category))]
  .sort((a, b) => (categoryOrder.indexOf(a) + 1 || 99) - (categoryOrder.indexOf(b) + 1 || 99))
  .map((category) => ({
    category,
    items: components.filter((c) => c.category === category).sort((a, b) => a.title.localeCompare(b.title)),
  }));
