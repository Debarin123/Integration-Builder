# AI-Generated Integration Builder - Design Specifications

## Overview
This document provides detailed design specifications for the AI-Generated Integration Builder UI. These can be used to create Figma designs.

---

## Screen 1: Integration Builder Dashboard

### Layout
- **Header**: 
  - Logo: "CloudEagle Integration Builder"
  - User profile icon (top right)
  - Navigation: Dashboard | Integrations | Settings

- **Left Sidebar** (240px width):
  - Search bar: "Search integrations..."
  - List of existing integrations (cards)
    - Integration name
    - Status badge (Active/Inactive)
    - Last synced timestamp
    - Actions: Edit, Delete, Sync

- **Main Content Area**:
  - Welcome message: "Build integrations in minutes, not days"
  - Large CTA button: "Create New Integration" (Primary blue, 200px height)
  - Quick stats cards:
    - Total Integrations: X
    - Active Integrations: Y
    - Users Synced: Z
    - Last Sync: [timestamp]

### Color Scheme
- Primary: #0066FF (Blue)
- Secondary: #00C853 (Green for success)
- Warning: #FF9800 (Orange)
- Error: #F44336 (Red)
- Background: #F5F5F5 (Light gray)
- Text: #212121 (Dark gray)

### Typography
- Headings: Inter Bold, 24px-32px
- Body: Inter Regular, 14px-16px
- Buttons: Inter SemiBold, 14px

---

## Screen 2: API Documentation Input

### Layout
- **Header**: 
  - Back button
  - Title: "Create New Integration"
  - Progress indicator: Step 1 of 4

- **Main Content** (Centered, max-width: 800px):
  - Title: "Connect Your API"
  - Subtitle: "Provide your API documentation to get started"

  - **Input Section**:
    - Label: "API Documentation URL"
    - Input field (full width, 48px height)
      - Placeholder: "https://developer.example.com/api-docs"
      - Icon: Link icon on left
      - Button: "Analyze" (on right, primary blue)
    
    - Divider: "OR"
    
    - Label: "Upload API Documentation"
    - File upload area (dashed border, 200px height)
      - Icon: Upload icon
      - Text: "Drag & drop OpenAPI/Swagger JSON file here"
      - Button: "Browse Files"
      - Supported formats: .json, .yaml, .yml

  - **AI Analysis Status** (when processing):
    - Loading spinner
    - Text: "AI is analyzing your API documentation..."
    - Progress bar (animated)

  - **Analysis Results** (when complete):
    - Success checkmark
    - Summary card:
      - "Found X endpoints"
      - "Authentication: OAuth 2.0"
      - "Pagination: Cursor-based"
    - Button: "Continue to Configuration" (Primary, full width)

### Visual Elements
- Card shadows: 0 2px 8px rgba(0,0,0,0.1)
- Border radius: 8px
- Spacing: 24px between sections

---

## Screen 3: Integration Configuration

### Layout
- **Header**: 
  - Back button
  - Title: "Configure Integration"
  - Progress: Step 2 of 4
  - Save button (top right)

- **Three-Column Layout**:

  **Left Panel** (300px, scrollable):
    - Title: "API Endpoints"
    - Search: "Search endpoints..."
    - Tree view:
      ```
      📁 Users
        ├─ GET /users (List Users) [✓ Selected]
        └─ GET /users/{id} (Get User)
      📁 Events
        ├─ GET /events (List Events)
        └─ POST /events (Create Event)
      ```
    - Checkboxes for each endpoint
    - Selected count badge

  **Center Panel** (Main content, scrollable):
    - Integration Name input
    - Base URL input (read-only, from analysis)
    
    - **Authentication Section**:
      - Dropdown: Auth Type
        - OAuth 2.0
        - API Key
        - Bearer Token
        - Basic Auth
      - Credentials input (masked with show/hide toggle)
      - Test connection button
    
    - **Endpoint Configuration** (for selected endpoint):
      - Endpoint name
      - HTTP Method badge (GET/POST/etc.)
      - Path: /users
      
      - **Field Mapping Table**:
        | API Field | Internal Field | Data Type | Actions |
        |-----------|----------------|-----------|---------|
        | uri | userId | STRING | ✏️ 🗑️ |
        | name | name | STRING | ✏️ 🗑️ |
        | email | email | STRING | ✏️ 🗑️ |
        | + Add Mapping | | | |
      
      - Pagination settings:
        - Toggle: "Supports Pagination"
        - Type: Cursor/Offset/Page
        - Config fields (conditional)

  **Right Panel** (400px, fixed):
    - Title: "Generated Code Preview"
    - Tabs: Java | Python | JavaScript
    - Code editor (read-only, syntax highlighted)
    - Copy button
    - Refresh button (regenerate code)

### Interactive Elements
- Drag & drop for field mapping rows
- Auto-save indicator
- Validation errors (red borders, error messages)
- Tooltips on hover for help icons

---

## Screen 4: Sandbox Testing

### Layout
- **Header**:
  - Back button
  - Title: "Test Integration"
  - Progress: Step 3 of 4
  - Status badge: "Sandbox Mode" (Orange)

- **Split View** (50/50):

  **Left Panel - Test Console**:
    - Tabs: Connection | Sample Data | Errors
    
    - **Connection Tab**:
      - "Test Connection" button (large, primary)
      - Status indicator:
        - ✅ Connected (green)
        - ⚠️ Warning (yellow)
        - ❌ Failed (red)
      - Response time: 234ms
      - Last tested: [timestamp]
    
    - **Sample Data Tab**:
      - "Fetch Sample Data" button
      - Data preview (JSON viewer, formatted)
      - Pagination: "Showing 1-10 of 50"
      - Export button
    
    - **Errors Tab**:
      - Error log (scrollable)
      - Filter: All | Warnings | Errors
      - Clear log button

  **Right Panel - Code & Results**:
    - Tabs: Generated Code | Test Results
    
    - **Generated Code Tab**:
      - Code editor (read-only)
      - Language selector
      - Copy code button
      - Download button
    
    - **Test Results Tab**:
      - Test checklist:
        - [✓] Connection test passed
        - [✓] Authentication verified
        - [✓] Sample data retrieved
        - [ ] Error handling tested
        - [ ] Rate limiting configured
      - Test execution log
      - Performance metrics

- **Bottom Action Bar** (fixed):
  - "Run in Sandbox" button (Primary, enabled)
  - "Deploy to Production" button (Secondary, disabled until all tests pass)
  - Warning message: "⚠️ All tests must pass before deploying to production"

### Visual States
- Success: Green checkmarks, green borders
- Warning: Yellow indicators
- Error: Red indicators, error messages
- Disabled: Grayed out, cursor: not-allowed

---

## Screen 5: Production Deployment

### Layout
- **Header**:
  - Back button
  - Title: "Deploy Integration"
  - Progress: Step 4 of 4

- **Main Content** (Centered, max-width: 600px):
  - **Confirmation Modal**:
    - Icon: ⚠️ Warning triangle (large, orange)
    - Title: "Deploy to Production?"
    - Message: "This will make live API calls to your production environment. Are you sure you want to continue?"
    
    - **Environment Selector**:
      - Radio buttons:
        - ☑ Production
        - ☐ Staging
        - ☐ Development
    
    - **Configuration Summary**:
      - Integration: Calendly
      - Endpoints: 3 selected
      - Rate Limit: 100 requests/hour
      - Estimated Users: ~500
    
    - **Checkbox** (required):
      - ☐ "I understand this will make live API calls and I have tested in sandbox"
    
    - **Action Buttons**:
      - "Cancel" (Secondary, left)
      - "Deploy to Production" (Primary, right, red/destructive style)

- **Deployment Progress** (after confirmation):
  - Progress bar (0-100%)
  - Status messages:
    - "Validating configuration..."
    - "Deploying integration..."
    - "Running initial sync..."
    - "✅ Deployment successful!"
  
  - **Success Screen**:
    - Success checkmark (large, green)
    - Title: "Integration Deployed Successfully!"
    - Integration ID: INT-12345
    - Next steps:
      - "View Integration Dashboard"
      - "Configure Monitoring"
      - "Set Up Webhooks"
    - Button: "Go to Dashboard" (Primary, full width)

---

## Screen 6: Integration Dashboard (Post-Deployment)

### Layout
- **Header**:
  - Integration name: "Calendly Integration"
  - Status badge: "Active" (Green)
  - Actions: Edit | Pause | Delete

- **Stats Cards** (4 columns):
  - Total Users: 1,234
  - Last Synced: 2 hours ago
  - Sync Status: ✅ Success
  - Error Rate: 0.2%

- **Main Content**:
  - **Sync History** (Chart):
    - Line graph showing syncs over time
    - X-axis: Time
    - Y-axis: Number of users
    - Hover tooltips
  
  - **Recent Activity** (Table):
    | Timestamp | Action | Status | Details |
    |-----------|--------|--------|---------|
    | 2h ago | User Sync | ✅ Success | 50 users synced |
    | 5h ago | User Sync | ✅ Success | 48 users synced |
    | 1d ago | Configuration Update | ✅ Success | Field mapping updated |
  
  - **Error Log** (Collapsible):
    - Recent errors (if any)
    - Error details, stack traces
    - Resolve button

- **Sidebar** (Right):
  - Quick Actions:
    - "Sync Now" button
    - "View Users" link
    - "Edit Configuration" link
    - "View API Logs" link
  
  - **Monitoring**:
    - Rate limit usage: 45/100 requests/hour
    - API response time: 234ms avg
    - Error rate: 0.2%

---

## Component Library

### Buttons
- **Primary**: Blue (#0066FF), white text, 48px height, 16px padding
- **Secondary**: White background, blue border, 48px height
- **Danger**: Red (#F44336), white text
- **Disabled**: Gray (#9E9E9E), cursor: not-allowed

### Input Fields
- Height: 48px
- Border: 1px solid #E0E0E0
- Border radius: 4px
- Focus: Blue border (#0066FF), shadow
- Error: Red border (#F44336), error message below

### Cards
- Background: White
- Border radius: 8px
- Shadow: 0 2px 8px rgba(0,0,0,0.1)
- Padding: 24px

### Badges
- Active: Green (#00C853), white text
- Inactive: Gray (#9E9E9E), white text
- Warning: Orange (#FF9800), white text
- Error: Red (#F44336), white text

### Icons
- Use Material Icons or Feather Icons
- Size: 20px for inline, 24px for buttons, 48px for large displays

---

## Responsive Design

### Desktop (1920px+)
- Full three-column layout
- All panels visible

### Tablet (768px - 1919px)
- Collapsible sidebars
- Stack panels vertically when needed

### Mobile (< 768px)
- Single column layout
- Bottom navigation
- Full-screen modals
- Simplified forms

---

## Accessibility

- WCAG 2.1 AA compliance
- Keyboard navigation support
- Screen reader labels
- High contrast mode support
- Focus indicators
- ARIA labels for all interactive elements

---

## Animation & Transitions

- Page transitions: 300ms ease-in-out
- Button hover: Scale 1.02, 200ms
- Loading spinners: Rotate animation
- Progress bars: Smooth fill animation
- Modal entrance: Fade + slide up, 300ms

---

## Design Tokens

```css
/* Colors */
--primary: #0066FF;
--secondary: #00C853;
--warning: #FF9800;
--error: #F44336;
--background: #F5F5F5;
--text-primary: #212121;
--text-secondary: #757575;
--border: #E0E0E0;

/* Spacing */
--spacing-xs: 4px;
--spacing-sm: 8px;
--spacing-md: 16px;
--spacing-lg: 24px;
--spacing-xl: 32px;

/* Typography */
--font-family: 'Inter', sans-serif;
--font-size-xs: 12px;
--font-size-sm: 14px;
--font-size-md: 16px;
--font-size-lg: 20px;
--font-size-xl: 24px;
--font-size-2xl: 32px;

/* Border Radius */
--radius-sm: 4px;
--radius-md: 8px;
--radius-lg: 12px;
--radius-full: 9999px;

/* Shadows */
--shadow-sm: 0 1px 2px rgba(0,0,0,0.05);
--shadow-md: 0 2px 8px rgba(0,0,0,0.1);
--shadow-lg: 0 4px 16px rgba(0,0,0,0.15);
```

---

## Figma File Structure

1. **Frames**:
   - Dashboard
   - API Input
   - Configuration
   - Sandbox Testing
   - Production Deployment
   - Integration Dashboard

2. **Components**:
   - Buttons (Primary, Secondary, Danger, Disabled)
   - Input Fields (Text, Dropdown, File Upload)
   - Cards
   - Badges
   - Modals
   - Code Editor
   - Data Tables
   - Charts

3. **Styles**:
   - Color Styles (from design tokens)
   - Text Styles (from typography)
   - Effect Styles (shadows)

4. **Prototypes**:
   - User flow: Dashboard → Create → Configure → Test → Deploy
   - Interactive elements with hover/click states

---

This specification can be directly used to create Figma designs. Each screen is detailed with layout, components, colors, and interactions.

