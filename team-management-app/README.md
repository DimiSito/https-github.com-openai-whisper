# Team Management System

A professional, standalone web application for managing multiple teams across different countries. Built with HTML, CSS, and JavaScript - no backend required!

## Features

### 📊 Dashboard
- Real-time statistics overview
- High priority items summary
- Upcoming deadlines tracker
- Recent activity feed

### 💬 Feedback Tracking
- Track positive feedback and areas for improvement
- Priority levels (Critical, High, Medium, Low)
- Rating system (1-5 stars)
- Status tracking (Pending, In Progress, Completed)
- Feedback types (Positive, Constructive, Improvement Needed, Critical Issue)

### 🎓 Coaching Tracking
- Schedule and track coaching sessions
- Session date/time management
- Priority and status tracking
- Team and assignee assignment

### ✅ To-Do Lists
- Create and manage task lists
- Priority-based sorting
- Due date tracking
- Status management
- Team assignment

### 📋 New Tasks
- Task intake and management
- Workflow states (New, Assigned, In Progress, Completed)
- Priority ranking
- Timeline management

## Multi-Team Support

The system supports multiple teams across different regions:
- 🇺🇸 US Team
- 🇪🇺 EU Team
- 🌏 Asia Team
- 🌎 LATAM Team

Filter by team to see region-specific items or view all teams together.

## Installation & Usage

1. **Open the application**: Simply open `index.html` in any modern web browser
   ```
   # Or use a local server for best experience
   python -m http.server 8000
   # Then navigate to http://localhost:8000
   ```

2. **No installation required**: The app runs entirely in your browser using localStorage for data persistence.

3. **Sample data**: The app comes pre-loaded with sample data to demonstrate functionality.

## Key Features

- **Priority Management**: All items can be marked as Critical, High, Medium, or Low priority
- **Rating System**: Rate feedback and performance on a 1-5 star scale
- **Timeline Tracking**: Set and track due dates for all items
- **Status Management**: Track progress through various workflow states
- **Search & Filter**: Find items quickly with search and filter options
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Data Persistence**: All data is saved automatically to browser's localStorage
- **Modern UI**: Clean, professional interface with intuitive navigation

## File Structure

```
team-management-app/
├── index.html      # Main HTML file
├── styles.css      # Stylesheet
├── app.js          # Application logic
└── data.json       # Sample data structure reference
```

## Browser Compatibility

Works with all modern browsers:
- Chrome (recommended)
- Firefox
- Safari
- Edge

## Data Storage

All data is stored locally in your browser's localStorage. This means:
- ✅ No server required
- ✅ Fast performance
- ✅ Your data stays on your device
- ⚠️ Clearing browser cache will delete data
- ⚠️ Data is not synced across devices

## Customization

You can easily customize:
- **Teams**: Edit the team options in `index.html` and `app.js`
- **Colors**: Modify CSS variables in `styles.css`
- **Status options**: Update status values in `app.js`

## Tips for Use

1. **Daily Review**: Start each day by checking the Dashboard for high-priority items and upcoming deadlines
2. **Team Filtering**: Use the team selector to focus on specific regional teams
3. **Regular Updates**: Keep items updated with current status for accurate tracking
4. **Use Ratings**: Rate feedback to identify top performers and areas needing attention
5. **Set Realistic Deadlines**: Use the timeline feature to ensure timely completion

---

**Version**: 1.0  
**License**: Free to use and modify
