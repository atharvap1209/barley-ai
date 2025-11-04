# Barley - Smart Team Analysis

A frontend-first prototype for analyzing project feasibility and team capacity. Built with Next.js, TypeScript, Tailwind CSS, and Framer Motion.

## Quick Start

### Installation

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. You'll be redirected to the login page.

### Demo Credentials

**Email:** `founder@barley.ai`  
**Password:** `demo123`

## Features

- **Mocked Authentication**: Simple login flow with localStorage session management
- **Interactive Dashboard**: Ask questions about team capacity, project feasibility, and resource allocation
- **Thinking Panel**: Animated logs showing analysis progress
- **Response Cards**: Detailed breakdown of feasibility, resources, bandwidth, and next steps
- **Follow-up Actions**: Create summary docs, email PMs, or schedule team calls
- **Recent Analyses**: Track completed actions with localStorage persistence
- **Black & White Design**: Clean, minimal UI using only black, white, and gray tones

## Project Structure

```
/
├── app/
│   ├── api/
│   │   └── mock/
│   │       └── getMockResponses/
│   │           └── route.ts          # Mock API endpoint
│   ├── login/
│   │   └── page.tsx                  # Login page
│   ├── dashboard/
│   │   └── page.tsx                  # Main dashboard
│   ├── layout.tsx                    # Root layout
│   ├── page.tsx                      # Root redirect
│   └── globals.css                   # Global styles
├── components/
│   ├── AuthCard.tsx                  # Login form
│   ├── Guard.tsx                     # Auth protection
│   ├── Header.tsx                    # Dashboard header
│   ├── DemoInput.tsx                 # Query input & example chips
│   ├── ThinkingPanel.tsx             # Animated thinking logs
│   ├── ResponseCard.tsx              # Analysis results display
│   ├── CapacityBars.tsx              # Bandwidth visualization
│   ├── FollowupModal.tsx             # Email/meeting modal
│   └── RecentAnalyses.tsx            # Action history
├── data/
│   ├── barley_mocks.json             # Example analyses
│   └── mock_users.json               # Demo credentials
├── package.json
├── tsconfig.json
└── README.md
```

## How It Works

### 1. Authentication

- Login is handled by `AuthCard` component
- Credentials are validated against `/data/mock_users.json`
- On success, a session object is stored in `localStorage` with `barley_session` key
- The `Guard` component protects `/dashboard` by checking for this session
- Logout clears localStorage and redirects to `/login`

### 2. Mock Data

All analysis data is stored in `/data/barley_mocks.json` with the following schema:

```json
{
  "examples": [
    {
      "id": "example-id",
      "input": "User question",
      "thinking_logs": ["Log 1", "Log 2", "Log 3"],
      "response": {
        "verdict": "Feasible|Risky|Unrealistic",
        "summary": "Brief summary",
        "reasons": ["Reason 1", "Reason 2"],
        "resources_required": {
          "backend": "X devs",
          "frontend": "Y devs",
          "qa": "Z devs"
        },
        "current_bandwidth": {
          "backend_utilization": "80%",
          "frontend_utilization": "90%",
          "qa_utilization": "60%"
        },
        "confidence": "75%",
        "impact": "Impact statement",
        "next_steps": ["Step 1", "Step 2"],
        "follow_up": [
          {
            "label": "Action label",
            "action_id": "action_type"
          }
        ],
        "tags": ["tag1", "tag2"]
      }
    }
  ]
}
```

### 3. Analysis Flow

1. User enters a question or clicks an example chip (Referral, Bandwidth, Migration)
2. `ThinkingPanel` displays animated logs with staggered timing (700-900ms intervals)
3. After all logs complete, `ResponseCard` displays the analysis results
4. User can trigger follow-up actions (email or schedule call)
5. Completed actions are stored in localStorage and displayed in `RecentAnalyses`

### 4. Follow-up Actions

**Create summary doc & email PM:**
- Opens modal with prefilled email content
- Shows analysis summary, reasons, resources, and next steps
- On "Send", adds item to Recent Analyses and shows success toast

**Set up 30-min team call:**
- Opens modal with 3 mock time slots
- User selects a slot and clicks "Schedule"
- Creates calendar invite (mocked) and shows success toast

## Editing Mock Data

### Add a New Example

Edit `/data/barley_mocks.json` and add a new object to the `examples` array:

```json
{
  "id": "new-feature",
  "input": "Can we build feature X?",
  "thinking_logs": [
    "Analyzing codebase",
    "Checking team capacity",
    "Evaluating complexity"
  ],
  "response": {
    "verdict": "Feasible",
    "summary": "Feature X is doable with current resources",
    "reasons": ["Reason 1", "Reason 2"],
    "resources_required": {
      "backend": "1 dev",
      "frontend": "1 dev",
      "qa": "shared ok"
    },
    "current_bandwidth": {
      "backend_utilization": "70%",
      "frontend_utilization": "85%",
      "qa_utilization": "50%"
    },
    "confidence": "80%",
    "impact": "Low risk with proper planning",
    "next_steps": ["Plan sprint", "Assign tasks"],
    "follow_up": [
      {
        "label": "Create summary doc & email PM",
        "action_id": "create_doc_email"
      }
    ],
    "tags": ["feature", "planning"]
  }
}
```

### Add Example Chips

To surface your new example as a clickable chip, update `DemoInput.tsx`:

```typescript
const examples = [
  { id: 'referral', label: 'Referral' },
  { id: 'bandwidth', label: 'Bandwidth' },
  { id: 'migration', label: 'Migration' },
  { id: 'new-feature', label: 'Feature X' }, // Add this
];
```

## Extending with Real Backend

This prototype is designed for easy backend integration. Here's how to swap mocks with real services:

### 1. Replace the Mock API Route

Currently, `/app/api/mock/getMockResponses/route.ts` returns static JSON:

```typescript
import mockData from '@/data/barley_mocks.json';

export async function GET() {
  return NextResponse.json(mockData);
}
```

Replace it with real backend calls:

```typescript
export async function GET() {
  // Fetch from JIRA, GitHub, etc.
  const jiraData = await fetchJIRACapacity();
  const githubData = await analyzeCodebase();
  
  return NextResponse.json({
    examples: processAnalysis(jiraData, githubData)
  });
}
```

### 2. Add a POST Endpoint for Custom Queries

Create `/app/api/analyze/route.ts`:

```typescript
export async function POST(request: Request) {
  const { input } = await request.json();
  
  // Process input with your AI/backend
  const analysis = await analyzeRequest(input);
  
  return NextResponse.json(analysis);
}
```

Update `DemoInput` to call this endpoint instead of using example IDs.

### 3. Implement Real Authentication

Replace localStorage auth with NextAuth.js or your auth provider:

```bash
npm install next-auth
```

Update `Guard.tsx` to check real session state.

### 4. Connect Follow-up Actions

Update `FollowupModal` to call real APIs:

**For Email:**
```typescript
// Send via Gmail API, SendGrid, etc.
await sendEmail({
  to: details.to,
  subject: details.subject,
  body: generateEmailBody(response)
});
```

**For Calendar:**
```typescript
// Create event via Google Calendar API
await createCalendarEvent({
  time: selectedSlot,
  duration: '30m',
  attendees: [...]
});
```

### 5. Replace localStorage with Database

Store analyses and actions in PostgreSQL, MongoDB, etc.:

```typescript
// Instead of localStorage
const stored = localStorage.getItem('barley_recent');

// Use database
const recentItems = await db.analyses.findMany({
  where: { userId: session.user.id },
  orderBy: { timestamp: 'desc' }
});
```

## Design System

### Colors

- **Background:** `#FAFAFA` (light gray)
- **Surface:** `#FFFFFF` (white)
- **Text:** `#111111` (black)
- **Text Secondary:** `#555555` (gray)
- **Borders:** `1px solid black`

### Components

- **Buttons:** White background, black border, inverts on hover
- **Cards:** 1px black border, subtle 4-6px border radius, no shadows
- **Inputs:** Black border, focus ring on interaction
- **Typography:** Inter font family, generous whitespace

### Spacing

All components use Tailwind spacing utilities with generous padding for a clean, breathable layout.

## Tech Stack

- **Framework:** Next.js 14+ (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Notifications:** react-hot-toast
- **Icons:** Inline SVG

## Scripts

```bash
# Development
npm run dev

# Production build
npm run build

# Start production server
npm start

# Lint
npm run lint
```

## Notes

- **No timeline estimates:** Analysis focuses on resources_required and current_bandwidth
- **Founder-friendly copy:** All text is concise and decision-oriented
- **No external APIs:** Everything runs locally for MVP
- **Easy to extend:** Clean separation between mocks and logic

## Polish & Animation

This prototype includes refined animations and UX polish:

### Components

- **Thinking animation**: `/components/ThinkingPanel.tsx`
  - Staged log reveal with 700ms intervals
  - Check marks appear as each log completes
  - Progress bar synced to completion
  - 400ms pause before response appears

- **Response fade-in**: `/components/ResponseCard.tsx`
  - 360ms fade and slide animation on mount
  - BarleyAvatar component for visual identity
  - Color-coded verdict badges (black for Feasible, outlined for Risky, gray for Unrealistic)
  - Role icons for resource requirements (server, monitor, check)

- **Follow-ups & toasts**: `/components/FollowupModal.tsx`, `/components/Toast.tsx`
  - Email preview with formatted analysis content
  - Dynamic time slot generation for meetings
  - Toast notifications auto-dismiss after 3.5s
  - Keyboard accessible (Escape to close)

- **Recent analyses**: `/components/RecentAnalyses.tsx`
  - Persisted in localStorage under key `barley_recent_analyses`
  - Relative timestamps ("Just now", "2m ago", etc.)
  - Clickable entries route back to analysis page

### Styling Utilities

- **Barley Card**: `.barley-card` - Standard card styling
- **Barley Button**: `.barley-btn` - Base button with focus rings
- **Barley Primary Button**: `.barley-btn-primary` - Black button for primary actions
- **Focus Ring**: `.focus-ring` - Consistent focus visible states

### Keyboard Accessibility

- All interactive elements have `tabIndex={0}`
- Focus rings on all buttons and inputs
- Escape key closes modals
- Proper ARIA labels and roles

## License

MIT
