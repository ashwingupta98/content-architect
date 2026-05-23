{
  "app_name": "Omni-Channel Content Architect",
  "brand_attributes": [
    "bold",
    "energetic",
    "confident",
    "expressive",
    "built-for-marketers",
    "high-clarity for power users"
  ],
  "visual_personality": {
    "north_star": "Linear-like product polish fused with a creative agency portfolio punch: crisp grids + loud accents + editorial typography.",
    "do": [
      "Use dark, ink-like surfaces with bright accents (solid colors) and very limited gradient usage (decorative only)",
      "Use strong borders, subtle glow, and depth to make cards feel tactile",
      "Make markdown output feel like a premium editorial page",
      "Use channel color system consistently across badges, tabs, left borders, and small accents"
    ],
    "dont": [
      "Do not cover large areas with saturated gradients (keep gradients <20% viewport)",
      "Do not use centered, poster-like layouts; keep reading flow left-aligned",
      "Do not rely on default shadcn neutrals—override tokens"
    ]
  },
  "design_tokens": {
    "notes": "Tokens are expressed as CSS variables compatible with shadcn (HSL triplets). Use these in /src/index.css under :root and .dark. Default to dark mode for this app.",
    "css_variables": {
      ":root": {
        "--background": "240 10% 98%",
        "--foreground": "240 10% 10%",
        "--card": "0 0% 100%",
        "--card-foreground": "240 10% 10%",
        "--popover": "0 0% 100%",
        "--popover-foreground": "240 10% 10%",
        "--primary": "240 6% 12%",
        "--primary-foreground": "0 0% 98%",
        "--secondary": "240 6% 96%",
        "--secondary-foreground": "240 6% 18%",
        "--muted": "240 6% 95%",
        "--muted-foreground": "240 4% 45%",
        "--accent": "240 6% 94%",
        "--accent-foreground": "240 6% 18%",
        "--destructive": "0 84% 60%",
        "--destructive-foreground": "0 0% 98%",
        "--border": "240 6% 88%",
        "--input": "240 6% 88%",
        "--ring": "240 6% 20%",
        "--radius": "0.9rem",
        "--shadow-color": "240 10% 10%",
        "--shadow-elev-1": "0 1px 0 hsl(var(--border)), 0 10px 30px -18px hsl(var(--shadow-color) / 0.25)",
        "--shadow-elev-2": "0 1px 0 hsl(var(--border)), 0 18px 50px -22px hsl(var(--shadow-color) / 0.35)",
        "--noise-opacity": "0.06",
        "--focus-ring": "0 0 0 3px hsl(var(--ring) / 0.25)"
      },
      ".dark": {
        "--background": "240 12% 6%",
        "--foreground": "0 0% 98%",
        "--card": "240 12% 8%",
        "--card-foreground": "0 0% 98%",
        "--popover": "240 12% 8%",
        "--popover-foreground": "0 0% 98%",
        "--primary": "0 0% 98%",
        "--primary-foreground": "240 12% 8%",
        "--secondary": "240 10% 12%",
        "--secondary-foreground": "0 0% 98%",
        "--muted": "240 10% 12%",
        "--muted-foreground": "240 6% 70%",
        "--accent": "240 10% 14%",
        "--accent-foreground": "0 0% 98%",
        "--destructive": "0 72% 52%",
        "--destructive-foreground": "0 0% 98%",
        "--border": "240 10% 16%",
        "--input": "240 10% 16%",
        "--ring": "190 95% 55%",
        "--radius": "0.9rem",
        "--shadow-color": "240 30% 2%",
        "--shadow-elev-1": "0 1px 0 hsl(240 10% 18% / 0.6), 0 18px 60px -30px hsl(var(--shadow-color) / 0.75)",
        "--shadow-elev-2": "0 1px 0 hsl(240 10% 18% / 0.7), 0 28px 90px -40px hsl(var(--shadow-color) / 0.85)",
        "--noise-opacity": "0.08",
        "--focus-ring": "0 0 0 3px hsl(var(--ring) / 0.28)"
      }
    },
    "hex_palette_reference": {
      "ink": "#0B0C10",
      "ink_2": "#10121A",
      "panel": "#121526",
      "border": "#23263A",
      "text": "#F5F7FF",
      "muted_text": "#A7AEC6",
      "accent_cyan": "#2EE9FF",
      "accent_lime": "#B8FF6A",
      "accent_orange": "#FF7A3D",
      "accent_pink": "#FF4FD8"
    },
    "channel_accent_system": {
      "blog": {
        "name": "Blog Post Engine",
        "accent_hex": "#2EE9FF",
        "accent_hsl": "190 95% 55%",
        "badge_classes": "bg-[hsl(190_95%_55%/0.14)] text-[hsl(190_95%_70%)] border-[hsl(190_95%_55%/0.25)]"
      },
      "email": {
        "name": "Email Sequence Builder",
        "accent_hex": "#B8FF6A",
        "accent_hsl": "88 100% 70%",
        "badge_classes": "bg-[hsl(88_100%_70%/0.14)] text-[hsl(88_100%_78%)] border-[hsl(88_100%_70%/0.25)]"
      },
      "social": {
        "name": "Social Media Generator",
        "accent_hex": "#FF4FD8",
        "accent_hsl": "315 100% 65%",
        "badge_classes": "bg-[hsl(315_100%_65%/0.14)] text-[hsl(315_100%_75%)] border-[hsl(315_100%_65%/0.25)]"
      },
      "ad": {
        "name": "Performance Ad Copy",
        "accent_hex": "#FF7A3D",
        "accent_hsl": "18 100% 62%",
        "badge_classes": "bg-[hsl(18_100%_62%/0.14)] text-[hsl(18_100%_72%)] border-[hsl(18_100%_62%/0.25)]"
      },
      "landing-page": {
        "name": "Landing Page Architect",
        "accent_hex": "#7C5CFF",
        "accent_hsl": "252 100% 68%",
        "badge_classes": "bg-[hsl(252_100%_68%/0.14)] text-[hsl(252_100%_78%)] border-[hsl(252_100%_68%/0.25)]"
      },
      "case-study": {
        "name": "Case Study Architect",
        "accent_hex": "#FFD24A",
        "accent_hsl": "44 100% 64%",
        "badge_classes": "bg-[hsl(44_100%_64%/0.14)] text-[hsl(44_100%_74%)] border-[hsl(44_100%_64%/0.25)]"
      }
    },
    "allowed_gradients": {
      "rule": "Gradients are decorative only and must not exceed 20% of viewport. Use them as subtle corner glows, hero header strip, or background blobs behind cards.",
      "gradient_recipes": [
        {
          "name": "Cyan→Lime (electric but readable)",
          "css": "radial-gradient(600px circle at 20% 10%, rgba(46,233,255,0.22), transparent 55%), radial-gradient(700px circle at 80% 0%, rgba(184,255,106,0.16), transparent 55%)"
        },
        {
          "name": "Orange→Pink (campaign energy)",
          "css": "radial-gradient(700px circle at 15% 0%, rgba(255,122,61,0.18), transparent 55%), radial-gradient(700px circle at 85% 10%, rgba(255,79,216,0.14), transparent 55%)"
        }
      ]
    }
  },
  "typography": {
    "google_fonts": {
      "display": {
        "family": "Space Grotesk",
        "weights": ["500", "600", "700"],
        "use": "H1/H2, dashboard hero numbers, workflow titles"
      },
      "body": {
        "family": "Figtree",
        "weights": ["400", "500", "600"],
        "use": "UI body, forms, tables, helper text"
      },
      "mono": {
        "family": "IBM Plex Mono",
        "weights": ["400", "500"],
        "use": "tokens, meta, small code-like labels, prompt snippets"
      }
    },
    "tailwind_mapping": {
      "font_display": "font-[\"Space_Grotesk\",ui-sans-serif,system-ui]",
      "font_body": "font-[\"Figtree\",ui-sans-serif,system-ui]",
      "font_mono": "font-[\"IBM_Plex_Mono\",ui-monospace,SFMono-Regular]"
    },
    "type_scale": {
      "h1": "text-4xl sm:text-5xl lg:text-6xl leading-[1.02] tracking-[-0.03em]",
      "h2": "text-base md:text-lg text-muted-foreground leading-relaxed",
      "section_title": "text-xl sm:text-2xl font-semibold tracking-[-0.02em]",
      "card_title": "text-sm font-semibold tracking-[-0.01em]",
      "body": "text-sm sm:text-base leading-relaxed",
      "small": "text-xs text-muted-foreground",
      "kpi_number": "text-3xl sm:text-4xl font-semibold tracking-[-0.03em]"
    },
    "markdown_typography": {
      "container_classes": "prose prose-invert max-w-none prose-headings:font-[\"Space_Grotesk\"] prose-headings:tracking-[-0.02em] prose-p:leading-relaxed prose-p:text-[hsl(var(--foreground)/0.92)] prose-strong:text-[hsl(var(--foreground))] prose-a:text-[hsl(var(--ring))] prose-a:no-underline hover:prose-a:underline prose-code:font-[\"IBM_Plex_Mono\"] prose-code:bg-[hsl(var(--accent))] prose-code:px-1 prose-code:py-0.5 prose-code:rounded-md prose-pre:bg-[hsl(240_12%_7%)] prose-pre:border prose-pre:border-[hsl(var(--border))] prose-pre:shadow-[var(--shadow-elev-1)]",
      "content_calendar_block": {
        "pattern": "Render as a highlighted callout card at top of preview and in detail view.",
        "classes": "rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] shadow-[var(--shadow-elev-1)] p-4"
      }
    }
  },
  "layout": {
    "app_shell": {
      "pattern": "Left sidebar + top header + main content. Mobile: bottom sheet nav or collapsible sidebar.",
      "grid": {
        "max_width": "max-w-[1200px]",
        "page_padding": "px-4 sm:px-6 lg:px-8",
        "section_spacing": "py-6 sm:py-8",
        "card_gap": "gap-4 sm:gap-5"
      },
      "sidebar": {
        "width": "w-[280px]",
        "mobile": "Use shadcn Sheet for sidebar drawer",
        "nav_item": "flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-[hsl(var(--accent))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))]",
        "active_item": "bg-[hsl(var(--accent))] text-foreground border border-[hsl(var(--border))]"
      },
      "topbar": {
        "pattern": "Sticky header with search, quick actions, and workspace status.",
        "classes": "sticky top-0 z-30 border-b border-[hsl(var(--border))] bg-[hsl(var(--background)/0.75)] backdrop-blur supports-[backdrop-filter]:bg-[hsl(var(--background)/0.55)]"
      }
    },
    "dashboard": {
      "hero": "Left-aligned headline + subheading + quick-launch tiles. Add subtle corner glow behind hero only.",
      "kpi_cards": "4-up on desktop, 2-up on tablet, 1-up on mobile. Each card shows current vs target + delta chip.",
      "recent_feed": "Right column on desktop; below on mobile. Use ScrollArea for long lists."
    },
    "generator_workspace": {
      "split_pane": {
        "desktop": "Use shadcn Resizable: left form (40-45%), right preview (55-60%).",
        "mobile": "Use Tabs: Form / Preview / Calendar",
        "preview": "Preview pane has sticky action bar (Copy/Edit/Regenerate/Delete)"
      }
    },
    "library": {
      "pattern": "Search + filter row, then grid/list toggle. Default grid with 2 columns (sm), 3 columns (lg).",
      "filters": "Use Select + Badge chips for active filters."
    }
  },
  "components": {
    "component_path": {
      "shadcn_primary": "/app/frontend/src/components/ui/",
      "use": [
        "button.jsx",
        "card.jsx",
        "badge.jsx",
        "tabs.jsx",
        "select.jsx",
        "input.jsx",
        "textarea.jsx",
        "switch.jsx",
        "dialog.jsx",
        "sheet.jsx",
        "resizable.jsx",
        "scroll-area.jsx",
        "separator.jsx",
        "skeleton.jsx",
        "progress.jsx",
        "table.jsx",
        "calendar.jsx",
        "sonner.jsx"
      ]
    },
    "card_system": {
      "base": "rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] shadow-[var(--shadow-elev-1)]",
      "interactive": "hover:shadow-[var(--shadow-elev-2)] hover:border-[hsl(var(--border))] transition-shadow transition-colors",
      "channel_accent": "Add a 3px left border using channel accent: before:absolute before:inset-y-3 before:left-0 before:w-[3px] before:rounded-full before:bg-[var(--channel-accent)]"
    },
    "buttons": {
      "shape": "Rounded (10-14px) with confident weight.",
      "variants": {
        "primary": "Solid accent (per page context) with subtle glow shadow.",
        "secondary": "Tonal fill (accent/10) + border.",
        "ghost": "No fill, hover accent/10."
      },
      "motion": "hover: translateY(-1px) + shadow increase; active: scale(0.98). Avoid transition:all."
    },
    "forms": {
      "pattern": "Use shadcn Form + Label + Input/Textarea. Group fields into Cards with section titles.",
      "brand_profile_selector": "Use Select with searchable Command pattern if needed (Command component exists).",
      "override_toggle": "Use Switch with helper text; when enabled, reveal override fields with Collapsible."
    },
    "status_badges": {
      "statuses": {
        "draft": "bg-[hsl(240_10%_14%)] text-[hsl(240_6%_78%)] border-[hsl(var(--border))]",
        "scheduled": "bg-[hsl(190_95%_55%/0.14)] text-[hsl(190_95%_70%)] border-[hsl(190_95%_55%/0.25)]",
        "published": "bg-[hsl(88_100%_70%/0.14)] text-[hsl(88_100%_78%)] border-[hsl(88_100%_70%/0.25)]"
      }
    },
    "tables_lists": {
      "library_list": "Use Table for list view; keep row height 56-64px; show channel badge + title + updated + actions.",
      "actions": "Use DropdownMenu for row actions (copy/edit/regenerate/delete)."
    }
  },
  "loading_empty_error_states": {
    "generation_loading": {
      "duration": "15-50s",
      "pattern": [
        "Show Skeleton blocks in preview pane matching final markdown structure (H1 line, paragraphs, list, CTA)",
        "Show Progress with staged messages: 'Drafting outline…' → 'Writing variants…' → 'Polishing brand voice…' → 'Formatting for channel…'",
        "Allow cancel (secondary button) and keep last successful output visible behind a blur overlay"
      ],
      "components": ["skeleton.jsx", "progress.jsx", "sonner.jsx"],
      "testids": {
        "progress": "generation-progress",
        "progress-message": "generation-progress-message",
        "cancel": "generation-cancel-button"
      }
    },
    "empty_states": {
      "dashboard": "If no content yet: show a bold empty card with quick-launch buttons and a sample calendar block.",
      "library": "If no results: show filter reset button + suggested searches.",
      "brand_profiles": "If none: show create profile CTA with example voice descriptors chips."
    },
    "error_states": {
      "pattern": "Use Alert component with clear title + next step + retry button.",
      "toast": "Use Sonner for transient errors; keep persistent errors inline."
    }
  },
  "motion_microinteractions": {
    "library": {
      "recommended": "framer-motion",
      "install": "npm i framer-motion",
      "usage": "Use for page transitions (fade+slide 8-12px), card hover lift, and skeleton shimmer. Respect prefers-reduced-motion."
    },
    "principles": [
      "Fast UI feedback: 120-180ms hover transitions, 180-240ms panel transitions",
      "Use subtle parallax only for decorative background blobs in dashboard hero",
      "Never animate layout shifts that disrupt reading (avoid bouncing text)"
    ],
    "tailwind_snippets": {
      "hover_lift": "transition-shadow transition-colors duration-200 hover:-translate-y-0.5 hover:shadow-[var(--shadow-elev-2)]",
      "press": "active:scale-[0.98]",
      "focus": "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))] focus-visible:ring-offset-2 focus-visible:ring-offset-[hsl(var(--background))]"
    }
  },
  "accessibility": {
    "contrast": "Ensure text on accent backgrounds meets WCAG AA. Prefer solid accents with alpha backgrounds rather than full fills.",
    "focus": "All interactive elements must have visible focus ring using --ring.",
    "reduced_motion": "Respect prefers-reduced-motion: disable parallax and reduce motion durations.",
    "keyboard": "Resizable panels and menus must be keyboard accessible (shadcn defaults help)."
  },
  "testing": {
    "data_testid_rule": "Every interactive and key informational element must include data-testid in kebab-case describing role.",
    "examples": {
      "sidebar_nav": "data-testid=\"sidebar-nav-library-link\"",
      "quick_launch": "data-testid=\"quick-launch-generate-blog\"",
      "generator_submit": "data-testid=\"generator-submit-button\"",
      "copy": "data-testid=\"content-copy-button\"",
      "filters": "data-testid=\"library-channel-filter-select\"",
      "kpi": "data-testid=\"dashboard-kpi-blogs-card\""
    }
  },
  "image_urls": [
    {
      "category": "dashboard_hero_background",
      "description": "Optional decorative mesh background image behind dashboard hero (use with low opacity + blur; keep under 20% viewport impact).",
      "urls": [
        "https://images.pexels.com/photos/20818855/pexels-photo-20818855.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
        "https://images.pexels.com/photos/30676754/pexels-photo-30676754.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
      ]
    }
  ],
  "instructions_to_main_agent": {
    "global": [
      "Update /app/frontend/src/index.css tokens to match the provided :root and .dark values; default the app to dark mode by adding 'dark' class on html/body root wrapper.",
      "Remove centered App-header styles from App.css; keep App.css minimal or delete unused CRA template styles.",
      "Use shadcn components from /src/components/ui (JSX files) only for dropdowns, dialogs, sheets, calendar, etc.",
      "Implement generator workspace using Resizable on desktop and Tabs on mobile.",
      "Implement markdown rendering with react-markdown + Tailwind typography (prose-invert) using the provided markdown container classes.",
      "Apply channel accent system via a single helper map (channel -> CSS var --channel-accent) and reuse across badges, borders, and icons.",
      "Add loading state scaffolding: skeleton + progress + staged messages + cancel.",
      "Add data-testid to every interactive element and key info element (cards, KPIs, buttons, inputs, tabs, filters, list items)."
    ],
    "page_specific": {
      "dashboard": [
        "KPI cards: show current count, target range, and delta chip; include a tiny sparkline placeholder area (optional later with Recharts).",
        "Quick-launch tiles: 2x3 grid on desktop; each tile uses channel accent and a short description."
      ],
      "library": [
        "Provide grid/list toggle; grid cards show channel badge, title, excerpt, status, updated time, actions.",
        "Filters row should wrap on mobile; keep search full-width."
      ],
      "brand_profiles": [
        "Use Dialog for create/edit; include chips for voice descriptors (ToggleGroup).",
        "List cards show do/don'ts preview and last updated."
      ],
      "performance_review": [
        "Metrics paste uses Textarea with monospace; analysis report renders as markdown with callout cards for recommendations."
      ]
    }
  },
  "general_ui_ux_design_guidelines_appendix": "<General UI UX Design Guidelines>\n    - You must **not** apply universal transition. Eg: `transition: all`. This results in breaking transforms. Always add transitions for specific interactive elements like button, input excluding transforms\n    - You must **not** center align the app container, ie do not add `.App { text-align: center; }` in the css file. This disrupts the human natural reading flow of text\n   - NEVER: use AI assistant Emoji characters like`🤖🧠💭💡🔮🎯📚🎭🎬🎪🎉🎊🎁🎀🎂🍰🎈🎨🎰💰💵💳🏦💎🪙💸🤑📊📈📉💹🔢🏆🥇 etc for icons. Always use **FontAwesome cdn** or **lucid-react** library already installed in the package.json\n\n **GRADIENT RESTRICTION RULE**\nNEVER use dark/saturated gradient combos (e.g., purple/pink) on any UI element.  Prohibited gradients: blue-500 to purple 600, purple 500 to pink-500, green-500 to blue-500, red to pink etc\nNEVER use dark gradients for logo, testimonial, footer etc\nNEVER let gradients cover more than 20% of the viewport.\nNEVER apply gradients to text-heavy content or reading areas.\nNEVER use gradients on small UI elements (<100px width).\nNEVER stack multiple gradient layers in the same viewport.\n\n**ENFORCEMENT RULE:**\n    • Id gradient area exceeds 20% of viewport OR affects readability, **THEN** use solid colors\n\n**How and where to use:**\n   • Section backgrounds (not content backgrounds)\n   • Hero section header content. Eg: dark to light to dark color\n   • Decorative overlays and accent elements only\n   • Hero section with 2-3 mild color\n   • Gradients creation can be done for any angle say horizontal, vertical or diagonal\n\n- For AI chat, voice application, **do not use purple color. Use color like light green, ocean blue, peach orange etc**\n\n</Font Guidelines>\n\n- Every interaction needs micro-animations - hover states, transitions, parallax effects, and entrance animations. Static = dead. \n   \n- Use 2-3x more spacing than feels comfortable. Cramped designs look cheap.\n\n- Subtle grain textures, noise overlays, custom cursors, selection states, and loading animations: separates good from extraordinary.\n   \n- Before generating UI, infer the visual style from the problem statement (palette, contrast, mood, motion) and immediately instantiate it by setting global design tokens (primary, secondary/accent, background, foreground, ring, state colors), rather than relying on any library defaults. Don't make the background dark as a default step, always understand problem first and define colors accordingly\n    Eg: - if it implies playful/energetic, choose a colorful scheme\n           - if it implies monochrome/minimal, choose a black–white/neutral scheme\n\n**Component Reuse:**\n\t- Prioritize using pre-existing components from src/components/ui when applicable\n\t- Create new components that match the style and conventions of existing components when needed\n\t- Examine existing components to understand the project's component patterns before creating new ones\n\n**IMPORTANT**: Do not use HTML based component like dropdown, calendar, toast etc. You **MUST** always use `/app/frontend/src/components/ui/ ` only as a primary components as these are modern and stylish component\n\n**Best Practices:**\n\t- Use Shadcn/UI as the primary component library for consistency and accessibility\n\t- Import path: ./components/[component-name]\n\n**Export Conventions:**\n\t- Components MUST use named exports (export const ComponentName = ...)\n\t- Pages MUST use default exports (export default function PageName() {...})\n\n**Toasts:**\n  - Use `sonner` for toasts\"\n  - Sonner component are located in `/app/src/components/ui/sonner.tsx`\n\nUse 2–4 color gradients, subtle textures/noise overlays, or CSS-based noise to avoid flat visuals.\n</General UI UX Design Guidelines>"
}
