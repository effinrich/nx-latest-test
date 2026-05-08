import type { Meta, StoryObj } from "@storybook/nextjs"

const meta: Meta = {
  title: "Foundations/Design Tokens",
  tags: ["autodocs"],
}

export default meta
type Story = StoryObj

const ColorSwatch = ({ name, value, textColor = "text-foreground" }: { name: string; value: string; textColor?: string }) => (
  <div className="flex flex-col">
    <div className={`h-16 w-full rounded-lg shadow-sm border border-border`} style={{ background: value }} />
    <p className={`text-xs font-mono mt-2 ${textColor}`}>{name}</p>
    <p className="text-xs text-muted-foreground">{value}</p>
  </div>
)

export const Colors: Story = {
  name: "Colors",
  render: () => (
    <div className="space-y-8">
      <section>
        <h2 className="text-xl font-heading font-semibold mb-4">Teal (Brand)</h2>
        <p className="text-sm text-muted-foreground mb-4">
          Sanctuary teal is the brand color. <code className="text-xs bg-muted px-1 rounded">teal-hero</code> is the signature CTA color.
        </p>
        <div className="grid grid-cols-6 gap-4">
          <ColorSwatch name="teal-50" value="#f0fdfa" />
          <ColorSwatch name="teal-100" value="#ccfbf1" />
          <ColorSwatch name="teal-200" value="#99f6e4" />
          <ColorSwatch name="teal-300" value="#5eead4" />
          <ColorSwatch name="teal-400" value="#2dd4bf" />
          <ColorSwatch name="teal-500" value="#14b8a6" textColor="text-white" />
          <ColorSwatch name="teal-600" value="#0d9488" textColor="text-white" />
          <ColorSwatch name="teal-700" value="#0f766e" textColor="text-white" />
          <ColorSwatch name="teal-800" value="#115e59" textColor="text-white" />
          <ColorSwatch name="teal-900" value="#134e4a" textColor="text-white" />
          <ColorSwatch name="teal-hero ★" value="#006b5f" textColor="text-white" />
          <ColorSwatch name="teal-darkest" value="#00423b" textColor="text-white" />
        </div>
      </section>

      <section>
        <h2 className="text-xl font-heading font-semibold mb-4">Stone (Warm Neutrals)</h2>
        <p className="text-sm text-muted-foreground mb-4">
          Never cool gray. Stone is the entire neutral system — warm, inhabited, breathable.
        </p>
        <div className="grid grid-cols-6 gap-4">
          <ColorSwatch name="stone-50" value="#fafaf9" />
          <ColorSwatch name="stone-100" value="#f5f5f4" />
          <ColorSwatch name="stone-200" value="#e7e5e4" />
          <ColorSwatch name="stone-300" value="#d6d3d1" />
          <ColorSwatch name="stone-400" value="#a8a29e" />
          <ColorSwatch name="stone-500" value="#78716c" textColor="text-white" />
          <ColorSwatch name="stone-600" value="#57534e" textColor="text-white" />
          <ColorSwatch name="stone-700" value="#44403c" textColor="text-white" />
          <ColorSwatch name="stone-800" value="#292524" textColor="text-white" />
          <ColorSwatch name="stone-900" value="#1c1917" textColor="text-white" />
        </div>
      </section>

      <section>
        <h2 className="text-xl font-heading font-semibold mb-4">Accents</h2>
        <p className="text-sm text-muted-foreground mb-4">
          Lime is reserved for active nav tabs. Gold for streaks and celebrations.
        </p>
        <div className="grid grid-cols-4 gap-4">
          <ColorSwatch name="lime ★" value="#acf847" />
          <ColorSwatch name="gold" value="#facc15" />
          <ColorSwatch name="gold-sanctuary" value="#e9c349" />
          <ColorSwatch name="sky" value="#0ea5e9" textColor="text-white" />
        </div>
      </section>

      <section>
        <h2 className="text-xl font-heading font-semibold mb-4">Semantic</h2>
        <div className="grid grid-cols-3 gap-4">
          <ColorSwatch name="success" value="#22c55e" />
          <ColorSwatch name="warning" value="#f97316" />
          <ColorSwatch name="error" value="#dc2626" textColor="text-white" />
        </div>
      </section>

      <section>
        <h2 className="text-xl font-heading font-semibold mb-4">Dark Mode</h2>
        <p className="text-sm text-muted-foreground mb-4">
          Bioluminescent teal glows on dark stone. Never pure white.
        </p>
        <div className="grid grid-cols-6 gap-4">
          <ColorSwatch name="dark-bg" value="#121416" textColor="text-white" />
          <ColorSwatch name="dark-surface-1" value="#1a1c1e" textColor="text-white" />
          <ColorSwatch name="dark-surface-2" value="#1e2022" textColor="text-white" />
          <ColorSwatch name="dark-surface-3" value="#282a2c" textColor="text-white" />
          <ColorSwatch name="dark-surface-4" value="#333537" textColor="text-white" />
          <ColorSwatch name="dark-accent" value="#5adace" />
        </div>
      </section>
    </div>
  ),
}

export const Typography: Story = {
  name: "Typography",
  render: () => (
    <div className="space-y-8">
      <section>
        <h2 className="text-xl font-heading font-semibold mb-4">Font Families</h2>
        <div className="space-y-4">
          <div className="p-4 border border-border rounded-lg">
            <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-2">Heading — Lexend</p>
            <p className="font-heading text-4xl font-medium tracking-tight">Good evening, Sam.</p>
          </div>
          <div className="p-4 border border-border rounded-lg">
            <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-2">Body — Plus Jakarta Sans</p>
            <p className="font-body text-base leading-relaxed">
              Notice the way the light hits your clean surfaces. Tidy turns the routine of household care into a gentle ritual — never a demand, never a reprimand.
            </p>
          </div>
          <div className="p-4 border border-border rounded-lg">
            <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-2">Mono</p>
            <p className="font-mono text-sm">$136,230.57 · TXN-4829-A</p>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-heading font-semibold mb-4">Type Scale</h2>
        <div className="space-y-4">
          <div className="border-b border-border pb-4">
            <p className="font-heading text-[56px] font-medium leading-tight tracking-tight">H1 / Display</p>
            <p className="text-xs text-muted-foreground font-mono mt-1">Lexend · 500 · 56px · tracking -2.5%</p>
          </div>
          <div className="border-b border-border pb-4">
            <p className="font-heading text-4xl font-medium leading-snug tracking-tight">H2 · Section Title</p>
            <p className="text-xs text-muted-foreground font-mono mt-1">Lexend · 500 · 36px · tracking -2%</p>
          </div>
          <div className="border-b border-border pb-4">
            <p className="font-heading text-2xl font-semibold leading-snug">H3 · Card Title</p>
            <p className="text-xs text-muted-foreground font-mono mt-1">Lexend · 600 · 24px · tracking -1.5%</p>
          </div>
          <div className="border-b border-border pb-4">
            <p className="font-heading text-lg font-semibold">H4 · Subsection</p>
            <p className="text-xs text-muted-foreground font-mono mt-1">Lexend · 600 · 18px</p>
          </div>
          <div className="border-b border-border pb-4">
            <p className="font-body text-base leading-relaxed">Body text — default paragraph style with relaxed line height for comfortable reading.</p>
            <p className="text-xs text-muted-foreground font-mono mt-1">Plus Jakarta Sans · 400 · 16px · line-height 1.6</p>
          </div>
          <div className="border-b border-border pb-4">
            <p className="font-body text-sm text-muted-foreground">Body small — secondary information, metadata</p>
            <p className="text-xs text-muted-foreground font-mono mt-1">Plus Jakarta Sans · 400 · 14px</p>
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Micro Label</p>
            <p className="text-xs text-muted-foreground font-mono mt-1">Plus Jakarta Sans · 700 · 10px · tracking +10% · uppercase</p>
          </div>
        </div>
      </section>
    </div>
  ),
}

export const Spacing: Story = {
  name: "Spacing",
  render: () => (
    <div className="space-y-8">
      <section>
        <h2 className="text-xl font-heading font-semibold mb-4">Spacing Scale (4px base)</h2>
        <div className="space-y-2">
          {[
            { name: "space-1", value: "4px" },
            { name: "space-2", value: "8px" },
            { name: "space-3", value: "12px" },
            { name: "space-4", value: "16px" },
            { name: "space-5", value: "20px" },
            { name: "space-6", value: "24px" },
            { name: "space-8", value: "32px" },
            { name: "space-10", value: "40px" },
            { name: "space-12", value: "48px" },
            { name: "space-16", value: "64px" },
            { name: "space-20", value: "80px" },
          ].map(({ name, value }) => (
            <div key={name} className="flex items-center gap-4 p-2 bg-card rounded-lg">
              <span className="text-sm font-mono w-24">{name}</span>
              <span className="text-xs text-muted-foreground w-12">{value}</span>
              <div className="h-4 bg-primary rounded" style={{ width: value }} />
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-heading font-semibold mb-4">Border Radius</h2>
        <div className="grid grid-cols-4 gap-4">
          {[
            { name: "sm", value: "4px" },
            { name: "md", value: "8px" },
            { name: "lg", value: "12px" },
            { name: "xl", value: "16px" },
            { name: "2xl", value: "24px" },
            { name: "card", value: "32px" },
            { name: "card-lg", value: "48px" },
            { name: "pill", value: "9999px" },
          ].map(({ name, value }) => (
            <div key={name} className="flex flex-col items-center">
              <div
                className="w-24 h-24 bg-primary flex items-end p-3"
                style={{ borderRadius: value }}
              >
                <span className="text-xs font-bold text-white">{name}</span>
              </div>
              <p className="text-xs font-mono text-muted-foreground mt-2">{value}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  ),
}

export const Shadows: Story = {
  name: "Shadows",
  render: () => (
    <div className="space-y-8">
      <h2 className="text-xl font-heading font-semibold">Shadows — Soft Ambient Only</h2>
      <div className="grid grid-cols-4 gap-6">
        <div className="p-6 bg-card rounded-2xl shadow-soft text-center">
          <p className="font-semibold">soft</p>
          <p className="text-xs text-muted-foreground mt-1">Default cards</p>
        </div>
        <div className="p-6 bg-card rounded-2xl shadow-soft-md text-center">
          <p className="font-semibold">soft-md</p>
          <p className="text-xs text-muted-foreground mt-1">Elevated cards</p>
        </div>
        <div className="p-6 bg-card rounded-2xl shadow-soft-lg text-center">
          <p className="font-semibold">soft-lg</p>
          <p className="text-xs text-muted-foreground mt-1">Modals, dialogs</p>
        </div>
        <div className="p-6 bg-gradient-to-r from-[#006b5f] to-[#14b8a6] rounded-2xl shadow-cta-glow text-center text-white">
          <p className="font-semibold">cta-glow ★</p>
          <p className="text-xs mt-1 opacity-90">Primary CTAs only</p>
        </div>
      </div>
    </div>
  ),
}
