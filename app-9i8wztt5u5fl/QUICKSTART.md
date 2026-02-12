# Smart Disaster Relief Platform - Quick Start Guide

## Getting Started

### 1. First Time Setup
- Navigate to the platform homepage
- Click "Sign In" in the top right corner
- Go to the "Sign Up" tab
- Create your account with a username and password
- **IMPORTANT**: The first user to register automatically becomes an Authority (admin)

### 2. User Roles

#### Civilian (Default)
- Report disasters
- View disaster map
- View resources and tasks
- Access public information

#### Volunteer
- All civilian permissions
- **Self-register via "Become a Volunteer" page**
- View and update assigned tasks
- Track task progress (Assigned → In Progress → Completed)

#### NGO
- All volunteer permissions
- Manage resources (add, edit, delete)
- Create and assign tasks
- Access authority dashboard

#### Authority (Admin)
- Full system access
- Verify and manage disasters
- Manage all resources
- Assign tasks to volunteers
- Access admin panel to change user roles
- View analytics dashboard

### 3. Key Features

#### Become a Volunteer (NEW!)
1. Click "Become a Volunteer" in navigation or on landing page
2. Sign in if not already logged in
3. Select your skills:
   - Medical (first aid, nursing, emergency care)
   - Rescue (search and rescue, emergency response)
   - Logistics (supply management, transportation)
   - Communication (translation, public relations)
   - Technical (IT support, equipment operation)
4. Enter years of experience (optional)
5. Specify your location (optional)
6. Toggle availability status
7. Submit registration
8. Start receiving task assignments!

**Benefits:**
- Self-service registration (no admin approval needed)
- Immediate access to task assignments
- Track your volunteer impact
- Update availability anytime

#### Flood Safety Chatbot
1. Look for the floating chat button (💬) in the bottom-right corner
2. Click to open the Flood Safety Assistant
3. Ask questions about:
   - Flood safety tips
   - Evacuation procedures
   - Emergency supply kits
   - Water safety
   - Post-flood recovery
   - Health concerns
   - Family and pet safety
   - Insurance and assistance
4. Use quick action buttons for common topics
5. Available on all pages, anytime

**Sample Questions:**
- "What should I do during a flood?"
- "How do I evacuate safely?"
- "What's in an emergency kit?"
- "Is it safe to walk through floodwater?"
- "What do I do after a flood?"

#### Report a Disaster
1. Click "Report Disaster" in navigation
2. Fill in disaster details (title, description, severity)
3. Click on the map to select location
4. Optionally upload an image (max 1MB)
5. Submit report for verification

#### View Live Map
1. Click "Live Map" in navigation
2. See all reported disasters with severity markers
3. Click markers to view disaster details
4. Filter by status (reported, verified, active, resolved)

#### Manage Resources (Authority/NGO only)
1. Click "Resources" in navigation
2. Click "Add Resource" button
3. Enter resource details (name, type, quantity, location)
4. Resources are grouped by type (food, water, medicine, shelter, equipment)

#### Volunteer Tasks
1. Click "Tasks" in navigation
2. View assigned tasks
3. Click "Start Task" to begin work
4. Click "Mark Complete" when finished
5. Track completion rate

#### Authority Dashboard
1. Click "Dashboard" in navigation
2. View key metrics (total disasters, critical zones, volunteers, resources)
3. See recent disasters and resource summary
4. Monitor real-time statistics

#### Admin Panel (Authority/NGO only)
1. Click user icon → "Manage Tasks" or "Admin Panel"
2. **Manage Tasks**:
   - View all available volunteers with skills
   - Click "Assign New Task" button
   - Fill in task details (title, description)
   - Select related disaster
   - Choose volunteer from available list
   - Set priority (1-10) and optional deadline
   - Submit to assign task
   - Monitor task status in real-time
3. **Admin Panel**:
   - View all registered users
   - Change user roles using dropdown
   - Manage permissions

### 4. Tips for Demo/Hackathon

- **First User**: Register first to get authority access
- **Sample Data**: Sample volunteer already exists for testing task assignment
- **Volunteer Registration**: Show self-service volunteer sign-up
- **Task Assignment**: Demonstrate assigning tasks to volunteers
- **Chatbot Demo**: Show the flood safety assistant answering questions
- **Demo Flow**: 
  1. Show landing page and mission
  2. **Demonstrate volunteer registration** - select skills, set availability
  3. **Demonstrate task assignment** - authority assigns task to volunteer
  4. **Demonstrate chatbot** - ask about flood safety
  5. Register as authority (if first user)
  6. Report a disaster with map selection
  7. View it on live map
  8. Add resources
  9. **Go to Manage Tasks page**
  10. **Assign task to available volunteer**
  11. **Show volunteer receiving task**
  12. Show real-time task status updates
  13. Display analytics dashboard
  14. **Return to chatbot** for emergency guidance

- **Task Assignment Highlights**:
  - Visual volunteer selection with skills
  - Priority levels with color coding
  - Real-time availability status
  - Disaster-task linking
  - Deadline management
  - Task progress tracking

- **Volunteer Highlights**:
  - Self-service registration
  - Skills-based matching
  - Availability management
  - Immediate task access
  - No admin approval needed

- **Chatbot Highlights**:
  - Comprehensive flood safety knowledge
  - Instant emergency guidance
  - No internet API needed (rule-based)
  - Available 24/7 on all pages
  - Quick action buttons
  - Emergency contact information

- **Real-time Features**: Open multiple browser windows to see live updates
- **Mobile Responsive**: Test on different screen sizes
- **Emergency Theme**: Highlight the high-contrast design for crisis situations

### 5. Technical Notes

- Username format: letters, numbers, and underscores only
- Password: minimum 6 characters
- Image upload: automatically compressed to WEBP if over 1MB
- Map: Click to select location, or manually enter coordinates
- Real-time: Changes appear instantly across all connected users

### 6. Troubleshooting

- **Can't access certain pages**: Make sure you're logged in
- **Can't manage resources**: Need Authority or NGO role
- **No tasks showing**: Tasks must be assigned by an authority
- **Map not loading**: Check internet connection for map tiles

## Demo Script

1. **Introduction** (30 seconds)
   - "Smart Disaster Relief Platform connects authorities, NGOs, volunteers, and civilians"
   - "Real-time coordination saves lives during emergencies"
   - **"Platform includes comprehensive sample data with 5 critical zones"**
   - **"NEW: Self-service volunteer registration"**
   - **"NEW: AI-powered flood safety chatbot provides instant guidance"**

2. **Critical Disaster Zones** (1 minute) **NEW!**
   - Navigate to Live Map
   - Show 5 disaster zones (3 critical, 2 high severity)
   - Major Earthquake - 8,500 affected
   - Severe Flooding - 6,200 affected
   - Wildfire Emergency - 4,800 affected
   - Click markers to view details
   - Show emergency alerts

3. **Resource Management** (1 minute)
   - Go to Resources page
   - Show 13 available resources
   - Medical supplies, water, food, shelter, equipment
   - Resources linked to specific disasters
   - Real-time inventory tracking

4. **Task Assignment** (1 minute)
   - Go to Manage Tasks
   - Show available volunteer with medical skills
   - Display 4 existing tasks (completed, in progress, assigned)
   - Assign new task to volunteer
   - Set priority and deadline
   - Real-time task updates

5. **Volunteer Experience** (1 minute)
   - Show volunteer registration process
   - View assigned tasks from volunteer perspective
   - Demonstrate task status updates
   - Track completion progress

6. **Flood Safety Chatbot** (1 minute)
   - Click floating chat button
   - Ask "What should I do during a flood?"
   - Show comprehensive safety tips
   - Demonstrate quick action buttons
   - Highlight emergency contacts

7. **Authority Dashboard** (30 seconds)
   - Key metrics (9 disasters, 13 resources, 1 volunteer)
   - Recent disasters list
   - Resource summary
   - Decision-making insights

8. **Impact Statement** (30 seconds)
   - "5 critical zones monitored in real-time"
   - "13 resources optimally allocated"
   - "Faster response times through task automation"
   - **"Empowering volunteers to self-register"**
   - **"Instant flood safety guidance"**
   - "Saving lives through technology"

---

**Built with**: React, TypeScript, Supabase, Leaflet, shadcn/ui, Tailwind CSS

**Sample Data**: 9 disasters, 13 resources, 1 volunteer, 4 tasks, 3 alerts
