# Sample Data Documentation

## Overview

The Smart Disaster Relief Coordination Platform has been populated with comprehensive sample data to demonstrate all features and provide a realistic testing environment. This document outlines all the sample data available in the system.

## Sample Data Summary

### Statistics
- **Disasters**: 9 total (5 new critical zones)
- **Resources**: 13 total (8 new resources)
- **Volunteers**: 1 active volunteer
- **Tasks**: 4 assigned tasks
- **Alerts**: 3 critical alerts

---

## 1. Critical Disaster Zones

### 🔴 Major Earthquake - Downtown District
**Status**: Active | **Severity**: Critical | **Priority**: 98

- **Location**: Downtown San Francisco, CA (37.7749, -122.4194)
- **Description**: Magnitude 7.2 earthquake struck downtown area. Multiple buildings collapsed. Immediate rescue operations required. Thousands trapped in debris.
- **Affected Population**: 8,500 people
- **Resources Allocated**:
  - Emergency Medical Kits: 500 kits
  - Bottled Water Supply: 10,000 bottles
- **Active Alert**: "URGENT: Earthquake Aftershocks Expected"
  - Radius: 5 km
  - Message: Multiple aftershocks expected. Stay away from damaged buildings.

### 🔴 Severe Flooding - Coastal Region
**Status**: Active | **Severity**: Critical | **Priority**: 95

- **Location**: Oakland Bay Area, CA (37.8044, -122.2712)
- **Description**: Heavy rainfall causing severe flooding in coastal areas. Water levels rising rapidly. Evacuation in progress. Roads submerged.
- **Affected Population**: 6,200 people
- **Resources Allocated**:
  - Emergency Food Rations: 8,000 packages
  - Rescue Boats: 25 boats
- **Active Alert**: "FLOOD WARNING: Rising Water Levels"
  - Radius: 8 km
  - Message: Water levels continue to rise. Evacuate immediately.

### 🔴 Wildfire Emergency - Northern Hills
**Status**: Verified | **Severity**: Critical | **Priority**: 92

- **Location**: San Rafael Hills, CA (37.9577, -122.3477)
- **Description**: Rapidly spreading wildfire threatening residential areas. Air quality hazardous. Mandatory evacuations issued for 5 neighborhoods.
- **Affected Population**: 4,800 people
- **Resources Allocated**:
  - Temporary Shelter Tents: 300 tents
  - Fire Suppression Equipment: 50 units
- **Active Alert**: "WILDFIRE ALERT: Mandatory Evacuation"
  - Radius: 10 km
  - Message: Wildfire spreading rapidly. Mandatory evacuation for zones A, B, C.

### 🟠 Building Collapse - Industrial Zone
**Status**: Active | **Severity**: High | **Priority**: 85

- **Location**: Daly City Industrial Area, CA (37.6879, -122.4702)
- **Description**: Factory building collapsed after structural failure. Multiple workers trapped. Heavy machinery rescue required.
- **Affected Population**: 150 people

### 🟠 Landslide Warning - Mountain Road
**Status**: Verified | **Severity**: High | **Priority**: 78

- **Location**: San Mateo County, CA (37.5485, -122.3263)
- **Description**: Heavy rains triggered landslide blocking main highway. Multiple vehicles trapped. Search and rescue ongoing.
- **Affected Population**: 320 people

---

## 2. Available Resources

### Medical Supplies
1. **Emergency Medical Kits**
   - Quantity: 500 kits
   - Location: Downtown Relief Center
   - Linked to: Major Earthquake

2. **First Aid Supplies**
   - Quantity: 1,000 kits
   - Location: Medical Warehouse
   - Status: Available for allocation

### Water & Food
3. **Bottled Water Supply**
   - Quantity: 10,000 bottles
   - Location: Central Distribution Point
   - Linked to: Major Earthquake

4. **Emergency Food Rations**
   - Quantity: 8,000 packages
   - Location: Relief Camp Alpha
   - Linked to: Severe Flooding

### Shelter
5. **Temporary Shelter Tents**
   - Quantity: 300 tents
   - Location: Evacuation Center North
   - Linked to: Wildfire Emergency

### Equipment
6. **Rescue Boats**
   - Quantity: 25 boats
   - Location: Oakland Marina
   - Linked to: Severe Flooding

7. **Fire Suppression Equipment**
   - Quantity: 50 units
   - Location: Fire Station 12
   - Linked to: Wildfire Emergency

8. **Portable Generators**
   - Quantity: 75 units
   - Location: Equipment Depot
   - Status: Available for allocation

---

## 3. Volunteers

### Active Volunteer Profile
**Username**: sairohit123
**Skills**: Medical
**Experience**: 2 years
**Location**: India
**Availability**: ✅ Available
**Tasks Assigned**: 4 tasks

---

## 4. Assigned Tasks

### Task 1: Provide Medical Assistance at Relief Center
- **Status**: ✅ Completed
- **Priority**: 9 (High)
- **Disaster**: Major Earthquake - Downtown District
- **Volunteer**: sairohit123
- **Description**: Set up medical triage station at downtown relief center. Assess and treat minor injuries. Refer critical cases to hospital.
- **Deadline**: 2 hours ago

### Task 2: Distribute Emergency Supplies
- **Status**: 🔄 In Progress
- **Priority**: 8 (High)
- **Disaster**: Major Earthquake - Downtown District
- **Volunteer**: sairohit123
- **Description**: Coordinate distribution of water, food, and medical supplies to affected families in downtown area. Maintain inventory records.
- **Deadline**: In 4 hours

### Task 3: Assist with Flood Evacuation
- **Status**: 📋 Assigned
- **Priority**: 10 (Critical)
- **Disaster**: Severe Flooding - Coastal Region
- **Volunteer**: sairohit123
- **Description**: Help evacuate residents from low-lying areas. Guide people to designated evacuation centers. Ensure elderly and disabled receive priority assistance.
- **Deadline**: In 2 hours

### Task 4: Conduct Health Screening at Shelter
- **Status**: 📋 Assigned
- **Priority**: 7 (Medium-High)
- **Disaster**: Wildfire Emergency - Northern Hills
- **Volunteer**: sairohit123
- **Description**: Perform health screenings for evacuees at temporary shelter. Check for injuries, medical conditions, and medication needs.
- **Deadline**: In 6 hours

---

## 5. Emergency Alerts

### Alert 1: Earthquake Aftershocks
- **Severity**: 🔴 Critical
- **Location**: Downtown San Francisco (5 km radius)
- **Message**: Multiple aftershocks expected in downtown area. Stay away from damaged buildings. Seek open spaces immediately.

### Alert 2: Rising Water Levels
- **Severity**: 🔴 Critical
- **Location**: Oakland Bay Area (8 km radius)
- **Message**: Water levels continue to rise. Evacuate low-lying areas immediately. Do not attempt to drive through flooded roads.

### Alert 3: Wildfire Evacuation
- **Severity**: 🔴 Critical
- **Location**: San Rafael Hills (10 km radius)
- **Message**: Wildfire spreading rapidly. Mandatory evacuation for zones A, B, C. Follow designated evacuation routes. Air quality hazardous.

---

## Testing Scenarios

### Scenario 1: View Critical Zones
1. Navigate to "Live Map"
2. See all 5 critical/high severity disasters marked on map
3. Click markers to view details
4. Filter by severity to see only critical zones

### Scenario 2: Monitor Resources
1. Go to "Resources" page
2. View 13 available resources
3. See resources linked to specific disasters
4. Check inventory levels

### Scenario 3: Task Management (Authority)
1. Sign in as authority user
2. Go to "Manage Tasks" from user menu
3. View 1 available volunteer
4. See 4 existing tasks with different statuses
5. Click "Assign New Task" to create more
6. Select from 5 active disasters
7. Assign to available volunteer

### Scenario 4: Volunteer View
1. Sign in as volunteer (sairohit123)
2. Go to "Tasks" page
3. See 4 assigned tasks
4. View task details and priorities
5. Update task status (Start Task / Mark Complete)
6. Track completion progress

### Scenario 5: Emergency Alerts
1. View alerts on dashboard
2. See 3 critical alerts
3. Check affected radius and locations
4. Read emergency instructions

### Scenario 6: Authority Dashboard
1. Sign in as authority
2. Go to "Dashboard"
3. View statistics:
   - Total disasters: 9
   - Critical zones: 3
   - Active volunteers: 1
   - Available resources: 13
4. See recent disasters list
5. View resource summary by type

---

## Data Relationships

### Disaster → Resources
- Major Earthquake → Medical Kits, Water
- Severe Flooding → Food Rations, Rescue Boats
- Wildfire Emergency → Shelter Tents, Fire Equipment

### Disaster → Tasks
- Major Earthquake → 2 tasks (1 completed, 1 in progress)
- Severe Flooding → 1 task (assigned)
- Wildfire Emergency → 1 task (assigned)

### Disaster → Alerts
- Each critical disaster has 1 emergency alert
- Alerts cover different radius zones
- All alerts are critical severity

---

## Adding More Sample Data

### To Add More Volunteers
1. Register new user accounts
2. Use "Become a Volunteer" page
3. Select different skill combinations
4. Set availability status

### To Add More Disasters
1. Sign in as authority
2. Go to "Report Disaster"
3. Fill in details and select location on map
4. Upload image (optional)
5. Submit for verification

### To Add More Resources
1. Sign in as authority/NGO
2. Go to "Resources" page
3. Click "Add Resource"
4. Fill in details and link to disaster
5. Submit

### To Assign More Tasks
1. Sign in as authority/NGO
2. Go to "Manage Tasks"
3. Click "Assign New Task"
4. Select disaster and volunteer
5. Set priority and deadline
6. Submit assignment

---

## Demo Flow with Sample Data

### 5-Minute Demo Script

**Minute 1: Overview**
- Show landing page
- Explain platform purpose
- Highlight 9 disasters, 13 resources, 1 volunteer

**Minute 2: Critical Zones**
- Navigate to Live Map
- Show 3 critical zones (earthquake, flood, wildfire)
- Click markers to show details
- Demonstrate real-time visualization

**Minute 3: Task Management**
- Go to Manage Tasks page
- Show available volunteer with medical skills
- Display 4 existing tasks with different statuses
- Demonstrate task assignment process

**Minute 4: Volunteer Experience**
- Switch to volunteer view
- Show assigned tasks
- Demonstrate task status updates
- Show completion tracking

**Minute 5: Resources & Alerts**
- View resource inventory (13 items)
- Show resources linked to disasters
- Display 3 critical alerts
- Demonstrate emergency notifications

---

## Data Maintenance

### Resetting Sample Data
If you need to reset the sample data, you can:
1. Delete all tasks
2. Delete all alerts
3. Delete sample disasters
4. Delete sample resources
5. Re-run the sample data SQL script

### Updating Sample Data
- Disaster statuses can be changed (active → resolved)
- Resource quantities can be updated
- Task statuses progress naturally (assigned → in_progress → completed)
- Volunteer availability can be toggled

---

## Notes

- All sample data uses realistic values and descriptions
- Image URLs use Unsplash for high-quality disaster photos
- Locations are in San Francisco Bay Area for consistency
- Priority scores reflect severity and affected population
- All timestamps are relative to current time
- Sample data is safe to modify or delete

---

**Last Updated**: 2026-02-09
**Data Version**: 1.0
**Total Records**: 30+ sample records across all tables
